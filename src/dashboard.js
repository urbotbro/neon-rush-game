// Player views are scoped to the authenticated profile. No private data goes
// into local storage, invite URLs or the leaderboard.
Object.assign(icons,{
 grid:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
 gift:'<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13M12 8C0 8 7-4 12 8c5-12 12 0 0 0"/>',
 cup:'<path d="M6 3h12v5q0 8-6 8T6 8ZM6 5H2q0 7 5 7m11-7h4q0 7-5 7M12 16v5m-4 0h8"/>',
 invite:'<circle cx="9" cy="7" r="4"/><path d="M2 21v-2c0-7 14-7 14 0v2M19 7v7m-3.5-3.5h7"/>',
 chat:'<path d="M4 4h16q2 0 2 2v10q0 2-2 2H9l-6 4V6q0-2 1-2ZM8 9h9m-9 4h5"/>',
 edit:'<path d="M4 16 17 3q1-1 2 0l2 2q1 1 0 2L8 20l-5 1ZM14 6l4 4"/>',
 tick:'<path d="m5 13 5 5L20 6" stroke-width="3"/>'
});
Object.assign(words,{
 dashboard:['Dashboard','ড্যাশবোর্ড'],points:['Points','পয়েন্ট'],rank:['Rank','র‍্যাঙ্ক'],wins:['Wins','জয়'],losses:['Losses','হার'],
 rewards:['Daily reward','দৈনিক পুরস্কার'],claim:['Claim','সংগ্রহ করুন'],claimed:['Claimed today','আজ নিয়েছেন'],rewardInfo:['Once per day, resets at midnight in Dhaka.','প্রতিদিন একবার। ঢাকায় রাত ১২টায় নতুন দিন শুরু।'],
 pointRule:['Points count toward your rank. Each spin earns one. Points cannot be spent or cashed out.','প্রতি স্পিনে ১ পয়েন্ট। পয়েন্টে র‍্যাঙ্ক নির্ধারিত হয়। এগুলো দিয়ে স্পিন করা বা নগদ টাকা নেওয়া যায় না।'],
 board:['Leaderboard','লিডারবোর্ড'],referrals:['Referrals','রেফারেল'],support:['Support','সাপোর্ট'],balanceLog:['Balance history','ব্যালেন্সের ইতিহাস'],
 you:['You','আপনি'],placeTitle:['Top 10 by points','পয়েন্টে সেরা ১০'],unranked:['No scores yet. Claim a daily reward or spin to earn your first point.','এখনও কেউ পয়েন্ট পাননি। দৈনিক পুরস্কার নিন বা স্পিন করুন।'],
 yourPoints:['Your points','আপনার পয়েন্ট'],spinsXp:['From spins','স্পিন থেকে'],dailyXp:['Daily rewards','দৈনিক পুরস্কার'],inviteXp:['From referrals','রেফারেল থেকে'],
 editProfile:['Edit profile','প্রোফাইল বদলান'],name:['Nickname','ডাকনাম'],avatar:['Profile symbol','প্রোফাইলের চিহ্ন'],save:['Save','সেভ করুন'],privateName:['Only you see this name. The board shows masked IDs.','শুধু আপনিই এই নাম দেখবেন। লিডারবোর্ডে আইডির শেষ চারটি সংখ্যা দেখা যায়।'],
 registered:['Joined','যোগ দিয়েছেন'],badName:['Use up to 24 letters, digits, spaces or . _ -','সর্বোচ্চ ২৪ অক্ষর লিখুন। বর্ণ, সংখ্যা, স্পেস ও . _ - ব্যবহার করুন।'],
 savedCard:['Profile saved.','প্রোফাইল সেভ হয়েছে।'],retry:['Try again','আবার চেষ্টা করুন'],
 shareCode:['Your invite code','আপনার রেফারেল কোড'],copyLink:['Copy link','লিংক কপি'],manualCopy:['Copy this text','এই লেখাটি কপি করুন'],
 accepted:['Successful referrals','সফল রেফারেল'],friendCode:['Another player’s code','অন্য প্লেয়ারের কোড'],useInvite:['Use code','কোড ব্যবহার করুন'],
 inviteNote:['Sign in and use one invite code per profile. Two profiles cannot refer each other. Rewards are points only.','সাইন ইন করে প্রতি প্রোফাইলে একবার কোড ব্যবহার করুন। দুজন একে অন্যকে রেফার করতে পারবেন না। পুরস্কার শুধু পয়েন্ট।'],
 both:['Each player earns','দুজনেই পাবেন'],alreadyReferred:['You have already used an invite code.','আপনি ইতিমধ্যে একটি কোড ব্যবহার করেছেন।'],
 badInvite:['Check the code. Use a different eligible profile’s code.','কোডটি মিলিয়ে দেখুন। অন্য কোনো উপযুক্ত প্রোফাইলের কোড দিন।'],
 enterInvite:['Invite received','কোড এসেছে'],pending:['Waiting for reply','উত্তরের অপেক্ষায়'],answered:['Answered','উত্তর এসেছে'],
 feedback:['My requests','আমার প্রশ্ন'],topic:['Topic','বিষয়'],helpAccount:['Account','অ্যাকাউন্ট'],helpGame:['Spins and balance','স্পিন ও ব্যালেন্স'],other:['Other','অন্যান্য'],
 question:['Your question','আপনার প্রশ্ন'],sendHelp:['Send to support','সাপোর্টে পাঠান'],answer:['Reply','উত্তর'],
 helpPrivacy:['The site owner can read and reply here. Never send passwords, phone numbers, recovery codes or payment details.','সাইটের মালিক এখানে আপনার প্রশ্ন দেখে উত্তর দিতে পারবেন। পাসওয়ার্ড, ফোন নম্বর, রিকভারি কোড বা পেমেন্টের তথ্য লিখবেন না।'],
 badMessage:['Enter a message of 2 to 400 characters.','২ থেকে ৪০০ অক্ষরের মধ্যে প্রশ্ন লিখুন।'],
 ticketLimit:['You have 3 unanswered questions. Wait for a reply first.','৩টি প্রশ্নের উত্তর বাকি আছে। আগে একটি উত্তর আসতে দিন।'],
 sent:['Question sent. Check here for the reply.','প্রশ্ন পাঠানো হয়েছে। উত্তর এখানেই পাবেন।'],nothingSent:['No questions yet.','এখনও কোনো প্রশ্ন পাঠাননি।'],
 faq:['Quick answers','সাধারণ প্রশ্ন'],faqBody:['Losses deduct the spin cost. A 2× or 3× payout includes that cost. Check History for the net result. Virtual taka have no cash value.','হারলে স্পিনের পুরো খরচ কাটে। ২× বা ৩× ফেরতের মধ্যে ওই স্পিনের খরচও থাকে। নিট ফল ইতিহাসে দেখুন। ভার্চুয়াল টাকা নগদে তোলা যায় না।'],
 lastWeek:['Last seven days','গত সাত দিন'],today:['Today','আজ'],pointSaved:['Points added','পয়েন্ট যোগ হয়েছে'],noDaily:['Available again tomorrow','আগামীকাল আবার পাবেন']
});
let dashVersion=0,nextDayTimer;
const escapeText=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");
const dashStamp=ms=>new Intl.DateTimeFormat(options.bn?'bn-BD':'en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'Asia/Dhaka'}).format(ms);
const inviteFromLink=()=>{
 const code=new URLSearchParams(window.location?.search||'').get('ref')?.toUpperCase();
 return /^NR[A-F0-9]{10}$/.test(code||'')?code:''
};
const plusPoints=n=>'+'+fmt(n)+' '+t('points');
const dashMessage=(msg='')=>`<p id="dashError" role="alert" class="error"></p>${msg?`<p class="dashNotice" role="status">${msg}</p>`:''}`;
function dashPanel(view,html){
 openPanel(view,`<div class="playerDash">${html}</div>`);
 $('dashBack').hidden=view==='dashboard'
}
async function playerRequest(action,params,active,version){
 try{
  const data=await api(action,{ticket:active.ticket,...params});
  return active===session&&panel.open&&dashVersion===version?data:null
 }catch(e){
   if(session!==active||dashVersion!==version||!panel.open)return null;
   if(['expired','private','blocked'].includes(e.message)){await revoke(active,e.message);return null}
   throw e
 }
}
async function dashSave(button,action,params,done){
 if(!session||button.disabled)return;
 const version=dashVersion;
 button.disabled=true;$('dashError').textContent='';
 try{
   const data=await playerRequest(action,params,session,version);
   if(data)await done(data)
 }catch(e){if(panel.open&&version===dashVersion)$('dashError').textContent=t(e.message)}
 finally{button.disabled=false}
}
async function showDashboard(view='dashboard',msg=''){
 if(restoring)await ready;
 if(rolling||authPending)return;
 if(!session)return account();
 dashPanel(view,`<p class="small" role="status">${t('progress')}</p>`);
 const version=dashVersion;
 try{
  const data=await playerRequest('dashboard',{},session,version);
  if(!data)return;
  if(view==='editProfile')return editProfile(data);
  if(view==='board')return leaderboard(data);
  if(view==='referrals')return referrals(data,msg);
  drawDashboard(data,msg)
 }catch(e){
   if(version!==dashVersion||!panel.open)return;
   dashPanel(view,`<p role="alert">${t(e.message)}</p><button id="dashRetry" class="secureRow">${t('retry')}</button>`);
   $('dashRetry').onclick=()=>showDashboard(view)
 }
}
function drawDashboard(data,msg){
 const {me,card,day,days}=data;
 const got=days.includes(day);
 const invite=inviteFromLink();
 const rank=me.place?'#'+fmt(me.place):'–';
 const tile=(id,name,glyph,detail='')=>`<button id="${id}" class="dashTile"><i>${icon(glyph)}</i><span>${t(name)}${detail?`<small>${detail}</small>`:''}</span></button>`;
 const calendar=Array.from({length:7},(_,i)=>{
   const d=day-6+i;
   const yes=days.includes(d);
   const label=new Intl.DateTimeFormat(options.bn?'bn-BD':'en-GB',{timeZone:'UTC',day:'numeric'}).format(d*86400000);
   return `<span class="${yes?'collected':''} ${i===6?'now':''}" title="${dashStamp(d*86400000)}">${yes?icon('tick'):label}</span>`
 }).join('');
 const help=data.waiting?fmt(data.waiting)+' '+t('pending'):data.answered?fmt(data.answered)+' '+t('answered'):'';
 dashPanel('dashboard',`${dashMessage(msg)}
  <div class="playerBanner">
   <div class="who"><div class="avatar">${picture(card.avatar)}</div>
    <div><strong>${escapeText(card.name)||t('profile')}</strong><small>#${session.id}</small></div>
    <button id="editCard" aria-label="${t('editProfile')}">${icon('edit')}</button></div>
   <div class="dashBalance"><span>${t('balance')}</span><b>${taka(data.balance)}</b></div>
   <div class="xpLine"><span>${icon('cup')} ${t('rank')} <b>${rank}</b></span><span>${t('points')} <b>${fmt(me.xp)}</b></span></div>
  </div>
  <div class="dashStats">${[['turns',me.spins],['wins',data.wins],['losses',data.losses],['jackpot',data.jackpots]].map(([k,v])=>`<span>${t(k)}<b>${fmt(v)}</b></span>`).join('')}</div>
  <section class="rewardBox"><div class="rewardTop"><div>${icon('gift')}<span>${t('rewards')}<strong>${plusPoints(data.daily)}</strong></span></div>
   <button class="primary" id="dailyClaim" ${got?'disabled':''}>${t(got?'claimed':'claim')}</button></div>
   <div class="dayStrip" aria-label="${t('lastWeek')}">${calendar}</div>
   <small>${t(got?'noDaily':'rewardInfo')}</small>
  </section>
  <div class="dashGrid">
   ${tile('myLedger','balanceLog','wallet') }
   ${tile('myBoard','board','cup')}
   ${tile('myInvites','referrals','invite',invite&&!data.used&&invite!==card.invite?t('enterInvite'):t('accepted')+' '+fmt(data.invited))}
   ${tile('mySupport','support','chat',help)}
  </div>
  <button class="dashFoot" id="myAccount">${icon('person')}${t('account')}</button>
  <button class="dashFoot" id="mySummary">${icon('summary')}${t('rounds')} · ${fmt(data.rounds)}</button>
  <p class="small dashFine">${t('pointRule')}</p><p class="small dashFine">${t('note')}</p>`);
 const current=dashVersion;
 if(data.nextDayMs>0)nextDayTimer=setTimeout(()=>{
   if(panel.open&&current===dashVersion&&session)showDashboard()
 },data.nextDayMs+250);
 $('dailyClaim').onclick=()=>dashSave($('dailyClaim'),'claimDaily',{},r=>showDashboard('dashboard',r.granted?plusPoints(r.granted):t('claimed')));
 $('editCard').onclick=()=>editProfile(data);
 $('myLedger').onclick=()=>showPlays('',[],true);
 $('myBoard').onclick=()=>leaderboard(data);
 $('myInvites').onclick=()=>referrals(data);
 $('mySupport').onclick=()=>helpCenter();
 $('myAccount').onclick=()=>{account();$('dashBack').hidden=false};
 $('mySummary').onclick=()=>{showOverview();$('dashBack').hidden=false};
}
function editProfile({card}){
 let avatar=card.avatar;
 dashPanel('editProfile',`${dashMessage()}<label for="nick">${t('name')}</label>
 <input id="nick" type="text" maxlength="24" dir="auto" autocomplete="off" placeholder="${t('profile')}">
 <div class="section">${t('avatar')}</div>
 <div class="avatarList">${Array.from({length:6},(_,i)=>`<button id="avatar${i}" aria-label="${faceName(i)}" aria-pressed="${i===avatar}">${picture(i)}</button>`).join('')}</div>
 <p class="small">${t('privateName')}</p>${details([row('playerId','#'+session.id),row('registered',dashStamp(card.created))])}
 <div class="actions"><button class="action" id="cancelCard">${t('cancel')}</button><button id="saveCard" class="primary">${t('save')}</button></div>`);
 $('nick').value=card.name;
 for(let i=0;i<6;i++)$('avatar'+i).onclick=()=>{
  $('avatar'+avatar).setAttribute('aria-pressed','false');avatar=i;$('avatar'+i).setAttribute('aria-pressed','true')
 };
 $('cancelCard').onclick=()=>showDashboard();
 $('saveCard').onclick=()=>dashSave($('saveCard'),'saveCard',{name:$('nick').value.trim(),avatar:String(avatar)},()=>showDashboard('dashboard',t('savedCard')))
}
function leaderboard({leaders,me}){
 const entry=r=>`<div class="boardRow ${r.self?'own':''}"><b>${r.place?'#'+fmt(r.place):'–'}</b><strong>${r.self?t('you'):'#•••'+r.suffix}</strong><span>${fmt(r.xp)} ${t('points')}</span></div>`;
 dashPanel('board',`<div class="boardHead">${icon('cup')}<h3>${t('placeTitle')}</h3></div>
 ${leaders.length?leaders.map(entry).join(''):`<p class="small">${t('unranked')}</p>`}
 ${leaders.some(r=>r.self)?'':entry(me)}
 <h3 class="section">${t('yourPoints')}</h3>${details([row('spinsXp',fmt(me.spins)),row('dailyXp',fmt(me.dailies)),row('inviteXp',fmt(me.referrals))])}
 <p class="small">${t('pointRule')}</p>`)
}

function referrals(data,msg=''){
 const code=data.card.invite;
 const link=(window.location?.origin||'')+'/?ref='+code;
 dashPanel('referrals',`${dashMessage(msg)}
  <div class="inviteHero">${icon('invite')}<small>${t('shareCode')}</small><strong dir="ltr">${code}</strong>
   <div class="actions"><button class="action" id="copyInvite">${t('copy')}</button><button class="action" id="copyLink">${t('copyLink')}</button></div>
   <input type="text" readonly hidden id="manualCopy" aria-label="${t('manualCopy')}">
  </div>
  <p class="tip">${t('both')} ${plusPoints(data.referral)}</p><p class="small">${t('inviteNote')}</p>
  ${details([row('accepted',fmt(data.invited)),row('inviteXp',fmt(data.me.referrals))])}
  ${data.used?`<p class="small">${t('alreadyReferred')}</p>`:`<label for="friendCode">${t('friendCode')}</label>
  <input type="text" id="friendCode" dir="ltr" autocomplete="off" autocapitalize="characters" maxlength="12" spellcheck="false" placeholder="NRXXXXXXXXXX">
  <button id="useInvite" class="primary wideBtn">${t('useInvite')}</button>`}`);
 const version=dashVersion;
 for(const [id,value] of [['copyInvite',code],['copyLink',link]])$(id).onclick=async()=>{
   try{await navigator.clipboard.writeText(value);if(version===dashVersion&&panel.open)$(id).textContent=t('copied')}
   catch{if(version===dashVersion&&panel.open){const el=$('manualCopy');el.hidden=false;el.value=value;el.select()}}
 };
 if(!data.used){
   const incoming=inviteFromLink();
   $('friendCode').value=incoming===code?'':incoming;
   $('useInvite').onclick=()=>dashSave($('useInvite'),'redeemInvite',{invite:$('friendCode').value.trim().toUpperCase()},r=>showDashboard('referrals',plusPoints(r.granted)))
 }
}
const topics={game:'helpGame',account:'helpAccount',points:'points',other:'other'};
function questionRow(r){
 return `<article class="questionRow"><div class="row"><b>${t(topics[r.topic])}</b><small>#${fmt(r.seq)} · ${dashStamp(r.stamp)}</small></div>
 <p dir="auto">${escapeText(r.message)}</p>
 ${r.reply?`<div class="answerBox"><small>${t('answer')} · ${dashStamp(r.answered)}</small><p dir="auto">${escapeText(r.reply)}</p></div>`:`<small class="gold">${t('pending')}</small>`}</article>`
}
async function helpCenter(msg=''){
 dashPanel('support',`${dashMessage(msg)}
  <details class="quickHelp"><summary>${t('faq')}</summary><p class="small">${t('faqBody')}</p></details>
  <label for="questionType">${t('topic')}</label><select id="questionType">${Object.entries(topics).map(([v,k])=>`<option value="${v}">${t(k)}</option>`).join('')}</select>
  <label for="questionMessage">${t('question')}</label>
  <textarea id="questionMessage" maxlength="400" rows="3" dir="auto" autocomplete="off"></textarea>
  <p class="small">${t('helpPrivacy')}</p><button class="primary wideBtn" id="sendHelp">${t('sendHelp')}</button>
  <h3 class="section">${t('feedback')}</h3><div id="helpLog">${t('progress')}</div><button id="helpOlder" class="action wideBtn" hidden>${t('previous')}</button>`);
 const version=dashVersion,active=session;
 let rid=crypto.randomUUID().replaceAll('-','');
 $('questionMessage').oninput=$('questionType').onchange=()=>{rid=crypto.randomUUID().replaceAll('-','')};
 $('sendHelp').onclick=async()=>{
   const field=$('questionMessage'),choice=$('questionType'),message=field.value.trim();
   if(message.length<2){$('dashError').textContent=t('badMessage');field.focus();return}
   field.disabled=choice.disabled=true;
   try{await dashSave($('sendHelp'),'askHelp',{topic:choice.value,message,rid},()=>helpCenter(t('sent')))}
   finally{field.disabled=choice.disabled=false}
 };
 async function questions(before=''){
  const older=$('helpOlder');older.disabled=true;
  try{
   const data=await playerRequest('myHelp',{before},active,version);
   if(!data)return;
   const html=data.rows.map(questionRow).join('');
   if(!before)$('helpLog').innerHTML=html||`<p class="small">${t('nothingSent')}</p>`;
   else $('helpLog').insertAdjacentHTML('beforeend',html);
   older.hidden=!data.more;
   if(data.more)older.onclick=()=>questions(String(data.rows.at(-1).seq))
  }catch(e){
   if(panel.open&&dashVersion===version){
    if(!before)$('helpLog').textContent='';
    $('dashError').textContent=t(e.message);older.hidden=false;older.textContent=t('retry');older.onclick=()=>questions(before)
   }
  }finally{older.disabled=false}
 }
 return questions()
}
