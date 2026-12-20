// One selection per browser and signed-in site identity. No phone or password is stored.
const BrowserProfile=(()=>{
 const encoder=new TextEncoder();
 function transact(scope,mode,write){
   return new Promise((resolve,reject)=>{
     const request=indexedDB.open('nr-private-profile',1);
     request.onupgradeneeded=()=>request.result.createObjectStore('selection');
     request.onerror=()=>reject(request.error);
     request.onblocked=()=>reject(Error('storage'));
     request.onsuccess=()=>{
       const db=request.result;
       try{
         const tx=db.transaction('selection',mode);
         const store=tx.objectStore('selection');
         const current=store.get(scope);
         current.onsuccess=()=>write?.(store,current.result);
         tx.oncomplete=()=>resolve(current.result);
         tx.onabort=()=>reject(tx.error||Error('storage'));
       }catch(e){reject(e)}
       finally{db.close()}
     }
   })
 }
 async function save(scope,ticket){
   const key=await crypto.subtle.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt']);
   const iv=crypto.getRandomValues(new Uint8Array(12));
   const body=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:encoder.encode(scope)},key,encoder.encode(ticket));
   const tag=crypto.randomUUID();
   await transact(scope,'readwrite',store=>store.put({key,body,iv,tag},scope));
   return tag
 }
 async function read(scope){
   const record=await transact(scope,'readonly');
   if(!record)return null;
   const {iv,key,body,tag}=record;
   const raw=await crypto.subtle.decrypt({name:'AES-GCM',iv,additionalData:encoder.encode(scope)},key,body);
   return {ticket:new TextDecoder().decode(raw),tag}
 }
 async function clear(scope,tag){
   if(!tag)return;
   await transact(scope,'readwrite',(store,old)=>{
     // A delayed logout must not clear a newer login in another tab.
     if(old?.tag===tag)store.delete(scope)
   })
 }
 return Object.freeze({save,read,clear})
})();
