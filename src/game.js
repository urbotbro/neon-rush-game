// Reels are a view of the server's score log. The browser never sets the result.
Object.assign(words,{
 promoClosed:['The promotion is closed. Your balance is unchanged.','প্রোমো এখন বন্ধ। ব্যালেন্স অপরিবর্তিত আছে।'],
 promoStarts:['Starts','শুরু'],promoEnds:['Ends','শেষ'],promoEnded:['Promotion ended','প্রোমো শেষ হয়েছে'],dhaka:['Dhaka','ঢাকা'],
 auto:['Auto spin','অটো স্পিন'],stopAuto:['Stop','থামান'],
 autoTitle:['Auto spin to the end of this round','এই রাউন্ড শেষ হওয়া পর্যন্ত অটো স্পিন'],
 autoRule:['Auto spin uses the remaining spins in this round, up to ten. Stop cancels the next spin. It also stops when you leave this tab.','অটো স্পিন এই রাউন্ডের বাকি স্পিনগুলো চালাবে, সর্বোচ্চ ১০টি। থামান চাপলে চলতি স্পিনের পর আর ঘুরবে না। ট্যাব বদলালেও বন্ধ হবে।'],
 challenge:['10 spins · 8 wins · 3 jackpots','১০ স্পিনে ৮ জয় · ৩ জ্যাকপট'],playing:['Spinning…','ঘুরছে…'],
 seven:['777','৭৭৭'],diamond:['Diamonds','তিনটি ডায়মন্ড'],others:['Other triples','অন্য তিনটি মিল'],triple:['Triple','তিনটি মিল'],pair:['Pair','জোড়া'],miss:['No match','মেলেনি'],
 held:['Held','ধরা আছে'],hold:['Hold for next spin','পরের স্পিনে ধরে রাখুন'],freed:['Released','ছেড়ে দেওয়া হয়েছে'],
 perSpin:['Per spin','প্রতি স্পিন'],setAmount:['Amount per spin','প্রতি স্পিনের টাকা'],
 custom:['Or enter an amount','অথবা নিজে লিখুন'],apply:['Set amount','ঠিক করুন'],cancel:['Cancel','বাতিল'],
 invalidAmount:['Enter a positive whole number.','শূন্যের চেয়ে বড় পূর্ণসংখ্যা লিখুন।'],
 insufficient:['Choose an amount within your balance.','ব্যালেন্সের মধ্যে একটি অঙ্ক বেছে নিন।'],
 costHint:['A loss deducts the full spin amount. A win returns it and adds the net prize. There are no free refills.','হারলে স্পিনের পুরো টাকা কাটবে। জিতলে স্পিনের টাকা ফেরত পাবেন, সঙ্গে লাভ। ব্যালেন্স শেষ হলে ফ্রি টাকা যোগ হবে না।'],
 guide:['Each virtual promo round has 10 preset outcomes in a shuffled order. The 8 wins include 3 jackpots. There is one loss in spins 1–5 and one in spins 6–10.','এই ভার্চুয়াল প্রোমোতে প্রতি ১০ স্পিনের ফল আগে থেকেই সাজানো থাকে। ৮টি জয়ের মধ্যে ৩টি জ্যাকপট। প্রথম ৫ স্পিনে ১টি হার, পরের ৫ স্পিনেও ১টি হার।'],
 recoveryRule:['After a loss, the next spin returns 2× or 3× its cost, including that cost. A 50 spin returns 100 or 150 for a net gain of 50 or 100.','হারের পরের স্পিনে ওই স্পিনের খরচসহ ২ বা ৩ গুণ ফেরত পাবেন। ৳৫০ স্পিনে মোট ফেরত ৳১০০ বা ৳১৫০। লাভ ৳৫০ বা ৳১০০।'],
 holdRule:['Where available, tap one symbol on the gold line to hold or release it. Multiplier coins cannot be held. Holding a symbol never changes the number of wins or jackpots.','সুযোগ থাকলে সোনালি রেখার একটি চিহ্ন চেপে ধরে রাখতে বা ছাড়তে পারেন। গুণক কয়েন ধরে রাখা যায় না। চিহ্ন ধরে রাখলে জয় বা জ্যাকপটের সংখ্যা বদলায় না।'],
 math:['Three sevens add ৳2,500 and three diamonds add ৳1,000. The third jackpot on spin 10 adds 100% of the balance before the spin, with no cap. Any match on that spin pays extra.','৭৭৭ মিললে ৳২,৫০০ আর তিনটি ডায়মন্ড মিললে ৳১,০০০ যোগ হবে। ১০ম স্পিনে তৃতীয় জ্যাকপট হিসেবে যোগ হবে ওই স্পিনের আগের পুরো ব্যালেন্স। এর কোনো ঊর্ধ্বসীমা নেই। ওই স্পিনে চিহ্ন মিললে তার পুরস্কারও পাবেন।'],
 lossLabel:['Loss','হার'],net:['Net change','নিট পরিবর্তন'],lastChange:['Last change','শেষ স্পিনের ফল'],gross:['Total return','মোট ফেরত'],
 fullCost:['This uses your entire balance. A loss will leave ৳0 and stop play. No free refill.','এতে পুরো ব্যালেন্স খরচ হবে। হারলে ব্যালেন্স ৳০ হবে এবং খেলা থেমে যাবে। ফ্রি টাকা যোগ হবে না।'],
 emptyBalance:['Balance used up. No free refills.','ব্যালেন্স শেষ। ফ্রি টাকা যোগ হবে না।'],
 jackpot:['Jackpot','জ্যাকপট'],netWin:['Net win','নিট লাভ'],before:['Before spin','স্পিনের আগে'],returned:['Spin amount returned','স্পিনের টাকা ফেরত'],
 noChange:['No deduction','টাকা কাটেনি'],deducted:['Spin amount','স্পিনের টাকা'],
 rounds:['Promo rounds finished','শেষ করা প্রোমো রাউন্ড'],turns:['Spins','মোট স্পিন'],
 bonus:['Previous bonus','আগের বোনাস'],refill:['Previous refill','আগের ফ্রি ব্যালেন্স'],legacy:['Old score','আগের স্কোর'],prize:['Prize','পুরস্কার'],
 noHistory:['No spins yet','এখনও কোনো স্পিন হয়নি'],
 previous:['Older','আগের'],newer:['Newer','পরের'],changedGame:['Balance refreshed.','ব্যালেন্স আপডেট হয়েছে।'],
 cooldown:['Give the reels a moment.','একটু পর আবার স্পিন করুন।'],
 pendingScore:['Check your connection to load your balance.','ব্যালেন্স দেখতে ইন্টারনেট সংযোগ পরীক্ষা করুন।'],
 cherries:['Cherries','চেরি'],lemon:['Lemon','লেবু'],bell:['Bell','ঘণ্টা'],gem:['Diamond','হীরা'],star:['Star','তারা'],sevenFace:['Seven','সাত']
});
const rules=/*RULES*/null;
const symbols=['star','seven','lemon','bell','cherries','gem','coin2','coin3'];
const reels=all('.reel'),holds=all('.hold');
const fmt=n=>BigInt(n).toLocaleString(options.bn?'bn-BD':'en-US');
const compact=n=>{
 const raw=String(n);
 return raw.length<=10?taka(n):'৳'+raw.slice(0,5).split('').map(fmt).join('')+'…'+raw.slice(-3).split('').map(fmt).join('')
};
const taka=n=>'৳'+fmt(n);
const signed=(n,currency=true)=>(n>0?'+':n<0?'−':'')+(currency?taka:fmt)(n<0?-BigInt(n):n);
let amount=rules.defaultAmount,balance=null;
const balanceText=()=>loaded?taka(balance):session?'৳…':'৳ –';
const wonJackpot=p=>!!p&&p.jackpot>0;
const gross=p=>BigInt(p.amount)+BigInt(p.change);
function outcomeFor(p){
 if(!p?.promo_turn)return t('challenge');
 if(p.reward==='loss')return t('lossLabel')+' · '+signed(p.change);
 if(p.factor)return fmt(p.factor)+'× · '+t('netWin')+' '+signed(p.change);
 if(wonJackpot(p))return t('netWin')+' · +'+compact(p.change);
 return t(p.kind)+' · '+signed(p.change)
}
function breakdown(p){
 if(!p.amount)return '';
 if(p.promo_turn){
   if(p.reward==='loss')return t('before')+' '+taka(BigInt(p.score)-BigInt(p.change))+' · '+t('gross')+' '+taka(0);
   if(p.factor)return fmt(p.factor)+'× · '+t('gross')+' '+taka(gross(p))
 }
 // Preserve the original arithmetic on the pre-promotion log.
 if(!p.promo_turn&&p.principal==null){
   const oldBonus=p.turn%10===0?50:0;
   const oldRefill=p.change+p.amount-rules.awards[p.kind]-oldBonus;
   return [['prize',rules.awards[p.kind]],['bonus',oldBonus],['refill',oldRefill]]
     .filter(([,n])=>n>0).map(([k,n])=>t(k)+' '+taka(n)).join(' · ')
 }
 if(p.jackpot||p.match_bonus){
   return [['returned',p.amount],['prize',p.match_bonus],['jackpot',p.jackpot]]
    .filter(([,n])=>n>0).map(([k,n])=>t(k)+' '+taka(n)).join(' · ')
 }
 return p.change===0?t('noChange'):''
}
function showPayout(){
 if(rolling||!session||!play?.promo_turn||(!wonJackpot(play)&&!play.factor))return;
 const p=play;
 const credits=p.factor?[row('gross',signed(gross(p)))]:[row('returned',signed(p.amount)),row('jackpot',signed(p.jackpot)),
   ...(p.match_bonus?[row('prize',signed(p.match_bonus))]:[])];
 message(p.factor?'gross':'jackpot',`<div class="winnerTitle">${t('netWin')} <b>${signed(p.change)}</b></div>`+
   details([row('before',taka(BigInt(p.score)-BigInt(p.change))),row('deducted',signed(-p.amount)),...credits,row('balance',taka(p.score))])+
   `<p class="small">${t(p.factor?'recoveryRule':'math')}</p><p class="small securityNote">${t('note')}</p>`)
}
const picture=i=>`<svg class="symbol" viewBox="0 0 120 120" aria-hidden="true"><use href="#${symbols[i]}"/></svg>`;
const strip=ids=>ids.map(i=>`<div class="cell">${picture(i)}</div>`).join('');
const column=i=>[(i+5)%6,i,(i+1)%6];
const faceName=i=>i>=6?fmt(i-4)+'×':t(i===1?'sevenFace':symbols[i]);
const reduced=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const initialFaces='415';
let play=null,pin=-1,rolling=false,loaded=false,historyVersion=0;
all('.bulbs').forEach(b=>b.innerHTML='<i class="lamp"></i>'.repeat(13));
function drawReel(el,i){
 el.innerHTML=`<div class="strip rest">${strip(column(i))}</div>`
}
// Free-play only. Autoplay is local to the active tab and one round.
let autoRun=null,promoWindow=null,edgeTimer;
function updateWindow(data){
 const {promotion}=data;
 promoWindow=promotion?{...promotion,offset:promotion.now-Date.now()}:null;
 renderWindow()
}
function renderWindow(){
 clearTimeout(edgeTimer);
 const box=$('promoInfo');
 const {starts=0,ends=0,offset=0}=session&&promoWindow||{};
 const now=Date.now()+offset;
 const upcoming=starts>now,ended=!!ends&&now>=ends;
 const closed=upcoming||ended;
 const edge=upcoming?starts:!ended&&ends;
 box.hidden=!closed&&!edge;
 if(ended)box.textContent=t('promoEnded');
 else if(edge){
   const stamp=new Intl.DateTimeFormat(options.bn?'bn-BD':'en-GB',{timeZone:'Asia/Dhaka',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(edge);
   box.textContent=t(upcoming?'promoStarts':'promoEnds')+' · '+stamp+' ('+t('dhaka')+')';
   edgeTimer=setTimeout(renderWindow,Math.min(edge-now+10,2147483647))
 }else box.textContent='';
 if(closed)stopAuto();
 $('spin').disabled=closed;
 $('auto').disabled=closed||(!autoRun&&rolling)
}
function renderAuto(){
 const active=!!autoRun;
 const button=$('auto');
 button.setAttribute('aria-pressed',String(active));
 button.disabled=!active&&rolling;
 $('amountButton').disabled=rolling||active;
 button.title=t(active?'stopAuto':'autoTitle');
 $('autoIcon').innerHTML=icon(active?'square':'auto');
 $('autoLabel').textContent=t(active?'stopAuto':'auto');
}
function stopAuto(){
 if(!autoRun)return;
 clearTimeout(autoRun.timer);
 autoRun=null;
 renderAuto()
}
function manualSpin(){
 if(autoRun){stopAuto();return}
 return spinRequest()
}
async function toggleAuto(){
 if(autoRun){stopAuto();return}
 if(restoring)await ready;
 if(document.hidden||rolling||panel.open||authPending||autoRun)return;
 if(!session)return account();
 if($('spin').disabled)return notice(t('promoClosed'));
 const run={active:session,timer:null,target:null};
 autoRun=run;renderAuto();
 if(!loaded&&!await loadScore(session)){if(autoRun===run)stopAuto();return}
 if(autoRun!==run)return;
 const turn=play?.turn||0;
 run.target=turn+rules.interval-(play?.promo_turn||0)%rules.interval;
 return nextAuto(run,turn)
}
async function nextAuto(run,expected){
 if(autoRun!==run)return;
 if(document.hidden||session!==run.active||panel.open||rolling||authPending||!loaded||
    (play?.turn||0)!==expected||expected>=run.target){stopAuto();return}
 try{await spinRequest()}
 catch{if(autoRun===run)stopAuto();return}
 if(autoRun!==run)return;
 if(session!==run.active||document.hidden||panel.open||play?.turn!==expected+1||
    !loaded||play.turn>=run.target){stopAuto();return}
 run.timer=setTimeout(()=>nextAuto(run,expected+1),1200)
}
function showAmounts(){
 if(rolling||autoRun||authPending)return;
 const choices=[5,10,20,50,100,200];
 openPanel('setAmount',`
  <form id="amountForm" novalidate>
   ${session&&loaded?'<div class="row available"><span>'+t('balance')+'</span><b>'+balanceText()+'</b></div>':''}
   <div class="priceGrid">${choices.map(n=>`<button type="button" id="price${n}" ${loaded&&n>balance?'disabled':''}>${taka(n)}</button>`).join('')}</div>
   <label for="amountInput">${t('custom')}</label>
   <div class="amountField"><span aria-hidden="true">৳</span><input id="amountInput" type="text" inputmode="numeric" autocomplete="off" spellcheck="false" aria-describedby="amountError amountHint" required></div>
   <p id="amountError" role="alert" hidden></p>
   <p class="small" id="amountHint">${t('costHint')}</p>
   <div class="actions"><button id="cancelAmount" class="action" type="button">${t('cancel')}</button>
   <button class="primary" type="submit" id="applyAmount">${t('apply')}</button></div>
  </form>`);
 const field=$('amountInput'),err=$('amountError');
 const validate=()=>{
   const raw=Profiles.digits(field.value.trim());
   const value=Number(raw);
   const problem=!/^\d{1,10}$/.test(raw)||value<=0?'invalidAmount':loaded&&value>balance?'insufficient':'';
   err.textContent=problem?t(problem):'';
   err.hidden=!problem;
   const full=!problem&&loaded&&BigInt(value)===BigInt(balance);
   $('amountHint').textContent=t(full?'fullCost':'costHint');
   $('amountHint').dataset.full=String(full);
   field.setAttribute('aria-invalid',String(!!problem));
   $('applyAmount').disabled=!!problem;
   for(const n of choices)$('price'+n).setAttribute('aria-pressed',String(!problem&&n===value));
   return problem?null:value
 };
 function select(n){
   field.value=n.toLocaleString(options.bn?'bn-BD':'en-US',{useGrouping:false});
   validate()
 }
 for(const n of choices)$('price'+n).onclick=()=>select(n);
 field.oninput=validate;
 field.onfocus=()=>field.select();
 $('cancelAmount').onclick=()=>panel.close();
 $('amountForm').onsubmit=e=>{
   e.preventDefault();
   const value=validate();
   if(value===null||rolling||autoRun)return;
   amount=value;paintScore();panel.close()
 };
 select(amount)
}
function paintScore(){
 if(!session){promoWindow=null;stopAuto();play=null;pin=-1;loaded=false;if(balance!==null)amount=rules.defaultAmount;balance=null}
 const faces=play?.faces||initialFaces;
 renderAuto();renderWindow();
 const total=balanceText();
 $('roundTotal').textContent=loaded?compact(balance):total;
 $('roundTotal').title=total;
 $('roundTotal').dataset.size=loaded&&String(balance).length>=7?'long':'regular';
 const award=!rolling&&!!play?.promo_turn&&(wonJackpot(play)||!!play.factor);
 const heading=t(play?.factor?'gross':'jackpot');
 const value=award?(play.factor?gross(play):play.jackpot):0;
 $('jackpotFlag').hidden=!award;
 $('awardLabel').textContent=heading;
 $('jackpotValue').textContent=award?(play.factor?'':'+')+compact(value):'';
 $('jackpotFlag').setAttribute('aria-label',award?heading+' '+taka(value):heading);
 $('outcome').dataset.loss=String(!rolling&&pin<0&&play?.change<0);
 $('outcome').dataset.wide=String(!!(play&&String(play.change).length>=7&&!rolling));
 $('balanceInfo').setAttribute('aria-label',t('balance')+' '+total+' · '+t('summary'));
 $('amountButton').setAttribute('aria-label',t('setAmount')+' '+taka(amount));
 $('amountValue').textContent=taka(amount);
 $('amountValue').dataset.size=amount>=100000?'long':amount>=1000?'medium':'short';
 $('outcome').textContent=rolling?t('playing'):pin>=0?t('held')+' · '+faceName(+faces[pin]):outcomeFor(play);
 $('spin').setAttribute('aria-disabled',String(rolling));
 $('holds').hidden=!play?.canHold||rolling||balance===0;
 holds.forEach((b,i)=>{
   b.disabled=+faces[i]>=6;
   b.setAttribute('aria-label',t('hold')+' · '+fmt(i+1)+' · '+faceName(+faces[i]));
   b.setAttribute('aria-pressed',String(pin===i));
   b.innerHTML=pin===i?icon('lock'):''
 });
 if(!rolling)reels.forEach((el,i)=>{
   drawReel(el,+faces[i]);
   el.classList.toggle('matched',!!play&&faces.indexOf(faces[i])!==faces.lastIndexOf(faces[i]));
   el.classList.toggle('pinned',i===pin)
 })
}
$('jackpotFlag').onclick=showPayout;
holds.forEach((b,i)=>b.onclick=()=>{
 if(!session||!play?.canHold||rolling||+play.faces[i]>=6||balance===0)return;
 stopAuto();pin=pin===i?-1:i;unlock();tone(pin===i?720:380,.11,.035);paintScore()
});
async function loadScore(active){
 if(!active||session!==active)return false;
 try{
   const data=await api('game',{ticket:active.ticket});
   if(session!==active||rolling)return false;
   if(!play||(data.play?.turn||0)>play.turn){if(play&&autoRun)stopAuto();play=data.play;balance=data.balance;pin=-1}
   updateWindow(data);loaded=true;paintScore();return true
 }catch(e){
   if(session!==active)return false;
   if(['expired','blocked','private'].includes(e.message))await revoke(active,e.message);
   else notice(t('pendingScore'));
   return false
 }
}
function reelMotion(el,i,from,to){
 if(reduced()||!el.animate||i===pin)return Promise.resolve();
 // Move complete strips by whole cell heights, with staggered stops and a small spring return.
 const count=10+i*4;
 const between=Array.from({length:count},(_,n)=>(from+2+n)%6);
 el.classList.remove('matched','pinned');
 el.innerHTML=`<div class="strip">${strip([...column(from),...between,...column(to)])}</div>`;
 const body=el.firstElementChild,extent=(count+3)*100/3;
 const move=n=>`translate3d(0,${-n}%,0)`;
 const motion=body.animate([{transform:move(0),easing:'cubic-bezier(.24,.03,.1,1)'},{transform:move(extent+2.4),offset:.91,easing:'ease-out'},{transform:move(extent)}],
    {duration:810+i*210,fill:'forwards'});
 return motion.finished.catch(()=>{}).then(()=>{drawReel(el,to);tone(290+i*90,.11,.04,0,220,'triangle')})
}
function celebrate(p){
 if(p.kind!=='miss'||wonJackpot(p)){
   (wonJackpot(p)?[523,659,784,1047,1319,1568,2093]:[523,659,784,...(p.kind==='pair'?[]:[1047,1319])]).forEach((f,i)=>tone(f,.28,.035,i*.065));
 }
 if(reduced()||!['seven','diamond','triple'].includes(p.kind)&&!wonJackpot(p))return;
 const box=$('burst');
 box.innerHTML=Array.from({length:wonJackpot(p)?46:26},(_,i)=>`<i style="--a:${i*137}deg;--d:${17+i%7*5}cqw;--delay:${i%5*.03}s"></i>`).join('')
}
async function spinRequest(){
 if(rolling||panel.open||authPending)return;
 if(restoring){await ready;return spinRequest()}
 if(!session){account();return}
 const active=session;
 unlock();
 if(!loaded){if(!await loadScore(active)||rolling||active!==session||panel.open)return}
 if($('spin').disabled){stopAuto();return notice(t('promoClosed'))}
 if(balance===0){stopAuto();return notice(t('emptyBalance'))}
 if(amount>balance){stopAuto();return showAmounts()}
 const old=play;
 const request={ticket:active.ticket,amount:String(amount),rid:crypto.randomUUID().replaceAll('-',''),held:String(pin),turn:String(old?.turn||0)};
 rolling=true;paintScore();tone(200,.18,.04,0,470,'triangle');
 let result,failed;
 try{
   let res;
   try{res=await api('spin',request)}catch(e){
     if(e.message!=='network'||active!==session)throw e;
     res=await api('spin',request)
   }
   if(active!==session)return;
   result=res.play;
   await Promise.all(reels.map((el,i)=>reelMotion(el,i,+(old?.faces||initialFaces)[i],+result.faces[i])));
   if(active!==session)return;
   play=result;balance=result.score;pin=-1;loaded=true
 }catch(e){failed=e.message}
 finally{rolling=false;paintScore()}
 if(active!==session)return;
 if(failed){
   stopAuto();
   if(['expired','private','blocked'].includes(failed))return revoke(active,failed);
   loaded=false;
   const synced=await loadScore(active);
   if(synced)notice(t(play?.turn!==old?.turn?'changedGame':failed));
   return
 }
 celebrate(result);signal();
 if(balance===0){stopAuto();return notice(t('emptyBalance'))}
 if(autoRun&&amount>balance){stopAuto();notice(t('insufficient'))}
}
function lineup(faces,held=-1){
 return `<span class="lineup" role="img" aria-label="${[...faces].map(x=>faceName(+x)).join(', ')}">${[...faces].map((x,i)=>`<span class="${i===held?'kept':''}">${picture(+x)}</span>`).join('')}</span>`
}
function showRules(){
 if(rolling)return;
 const scores=[['111','seven'],['555','diamond'],['333','triple'],['303','pair'],['462',2],['473',3],['402','miss']];
 message('help',`<p class="gold"><b>${t('challenge')}</b></p><p>${t('guide')}</p>
 <p class="tip">${t('costHint')}</p><p class="small section">${t('recoveryRule')}</p>
 <div class="row prizeHeader"><span>${t('perSpin')} ${taka(amount)}</span><span>${t('net')}</span></div>
 ${scores.map(([faces,k])=>{
   const multiplier=typeof k==='number';
   const gain=multiplier?(k-1)*amount:k==='miss'?-amount:rules.awards[k];
   const label=multiplier?fmt(k)+'×':t(k==='triple'?'others':k);
   return `<div class="prizeRow">${lineup(faces)}<span>${label}</span><b class="${gain<0?'loss':'gain'}">${signed(gain)}</b></div>`
 }).join('')}
 <p class="small section">${t('math')}</p>
 <p class="small section">${t('holdRule')}</p><p class="section small">${t('autoRule')}</p><p class="small securityNote">${t('note')}</p>`)
}
function showOverview(){
 if(rolling)return;
 if(!session)return account();
 message('summary',details([row('balance',balanceText()),row('lastChange',play?.amount?signed(play.change):'…'),row('perSpin',taka(amount)),row('turns',fmt(play?.turn||0)),row('rounds',fmt(Math.floor((play?.promo_turn||0)/rules.interval))),row('lastwin',taka(play?.best||0))])+
 `<div class="stats">${[['pair',play?.pairs],['triple',play?.triples],['seven',play?.specials]].map(([k,v])=>`<div><span>${t(k)}</span><b>${fmt(v||0)}</b></div>`).join('')}</div>
 <p class="small">${t('note')}</p>`)
}
async function showPlays(before='',trail=[],fromDash=false){
 if(rolling)return;
 if(!session)return account();
 const active=session,version=++historyVersion;
 message('history',`<div id="playLog">${t('progress')}</div>`);
 try{
   $('dashBack').hidden=!fromDash;
   const data=await api('plays',{ticket:active.ticket,before});
   if(!panel.open||!$('playLog')||version!==historyVersion||active!==session)return;
   const when=new Intl.DateTimeFormat(options.bn?'bn-BD':'en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZone:'Asia/Dhaka'});
   $('playLog').innerHTML=data.rows.length?data.rows.map(r=>{
   const info=breakdown(r);
   return `<div class="logRow${wonJackpot(r)?' hasJackpot':''}">
   <span>${r.amount?t('spin')+' '+taka(r.amount):t('legacy')}<small>${when.format(r.stamp)}</small></span>
   ${lineup(r.faces,r.held)}<span><b class="${r.change<0?'loss':'gain'}">${signed(r.change,!!r.amount)}</b><small>${r.amount?t('balance')+' '+taka(r.score):fmt(r.score)}</small></span>
   ${info?`<small class="playBreakdown">${info}</small>`:''}</div>`}).join('')+
    `<div class="actions">${trail.length?'<button id="newer" class="action">'+t('newer')+'</button>':''}${data.more?'<button id="older" class="action">'+t('previous')+'</button>':''}</div>`:
    `<div class="empty"><i>${icon('history')}</i><h3>${t('noHistory')}</h3><p>${t('note')}</p></div>`;
   if(data.more)$('older').onclick=()=>showPlays(String(data.rows.at(-1).turn),[...trail,before],fromDash);
   if(trail.length)$('newer').onclick=()=>showPlays(trail.at(-1),trail.slice(0,-1),fromDash)
 }catch(e){
   if(active!==session)return;
   if(['expired','private','blocked'].includes(e.message))return revoke(active,e.message);
   if($('playLog')&&version===historyVersion)$('playLog').textContent=t(e.message)
 }
}
