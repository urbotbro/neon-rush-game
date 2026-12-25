import {playerWindow} from './admin.mjs';
import {randomInt} from 'node:crypto';
const rules={"opening":0,"defaultAmount":5,"interval":10,"awards":{"seven":2500,"diamond":1000,"triple":100,"pair":20,"miss":0}};

                                 
// Small balances retain the existing numeric wire format. Larger totals travel
// as decimal strings so neither JSON nor D1 rounds off a single credit.
                          
                                                                   
           
                                                                                                    
                                                      
                                                           
                                                                                                      
  
const zero=BigInt(0);
const credit=(v       )       =>Number.isSafeInteger(Number(v))?Number(v):v.toString();
const fields=['turn','faces','held','kind','amount','principal','jackpot','match_bonus','change',
 'score','best','pairs','triples','specials','stamp','promo_turn','reward','factor']         ;
const totals=new Set(['jackpot','change','score','best']);
const publicFields=fields.map(k=>totals.has(k)?
 `COALESCE(json_extract(exact_totals,'$.${k}'),${k}) AS ${k}`:k).join(',');
const storageValues=(play     )=>{
 const exact                      ={};
 const values=fields.map(k=>{
   const v=play[k];
   if(totals.has(k)&&typeof v==='string'){exact[k]=v;return 0}
   return v
 });
 return [...values,Object.keys(exact).length?JSON.stringify(exact):null]
};
const bad=(error       ,status=400)=>Response.json({error},{status,headers:{'Cache-Control':'private, no-store'}});
const ok=(value        )=>Response.json(value,{headers:{'Cache-Control':'private, no-store'}});
const validIndex=(n       )=>/^(0|[1-9]\d{0,9})$/.test(n);

// Old score-only entries remain intact. The latest old score carries into
// the starting play balance once, on the first spin with a cost.
function balanceFor(play          ,opening       ){
 return play?.amount ? play.score : opening+Number(play?.score||0)
}
// A disclosed, shuffled virtual promotion. L = loss, R = the next
// multiplier return, M = ordinary match, S/G = 777/diamonds, B = balance bonus.
// Each block of five has a single L. R must fit in the block, before B.
// Consequently every rolling five contains at most two losses, even across rounds.
export function makeRound(){
 const order=Array        (rules.interval).fill('M');
 order[9]='B';
 for(const loss of [randomInt(4),5+randomInt(3)]){
   order[loss]='L';order[loss+1]='R'
 }
 const open=order.map((c,i)=>c==='M'?i:-1).filter(i=>i>=0);
 for(const code of ['S','G'])order[open.splice(randomInt(open.length),1)[0]]=code;
 return order.join('')
}
                                           
