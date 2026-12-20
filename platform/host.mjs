import {createClient} from '@libsql/client/web';
import {openDatabase} from './db.mjs';
import {makeHandler} from './game.mjs';
let ready;
async function connect(){
 const {TURSO_DATABASE_URL,TURSO_AUTH_TOKEN,NR_ADMIN_KEY,NR_PEPPER}=process.env;
 if(!TURSO_DATABASE_URL||!TURSO_AUTH_TOKEN||![NR_PEPPER,NR_ADMIN_KEY].every(x=>/^[0-9a-f]{64}$/.test(x||''))||NR_PEPPER===NR_ADMIN_KEY)
   throw Error('Invalid server configuration');
 const u=new URL(TURSO_DATABASE_URL.replace(/^(libsql|turso):\/\//,'https://'));
 if(u.protocol!=='https:'||!u.hostname.endsWith('.turso.io')||u.username||u.password)throw Error('Use a Turso Cloud libSQL database');
 const client=createClient({url:u.origin,authToken:TURSO_AUTH_TOKEN});
 return makeHandler({DB:await openDatabase(client),NR_ADMIN_KEY,NR_PEPPER})
}
export async function hosted(req,path){
 try{ready??=connect();return await (await ready)(req,path)}
 catch{
  ready=undefined;
  if(path==='/admin')return new Response('Neon Rush · Check the four environment variables and the separate Turso database.',{status:503,headers:{'cache-control':'no-store'}});
  return Response.json({error:'unavailable'},{status:503,headers:{'cache-control':'no-store'}})
 }
}
