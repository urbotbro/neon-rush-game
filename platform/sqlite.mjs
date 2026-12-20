// Local-only Node 24 implementation. No connection to the hosted project.
import {DatabaseSync} from 'node:sqlite';
export function localClient(file){
 const db=new DatabaseSync(file);
 db.exec('PRAGMA foreign_keys=ON;PRAGMA busy_timeout=5000;');
 function execute(item){
   const {sql,args=[]}=typeof item==='string'?{sql:item}:item;
   const statement=db.prepare(sql);
   const rows=statement.all(...args);
   return {columns:statement.columns().map(c=>c.name),rows,rowsAffected:db.prepare('SELECT changes() AS n').get().n}
 }
 return {execute,close:()=>db.close(),batch(items){
  db.exec('BEGIN IMMEDIATE');
  try{const results=items.map(execute);db.exec('COMMIT');return results}
  catch(e){db.exec('ROLLBACK');throw e}
 }}
}
