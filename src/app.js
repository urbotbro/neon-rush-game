const icons={
 chevron:'<path d="m6 9 6 6 6-6" stroke-width="2.5"/>',
 auto:'<path d="M3.7 10a8.4 8.4 0 0 1 14.5-4L21 9m0-5v5h-5M20.3 14a8.4 8.4 0 0 1-14.5 4L3 15m0 5v-5h5"/><path d="m10 9 5 3-5 3z" fill="currentColor" stroke="none"/>',
 square:'<rect x="5" y="5" width="14" height="14" rx="3" fill="currentColor" stroke="none"/>',
 refreshKey:'<path d="M20 9a8.5 8.5 0 1 0-.5 8M20 4v5h-5"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01" stroke-width="2.5"/>',
 person:'<circle cx="12" cy="7.3" r="4.2"/><path d="M4 21v-1a8 6 0 0 1 16 0v1"/>',
 eye:'<path d="M2 12Q12 -3 22 12Q12 27 2 12Z"/><circle cx="12" cy="12" r="3"/>',
 hiddenEye:'<path d="M3 3l18 18M8 6Q16 2 22 12L19 16M16 18Q8 22 2 12L5 8"/>',
 shield:'<path d="M12 2l8 3v6c0 5-3.5 8-8 11-4.5-3-8-6-8-11V5z"/><path d="M8.5 11.5l2.4 2.5 4.8-5"/>',
 device:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/>',
 summary:'<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M7 16v-4m5 4V7m5 9v-6"/>',
 lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',
 wallet:'<path d="M20 9H5a2 2 0 0 1-.5-4L18 2v7M3 7v12a2 2 0 0 0 2 2h15V9m0 4h-4a2 2 0 0 0 0 4h4"/>',
 volume:'<path d="M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14"/>',
 muted:'<path d="M3 9h4l5-4v14l-5-4H3zM16 9l6 6M16 15l6-6"/>',
 sliders:'<path d="M3 7h3m5 0h10M3 17h10m5 0h3"/><circle cx="8.5" cy="7" r="2.5"/><circle cx="15.5" cy="17" r="2.5"/>',
 expand:'<path d="M8 3H3v5m13-5h5v5M8 21H3v-5m18 0v5h-5"/>',
 collapse:'<path d="M3 8h5V3m8 0v5h5M3 16h5v5m8 0v-5h5"/>',
 history:'<path d="M3 11a9 9 0 1 1 2.8 7.5M3 5v6h5M12 7v5l3.5 2"/>',
 spin:'<path d="M21 10A9.2 9.2 0 0 0 5.2 6L3 9M3 3v6h6M3 14a9.2 9.2 0 0 0 15.8 4l2.2-3m0 6v-6h-6"/>',
 close:'<path d="M6 6l12 12M6 18L18 6"/>'
};
const words={
 login:['Log in','লগইন'],registration:['Register','রেজিস্টার'],logout:['Log out','লগআউট'],
 profile:['My profile','আমার প্রোফাইল'],account:['Player profile','প্লেয়ার প্রোফাইল'],join:['Create profile','প্রোফাইল তৈরি করুন'],
 local:['Use a made-up test number and a new password. No SMS is sent. Keep both for later.','কাল্পনিক টেস্ট নম্বর ও আলাদা গেম পাসওয়ার্ড দিন। এসএমএস যাবে না। পরের লগইনের জন্য দুটোই সংরক্ষণ করুন।'],
 randomNumber:['Suggest a test number','নম্বর তৈরি করুন'],
 welcomeTitle:['Start playing','খেলা শুরু করুন'],
 siteSignIn:['Open the game','গেম খুলুন'],
 siteSignOut:['Sign out of this site','এই সাইট থেকে সাইন আউট করুন'],
 guestHint:['Use a test number and game password.','টেস্ট নম্বর ও গেম পাসওয়ার্ড ব্যবহার করুন।'],
 promoText:['Each round has 10 preset results. The 8 wins include 3 jackpots. Virtual credits have no cash value.','প্রতি রাউন্ডে ১০টি ফল আগে থেকেই ঠিক করা থাকে। ৮টি জয়ের মধ্যে ৩টি জ্যাকপট। ভার্চুয়াল টাকা নগদে তোলা যায় না।'],
 localLogin:['Log in with your test number and game password. New here? Select Register.','টেস্ট নম্বর আর গেম পাসওয়ার্ড দিয়ে লগইন করুন। নতুন হলে রেজিস্টার চাপুন।'],
 playerId:['Player ID','প্লেয়ার আইডি'],mobile:['Test number','টেস্ট নম্বর'],pw:['Game password','গেমের পাসওয়ার্ড'],
 pwHint:['At least 8 characters','অন্তত ৮টি অক্ষর'],show:['Show password','পাসওয়ার্ড দেখুন'],hide:['Hide password','পাসওয়ার্ড লুকান'],
 invalidNumber:['Use a test number in the format 17XXXXXXXX.','মোবাইল নম্বরের ফরম্যাটে একটি টেস্ট নম্বর লিখুন। যেমন 17XXXXXXXX।'],
 invalidPassword:['Choose a password of at least 8 characters.','অন্তত ৮ অক্ষরের পাসওয়ার্ড দিন।'],
 unavailable:['Account service unavailable.','আপাতত অ্যাকাউন্ট সার্ভিস চালু নেই।'],
 duplicate:['That number is already in use here. Try logging in or choose another number.','এই নম্বরে একটি প্রোফাইল আছে। লগইন করুন বা অন্য নম্বর দিন।'],
 damaged:['The saved profile could not be opened. Try another profile.','সেভ করা প্রোফাইল খোলা যায়নি। অন্য প্রোফাইল দিয়ে চেষ্টা করুন।'],
 incorrect:['Check your test number and password.','টেস্ট নম্বর বা পাসওয়ার্ড মেলেনি।'],
 failed:['Could not finish. Try again.','কাজটি শেষ হয়নি। আবার চেষ্টা করুন।'],
 private:['Please reopen the game.','গেমটি আবার খুলুন।'],
 network:['Check your connection and reopen the game.','ইন্টারনেট সংযোগ দেখে গেমটি আবার খুলুন।'],
 blocked:['This profile has been blocked.','এই প্রোফাইলটি ব্লক করা হয়েছে।'],
 expired:['Sign in again to continue.','আবার লগইন করুন।'],
 changed:['The profile changed. Open it again.','প্রোফাইল বদলেছে। আবার খুলুন।'],
 slow:['Too many tries. Wait one minute.','অনেকবার চেষ্টা হয়েছে। এক মিনিট অপেক্ষা করুন।'],
 badCode:['Invalid or expired code. Try a new code.','কোড ভুল অথবা মেয়াদ শেষ। নতুন কোড দিন।'],
 forgot:['Forgot password?','পাসওয়ার্ড ভুলে গেছেন?'],
 reset:['Reset password','পাসওয়ার্ড রিসেট'],newPass:['New game password','নতুন গেম পাসওয়ার্ড'],
 recovery:['Recovery code','রিকভারি কোড'],safe:['Save this one-time code privately. It resets your password and will only be shown once.','এই কোডটি ব্যক্তিগতভাবে সংরক্ষণ করুন। পাসওয়ার্ড রিসেটে একবার ব্যবহার করা যাবে। পরে এটি আর দেখানো হবে না।'],
 updated:['Password changed. Sign in again. The previous recovery code has expired.','পাসওয়ার্ড বদলেছে। আবার লগইন করুন। আগের রিকভারি কোডের মেয়াদ শেষ হয়েছে।'],
 saved:['I saved it','সংরক্ষণ করেছি'],copy:['Copy','কপি'],copied:['Copied','কপি হয়েছে'],
 code:['Recovery code','রিকভারি কোড'],
 resetHelp:['Enter the recovery code you saved. Previously linked authenticator codes also work for resets.','সংরক্ষণ করা রিকভারি কোড দিন। আগে Authenticator যুক্ত করে থাকলে রিসেটের জন্য সেই কোডও চলবে।'],
 rotate:['Get a new recovery code','নতুন রিকভারি কোড নিন'],
 currentPass:['Current game password','বর্তমান গেম পাসওয়ার্ড'],
 rotateHelp:['Confirm your number and password. Save the new code. Your old code will stop working.','নম্বর ও পাসওয়ার্ড দিয়ে নিশ্চিত করুন। আগের রিকভারি কোড বাতিল হবে। নতুন কোডটি সংরক্ষণ করুন।'],
 replaceDone:['New recovery code ready','নতুন রিকভারি কোড তৈরি হয়েছে'],
 detached:['Your old authenticator has been disconnected.','আগের Authenticator সংযোগ সরানো হয়েছে।'],
 wrongPass:['Check your number and game password.','নম্বর বা পাসওয়ার্ড মেলেনি।'],
 back:['Back','ফিরুন'],proceed:['Continue','এগিয়ে যান'],
 savedLogin:['You stay signed in on this browser until you log out.','লগআউট না করা পর্যন্ত এই ব্রাউজারে লগইন থাকবে।'],
 storage:['Could not remember this profile. Allow site storage and sign in again.','লগইন সেভ করা যায়নি। ব্রাউজারে সাইটের ডেটা রাখার অনুমতি দিয়ে আবার লগইন করুন।'],
 offlineLogout:['Signed out here. Server sign-out was not confirmed.','এখানে লগআউট হয়েছে। সার্ভারে লগআউট নিশ্চিত করা যায়নি।'],
 hideSecret:['Hide','লুকান'],showSecret:['Reveal','দেখুন'],
 progress:['Please wait…','একটু অপেক্ষা করুন…'],welcome:['Logged in','লগইন হয়েছে'],signedOut:['Logged out','লগআউট হয়েছে'],

 balance:['Balance','ব্যালেন্স'],spin:['Spin','স্পিন'],lastwin:['Best round balance','রাউন্ড শেষে সর্বোচ্চ ব্যালেন্স'],
 help:['Rules','নিয়ম'],history:['History','ইতিহাস'],summary:['My stats','সারাংশ'],
 note:['Virtual taka · No cash prizes','ভার্চুয়াল টাকা · নগদ পুরস্কার নেই'],
 close:['Close','বন্ধ করুন'],done:['Got it','বুঝেছি'],settings:['Settings','সেটিংস'],mute:['Mute sound','সাউন্ড বন্ধ করুন'],
 sound:['Turn on sound','সাউন্ড চালু করুন'],soundLabel:['Sound','সাউন্ড'],language:['Language','ভাষা'],
 expand:['Full screen','পূর্ণ স্ক্রিন'],collapse:['Exit full screen','পূর্ণ স্ক্রিন থেকে বের হন'],
 privacy:['Profiles are saved on this server. Use the same test number and password on other devices. Sign out on shared devices.','প্রোফাইল এই সার্ভারে সেভ হয়। অন্য ডিভাইসে একই টেস্ট নম্বর ও পাসওয়ার্ড ব্যবহার করুন। শেয়ার করা ডিভাইসে খেলার পর লগআউট করুন।'],

};
const $=id=>document.getElementById(id), all=q=>[...document.querySelectorAll(q)];
const key='arcade.neonrush.settings.v1';

