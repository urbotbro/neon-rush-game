import {randomBytes} from 'node:crypto';
const rules={"opening":1000,"defaultAmount":5,"interval":10,"awards":{"seven":2500,"diamond":1000,"triple":100,"pair":20,"miss":0}};

                                 
const daily=10,referral=25,dayMs=86400_000;
const result=(value        ,status=200)=>Response.json(value,{status,headers:{'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'}});
const error=(code='invalid',status=400)=>result({error:code},status);
const clean=(v       )=>v.trim().replace(/\r\n?/g,'\n');
const validMessage=(v       )=>v.length>=2&&v.length<=400&&!/[\u0000-\u0009\u000b-\u001f\u007f\u202a-\u202e\u2066-\u2069]/u.test(v);
const positive=(s       )=>/^[1-9]\d{0,14}$/.test(s);
const active=`EXISTS(SELECT 1 FROM nr_presence a JOIN nr_profiles p ON a.profile=p.id
 WHERE a.marker=? AND p.id=? AND p.blocked=0)`;
export const playerActions=['dashboard','saveCard','claimDaily','redeemInvite','myHelp','askHelp'];
// Points are derived from settled spins and distinct awards. The only public
// identifier on the board is the masked suffix. Ties share the same rank.
const board=`WITH points AS (
 SELECT p.id,
   (SELECT COUNT(*) FROM nr_spins s WHERE s.profile=p.id) spins,
   COALESCE((SELECT SUM(d.points) FROM nr_dailies d WHERE d.profile=p.id),0) dailies,
   COALESCE((SELECT SUM(r.points) FROM nr_referrals r WHERE r.inviter=p.id),0)
   + COALESCE((SELECT points FROM nr_referrals r WHERE r.invited=p.id),0) referrals
 FROM nr_profiles p WHERE p.blocked=0
), ranked AS (
 SELECT id,spins,dailies,referrals,spins+dailies+referrals xp,
 RANK() OVER(ORDER BY spins+dailies+referrals DESC) place,
 ROW_NUMBER() OVER(ORDER BY spins+dailies+referrals DESC,id) pos FROM points
)
SELECT substr(id,-4) suffix,id=? self,xp,CASE WHEN xp>0 THEN place ELSE 0 END place,pos,
 CASE WHEN id=? THEN spins END spins,CASE WHEN id=? THEN dailies END dailies,CASE WHEN id=? THEN referrals END referrals
 FROM ranked WHERE (xp>0 AND pos<=10) OR id=? ORDER BY pos`;