const fixed=(c       )=>c==='S'||c==='G';
function canHold(p            ){
 if(!p||!p.promo_turn||p.promo_turn%rules.interval===0)return false;
 return !!p.promo_order&&!fixed(p.promo_order[p.promo_turn%rules.interval])
}
function visible(p       ){
 const {promo_order,...play}=p;
 return {...play,canHold:canHold(p)}
}
const combos=Array.from({length:216},(_,n)=>n.toString(6).padStart(3,'0'));
const finalFaces=combos.filter(s=>s!=='111'&&s!=='555');
const losses=combos.filter(s=>new Set(s).size===3);
const pairs=combos.filter(s=>new Set(s).size===2);
const triples=['000','222','333','444'];
function facesFor(code       ,held       ,previous            ,factor       ){
 if(code==='S')return '111';
 if(code==='G')return '555';
 const allowed=(s       )=>held<0||s[held]===previous .faces[held];
 let pool=code==='B'?finalFaces:losses;
 if(code==='M'){
   const three=triples.filter(allowed);
   pool=three.length&&randomInt(4)===0?three:pairs
 }
 const choices=pool.filter(allowed);
 const faces=choices[randomInt(choices.length)];
 if(code!=='R')return faces;
 // A dedicated 2× or 3× coin occupies a free reel on a multiplier spin.
 const slot=held===1?randomInt(2)*2:1;
 return faces.slice(0,slot)+(factor===2?'6':'7')+faces.slice(slot+1)
}
export function scoreSpin(previous            ,held       ,stamp       ,amount       ,opening=rules.opening)       {
 const start=BigInt(balanceFor(previous,opening));
 if(!Number.isSafeInteger(amount)||amount<=0||BigInt(amount)>start)throw new RangeError('amount');
 if(held!==-1&&(!canHold(previous)||!Number.isInteger(held)||held<0||held>2||Number(previous .faces[held])>=6))throw new RangeError('held');
 const turn=(previous?.turn||0)+1;
 const promo_turn=(previous?.promo_turn||0)+1;
 const index=(promo_turn-1)%rules.interval;
 const promo_order=index===0?makeRound():previous .promo_order ;
 const code=promo_order[index];
 const factor=code==='R'?2+randomInt(2):0;
 const faces=facesFor(code,held,previous,factor);
 const distinct=new Set(faces).size;
 const kind=code==='R'?'multiplier':faces==='111'?'seven':faces==='555'?'diamond':distinct===1?'triple':distinct===2?'pair':'miss';
 const reward       =code==='L'?'loss':code==='R'?'multiplier':code==='S'?'seven':code==='G'?'diamond':code==='B'?'double':'match';
 // Only one jackpot per winning spin. A symbol jackpot replaces the
 // normal award for that symbol. The balance jackpot can add a match.
 const jackpot=code==='B'?start:code==='S'?BigInt(rules.awards.seven):code==='G'?BigInt(rules.awards.diamond):zero;
 const match_bonus=fixed(code)||kind==='multiplier'?0:rules.awards[kind];
 // Multipliers describe the gross return including this spin's cost.
 const change=code==='L'?-BigInt(amount):code==='R'?BigInt(amount)*BigInt(factor-1):jackpot+BigInt(match_bonus);
 const score=start+change;
 const best=BigInt(previous?.best||0);
 return {turn,faces,held,stamp,kind,amount,principal:null,match_bonus,jackpot:credit(jackpot),
   promo_turn,promo_order,reward,factor,
   score:credit(score),change:credit(change),best:credit(code==='B'&&score>best?score:best),
   pairs:(previous?.pairs||0)+Number(kind==='pair'),
   triples:(previous?.triples||0)+Number(kind==='triple'||kind==='diamond'),
   specials:(previous?.specials||0)+Number(kind==='seven')}
}
export async function readPlays(db           ,profile       ,before=''){
 if(before&&!validIndex(before))return bad('invalid');
 const page=await db.prepare(`SELECT ${publicFields} FROM nr_spins
    WHERE profile=? AND turn<? ORDER BY turn DESC LIMIT 11`).bind(profile,Number(before||Number.MAX_SAFE_INTEGER)).all      ();
 return ok({rows:page.results.slice(0,10),more:page.results.length>10})
}
export async function arcade(db           ,profile       ,marker       ,input      ,now       ,opening       ){
 const {action,turn='',held='',rid=''}=input;
 if(action==='plays')return readPlays(db,profile,input.before);
 const latest=()=>db.prepare(`SELECT ${publicFields},promo_order FROM nr_spins WHERE profile=? ORDER BY turn DESC LIMIT 1`).bind(profile).first        ();
 if(action==='game'){
   const play=await latest()||null;
   return ok({play:play?visible(play):null,balance:balanceFor(play,opening),...await playerWindow(db,now)})
 }
 if(action!=='spin'||!validIndex(input.amount)||input.amount==='0'||!validIndex(turn)||!/^(-1|0|1|2)$/.test(held)||!/^([0-9a-f]{32})$/.test(rid)||
   Object.keys(input).some(k=>!['action','turn','held','rid','ticket','amount'].includes(k)))return bad('invalid');
 const pin=Number(held),amount=Number(input.amount);
 const previous=await latest();
 const replay=async()=>{
   const saved=await db.prepare(`SELECT ${publicFields},promo_order FROM nr_spins WHERE profile=? AND rid=?`).bind(profile,rid).first        ();
   return saved&&saved.turn===Number(turn)+1&&saved.held===pin&&saved.amount===amount?ok({play:visible(saved)}):bad('changedGame',409)
 };
 if(Number(turn)!==(previous?.turn||0))return replay();
 if(pin>=0&&(!canHold(previous)||Number(previous .faces[pin])>=6))return bad('invalid');
 if(BigInt(amount)>BigInt(balanceFor(previous,opening)))return bad('insufficient');
 if(previous&&now-previous.stamp<850)return bad('cooldown',429);
 const item=scoreSpin(previous,pin,now,amount,opening);
 // One insert races safely against concurrent spins, blocks, reset and sign-out.
 const values=[profile,rid,item.promo_order,...storageValues(item)];
 const saved=await db.prepare(`INSERT INTO nr_spins(profile,rid,promo_order,${fields.join(',')},exact_totals)
   SELECT ${values.map(()=>'?').join(',')}
   WHERE EXISTS(SELECT 1 FROM nr_presence a JOIN nr_profiles p ON a.profile=p.id
     WHERE a.marker=? AND p.id=? AND p.blocked=0)
     AND NOT EXISTS(SELECT 1 FROM nr_promotion WHERE id=1 AND (starts>? OR (ends>0 AND ends<=?)))
     AND COALESCE((SELECT MAX(turn) FROM nr_spins WHERE profile=?),0)=?
   ON CONFLICT DO NOTHING`).bind(...values,marker,profile,now,now,profile,Number(turn)).run();
 if(saved.meta.changes)return ok({play:visible(item)});
 const existing=await replay();
 if(existing.ok)return existing;
 const {promotion}=await playerWindow(db,now);
 if(promotion&&(now<promotion.starts||(promotion.ends&&now>=promotion.ends)))return bad('promoClosed',409);
 return existing
}