const options={sound:true,bn:true};
let session=null,authPending=false;
const site=document.documentElement.dataset;
let guest=site.siteGuest==='1';
function siteAccess(anonymous){
 guest=anonymous;
 $('account').hidden=guest;
 $('siteLogin').hidden=!guest;
 if(guest)$('siteLogin').href=site.siteLogin||'/';
}
try{
 const prefs=JSON.parse(localStorage.getItem(key));
 for(const k of ['sound','bn'])if(typeof prefs?.[k]==='boolean')options[k]=prefs[k]
}catch{}
function persist(){
 try{localStorage.setItem(key,JSON.stringify(options))}catch{}
}
const t=k=>(Object.hasOwn(words,k)?words[k]:words.failed)[+options.bn];
const icon=k=>`<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${icons[k]}</svg>`;

/*SCORE*/
/*PLAYER*/
function labels(){
 document.documentElement.lang=options.bn?'bn':'en';
 $('lang').textContent=options.bn?'EN':'বাংলা';
 $('lang').lang=options.bn?'en':'bn';
 $('lang').title=$('lang').ariaLabel=options.bn?'English':'বাংলা';
 $('audio').dataset.icon=options.sound?'volume':'muted';
 $('audio').dataset.label=options.sound?'mute':'sound';
 $('expand').dataset.icon=$('expand').dataset.label=document.fullscreenElement?'collapse':'expand';
 all('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
 all('[data-t]').forEach(el=>el.textContent=t(el.dataset.t));
 all('[data-label]').forEach(el=>el.title=el.ariaLabel=t(el.dataset.label));
 siteAccess(guest);
 $('accountText').textContent=session?'#'+session.id:t('login');
 paintScore();
 $('account').title=session?t('profile'):t('login')+' / '+t('registration');

}
labels();
let audioContext;
function unlock(){
 if(!options.sound)return;
 try{audioContext??=new (window.AudioContext||window.webkitAudioContext)();if(audioContext.state==='suspended')audioContext.resume().catch(()=>{})}catch{}
}
function tone(f,duration,vol=.06,delay=0,end=f,type='sine'){
 if(!audioContext||!options.sound)return;
 const ac=audioContext,osc=ac.createOscillator(),g=ac.createGain(),t0=ac.currentTime+delay;
 osc.type=type;osc.frequency.setValueAtTime(f,t0);osc.frequency.exponentialRampToValueAtTime(end,t0+duration);
 g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(vol,t0+.008);g.gain.exponentialRampToValueAtTime(.0001,t0+duration);
 osc.connect(g);g.connect(ac.destination);osc.start(t0);osc.stop(t0+duration+.01)
}
$('audio').onclick=()=>{options.sound=!options.sound;unlock();if(!options.sound&&audioContext)audioContext.suspend().catch(()=>{});persist();labels();tone(660,.16)};
$('lang').onclick=()=>{options.bn=!options.bn;persist();labels()};
if(!document.fullscreenEnabled)$('expand').hidden=true;
$('expand').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('expand').hidden=true}};
document.addEventListener('fullscreenchange',labels);
const panel=$('panel'),body=$('content');
function openPanel(title,markup){
 stopAuto();
 clearTimeout(nextDayTimer);++dashVersion;$('dashBack').hidden=true;
 $('panelTitle').textContent=t(title);body.innerHTML=markup;
 if(!panel.open)panel.showModal();
 panel.scrollTop=0;$('close').focus({preventScroll:true});
}
let toastTimer;
function notice(message){
 const toast=$('profileMessage');toast.textContent=message;toast.hidden=false;
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.hidden=true,2600)
}

