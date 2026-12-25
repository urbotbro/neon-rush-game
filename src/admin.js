'use strict';
const $=id=>document.getElementById(id);
const paths={
 chat:'<path d="M4 4h16q2 0 2 2v10q0 2-2 2H9l-6 4V6q0-2 1-2ZM8 9h9m-9 4h5"/>',
 game:'<path d="M8 6h8q3 0 4 4l2 7q0 5-6-1H8q-6 6-6 1l2-7q1-4 4-4ZM6 11h4M8 9v4M15 12h.1M18 10h.1"/>',
 chart:'<path d="M3 3v18h18M8 16v-4m5 4V4m5 12V8"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-13 5h3m3 0h2"/>',
 edit:'<path d="M4 16 17 3q1-1 2 0l2 2q1 1 0 2L8 20l-5 1ZM14 6l4 4"/>',
 trophy:'<path d="M6 3h12v5q0 8-6 8T6 8ZM6 5H2q0 7 5 7m11-7h4q0 7-5 7M12 16v5m-4 0h8"/>',
 all:'<circle cx="9" cy="8" r="4"/><path d="M2 21v-2a7 6 0 0 1 14 0v2M16 4a4 4 0 0 1 0 8m3 2q4 2 3 7"/>',
 today:'<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0m3-14v7m-3.5-3.5h7"/>',
 active:'<path d="M2 12h5l3-9 4 18 3-9h5"/>',blocked:'<circle cx="12" cy="12" r="9"/><path d="m6 6 12 12"/>',
 refresh:'<path d="M20 9a8.5 8.5 0 1 0-.5 8M20 4v5h-5"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',
 find:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>'};
const icon=k=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${paths[k]}</svg>`;
const groups={all:'মোট প্লেয়ার',today:'আজ নিবন্ধিত',active:'সক্রিয়',blocked:'ব্লক করা'};
const events={login:'লগইন',register:'রেজিস্ট্রেশন ও প্রথম লগইন',logout:'লগআউট',reset:'পাসওয়ার্ড রিসেট',otp:'Authenticator যুক্ত করা হয়েছে',otpOff:'Authenticator সরানো হয়েছে',recovery:'নতুন রিকভারি কোড',endOthers:'অন্য সেশন বন্ধ',block:'ব্লক করা হয়েছে',unblock:'ব্লক খুলে দেওয়া হয়েছে'};
const zone='Asia/Dhaka',date=new Intl.DateTimeFormat('bn-BD',{day:'numeric',month:'short',year:'numeric',timeZone:zone}),clock=new Intl.DateTimeFormat('bn-BD',{hour:'numeric',minute:'2-digit',timeZone:zone});
const bn=n=>BigInt(n).toLocaleString('bn-BD');
const periods={today:'আজকের',week:'গত ৭ দিনের',all:'সব সময়ের'};
const schedule=$('windowDialog');
let period='today',people=new Map(),promotion=null,clockDelta=0,windowBusy=false;
let filter='all',offset=0,seq=0,timer,search='',selected='',saving=false;
async function api(action,body={}){
 const reply=await fetch('/api/account',{method:'POST',cache:'no-store',redirect:'error',signal:AbortSignal.timeout(15000),headers:{'Content-Type':'application/json','X-Neon':'1'},body:JSON.stringify({action,...body})});
 const value=await reply.json();
 if(reply.status===403){location.replace('/admin');throw Error('forbidden')}
 if(!reply.ok)throw Error(value.error);
 return value
}
function explain(e){
 if(['private','forbidden'].includes(e.message))return 'শুধু সাইটের মালিক এই তথ্য দেখতে পারবেন।';
 if(e.message==='windowChanged')return 'অন্য ট্যাবে সময় বদলেছে। প্যানেল বন্ধ করে নতুন সময় দেখে আবার চেষ্টা করুন।';
 if(e.message==='invalid')return 'তথ্য ঠিক আছে কি না দেখে আবার চেষ্টা করুন।';
 if(e.message==='changed')return 'প্রোফাইল বদলেছে। রিফ্রেশ করে আবার চেষ্টা করুন।';
 return 'তথ্য পাওয়া যায়নি। কিছুক্ষণ পর আবার চেষ্টা করুন।'
}
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
$('cards').innerHTML=Object.entries(groups).map(([key,name])=>`<button type="button" data-filter="${key}" aria-pressed="${key==='all'}"><span class="label">${name}<i>${icon(key)}</i></span><b id="count_${key}">…</b></button>`).join('');
const stamp=n=>date.format(n)+' · '+clock.format(n);
const taka=n=>'৳'+bn(n);
function player(p){
 if(!/^\d{6,8}$/.test(p.id))return '';
 const [style,status]=p.blocked?['locked','ব্লক করা']:p.active?['online','সক্রিয়']:['','অফলাইন'];
 const number=(label,n,color='')=>`<div class="${color}"><span class="mobile">${label}</span><b>${bn(n)}</b></div>`;
 return `<div class="row item"><strong>#${p.id}</strong>
 <span class="status ${style}">${status}</span>
 <div class="amount"><span class="mobile">ব্যালেন্স</span><b>${taka(p.balance)}</b></div>
 ${number('স্পিন',p.spins)}${number('জয়',p.wins,'win')}${number('হার',p.losses,'loss')}${number('জ্যাকপট',p.jackpots,'jackpot')}
 <div><span class="mobile">শেষ লগইন</span><time>${date.format(p.last_login)}</time> <small>${clock.format(p.last_login)}</small></div>
 <div class="line ops"><button data-player="${p.id}" data-action="history">ইতিহাস</button>
 <button data-player="${p.id}" data-action="${p.blocked?'unblock':'block'}" class="${p.blocked?'good':'danger'}">${p.blocked?'আনব্লক':'ব্লক'}</button></div></div>`
}
function report(a){
 for(const key of ['players','spins','wins','losses','jackpots','rounds'])$('game-'+key).textContent=bn(a[key]);
 $('game-best').textContent=a.rounds?taka(a.best):'—';
 const percent=n=>a.spins?100*n/a.spins:0;
 $('rate').textContent=a.spins?percent(a.wins).toLocaleString('bn-BD',{maximumFractionDigits:1})+'%':'—';
 $('ring').style.setProperty('--yes',percent(a.wins)+'%');
 $('ring').style.setProperty('--changed',percent(a.wins+a.losses)+'%');
 const flat=a.spins-a.wins-a.losses;
 $('neutral').hidden=!flat;
 $('neutral').textContent=flat?bn(flat)+'টি স্পিনে ব্যালেন্স বদলায়নি।':'';
 $('scope').textContent=periods[period]+' ফলাফল · বর্তমান ব্যালেন্স'
}
function resetReport(){
 document.querySelectorAll('#cards b,#gameStats b').forEach(el=>el.textContent='…');
 $('ring').style.removeProperty('--yes');$('ring').style.removeProperty('--changed');
 $('neutral').hidden=true;$('clock').textContent='';$('scope').textContent='';
 $('rows').replaceChildren();$('pages').hidden=true;people.clear();
 $('pendingHelp').hidden=true;$('pendingHelp').textContent='';
 $('editWindow').disabled=true;promotion=null;
 for(const id of ['startsText','endsText','state'])$(id).textContent='…';
 $('state').className='status'
}
function empty(msg,tip){return `<div class="empty"><i>${icon('all')}</i><h3>${msg}</h3><p>${tip}</p></div>`}
async function reload(){
 const token=++seq;
 $('refresh').disabled=true;
 $('heading').textContent=filter==='all'?'সব প্লেয়ার':groups[filter]+' প্লেয়ার';
 document.querySelectorAll('[data-period]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.period===period)));
 document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.filter===filter));
 try{
   const data=await api('overview',{filter,search,period,offset:String(offset)});
   if(token!==seq)return;
   if(!data.rows.length&&offset){offset=0;return reload()}
   $('error').textContent='';
   for(const k of Object.keys(groups))$('count_'+k).textContent=bn(data.stats[k==='all'?'total':k]);
   report(data.activity);
   $('pendingHelp').hidden=!data.pending;
   $('pendingHelp').textContent=bn(data.pending);
   people=new Map(data.rows.map(p=>[p.id,p]));
   updateWindow(data);
   $('clock').textContent=clock.format(data.now);
   $('rows').innerHTML=data.rows.map(player).join('')||(data.stats.total?empty('কোনো প্লেয়ার পাওয়া যায়নি','আইডি বা ফিল্টার বদলে দেখুন।'):empty('এখনও কেউ রেজিস্টার করেননি','সাইটে প্রথম রেজিস্ট্রেশন হলে এখানে প্লেয়ার আইডি দেখা যাবে।'));
   $('pages').hidden=!offset&&!data.more;
   $('page').textContent=bn(offset+1)+' – '+bn(offset+data.rows.length);
   $('prev').disabled=!offset;$('next').disabled=!data.more
 }catch(e){if(token===seq){$('error').textContent=explain(e);resetReport()}}
 finally{if(token===seq)$('refresh').disabled=false}
}
$('query').oninput=e=>{
 search=e.target.value.replace(/[০-৯]/g,x=>String(x.charCodeAt(0)-0x9e6)).replace(/\D/g,'').slice(0,8);
 e.target.value=search;offset=0;seq++;clearTimeout(timer);timer=setTimeout(reload,220)
};
$('cards').onclick=e=>{
 const btn=e.target.closest('[data-filter]');if(!btn)return;
 filter=btn.dataset.filter;offset=0;reload()
};
$('periods').onclick=e=>{
 const btn=e.target.closest('[data-period]');if(!btn||btn.dataset.period===period)return;
 period=btn.dataset.period;clearTimeout(timer);reload()
};
$('prev').onclick=()=>{offset=Math.max(0,offset-10);reload()};
$('next').onclick=()=>{offset+=10;reload()};
$('refresh').onclick=reload;
const popup=$('popup');
$('close').onclick=()=>popup.close();
popup.addEventListener('cancel',e=>{if(saving)e.preventDefault()});
popup.onclose=()=>{selected='';$('playerInfo').replaceChildren();$('detail').replaceChildren()};
let detailVersion=0;
function pickLog(id,game){
 const token=++detailVersion;
 $('detail').replaceChildren();$('alert').textContent='';
 $('gameTab').setAttribute('aria-pressed',String(game));
 $('accountTab').setAttribute('aria-pressed',String(!game));
 selected=id+(game?':game':':history');
 if(game)loadGames(id,'',token);else loadEvents(id,'',token)
}
async function loadGames(id,before,token){
 const previous=$('more');if(previous)previous.disabled=true;
 try{
   const data=await api('playerGames',{id,before});
   if(!popup.open||selected!==id+':game'||token!==detailVersion||!people.has(id))return;
   $('alert').textContent='';previous?.remove();
   const last=data.rows[0];
   if(!last){$('detail').innerHTML='<p>এখনও কোনো স্পিন হয়নি।</p>';return}
   if(!before)$('detail').innerHTML=`<div class="totals"><span>মোট স্পিন <b>${bn(last.turn)}</b></span><span>ব্যালেন্স <b>${taka(last.amount?last.score:people.get(id).balance)}</b></span><span>সেরা <b>${taka(last.best)}</b></span></div>`;
   const names={seven:'৭৭৭',diamond:'তিনটি ডায়মন্ড',triple:'তিনটি মিল',pair:'জোড়া',miss:'মেলেনি',multiplier: 'গুণক'};
   $('detail').insertAdjacentHTML('beforeend',data.rows.map(r=>`<div class="event gameEvent"><div>${r.jackpot?'জ্যাকপট ৳'+bn(r.jackpot)+' · ':''}${r.factor?bn(r.factor)+'× · মোট ফেরত ৳'+bn(r.amount*r.factor):r.reward==='double'?'ব্যালেন্স বোনাস':names[r.kind]} · ${r.amount?'স্পিন ৳'+bn(r.amount):'রাউন্ড '+bn(Math.ceil(r.turn/10))}
   <small>${date.format(r.stamp)} · ${clock.format(r.stamp)}</small></div><div><strong class="${r.change<0?'negative':r.change>0?'positive':''}">${r.change>0?'+':r.change<0?'−':''}${r.amount?'৳':''}${bn(r.change<0?-BigInt(r.change):r.change)}</strong>
   <small>${r.amount?'ব্যালেন্স ৳':'স্কোর '}${bn(r.score)}</small></div></div>`).join(''));
   if(data.more){
     $('detail').insertAdjacentHTML('beforeend','<button id="more">আগের স্পিন</button>');
     $('more').onclick=()=>loadGames(id,String(data.rows.at(-1).turn),token)
   }
 }catch(e){if(token===detailVersion&&selected===id+':game')$('alert').textContent=explain(e);if(previous)previous.disabled=false}
}
async function loadEvents(id,before,token){
 const previous=$('more');if(previous)previous.disabled=true;
 try{
   const data=await api('history',{id,before});
   if(!popup.open||selected!==id+':history'||token!==detailVersion)return;
   $('alert').textContent='';previous?.remove();
   const eventsHtml=data.events.map(ev=>`<div class="event">${events[ev.action]||'অন্যান্য'}<small>${date.format(ev.stamp)} · ${clock.format(ev.stamp)}</small></div>`).join('');
   $('detail').insertAdjacentHTML('beforeend',eventsHtml||'<p>কোনো তথ্য নেই।</p>');
   if(data.more){
     $('detail').insertAdjacentHTML('beforeend','<button id="more">আগের তথ্য</button>');
     $('more').onclick=()=>loadEvents(id,String(data.events.at(-1).seq),token)
   }
 }catch(e){if(selected===id+':history')$('alert').textContent=explain(e);if(previous)previous.disabled=false}
}
$('rows').onclick=e=>{
 const b=e.target.closest('button[data-player]');if(!b)return;
 const {player:id,action}=b.dataset;
 const p=people.get(id);if(!p)return;
 $('playerInfo').hidden=action!=='history';
 $('playerInfo').innerHTML=`<small>রেজিস্ট্রেশন · ${stamp(p.created)}<br>শেষ লগইন · ${stamp(p.last_login)}</small>
 <div class="totals"><span>${periods[period]} ফলাফল</span><span>জয় <b>${bn(p.wins)}</b></span><span>হার <b>${bn(p.losses)}</b></span><span>জ্যাকপট <b>${bn(p.jackpots)}</b></span></div>`;
 selected=id+':'+action;
 $('title').textContent='#'+id+' · '+(action==='history'?'ইতিহাস':b.textContent);
 $('detail').replaceChildren();$('alert').textContent='';popup.showModal();
 $('detailNav').hidden=action!=='history';
 if(action==='history'){
   $('accountTab').onclick=()=>pickLog(id,false);$('gameTab').onclick=()=>pickLog(id,true);
   pickLog(id,true);return
 }
 const block=action==='block';
 $('detail').innerHTML=`<p>${block?'এই প্রোফাইলের চালু সেশনগুলো বন্ধ হবে। আনব্লক না করা পর্যন্ত লগইন করা যাবে না।':'এই প্রোফাইল দিয়ে আবার লগইন করা যাবে।'}</p>
 <div class="line ops"><button id="cancel">বাতিল</button><button class="${block?'danger':'good'}" id="confirm">${block?'ব্লক করুন':'আনব্লক করুন'}</button></div>`;
 $('cancel').onclick=()=>popup.close();
 $('confirm').onclick=async()=>{
   if(saving)return;saving=true;
   popup.querySelectorAll('button').forEach(x=>x.disabled=true);
   try{await api(action,{id});popup.close();toast(block?'প্লেয়ার ব্লক করা হয়েছে।':'প্লেয়ার আনব্লক করা হয়েছে।');reload()}
   catch(e){$('alert').textContent=explain(e)}
   finally{saving=false;popup.querySelectorAll('button').forEach(x=>x.disabled=false)}
 }
};

let toastTimer,editRevision=0,conflict=false;
function toast(msg){
 clearTimeout(toastTimer);
 $('toast').textContent=msg;$('toast').hidden=false;
 toastTimer=setTimeout(()=>{$('toast').hidden=true},3200)
}
function phase(starts,ends){
 const now=Date.now()+clockDelta;
 if(starts>now)return 'upcoming';
 if(ends&&ends<=now)return 'locked';
 return 'online'
}
function updateState(){
 if(!promotion)return;
 const mode=phase(promotion.starts,promotion.ends);
 $('state').className='status '+mode;
 $('state').textContent={upcoming:'নির্ধারিত',locked:'শেষ',online:'চলছে'}[mode]
}
function updateWindow(data){
 promotion=data.promotion;clockDelta=data.now-Date.now();
 $('startsText').textContent=promotion.starts?stamp(promotion.starts):'শুরুর সীমা নেই';
 $('endsText').textContent=promotion.ends?stamp(promotion.ends):'শেষের সীমা নেই';
 $('editWindow').disabled=false;
 updateState()
}
// datetime-local has no timezone. Always interpret the displayed time in Dhaka.
const toField=ms=>ms?new Date(ms+6*3600_000).toISOString().slice(0,16):'';
function readTime(id){
 const field=$(id);
 if(!field.validity.valid)return NaN;
 if(!field.value)return 0;
 const n=Date.parse(field.value+':00+06:00');
 return Number.isFinite(n)&&toField(n)===field.value?n:NaN
}
function previewWindow(){
 const starts=readTime('starts'),ends=readTime('ends');
 const issue=!Number.isFinite(starts+ends)?'তারিখ ও সময় সম্পূর্ণ লিখুন। সাল ২০০০ থেকে ২০৯৯ পর্যন্ত দেওয়া যাবে।':
   ends&&ends<=starts?'শেষের সময় শুরুর সময়ের পরে হতে হবে।':'';
 if(!conflict)$('windowError').textContent=issue;
 $('windowPreview').hidden=!!issue;
 $('saveWindow').disabled=windowBusy||!!issue||conflict;
 if(issue)return null;
 const mode=phase(starts,ends);
 $('windowPreview').textContent=mode==='locked'?'শেষের সময় পেরিয়ে গেছে। সেভ করলে এখনই স্পিন বন্ধ হবে।':
   mode==='upcoming'?'স্পিন বন্ধ থাকবে। শুরু হবে '+stamp(starts)+'।':
   ends?'প্রোমো এখন চলবে। শেষ হবে '+stamp(ends)+'।':'প্রোমো চালু থাকবে। শেষের সময় নির্ধারিত নেই।';
 return {starts,ends}
}
$('editWindow').onclick=()=>{
 if(!promotion||windowBusy)return;
 conflict=false;
 editRevision=promotion.revision;
 $('starts').value=toField(promotion.starts);
 $('ends').value=toField(promotion.ends);
 previewWindow();schedule.showModal()
};
$('windowForm').oninput=previewWindow;
$('clearWindow').onclick=()=>{$('starts').value='';$('ends').value='';previewWindow()};
$('cancelWindow').onclick=$('closeWindow').onclick=()=>{if(!windowBusy)schedule.close()};
schedule.addEventListener('cancel',e=>{if(windowBusy)e.preventDefault()});
$('windowForm').onsubmit=async e=>{
 e.preventDefault();
 if(windowBusy||conflict)return;
 const values=previewWindow();
 if(!values)return;
 windowBusy=true;
 ++seq;clearTimeout(timer);
 schedule.querySelectorAll('input,button').forEach(b=>b.disabled=true);
 try{
   const data=await api('setPromotion',{starts:String(values.starts),ends:String(values.ends),revision:String(editRevision)});
   updateWindow(data);schedule.close();
   toast(values.starts||values.ends?'প্রোমোর সময় সেভ হয়েছে।':'প্রোমোর সময়সীমা সরানো হয়েছে।')
 }catch(e){
   conflict=e.message==='windowChanged';
   $('windowError').textContent=explain(e)
 }finally{
   windowBusy=false;
   schedule.querySelectorAll('input,button').forEach(b=>b.disabled=false);
   $('saveWindow').disabled=conflict;
   if(!document.hidden)reload()
 }
};
function autoReload(){
 if(!document.hidden&&!windowBusy&&!popup.open&&!schedule.open&&!$('desk').open&&!$('refresh').disabled)reload()
}
reload();
setInterval(autoReload,30000);
setInterval(()=>{if(!document.hidden)updateState()},1000);
document.addEventListener('visibilitychange',autoReload);
window.addEventListener('pagehide',()=>{
 ++seq;clearTimeout(timer);popup.close();$('desk').close();$('questions').replaceChildren();schedule.close();selected='';$('detail').replaceChildren();
 $('playerInfo').replaceChildren();$('query').value='';search='';offset=0;resetReport();
 $('starts').value='';$('ends').value='';$('toast').hidden=true;
});
window.addEventListener('pageshow',event=>{if(event.persisted)reload()});

$('exitDesk').onclick=async()=>{
 try{await api('closeOwner');location.replace('/admin')}
 catch{alert('লগআউট হয়নি। আবার চেষ্টা করুন।')}
};
window.addEventListener('pagehide',()=>{document.body.hidden=true});
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});

// Same-browser simulation, outside the account system. Never display arbitrary
// strings, accept real references or issue any account or payment operation.
;(() => {
 const list=$('sampleQueue'),hint=$('sampleEmpty');
 const rows=new Map();
 let bus;
 try{bus=new BroadcastChannel('neon-rush.local-examples.v1')}
 catch{hint.textContent='এই ব্রাউজারে দুই ট্যাব যুক্ত করা যাচ্ছে না।';return}
 function remove(ref){
   rows.get(ref)?.remove();
   rows.delete(ref);
   hint.hidden=rows.size!==0;
 }
 bus.onmessage=({data})=>{
   if(data?.task==='remove'){remove(data.ref);return}
   if(data?.task!=='sample'||typeof data.ref!=='string'||rows.size>=20)return;
   const {ref,units}=data;
   const match=/^TEST-([DW])-([BN])-[A-F0-9]{8}$/.exec(ref);
   if(!match||rows.has(ref)||!Number.isInteger(units)||units<100||units>25000)return;
   const article=document.createElement('article');
   const info=document.createElement('div'),code=document.createElement('code');
   const kind=match[1]==='D'?'Deposit':'Withdraw';
   const service=match[2]==='B'?'bKash':'Nagad';
   info.textContent=kind+' · '+service+' · ৳'+bn(units)+' · নমুনা';
   code.textContent=ref;
   info.append(code);
   const controls=document.createElement('div');
   controls.className='line';
   for(const [choice,caption,color] of [['no','Reject','danger'],['yes','Approve','good']]){
     const button=document.createElement('button');
     button.type='button';button.textContent=caption;button.className=color;
     button.onclick=()=>{
       if(rows.get(ref)!==article)return;
       bus.postMessage({task:'review',ref,units,choice});
       remove(ref);
       toast(choice==='yes'?'নমুনা অনুমোদিত। কোনো টাকা লেনদেন হয়নি।':'নমুনা বাতিল হয়েছে।');
     };
     controls.append(button);
   }
   article.append(info,controls);
   rows.set(ref,article);list.append(article);hint.hidden=true;
 };
 bus.postMessage({task:'ready'});
 window.addEventListener('pagehide',()=>{bus.close();list.replaceChildren();rows.clear()});
})();
