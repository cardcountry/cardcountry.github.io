/*! © 2026 Card Country · META LAB | www.cardcountrymetalab.run.place/rights.html */
(function(root){
'use strict';
// P(at least one early card) for the first opening hand, before redraws.
function opening(deck,size){
 if(deck.n<size)return null;
 let miss=1;
 for(let i=0;i<size&&miss>0;i++)miss*=1-deck.ready/(deck.n-i);
 return Math.round(10000*(1-miss))/100;
}
// Re-sample the entire hand. On a missed draw, cards go back into the pool.
// A pathological deck or random stream must never make a worker loop forever.
function redraw(side,size){
 for(let attempt=0;attempt<4096;attempt++){
  const pile=side.d.deck.slice();
  for(let j=pile.length-1;j>0;j--){
   const pick=Math.floor(side.rand()*(j+1));
   [pile[pick],pile[j]]=[pile[j],pile[pick]];
  }
  const hand=pile.splice(-size);
  if(hand.some(x=>x.early)){
   side.pile=pile;
   side.cards=hand;
   return;
  }
 }
 throw Error('Mulligan limit reached');
}
// Choose the least sufficient single printed counter first. Otherwise combine
// character counters using large values first and minimize waste on the last.
function defend(hand,need){
 const cards=[];
 for(let index=0;index<hand.length;index++){
  const c=hand[index];
  if(c.kind==='character'&&c.counter>0)cards.push({index,power:c.counter});
 }
 cards.sort((a,b)=>a.power-b.power);
 const used=[];
 while(cards.length&&need>=0){
  const best=cards.find(c=>c.power>need)||cards.pop();
  used.push(best.index);
  need-=best.power;
 }
 if(need>=0)return false;
 for(const i of used.sort((a,b)=>b-a))hand.splice(i,1);
 return true;
}
// Auto compares the strongest affordable one- and two-unit plans. Score
// immediate board strength, break ties by unspent resources, then re-plan.
// Work on hand indices because two physical copies can share a parsed object.
function deploy(hand,canPlay,budget,slots,usesAP){
 const cost=c=>usesAP?c.ap:c.cost;
 let best=-1,maxPower=-Infinity,spent=Infinity;
 for(let i=0;i<hand.length;i++){
  const c=hand[i];
  if(!c.fighter||!canPlay(c))continue;
  const left=budget-cost(c);
  let power=c.power,price=cost(c);
  if(slots>1){
   for(let j=0;j<hand.length;j++){
    const next=hand[j];
    if(j===i||!next.fighter||!canPlay(next)||cost(next)>left)continue;
    const both=c.power+next.power,total=cost(c)+cost(next);
    if(both>power||both===power&&total<price){power=both;price=total}
   }
  }
  if(power>maxPower||power===maxPower&&(price<spent||price===spent&&c.power>hand[best].power)){
   best=i;maxPower=power;spent=price;
  }
 }
 return best<0?null:hand.splice(best,1)[0];
}
const counts=()=>({trials:0,winsA:0,winsB:0,draws:0});
// Keep only histograms, never hands or replays. A is a deck identity, not
// necessarily the starting seat. A score is an increase in model points.
function timing(limit){
 const firstAttackByRound=Array(limit).fill(0);
 const firstScoreByRound=Array(limit).fill(0);
 function record(attack,score){
  if(attack)firstAttackByRound[attack-1]++;
  if(score)firstScoreByRound[score-1]++;
 }
 const sum=hist=>hist.reduce((n,count)=>n+count,0);
 const mean=(hist,n)=>n?Math.round(100*hist.reduce((v,count,i)=>v+(i+1)*count,0)/n)/100:null;
 function summarize(trials){
  const attacked=sum(firstAttackByRound),scored=sum(firstScoreByRound);
  return {
   attacked,noAttack:trials-attacked,attackedBy2:firstAttackByRound[0]+firstAttackByRound[1],
   meanFirstAttack:mean(firstAttackByRound,attacked),firstAttackByRound,
   scored,noScore:trials-scored,meanFirstScore:mean(firstScoreByRound,scored),firstScoreByRound
  };
 }
 return {record,summarize};
}
function create(options,a,b,profile,t){
 const {roundLimit=12,styleA='auto',styleB='auto',first='alternate',trials=500}=options;
 const styles=['auto','tempo','power'];
 if(!Number.isInteger(roundLimit)||roundLimit<6||roundLimit>24||!styles.includes(styleA)||!styles.includes(styleB)){
  throw Error(t('请核对策略及回合上限（6–24）。','請核對策略及回合上限（6–24）。','Check strategies and round limit (6–24).','戦略とターン上限（6～24）を確認してください。'));
 }
 const split={first:counts(),second:counts()};
 const byRound=Array.from({length:roundLimit},(_,i)=>({round:i+1,...counts()}));
 const sideA=timing(roundLimit),sideB=timing(roundLimit);
 let rounds=0;
 function play(g,second,stream,totalsA,totalsB,policy,setup,turn,random){
  // Draw streams belong to each seat. A redraw cannot alter the other hand.
  const setupSide=(deck,lead,total,style)=>setup(g,deck,lead,random(Math.floor(stream()*4294967296)),total,styles.indexOf(style)||policy,true);
  const lead=second?setupSide(b,true,totalsB,styleB):setupSide(a,true,totalsA,styleA);
  const reply=second?setupSide(a,false,totalsA,styleA):setupSide(b,false,totalsB,styleB);
  let result=0,last=0,leadAttack=0,replyAttack=0,leadScore=0,replyScore=0;
  for(let i=1;i<=roundLimit;i++){
   rounds++;
   last=i;
   turn(g,lead,reply,i);
   if(!leadAttack&&lead.active)leadAttack=i;
   if(!leadScore&&lead.points>0)leadScore=i;
   if(lead.points>=reply.d.goal){result=second?-1:1;break}
   turn(g,reply,lead,i);
   if(!replyAttack&&reply.active)replyAttack=i;
   if(!replyScore&&reply.points>0)replyScore=i;
   if(reply.points>=lead.d.goal){result=second?1:-1;break}
  }
  (second?sideB:sideA).record(leadAttack,leadScore);
  (second?sideA:sideB).record(replyAttack,replyScore);
  lead.totals.goal+=Math.min(1,lead.points/reply.d.goal);
  reply.totals.goal+=Math.min(1,reply.points/lead.d.goal);
  const outcome=result===1?'winsA':result===-1?'winsB':'draws';
  for(const bucket of [second?split.second:split.first,byRound[last-1]]){
   bucket.trials++;
   bucket[outcome]++;
  }
  return result;
 }
 function finish(g,assumptions){
  if(g==='ptcg')assumptions[1]=t('起手没有基础宝可梦时整手洗回重抽。按阶段模拟进化与击倒，每次一奖赏，未计对手补抽。','起手沒有基礎寶可夢時整手洗回重抽。按階段模擬進化與擊倒，每次一獎賞，未計對手補抽。','Full-hand redraws until a Basic is drawn when available. Stage-only evolution and one Prize per KO. No opponent bonus draws.','たねがある場合は引くまで初手を引き直します。進化は段階のみ、きぜつはサイド1枚、相手の追加ドローなし。');
  if(g==='opcg')assumptions[1]=t('模拟 DON!! 曲线、领袖生命及多张角色反击。仅攻击领袖。','模擬 DON!! 曲線、領袖生命及多張角色反擊。僅攻擊領袖。','DON!! ramp, leader life and combined Character counters. Only Leaders are targeted.','ドン!!、ライフ、複数のキャラのカウンターを使用。リーダーのみを攻撃。');
  assumptions[2]=t('起手 '+profile.hand+' 张，每方上限 '+roundLimit+' 回合。未决计平局。轮流先攻时每两局使用同一组随机数。','起手 '+profile.hand+' 張，每方上限 '+roundLimit+' 回合。未決計平局。輪流先攻時每兩局使用同一組隨機數。','Opening hand of '+profile.hand+'. Up to '+roundLimit+' turns each. Unresolved games count as draws. Alternating trials share a seed in pairs.','初手'+profile.hand+'枚、各'+roundLimit+'ターン。未決着は引き分け。先後交替は2試合ずつ同じシード。');
  // Weighted Hoeffding bounds. Alternating pairs share a seed and count as
  // one cluster of weight 2 / trials. An unpaired final trial weighs 1 / trials.
  const squares=first==='alternate'?4*Math.floor(trials/2)+trials%2:trials;
  const radius=Math.sqrt(Math.log(40)*squares/2);
  function interval(wins){
   return [Math.max(0,Math.floor((wins-radius)*1000/trials)/10),Math.min(100,Math.ceil((wins+radius)*1000/trials)/10)];
  }
  return {model:'Arena 2.0',roundLimit,styleA,styleB,...split,meanRounds:Math.round(rounds*100/trials)/100,
   byRound,sideA:sideA.summarize(trials),sideB:sideB.summarize(trials),
   openingA:opening(a,profile.hand),openingB:opening(b,profile.hand),
   boundsA:interval(split.first.winsA+split.second.winsA),boundsB:interval(split.first.winsB+split.second.winsB)};
 }
 return {play,finish};
}
root.CardLabAdvanced=Object.freeze({create,redraw,defend,deploy});
})(typeof self!=='undefined'?self:globalThis);