function finishAccount(text){
 labels();panel.close();notice(text)
}
function row(label,value){
 return `<div class="row"><span>${t(label)}</span><b>${value}</b></div>`
}
function details(rows){
 return '<div class="scoreDetails">'+rows.join('')+'</div>'
}
function message(title,markup){
 openPanel(title,markup+`<div class="actions"><button id="return" class="primary">${t('done')}</button></div>`);
 $('return').onclick=()=>panel.close()
}
const api=Profiles.api;
function welcomePanel(){
 openPanel('welcomeTitle',`<div class="welcomePanel">
  <p class="promoText">${t('promoText')}</p>
  <p class="small">${t('guestHint')}</p>
  <a id="startSignIn" class="primary" target="_top" rel="noopener">${t('siteSignIn')}</a>
  <button id="readRules" class="authLink">${icon('info')} ${t('help')}</button>
 </div>`);
 $('startSignIn').href=site.siteLogin||'/';
 $('readRules').onclick=showRules
}
function account(){
 if(restoring){ready.then(account);return}
 if(authPending||rolling)return;
 if(guest)return welcomePanel();
 if(!session){authPanel(false);return}
 openPanel('profile',details([row('playerId','#'+session.id),row('balance',balanceText())])+`
  <p class="small">${t(session.tag?'savedLogin':'storage')}</p>
  <button class="secureRow" id="dashLink">${icon('grid')}<span>${t('dashboard')}</span></button>
  <button class="secureRow" id="rotate">${icon('refreshKey')}<span>${t('rotate')}</span></button>
  <div class="actions"><button id="logout" class="action">${t('logout')}</button><button id="return" class="primary">${t('close')}</button></div>`);
 $('return').onclick=()=>panel.close();
 $('dashLink').onclick=()=>showDashboard();
 $('rotate').onclick=rotateForm;
 $('logout').onclick=signOut
}
function rotateForm(){
 if(!session)return account();
 openPanel('rotate',`<p class="small">${t('rotateHelp')}</p>
   <form id="playProfile" autocomplete="off">
   <label for="confirmNumber">${t('mobile')}<span class="sr"> +880</span></label>
   <div class="phoneField" dir="ltr"><span aria-hidden="true">+880</span>
     <input type="tel" id="confirmNumber" inputmode="numeric" autocomplete="off" placeholder="17XXXXXXXX" required></div>
   <label for="currentPass">${t('currentPass')}</label><input type="password" id="currentPass" maxlength="128" autocomplete="off" required>
   <p class="error" id="authError" role="alert"></p>
   <div class="actions"><button type="button" class="action" id="back">${t('back')}</button>
   <button class="primary">${t('proceed')}</button></div></form>`);
 $('back').onclick=account;
 $('playProfile').onsubmit=async event=>{
   event.preventDefault();if(!session||authPending)return;
   const active=session;
   lockPanel(true);
   try{
     const {proof}=await Profiles.credentials($('confirmNumber').value,$('currentPass').value);
     const result=await api('rotate',{ticket:active.ticket,proof});
     if(active!==session)return;
     lockPanel(false);showRecovery(result,false,true)
   }catch(e){
     if(active!==session)return;
     lockPanel(false);
     if(e.message==='expired'||e.message==='private'){await revoke(active,e.message);return}
     $('authError').textContent=t(e.message);
     $('currentPass').value=''
   }
 }
}
function codeCard(value){
 return `<div class="codeCard"><code id="secretCode" class="covered" dir="ltr">${value}</code><div class="secretActions"><button type="button" id="showCode">${t('showSecret')}</button><button type="button" id="copyCode">${t('copy')}</button></div></div>`
}
function bindCopy(code){
 $('showCode').onclick=()=>{
   const covered=$('secretCode').classList.toggle('covered');
   $('showCode').textContent=t(covered?'showSecret':'hideSecret')
 };
 $('copyCode').onclick=async event=>{
   try{await navigator.clipboard.writeText(code);event.currentTarget?.blur();if($('copyCode'))$('copyCode').textContent=t('copied')}
   catch{if($('secretCode')){$('secretCode').classList.remove('covered');$('showCode').textContent=t('hideSecret');getSelection().selectAllChildren($('secretCode'))}}
 }
}
function showRecovery(result,reset,rotated=false,number=''){
 labels();
 openPanel('recovery',`<p class="mint"><b>${rotated?t('replaceDone'):reset?t('updated'):t('welcome')+' · #'+result.id}</b></p>
  ${number?details([row('mobile',number)]):''}
  ${result.detached?'<p class="securityNote">'+t('detached')+'</p>':''}
  <p class="section small">${t('safe')}</p>${codeCard(result.recovery)}
  <div class="actions"><button id="saved" class="primary">${t('saved')}</button></div>`);
 bindCopy(result.recovery);
 $('saved').onclick=()=>reset?authPanel(false):rotated?account():panel.close()
}
// The host must authenticate the visitor before a saved player can be restored.
let scope='',generation=0,restoring=true;
let channel;
try{
 if(window.BroadcastChannel){
   channel=new window.BroadcastChannel('neon-rush-profiles');
   channel.onmessage=()=>{if(!restoring&&!authPending)syncProfile()}
 }
}catch{}
function signal(){try{channel?.postMessage('refresh')}catch{}}
async function remember({space,id,ticket}){
 ++generation;scope=space;
 play=null;loaded=false;pin=-1;
 const active={id,ticket,tag:null};session=active;
 try{active.tag=await BrowserProfile.save(scope,ticket);signal()}catch{}
 await loadScore(active)
}
async function signOut(){
 stopAuto();
 if(!session||authPending)return;
 const active=session;
 ++generation;session=null;lockPanel(true);
 const remote=api('logout',{ticket:active.ticket}).then(()=>true,e=>e.message==='expired');
 let local=true;
 try{await BrowserProfile.clear(scope,active.tag)}catch{local=false}
 signal();
 const ok=await remote;
 lockPanel(false);
 finishAccount(t(ok?'signedOut':local?'offlineLogout':'network'))
}
async function revoke(active,reason){
 if(active!==session)return;
 stopAuto();++generation;session=null;
 if(reason==='private'){scope='';siteAccess(true)}
 if(reason==='expired'){
   await BrowserProfile.clear(scope,active.tag).catch(()=>{});signal()
 }
 if(!session)finishAccount(t(reason))
}
async function ping(){
 const active=session;
 if(!active||authPending||document.hidden)return;
 try{const result=await api('ping',{ticket:active.ticket});if(active===session)updateWindow(result)}
 catch(e){if(['expired','private','blocked'].includes(e.message))await revoke(active,e.message)}
}
async function syncProfile(){
 if(authPending)return;
 const version=++generation;
 let stored;
 try{
   if(!scope){
     const viewer=await api('viewer');
     if(version!==generation)return;
     siteAccess(false);scope=viewer.space
   }
   try{stored=await BrowserProfile.read(scope)}
   catch{return ping()}
   if(version!==generation||authPending)return;
   if(!stored){
     if(session?.tag){session=null;finishAccount(t('signedOut'))}
     else if(session)await ping();
     return
   }
   const result=await api('ping',{ticket:stored.ticket});
   if(version!==generation||authPending)return;
   if(session?.tag===stored.tag){if(!rolling)await loadScore(session);return}
   if(panel.open&&(session||$('playProfile')))panel.close();
   stopAuto();play=null;loaded=false;pin=-1;
   session={id:result.id,...stored};labels();await loadScore(session)
 }catch(e){
   if(version!==generation||authPending)return;
   if(e.message==='expired'&&stored)await BrowserProfile.clear(scope,stored.tag).catch(()=>{});
   if(version!==generation)return;
   if(['expired','private','blocked'].includes(e.message)){
     if(e.message==='private'){scope='';siteAccess(true)}
     if(session){session=null;finishAccount(t(e.message))}
   }else if(!session)notice(t('network'))
 }
}
const ready=(guest?Promise.resolve():syncProfile()).finally(()=>{restoring=false});
setInterval(()=>{if(!guest&&!document.hidden&&!restoring&&!authPending)(session?ping():syncProfile())},60000);
window.addEventListener('online',()=>{if(!restoring)syncProfile()});
function hidePassword(){
 if(!$('pass'))return;
 $('pass').type='password';
 $('reveal').ariaLabel=t('show');$('reveal').innerHTML=icon('eye')
}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){
   stopAuto();
   if($('secretCode'))$('secretCode').classList.add('covered');
   if($('showCode'))$('showCode').textContent=t('showSecret');
   hidePassword()
 }else if(!restoring)syncProfile()
});
window.addEventListener('pageshow',event=>{if(event.persisted)syncProfile()});
window.addEventListener('pagehide',()=>{
 stopAuto();
 // Navigation clears the displayed form, never the saved sign-in.
 ++generation;scope='';
 session=null;labels();
 lockPanel(false);panel.close();body.replaceChildren()
});
function lockPanel(on){
 authPending=on;
 panel.querySelectorAll('button,input,select').forEach(el=>el.disabled=on);
}
panel.addEventListener('cancel',event=>{if(authPending)event.preventDefault()});
function authPanel(create,previous='',reset=false){
 if(authPending)return;
 if(guest)return welcomePanel();
 if(!Profiles.available()){
   openPanel('account',`<p>${t('unavailable')}</p>`);return
 }
 openPanel(reset?'reset':'account',`
  <div class="modes" role="group" aria-label="${t('account')}">
   <button type="button" id="logmode" aria-pressed="${!create&&!reset}">${t('login')}</button>
   <button type="button" id="regmode" aria-pressed="${create}">${t('registration')}</button>
  </div>
  ${reset?'':'<p class="promoText">'+t('promoText')+'</p>'}
  <p class="small">${t(reset?'resetHelp':create?'local':'localLogin')}</p>
  <form id="playProfile" novalidate autocomplete="off">
   <label for="playId">${t('mobile')}<span class="sr"> +880</span></label>
   <div class="phoneField" dir="ltr">
    <span aria-hidden="true">+880</span>
    <input id="playId" type="tel" inputmode="numeric" autocomplete="off" spellcheck="false" placeholder="17XXXXXXXX" aria-describedby="authError" required>
   </div>
   ${create?'<button type="button" id="randomNumber" class="authLink">'+t('randomNumber')+'</button>':''}
   ${reset?`<label for="resetCode">${t('code')}</label><input type="text" autocomplete="off" id="resetCode" spellcheck="false" autocapitalize="characters" maxlength="40" required>`:''}
   <label for="pass">${t(reset?'newPass':'pw')}</label>
   <div class="secretInput"><input type="password" id="pass" maxlength="128" autocomplete="${(reset||create)?'new-password':'off'}" placeholder="${t('pwHint')}" required>
   <button type="button" id="reveal" aria-label="${t('show')}">${icon('eye')}</button></div>
   <p class="error" id="authError" role="alert"></p>
   <button type="submit" class="primary" id="submitAuth">${t(reset?'reset':create?'join':'login')}</button>
  </form>
  ${!reset&&!create?'<button class="authLink" id="forgot">'+t('forgot')+'</button>':''}`);
 const mobile=$('playId'),password=$('pass'),error=$('authError'),submit=$('submitAuth');
 mobile.value=previous;
 if(create)$('randomNumber').onclick=()=>{
   const sample=crypto.getRandomValues(new Uint32Array(1))[0];
   mobile.value='17'+String(sample%100000000).padStart(8,'0');
   error.textContent='';password.focus()
 };
 mobile.oninput=()=>{
   const formatted=Profiles.canonical(mobile.value);
   if(formatted&&mobile.value!==formatted.slice(4))mobile.value=formatted.slice(4);
   error.textContent=''
 };
 $('logmode').onclick=()=>{if(reset||create)authPanel(false,mobile.value)};
 $('regmode').onclick=()=>{if(!create)authPanel(true,mobile.value)};
 if(!create&&!reset)$('forgot').onclick=()=>authPanel(false,mobile.value,true);
 $('reveal').onclick=()=>{
   const concealed=password.type==='password';
   password.type=concealed?'text':'password';
   $('reveal').ariaLabel=t(concealed?'hide':'show');$('reveal').innerHTML=icon(concealed?'hiddenEye':'eye')
 };
 $('playProfile').onsubmit=async event=>{
   event.preventDefault();if(authPending)return;
   lockPanel(true);error.textContent='';submit.textContent=t('progress');

   try{
     const input=await Profiles.credentials(mobile.value,password.value);
     if(reset)input.code=Profiles.digits($('resetCode').value).toUpperCase().replace(/[\s-]/g,'');
     const result=await api(reset?'reset':create?'register':'login',input);
     password.value='';
     if(!reset)await remember(result);
     lockPanel(false);
     if(result.recovery)showRecovery(result,reset,false,create?Profiles.canonical(mobile.value):'');
     else finishAccount(session.tag?t('welcome')+' · #'+session.id:t('storage'))
   }catch(e){
     const message=e.message;
     error.textContent=t(message);
     submit.textContent=t(reset?'reset':create?'join':'login');
     lockPanel(false);
     if(message==='private'){scope='';siteAccess(true);return welcomePanel()}
     if(message==='badCode'&&reset){$('resetCode').focus();return}
     if(message==='invalidNumber'||message==='duplicate')mobile.focus();
     else{password.value='';password.focus()}
   }
 };
}
$('account').onclick=account;


