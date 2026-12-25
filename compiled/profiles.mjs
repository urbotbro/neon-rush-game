const rules={"opening":0,"defaultAmount":5,"interval":10,"awards":{"seven":2500,"diamond":1000,"triple":100,"pair":20,"miss":0}};
import {dashboard,ownerHelp,playerActions} from './dashboard.mjs';
import {overview,playerWindow,setWindow} from './admin.mjs';
import {arcade,readPlays} from './arcade.mjs';
import {createHmac,randomBytes,randomInt,timingSafeEqual} from 'node:crypto';

                                                
                                                                                                                                                                                   
                                 
const windowMs=5*60_000; // Online indicator only, independent of sign-in.
const digestPattern=/^[0-9a-f]{64}$/,profilePattern=/^\d{6,8}$/;
function mac(key       ,tag       ,data       ){
 return createHmac('sha256',key).update(tag+'\0'+data).digest('hex')
}
function match(x       ,y       ){
 const a=Buffer.from(x),b=Buffer.from(y);
 return a.length===b.length&&timingSafeEqual(a,b)
}
function base32(bytes       ){
 let value=0,n=0,s='';
 for(const b of bytes){
   value=(value<<8)|b;n+=8;
   while(n>=5){n-=5;s+='ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'[(value>>n)&31]}
 }
 if(n)s+='ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'[(value<<(5-n))&31];
 return s
}
export function otp(seed       ,step       ){
 const bytes=Buffer.alloc(8);bytes.writeBigUInt64BE(BigInt(step));
 const h=createHmac('sha1',seed).update(bytes).digest(),offset=h[h.length-1]&15;
 return String((h.readUInt32BE(offset)&0x7fffffff)%1000000).padStart(6,'0')
}
function otpCheck(seed       ,row    ,now       ,code       ){
 if(!/^[0-9]{6}$/.test(code))return 0;
 const current=Math.floor(now/30000);
 for(const k of [current,current-1,current+1])if(k>row.otp_step&&match(code,otp(seed,k)))return k;
 return 0
}
function response(data        ,status=200){
 return Response.json(data,{status,headers:{'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'}})
}
const fail=(error       ,status=400)=>response({error},status);
export function isOwner(user         ,env               ){
 return Boolean(user?.userId&&env.NR_OWNER&&user.email.trim().toLowerCase()===env.NR_OWNER.trim().toLowerCase())
}
export async function serve(req        ,env               ,user         ,now=Date.now()){
 if(!user?.userId||!user.email)return fail('private',401);
 if(!env.DB||!env.NR_PEPPER||!env.NR_OWNER)return fail('unavailable',503);
 if(req.method!=='POST'||req.headers.get('content-type')?.split(';')[0].trim().toLowerCase()!=='application/json'||
    req.headers.get('x-neon')!=='1'||req.headers.get('origin')!==new URL(req.url).origin)return fail('private',403);
 if(Number(req.headers.get('content-length')||0)>3100)return fail('invalid');
 let body      ;
 try{
   const raw=await req.text();if(raw.length>3000)return fail('invalid');
   body=JSON.parse(raw);
   if(!body||typeof body.action!=='string'||Object.entries(body).some(([k,v])=>typeof v!=='string'||v.length>(k==='message'&&['askHelp','replyHelp'].includes(body.action)?400:160)))return fail('invalid')
 }catch{return fail('invalid')}
 const db=env.DB,secret=env.NR_PEPPER,owner=isOwner(user,env);
 const hash=(purpose       ,data       )=>mac(secret,purpose,data);
 const member=hash('member',user.userId);
 const q=(sql       ,...args                  )=>db.prepare(sql).bind(...args);
 const {action,id='',alias='',proof='',code='',ticket=''}=body;
 const log=(id       ,kind       )=>q('INSERT INTO nr_history(profile,action,stamp) VALUES(?,?,?)',id,kind,now);
 const allowed=async()=>{
   const gate=await q(`INSERT INTO nr_limits(subject,since,attempts) VALUES(?,?,1)
     ON CONFLICT(subject) DO UPDATE SET
     attempts=CASE WHEN since<=? THEN 1 ELSE attempts+1 END,
     since=CASE WHEN since<=? THEN excluded.since ELSE since END RETURNING attempts`,
     member,now,now-60000,now-60000).first                   ();
   return gate&&gate.attempts<=15
 };
 const space=hash('browser',member);
 if(action==='viewer')return response({space});
 if(['helpQueue','replyHelp','overview','setPromotion','history','block','unblock','playerGames'].includes(action)){
   if(!owner)return fail('forbidden',403);
   if(action==='helpQueue'||action==='replyHelp')return ownerHelp(db,body,now);
   if(action==='overview')return overview(db,body,now,windowMs);
   if(action==='setPromotion')return setWindow(db,body,now);
   if(!profilePattern.test(id))return fail('invalid');
   if(action==='playerGames')return readPlays(db,id,body.before);
   if(action==='history'){
     const before=Number(body.before||Number.MAX_SAFE_INTEGER);
     if(!Number.isSafeInteger(before)||before<1)return fail('invalid');
     const events=await q('SELECT stamp,action,seq FROM nr_history WHERE profile=? AND seq<? ORDER BY seq DESC LIMIT 21',id,before).all();
     return response({events:events.results.slice(0,20),more:events.results.length>20})
   }
   const flag=action==='block'?1:0;
   const batch=await db.batch([
     q('UPDATE nr_profiles SET blocked=?,revision=revision+1 WHERE id=? AND blocked<>?',flag,id,flag),
     q('INSERT INTO nr_history(profile,action,stamp) SELECT ?,?,? WHERE changes()=1',id,action,now),
     q('DELETE FROM nr_presence WHERE profile=? AND EXISTS(SELECT 1 FROM nr_profiles WHERE id=? AND blocked=1)',id,id)
   ]);
   if(!batch[0].meta.changes)return fail('changed',409);
   return response({ok:true})
 }
 const seedFor=(r    )=>Buffer.from(hash('otp',r.id+':'+r.otp_seed),'hex').subarray(0,20);
 // Previous time-limited tickets cannot become durable credentials.
 const marker=hash('remembered-visit',member+':'+ticket);
 if(playerActions.includes(action)||['ping','logout','rotate','game','spin','plays'].includes(action)){
   if(!digestPattern.test(ticket))return fail('expired',401);
   const row=await q(`SELECT p.* FROM nr_profiles p JOIN nr_presence a ON a.profile=p.id
     WHERE a.marker=? AND p.member=? AND p.blocked=0`,marker,member).first                               ();
   if(!row)return fail('expired',401);
   if(playerActions.includes(action)){
     if(['redeemInvite','askHelp','saveCard'].includes(action)&&!(await allowed()))return fail('slow',429);
     return dashboard(db,row.id,marker,body,now,row.opening_credit)
   }
   if(['game','spin','plays'].includes(action))return arcade(db,row.id,marker,body,now,row.opening_credit);
   if(action==='ping'){
     const status=await q('UPDATE nr_presence SET seen=MAX(seen,?) WHERE marker=?',now,marker).run();
     if(!status.meta.changes)return fail('expired',401);
     return response({id:row.id,...await playerWindow(db,now)})
   }
   if(action==='logout'){
     await db.batch([q('DELETE FROM nr_presence WHERE marker=?',marker),
       q("INSERT INTO nr_history(profile,action,stamp) SELECT ?,'logout',? WHERE changes()=1",row.id,now)]);
     return response({ok:true})
   }
   if(!(await allowed()))return fail('slow',429);
   if(!digestPattern.test(proof)||!match(row.verifier,hash('password',row.alias+proof)))return fail('wrongPass',401);
   const replacement=base32(randomBytes(15));
   const updated=await db.batch([
     q(`UPDATE nr_profiles SET recovery=?,revision=revision+1 WHERE id=? AND revision=? AND blocked=0
        AND EXISTS(SELECT 1 FROM nr_presence WHERE marker=? AND profile=?)`,
        hash('recovery',row.alias+replacement),row.id,row.revision,marker,row.id),
     q("INSERT INTO nr_history(profile,action,stamp) SELECT ?,'recovery',? WHERE changes()=1",row.id,now)
   ]);
   if(!updated[0].meta.changes)return fail('changed',409);
   return response({ok:true,recovery:replacement})
 }
 if(!['register','login','reset'].includes(action)||!digestPattern.test(alias)||!digestPattern.test(proof))return fail('invalid');
 if(!(await allowed()))return fail('slow',429);
 // An alias may be reused in other ChatGPT accounts. Only use a legacy
 // global alias for a profile already owned by this signed-in member.
 const scoped=hash('member-alias',member+':'+alias);
 const old=await q('SELECT * FROM nr_profiles WHERE member=? AND alias IN (?,?)',member,scoped,hash('alias',alias)).first     ();
 const lookup=old?.alias||scoped,verifier=hash('password',lookup+proof);
 const newTicket=randomBytes(32).toString('hex');
 const grant=hash('remembered-visit',member+':'+newTicket);
 const recovery=base32(randomBytes(15));
 const backup=hash('recovery',lookup+recovery);
 const active=(profile       )=>q('INSERT INTO nr_presence(marker,profile,seen,issued) VALUES(?,?,?,?)',grant,profile,now,now);
 if(action==='register'){
   if(old)return fail('duplicate',409);
   for(let retry=0;retry<4;retry++){
     const chosen=String(randomInt(1000000,10000000));
     try{
       await db.batch([q(`INSERT INTO nr_profiles(id,member,alias,verifier,recovery,created,last_login,opening_credit)
           VALUES(?,?,?,?,?,?,?,?)`,chosen,member,lookup,verifier,backup,now,now,rules.opening),active(chosen),log(chosen,'register')]);
       return response({id:chosen,ticket:newTicket,recovery,space})
     }catch(e){
       if(String(e).includes('nr_profiles.alias'))return fail('duplicate',409);
       if(!String(e).includes('nr_profiles.id'))throw e
     }
   }
   return fail('failed',503)
 }
 if(!old||old.member!==member)return fail(action==='reset'?'badCode':'incorrect',401);
 if(action==='reset'){
   const viaRecovery=match(hash('recovery',lookup+code),old.recovery);
   const step=old.otp_on?otpCheck(seedFor(old),old,now,code):0;
   if(!viaRecovery&&!step)return fail('badCode',401);
   if(old.blocked)return fail('blocked',403);
   const res=await db.batch([
     q(`UPDATE nr_profiles SET verifier=?,recovery=?,revision=revision+1,otp_step=?,otp_seed=?,otp_on=?,otp_login=?
          WHERE id=? AND revision=? AND blocked=0`,
       verifier,backup,viaRecovery?0:step,viaRecovery?'':old.otp_seed||'',viaRecovery?0:old.otp_on,0,old.id,old.revision),
     q("INSERT INTO nr_history(profile,action,stamp) SELECT ?,'reset',? WHERE changes()=1",old.id,now),
     q('DELETE FROM nr_presence WHERE profile=? AND EXISTS(SELECT 1 FROM nr_profiles WHERE id=? AND recovery=?)',old.id,old.id,backup)
   ]);
   if(!res[0].meta.changes)return fail('changed',409);
   return response({id:old.id,recovery,detached:viaRecovery&&!!old.otp_on})
 }
 if(!match(old.verifier,verifier))return fail('incorrect',401);
 if(old.blocked)return fail('blocked',403);
 // Legacy authenticators can still recover a password without affecting sign-in.
 const result=await db.batch([
   q(`UPDATE nr_profiles SET last_login=?,otp_login=0 WHERE id=? AND revision=? AND blocked=0`,
     now,old.id,old.revision),
   q('INSERT INTO nr_presence(marker,profile,seen,issued) SELECT ?,?,?,? WHERE changes()=1',grant,old.id,now,now),
   q("INSERT INTO nr_history(profile,action,stamp) SELECT ?,'login',? WHERE changes()=1",old.id,now)
 ]);
 if(!result[1].meta.changes)return fail('changed',409);
 return response({id:old.id,ticket:newTicket,space})
}
