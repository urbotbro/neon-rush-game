// This adapter is only for a new, independent installation. No identity headers
// or production player data are imported from the original host.
import {randomBytes,createHmac,timingSafeEqual} from 'node:crypto';
import views from '../compiled/views.mjs';
import {serve} from '../compiled/profiles.mjs';
const ownerOps=new Set(['helpQueue','replyHelp','overview','setPromotion','history','block','unblock','playerGames']);
const accountOps=new Set(['register','login','reset']);
const hex=/^[a-f0-9]{64}$/;
const space='nr.independent.v1';
const deny=(error,status=400)=>Response.json({error},{status,headers:{'cache-control':'private, no-store'}});
const json=(body,cookie)=>Response.json(body,{headers:{'cache-control':'private, no-store',...(cookie?{'set-cookie':cookie}:{})}});
export function page(name){
 const {hash,html}=views[name];
 return new Response(html,{headers:{
  'Content-Type':'text/html; charset=utf-8','Cache-Control':'private, no-store',
  'X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer',
  'Permissions-Policy':'camera=(), microphone=(), geolocation=()',
  'Content-Security-Policy':`default-src 'none'; script-src '${hash}'; img-src 'self' data:; style-src 'unsafe-inline'; font-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'`
 }})
}
export function makeHandler({DB,NR_ADMIN_KEY,NR_PEPPER,local=false,clock=Date.now}){
 if(!DB||![NR_ADMIN_KEY,NR_PEPPER].every(k=>typeof k==='string'&&hex.test(k))||NR_PEPPER===NR_ADMIN_KEY)
   throw Error('Missing database or independent server keys');
 const owner={email:'owner@neon.invalid',userId:'local-owner'};
 const env={DB,NR_OWNER:owner.email,NR_PEPPER};
 const mac=(tag,key)=>createHmac('sha256',NR_PEPPER).update(tag+'\0'+key).digest('hex');
 const cookieName=local?'nr_owner_dev':'__Host-nr_owner';
 const cookie=(key,age)=>cookieName+'='+key+'; Path=/; HttpOnly; SameSite=Strict; Max-Age='+age+(local?'':'; Secure');
 const query=(sql,...args)=>DB.prepare(sql).bind(...args);
 function session(req){
   const token=(req.headers.get('cookie')||'').split(';').map(x=>x.trim()).find(x=>x.startsWith(cookieName+'='))?.slice(cookieName.length+1);
   return hex.test(token||'')?mac('owner-session',NR_ADMIN_KEY+token):'';
 }
 async function ownerPresent(req,now){
   const digest=session(req);
   return !!digest&&!!await query('SELECT 1 FROM nr_owner_keys WHERE token=? AND expires>?',digest,now).first()
 }
 async function rate(req,category,now){
   const addr=local?'local':(req.headers.get('x-vercel-forwarded-for')||req.headers.get('x-real-ip')||'unknown').split(',')[0].trim();
   const res=await query(`INSERT INTO nr_limits(subject,since,attempts) VALUES(?,?,1)
    ON CONFLICT(subject) DO UPDATE SET attempts=CASE WHEN since<=? THEN 1 ELSE attempts+1 END,
    since=CASE WHEN since<=? THEN excluded.since ELSE since END RETURNING attempts`,
    mac('limits-'+category,addr),now,now-60000,now-60000).first();
   return res.attempts<=(category==='owner'?8:30)
 }
 async function handle(req,path){
   const now=clock();
   if(path==='/'&&req.method==='GET')return page('home');
   if(path==='/admin'&&req.method==='GET')return page(await ownerPresent(req,now)?'admin':'gate');
   if(path!=='/api/account'||req.method!=='POST')return deny('invalid',405);
   const url=new URL(req.url);
   if(req.headers.get('origin')!==url.origin||req.headers.get('x-neon')!=='1'||
      req.headers.get('content-type')?.split(';')[0].trim().toLowerCase()!=='application/json')return deny('private',403);
   if(Number(req.headers.get('content-length'))>12288)return deny('invalid');
   let body;
   try{const raw=await req.text();if(raw.length>3200)return deny('invalid');body=JSON.parse(raw)}
   catch{return deny('invalid')}
   if(!body||typeof body.action!=='string'||Object.values(body).some(v=>typeof v!=='string'))return deny('invalid');
   const op=body.action;
   if(op==='openOwner'){
     if(!await rate(req,'owner',now))return deny('slow',429);
     if(!hex.test(body.key||'')||!timingSafeEqual(Buffer.from(body.key),Buffer.from(NR_ADMIN_KEY)))return deny('forbidden',403);
     const token=randomBytes(32).toString('hex');
     await DB.batch([query('DELETE FROM nr_owner_keys WHERE expires<=?',now),
       query('INSERT INTO nr_owner_keys(token,expires) VALUES(?,?)',mac('owner-session',NR_ADMIN_KEY+token),now+3600000)]);
     return json({ok:true},cookie(token,3600))
   }
   if(op==='closeOwner'){
     const digest=session(req);
     if(digest)await query('DELETE FROM nr_owner_keys WHERE token=?',digest).run();
     return json({ok:true},cookie('',0))
   }
   if(op==='viewer')return json({space});
   let identity;
   if(ownerOps.has(op)){
     if(!await ownerPresent(req,now))return deny('forbidden',403);
     identity=owner
   }else{
     let subject;
     if(accountOps.has(op)){
       if(!await rate(req,'profile',now))return deny('slow',429);
       if(!hex.test(body.alias||''))return deny('invalid');
       subject=mac('profile',body.alias)
     }else{
       const parts=/^([a-f0-9]{64})\.([a-f0-9]{64})$/.exec(body.ticket||'');
       if(!parts)return deny('expired',401);
       subject=parts[1];body.ticket=parts[2]
     }
     identity={email:'player@neon.invalid',userId:subject}
   }
   const inner=new Request(url,{method:'POST',headers:{'origin':url.origin,'x-neon':'1','content-type':'application/json'},body:JSON.stringify(body)});
   const reply=await serve(inner,env,identity,now);
   if(reply.ok&&(op==='login'||op==='register')){
     const result=await reply.json();
     return json({...result,space,ticket:identity.userId+'.'+result.ticket})
   }
   return reply
 }
 return async(req,path)=>{try{return await handle(req,path)}catch{return deny('failed',503)}}
}
