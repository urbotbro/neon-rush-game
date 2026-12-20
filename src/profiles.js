/* The signed-in site identity is supplied by the host. A player profile is an
   additional test selection. Nothing identifying a phone is displayed to admins. */
const Profiles=(()=>{
 const utf8=new TextEncoder();
 const hex=data=>Array.from(new Uint8Array(data),x=>x.toString(16).padStart(2,'0')).join('');
 function digits(v){return v.replace(/[০-৯]/g,d=>String(d.charCodeAt(0)-0x9e6))}
 function canonical(number){
   const raw=digits(number).replace(/[\s()-]/g,'');
   const match=/^(?:\+?880|0)?(1[3-9]\d{8})$/.exec(raw);
   return match?'+880'+match[1]:''
 }
 async function credentials(number,password){
   const phone=canonical(number);
   if(!phone)throw Error('invalidNumber');
   if(password.trim().length<8||password.length>128)throw Error('invalidPassword');
   const salt=utf8.encode('NeonRush:v7:'+phone);
   const alias=hex(await crypto.subtle.digest('SHA-256',salt));
   const material=await crypto.subtle.importKey('raw',utf8.encode(password),'PBKDF2',false,['deriveBits']);
   const proof=hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',iterations:600000,salt},material,256));
   return {alias,proof}
 }
 async function api(action,fields={}){
   let res,json;
   try{
     res=await fetch('/api/account',{method:'POST',credentials:'same-origin',redirect:'error',
       keepalive:action==='logout',headers:{'Content-Type':'application/json','X-Neon':'1'},cache:'no-store',
       signal:AbortSignal.timeout(18000),body:JSON.stringify({action,...fields})});
     json=await res.json()
   }catch{throw Error('network')}
   if(!res.ok)throw Error(json.error||'failed');
   return json
 }
 function available(){return !!globalThis.crypto?.subtle}
 return Object.freeze({api,available,canonical,digits,credentials})
})();
