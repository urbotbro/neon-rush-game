import {mkdirSync,readFileSync,writeFileSync,existsSync} from 'node:fs';
import {randomBytes} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {createServer} from 'node:http';
import {localClient} from './platform/sqlite.mjs';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
await import('./build-portable.mjs');
const {openDatabase}=await import('./platform/db.mjs');
const {makeHandler}=await import('./platform/game.mjs');
mkdirSync('.local',{recursive:true,mode:0o700});
const keys='.local/config.json';
if(!existsSync(keys)){
 if(existsSync('.local/neon.db'))throw Error('Restore .local/config.json for this local database');
 const key=()=>randomBytes(32).toString('hex');
 writeFileSync(keys,JSON.stringify({NR_PEPPER:key(),NR_ADMIN_KEY:key()},null,2),{mode:0o600,flag:'wx'})
}
const db=localClient('.local/neon.db');
const handle=makeHandler({...JSON.parse(readFileSync(keys,'utf8')),DB:await openDatabase(db),local:true});
const address='127.0.0.1:3333',origin='http://'+address;
const app=createServer(async(req,res)=>{
 try{
  if(req.headers.host!==address){res.writeHead(403);res.end();return}
  const chunks=[];let size=0;
  for await(const chunk of req){size+=chunk.length;if(size>12288){res.writeHead(413);res.end();return}chunks.push(chunk)}
  const url=new URL(req.url,origin);
  if(url.origin!==origin){res.writeHead(403);res.end();return}
  const request=new Request(url,{method:req.method,headers:req.headers,body:chunks.length?Buffer.concat(chunks):undefined});
  const result=await handle(request,url.pathname);
  res.writeHead(result.status,Object.fromEntries(result.headers));
  res.end(Buffer.from(await result.arrayBuffer()))
 }catch{res.writeHead(400);res.end()}
});
app.listen(3333,'127.0.0.1',()=>{
 console.log('Game  '+origin+'/\nAdmin '+origin+'/admin');
 console.log('For local admin access, open .local/config.json privately and use NR_ADMIN_KEY. Press Ctrl+C to stop.')
});
