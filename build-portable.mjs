import {stripTypeScriptTypes} from 'node:module';
import {readFileSync as read,writeFileSync as write,mkdirSync,readdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
await import('./build.cjs');
mkdirSync('compiled',{recursive:true});
const emit=(name,s)=>write('compiled/'+name+'.mjs',s);
for(const name of ['profiles','admin','arcade','dashboard']){
 const ts=read('server/'+name+'.ts','utf8');
 const js=stripTypeScriptTypes(ts).replaceAll(".ts';",".mjs';")
   .replace("import rules from '../src/rules.json' with {type:'json'};",'const rules='+JSON.stringify(JSON.parse(read('src/rules.json','utf8')))+';');
 emit(name,js)
}
const schema=readdirSync('drizzle').filter(p=>/^\d+.*\.sql$/.test(p)).sort()
  .flatMap(name=>read('drizzle/'+name,'utf8').split('--> statement-breakpoint'))
  .map(s=>s.trim()).filter(Boolean);
schema.push('CREATE TABLE nr_owner_keys (token TEXT PRIMARY KEY, expires INTEGER NOT NULL)',
 'CREATE TABLE nr_install (version INTEGER PRIMARY KEY)',
 'INSERT INTO nr_install VALUES (17)');
// The full install contains this migration already. Existing v17 installations
// need only this one additive statement, without rebuilding any player rows.
const openingMigration=read('drizzle/0009_opening_credit.sql','utf8').trim();
emit('schema','export const openingMigration='+JSON.stringify(openingMigration)+';\nexport default '+JSON.stringify(schema,null,1)+';\n');
const views={};
for(const name of ['home','admin','gate']){
 const html=read(name==='gate'?'platform/gate.html':'server/views/'+name+'.html','utf8').replace(/\r\n?/g,'\n');
 const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
 if(scripts.length!==1)throw Error('Invalid script count in '+name);
 new Function(scripts[0][1]);
 views[name]={html,hash:'sha256-'+createHash('sha256').update(scripts[0][1]).digest('base64')}
}
emit('views','export default '+JSON.stringify(views)+';\n');
