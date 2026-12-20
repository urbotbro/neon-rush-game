const desk=$('desk');
let queueVersion=0,answering=false,queueMode='open';
const topics={account:'অ্যাকাউন্ট',game:'স্পিন ও ব্যালেন্স',points:'পয়েন্ট',other:'অন্যান্য'};
function helpItem(r){
 const card=document.createElement('article');
 card.className='helpItem';
 card.innerHTML=`<div class="line"><b>${topics[r.topic]}</b><small>প্রশ্ন #${bn(r.seq)}</small></div>
   <small>প্লেয়ার #${r.profile} · ${stamp(r.stamp)}</small>
   <p class="question" dir="auto"></p>`;
 card.querySelector('.question').textContent=r.message;
 if(r.reply){
   const reply=document.createElement('div');
   reply.className='response';reply.innerHTML=`<small>উত্তর · ${stamp(r.answered)}</small><p dir="auto"></p>`;
   reply.querySelector('p').textContent=r.reply;card.append(reply)
 }else{
   const form=document.createElement('form');
   form.innerHTML=`<textarea rows="3" maxlength="400" required minlength="2" dir="auto" placeholder="উত্তর লিখুন" aria-label="প্রশ্ন ${bn(r.seq)} এর উত্তর"></textarea>
     <p role="alert"></p><button type="submit" class="good">উত্তর পাঠান</button>`;
   form.onsubmit=async e=>{
     e.preventDefault();if(answering)return;
     const message=form.querySelector('textarea').value.trim(),err=form.querySelector('[role=alert]');
     if(message.length<2){err.textContent='কমপক্ষে ২ অক্ষরের উত্তর লিখুন।';return}
     answering=true;err.textContent='';
     desk.querySelectorAll('button,textarea').forEach(el=>el.disabled=true);
     try{
       await api('replyHelp',{seq:String(r.seq),message});
       if(!desk.open)return;
       card.remove();
       if(!$('questions').children.length&&$('deskMore').hidden)$('questions').textContent='সব প্রশ্নের উত্তর দেওয়া হয়েছে।';
       $('deskError').textContent='উত্তর পাঠানো হয়েছে।';reload()
     }catch(e){
       err.textContent=e.message==='alreadyAnswered'?'এই প্রশ্নের উত্তর আগেই দেওয়া হয়েছে।':explain(e)
     }finally{
       answering=false;desk.querySelectorAll('button,textarea').forEach(el=>el.disabled=false)
     }
   };
   card.append(form)
 }
 return card
}
async function loadQueue(mode,before=''){
 if(answering)return;
 const version=++queueVersion;
 queueMode=mode;
 $('inbox').setAttribute('aria-pressed',String(mode==='open'));
 $('completed').setAttribute('aria-pressed',String(mode==='answered'));
 if(!before)$('questions').textContent='তথ্য আসছে…';
 $('deskError').textContent='';$('deskMore').hidden=true;
 try{
   const data=await api('helpQueue',{mode,before});
   if(version!==queueVersion||!desk.open)return;
   if(!before)$('questions').replaceChildren();
   for(const item of data.rows)$('questions').append(helpItem(item));
   if(!$('questions').children.length)$('questions').textContent=mode==='open'?'কোনো প্রশ্নের উত্তর বাকি নেই।':'এখনও কোনো উত্তর দেওয়া হয়নি।';
   $('deskMore').hidden=!data.more;
   if(data.more){
     $('deskMore').textContent='আরও দেখুন';
     $('deskMore').onclick=()=>loadQueue(mode,String(data.rows.at(-1).seq))
   }
 }catch(e){
   if(version!==queueVersion||!desk.open)return;
   if(!before)$('questions').replaceChildren();
   $('deskError').textContent=explain(e);
   $('deskMore').hidden=false;$('deskMore').textContent='আবার চেষ্টা করুন';
   $('deskMore').onclick=()=>loadQueue(mode,before)
 }
}
$('supportButton').onclick=()=>{desk.showModal();loadQueue('open')};
$('deskClose').onclick=()=>desk.close();
$('inbox').onclick=()=>{if(queueMode!=='open')loadQueue('open')};
$('completed').onclick=()=>{if(queueMode!=='answered')loadQueue('answered')};
desk.addEventListener('cancel',e=>{if(answering)e.preventDefault()});
desk.onclose=()=>{++queueVersion;$('questions').replaceChildren();$('deskError').textContent=''};