$('summary').onclick=()=>showDashboard();
$('dashBack').onclick=()=>showDashboard();
$('balanceInfo').onclick=showOverview;
$('history').onclick=()=>showPlays();
$('help').onclick=showRules;
function showSettings(){
 openPanel('settings',`<label class="row"><strong>${t('soundLabel')}</strong>
  <input type="checkbox" id="switchSound" role="switch" ${options.sound?'checked':''}></label>
  <div class="row section"><strong>${t('language')}</strong><button class="circle language" id="switchLang">${options.bn?'English':'বাংলা'}</button></div>
  <p class="section small">${t('privacy')}</p>
  ${!session&&!guest&&site.siteLogout?'<a class="authLink siteExit" id="siteExit" target="_top" rel="noopener">'+t('siteSignOut')+'</a>':''}
  <div class="actions"><button class="action" id="openSummary">${t('summary')}</button><button class="primary" id="return">${t('close')}</button></div>`);
 if(!session&&!guest&&site.siteLogout)$('siteExit').href=site.siteLogout;
 $('switchSound').onchange=$('audio').onclick;
 $('switchLang').onclick=()=>{$('lang').onclick();showSettings();$('switchLang').focus()};
 $('openSummary').onclick=showOverview;
 $('return').onclick=()=>panel.close()
}
$('settings').onclick=()=>{if(!rolling)showSettings()};
$('spin').onclick=()=>manualSpin();
$('amountButton').onclick=()=>showAmounts();
$('auto').onclick=toggleAuto;
window.addEventListener('offline',stopAuto);
window.addEventListener('keydown',e=>{
 if(e.target.closest('.hold')||panel.open||e.altKey||e.ctrlKey||e.metaKey||e.code!=='Space')return;
 const button=e.target.closest('button,a');
 if(button&&button!==$('spin'))return;
 e.preventDefault();if(!e.repeat)manualSpin()
});
$('close').onclick=()=>panel.close();
panel.onclick=e=>{if(!authPending&&e.target===panel){const r=panel.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close()}};
panel.onclose=()=>{if(panel.open)return;clearTimeout(nextDayTimer);++dashVersion;body.replaceChildren();$('spin').focus({preventScroll:true})};


// Keep focused inputs in view when a mobile keyboard resizes the visual viewport.
if(window.visualViewport){
 const fit=()=>{
   const view=window.visualViewport;
   const small=view.height<window.innerHeight-96;
   document.documentElement.style.setProperty('--screen',view.height+'px');
   panel.style.top=small?view.offsetTop+8+'px':'';
   panel.style.bottom=small?'auto':'';
   panel.style.marginTop=small?'0':'';
   if(small&&panel.open&&['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName)){
     document.activeElement.scrollIntoView({block:'nearest'})
   }
 };
 window.visualViewport.addEventListener('resize',fit);
 window.visualViewport.addEventListener('scroll',fit);
 fit()
}
