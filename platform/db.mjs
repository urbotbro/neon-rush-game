import schema,{openingMigration} from '../compiled/schema.mjs';
// Accept only an initialized v17 DB or a new database with no application tables.
export async function openDatabase(client) {
 const version=async()=>{
   const tables=(await client.execute("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' AND name NOT LIKE '_litestream_%'")).rows.map(row=>row.name);
   if(tables.includes('nr_install'))return Number((await client.execute('SELECT version FROM nr_install')).rows[0]?.version);
   return tables.filter(n=>!n.startsWith('libsql_')&&!n.startsWith('_litestream')).length?-1:0
 };
 const current=await version();
 if(current===0){
   try{await client.batch(schema,'write')}
   catch(e){if(await version()!==17)throw e}
 }else if(current!==17)throw Error('Use a separate, empty Turso database');
 if(current===17){
   const hasOpening=async()=>(await client.execute('PRAGMA table_info(nr_profiles)')).rows
     .some(row=>row.name==='opening_credit');
   if(!await hasOpening()){
     // A second serverless instance can finish the same upgrade in parallel.
     try{await client.execute(openingMigration)}
     catch(e){if(!await hasOpening())throw e}
   }
 }
 return adapter(client)
}
export function adapter(client){
 const shape=result=>({results:result.rows.map(r=>Object.fromEntries(result.columns.map(k=>[k,r[k]]))),meta:{changes:result.rowsAffected}});
 function prepare(sql){
  function bind(...args){
   const statement={sql,args};
   const perform=async()=>shape(await client.execute(statement));
   return {statement,all:perform,run:perform,first:async()=> (await perform()).results[0]??null}
  }
  return {bind,...bind()}
 }
 return {prepare,batch:async items=>(await client.batch(items.map(x=>x.statement),'write')).map(shape)}
}