const fields='seq,topic,message,stamp,reply,answered';
async function helpPage(db           ,input      ,profile        ){
 const before=input.before||'';
 if(before&&!positive(before))return error();
 const mode=input.mode||'open';
 if(!profile&&!['open','answered'].includes(mode))return error();
 const where=profile?'profile=?':mode==='open'?'answered IS NULL':'answered IS NOT NULL';
 const rows=await db.prepare(`SELECT ${fields}${profile?'':',profile'} FROM nr_helpdesk
   WHERE ${where} AND seq<? ORDER BY seq DESC LIMIT 11`)
   .bind(...(profile?[profile]:[]),Number(before||Number.MAX_SAFE_INTEGER)).all();
 return result({rows:rows.results.slice(0,10),more:rows.results.length>10})
}
export async function ownerHelp(db           ,input      ,now       ){
 if(input.action==='helpQueue')return helpPage(db,input);
 const message=clean(input.message||'');
 if(input.action!=='replyHelp'||!positive(input.seq)||!validMessage(message))return error('badMessage');
 const saved=await db.prepare('UPDATE nr_helpdesk SET reply=?,answered=? WHERE seq=? AND answered IS NULL')
   .bind(message,now,Number(input.seq)).run();
 return saved.meta.changes?result({ok:true}):error('alreadyAnswered',409)
}
export async function dashboard(db           ,profile       ,marker       ,input      ,now       ){
 const day=Math.floor((now+6*3600_000)/dayMs);
 const q=(sql       ,...args                  )=>db.prepare(sql).bind(...args);
 const action=input.action;
 if(action==='myHelp')return helpPage(db,input,profile);
 if(action==='askHelp'){
   const message=clean(input.message||'');
   if(!validMessage(message)||!['account','game','points','other'].includes(input.topic)||!/^[a-f0-9]{32}$/.test(input.rid))return error('badMessage');
   const saved=await q(`INSERT INTO nr_helpdesk(profile,request,topic,message,stamp) SELECT ?,?,?,?,?
      WHERE ${active} AND (SELECT COUNT(*) FROM nr_helpdesk WHERE profile=? AND answered IS NULL)<3
      ON CONFLICT(profile,request) DO NOTHING`,profile,input.rid,input.topic,message,now,marker,profile,profile).run();
   if(saved.meta.changes)return result({ok:true});
   const prior=await q('SELECT seq FROM nr_helpdesk WHERE profile=? AND request=? AND topic=? AND message=?',
     profile,input.rid,input.topic,message).first();
   return prior?result({ok:true}):error('ticketLimit',409)
 }
 if(action==='claimDaily'){
   const saved=await q(`INSERT INTO nr_dailies(profile,day,points) SELECT ?,?,? WHERE ${active}
     ON CONFLICT(profile,day) DO NOTHING`,profile,day,daily,marker,profile).run();
   return result({granted:saved.meta.changes?daily:0})
 }
 if(action==='redeemInvite'){
   const invite=(input.invite||'').trim().toUpperCase();
   if(!/^NR[A-F0-9]{10}$/.test(invite))return error('badInvite');
   // A distinct player may redeem once. A pair cannot refer each other.
   const saved=await q(`INSERT INTO nr_referrals(invited,inviter,points,stamp)
     SELECT ?,c.profile,?,? FROM nr_cards c JOIN nr_profiles p ON p.id=c.profile
     WHERE c.invite=? AND c.profile<>? AND p.blocked=0 AND ${active}
     AND NOT EXISTS(SELECT 1 FROM nr_referrals r WHERE r.invited=c.profile AND r.inviter=?)
     ON CONFLICT(invited) DO NOTHING`,profile,referral,now,invite,profile,marker,profile,profile).run();
   if(!saved.meta.changes){
     const prior=await q('SELECT invited FROM nr_referrals WHERE invited=?',profile).first();
     return error(prior?'alreadyReferred':'badInvite',409)
   }
   return result({granted:referral})
 }
 if(action==='saveCard'){
   const name=(input.name||'').trim().normalize('NFC');
   if(name.length>24||!/^[\p{L}\p{N}\p{M} ._\-\u200c\u200d]*$/u.test(name)||!/^[0-5]$/.test(input.avatar))return error('badName');
   const saved=await q(`UPDATE nr_cards SET name=?,avatar=? WHERE profile=? AND ${active}`,
      name,Number(input.avatar),profile,marker,profile).run();
   return saved.meta.changes?result({ok:true}):error('changed',409)
 }
 if(action!=='dashboard')return error();
 const cardSql=`SELECT c.name,c.avatar,c.invite,p.created FROM nr_cards c JOIN nr_profiles p ON p.id=c.profile
   WHERE p.id=? AND p.blocked=0`;
 let card=await q(cardSql,profile).first();
 if(!card){
   const invite='NR'+randomBytes(5).toString('hex').toUpperCase();
   await q(`INSERT INTO nr_cards(profile,invite) SELECT ?,? WHERE ${active} ON CONFLICT(profile) DO NOTHING`,
     profile,invite,marker,profile).run();
   card=await q(cardSql,profile).first();
   if(!card)return error('expired',401)
 }
 const sets=await db.batch                              ([
   q(board,profile,profile,profile,profile,profile),
   q('SELECT day FROM nr_dailies WHERE profile=? AND day BETWEEN ? AND ? ORDER BY day',profile,day-6,day),
   q(`SELECT (SELECT COUNT(*) FROM nr_referrals WHERE inviter=?) invited,
        EXISTS(SELECT 1 FROM nr_referrals WHERE invited=?) used,
        (SELECT COUNT(*) FROM nr_helpdesk WHERE profile=? AND answered IS NULL) waiting,
        (SELECT COUNT(*) FROM nr_helpdesk WHERE profile=? AND answered IS NOT NULL) answered`,profile,profile,profile,profile),
   q(`SELECT COUNT(CASE WHEN change>0 OR CAST(json_extract(exact_totals,'$.change') AS INTEGER)>0 THEN 1 END) wins,
        COUNT(CASE WHEN change<0 THEN 1 END) losses,
        COUNT(CASE WHEN jackpot>0 OR json_extract(exact_totals,'$.jackpot') IS NOT NULL THEN 1 END) jackpots,
        COUNT(CASE WHEN promo_turn>0 AND promo_turn%10=0 THEN 1 END) rounds FROM nr_spins WHERE profile=?`,profile),
   q(`SELECT CASE WHEN amount=0 THEN ?+score ELSE COALESCE(json_extract(exact_totals,'$.score'),score) END balance
       FROM nr_spins WHERE profile=? ORDER BY turn DESC LIMIT 1`,rules.opening,profile)
 ]);
 const standings=sets[0].results;
 const me=standings.find(r=>r.self);
 if(!me)return error('expired',401);
 return result({card,me,leaders:standings.filter(r=>Number(r.pos)<=10&&r.place).map(({suffix,self,xp,place})=>({suffix,self,xp,place})),
   day,nextDayMs:(day+1)*dayMs-6*3600_000-now,daily,referral,days:sets[1].results.map(r=>r.day),...sets[2].results[0],...sets[3].results[0],
   balance:sets[4].results[0]?.balance??rules.opening})
}
