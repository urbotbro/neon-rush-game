// Isolated tests. No live credentials, connections or production records.
import assert from 'node:assert/strict';
import {randomBytes,createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {localClient} from './platform/sqlite.mjs';
import {openDatabase} from './platform/db.mjs';
import {makeHandler} from './platform/game.mjs';
import home from './api/game.mjs';
const random=(len=32)=>randomBytes(len).toString('hex');
const now0=Date.now();
let now=now0;
const client=localClient(':memory:');
const DB=await openDatabase(client);
await openDatabase(client);
const NR_ADMIN_KEY=random(),NR_PEPPER=random();
const handle=makeHandler({DB,NR_ADMIN_KEY,NR_PEPPER,clock:()=>now});
const base='https://neon.example';
const cookieFor=r=>r.headers.get('set-cookie').split(';')[0];
function api(action,fields={},cookie='',origin=base){
 const headers={origin,cookie,'Content-Type':'application/json','X-Neon':'1'};
 return handle(new Request(base+'/api/account',{method:'POST',headers,body:JSON.stringify({action,...fields})}),'/api/account')
}
async function call(...args){
 const r=await api(...args);
 const body=await r.json();
 assert(r.ok,args[0]+' failed '+r.status+' '+body.error);
 return body
}
async function html(res){
 const page=await res.text();
 const script=page.match(/<script>([\s\S]+?)<\/script>/)[1];
 const csp=res.headers.get('content-security-policy');
 assert(csp.includes('sha256-'+createHash('sha256').update(script).digest('base64')));
 assert(!page.includes(NR_ADMIN_KEY)&&!page.includes(NR_PEPPER));
 return page
}
const adminPage=cookie=>handle(new Request(base+'/admin',{headers:{cookie}}),'/admin');
const landing=await html(await home.fetch(new Request(base+'/')));
assert(landing.includes('Neon Rush')&&!landing.includes('ChatGPT'));
assert((await html(await adminPage(''))).includes('id="unlock"'));
assert.equal((await api('openOwner',{key:random()})).status,403);
assert.equal((await api('openOwner',{key:NR_ADMIN_KEY},'','https://other.invalid')).status,403);
assert.equal((await api('overview')).status,403);
assert.equal((await api('game')).status,401);
const p=Function(readFileSync('src/profiles.js','utf8')+';return Profiles')();
const a=await p.credentials('01700000000',random()),b=await p.credentials('01800000000',random());
const user=await call('register',a);
assert.equal((await call('game',{ticket:user.ticket})).balance,0);
// Reproduce the previous v17 layout in this in-memory SQLite fixture only.
client.execute('ALTER TABLE nr_profiles DROP COLUMN opening_credit');
await Promise.all([openDatabase(client),openDatabase(client)]);
assert.equal((await call('game',{ticket:user.ticket})).balance,1000);
assert.equal((await call('dashboard',{ticket:user.ticket})).balance,1000);
const other=await call('register',{...b,opening_credit:'5000'});
const empty={ticket:other.ticket};
assert.equal((await call('game',empty)).balance,0);
assert.equal((await call('dashboard',empty)).balance,0);
const denied=await api('spin',{...empty,amount:'5',turn:'0',held:'-1',rid:random(16)});
assert.equal(denied.status,400);
assert.equal((await denied.json()).error,'insufficient');
assert.deepEqual((await call('plays',empty)).rows,[]);
await openDatabase(client);
assert.equal((await call('game',{ticket:(await call('login',b)).ticket})).balance,0);
assert.equal((await call('viewer')).space,user.space);
assert.equal((await api('register',a)).status,409);
assert.equal((await api('login',{...a,proof:b.proof})).status,401);
const auth={ticket:user.ticket};
assert.equal((await call('ping',auth)).id,user.id);
assert.equal((await api('game',{ticket:user.ticket.split('.')[0]+'.'+other.ticket.split('.')[1]})).status,401);
let score=1000,wins=0,jackpots=0,afterLoss=false;
for(let i=0;i<10;i++){
 now+=2000;
 const fields={...auth,amount:'50',turn:String(i),rid:random(16),held:'-1'};
 const {play}=await call('spin',fields);
 assert.equal((await call('spin',fields)).play.turn,i+1);
 assert.equal(Number(play.score),score+Number(play.change));
 if(afterLoss)assert([2,3].includes(play.factor));
 if(play.change>0)wins++;
 if(play.jackpot>0)jackpots++;
 if(i===9)assert.equal(play.jackpot,score);
 afterLoss=play.change<0;
 if(afterLoss)assert.equal(play.change,-50);
 score=Number(play.score)
}
assert.deepEqual([wins,jackpots],[8,3]);
assert.equal((await call('game',{ticket:other.ticket})).balance,0);
assert.equal((await call('plays',auth)).rows.length,10);
assert.equal((await call('claimDaily',auth)).granted,10);
assert.equal((await call('claimDaily',auth)).granted,0);
assert.equal((await call('dashboard',auth)).balance,score);
await call('askHelp',{...auth,rid:random(16),topic:'game',message:'Test support'});
const accepted=await api('openOwner',{key:NR_ADMIN_KEY});
assert.match(accepted.headers.get('set-cookie'),/HttpOnly; SameSite=Strict; Max-Age=3600; Secure/);
const owner=cookieFor(accepted);
assert((await html(await adminPage(owner))).includes('id="exitDesk"'));
const report=await call('overview',{},owner);
assert.equal(report.stats.total,2);
assert.equal(report.rows.find(row=>row.id===other.id).balance,0);
assert.equal(report.rows.find(row=>row.id===user.id).balance,score);
await call('replyHelp',{seq:'1',message:'Reply to support'},owner);
await call('logout',auth);
assert.equal((await api('ping',auth)).status,401);
const player=await call('login',a);
assert.equal((await call('game',{ticket:player.ticket})).balance,score);
await call('block',{id:user.id},owner);
assert.equal((await api('ping',{ticket:player.ticket})).status,401);
await call('unblock',{id:user.id},owner);
const changed={...a,proof:random()};
await call('reset',{...changed,code:user.recovery});
assert.equal((await call('login',changed)).id,user.id);
await call('closeOwner',{},owner);
assert.equal((await api('overview',{},owner)).status,403);
const owner2=cookieFor(await api('openOwner',{key:NR_ADMIN_KEY}));
now+=3600001;
assert.equal((await api('overview',{},owner2)).status,403);
client.close();
const otherDB=localClient(':memory:');
otherDB.execute('CREATE TABLE unrelated (name TEXT)');
await assert.rejects(openDatabase(otherDB),/empty/);
otherDB.close();
console.log('PASS: SQLite setup, second start, preserved legacy accounts, zero registration credit, rejected empty spin, profiles, isolation, login, replays, ten spins, rewards, history, support, recovery, owner session, expiry and blocking.');
