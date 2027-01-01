/*! Card Country · MetaLab | deterministic match rules, Arena 2.1 */
(function(root){
'use strict';
// Exact print IDs only. Costs use F=Fire, P=Psychic, L=Lightning, G=Grass,
// T=Fighting and C=Colorless. The last field names a supported modifier.
const pokemon={
 'JP-49971':[70,1,null,[['P',10],['FP',40]]],
 'JP-49972':[90,1,'JP-49971',[['FP',70]]],
 'JP-45862':[320,2,'JP-49972',[['C',70],['FP',200,'spread']]],
 'JP-46894':[60,1,null,[['PP',30]]],
 'JP-46895':[90,1,'JP-46894',[['PP',50]]],
 'JP-46896':[160,1,'JP-46895',[['PPC',150]]],
 'JP-49956':[30,1,null,[['',10,'lock']]],
 'JP-48354':[120,1,null,[['F',20,'ex']]],
 'JP-46058':[210,2,null,[['CCC',100]]],
 'JP-50067':[170,2,null,[['CCC',60,'return']]],
 'JP-47235':[190,2,null,[['PC',20,'benches']]],
 'JP-45532':[240,2,null,[['LT',70,'discard']]],
 'JP-45856':[210,2,null,[['GGG',30,'attached']]],
 'JP-48466':[300,3,null,[['CCC',200,'flip']]],
 'JP-46324':[210,2,null,[['PPC',200,'rest']]],
 'JP-45556':[220,2,null,[['GGC',180,'rest']]]
};
const energyIds={'JP-50746':'F','JP-50749':'P','JP-42944':'G','JP-42947':'L','JP-42949':'T'};
const energyNames={Fire:'F',Psychic:'P',Grass:'G',Fighting:'T',Lightning:'L',Water:'W',Metal:'M',Darkness:'D',Colorless:'C'};
const symbols={炎:'F',火:'F',超:'P',草:'G',闘:'T',斗:'T',鬥:'T',雷:'L',水:'W',鋼:'M',钢:'M',steel:'M',悪:'D',惡:'D',恶:'D',dark:'D',無:'C'};
function basicType(name){
 const en=/^(?:Basic )?(Fire|Psychic|Grass|Fighting|Lightning|Water|Metal|Darkness) Energy$/.exec(name);
 const jp=/^基本\[?([^\]]+?)\]?(?:エネルギー|能量)$/.exec(name);
 return en?energyNames[en[1]]:jp?symbols[jp[1]]:'';
}
function printedMoves(text){
 const moves=[];
 const attacks=String(text||'').split('ワザ\n')[1]?.split(/\n(?:弱点|特別なルール)/)[0]||'';
 for(const [,icons,damage] of attacks.matchAll(/^((?:\[[^\]\n]+\])+)[^\n]*? (\d{1,3})$/gm)){
  const costs=[...icons.matchAll(/\[([^\]]+)\]/g)].map(m=>symbols[m[1]]);
  if(costs.every(Boolean)&&+damage>0)moves.push([costs.join(''),+damage]);
 }
 return moves;
}
const num=v=>v!==null&&v!==''&&Number.isFinite(+v)?+v:null;
function decorate(game,c,row,src){
 c.id=String(row.id||src.id||row.code||src.code||'').replace(/_p\d+$/i,'');
 if(game==='ptcg'){
  if(c.kind==='energy'){
   c.energyType=energyIds[c.id]||energyNames[src.energyType]||basicType(src.name||row.name)||'';
   if(!c.energyType)c.estimated=true;
   return;
  }
  if(!c.fighter)return;
  const print=pokemon[c.id];
  c.identity=src.printName||src.name||c.id;
  if(print){
   [c.hp,c.prizes,c.from,c.moves]=print;
   c.estimated=false;
  }else{
   c.from=src.printFrom||src.evolveFrom||null;
   c.hp=num(src.hp??row.hp)||Number(src.effect?.match(/\bHP\s*(\d+)/i)?.[1]);
   c.prizes=Number(src.effect?.match(/サイドを([23])枚/)?.[1])||(src.suffix==='ex'?2:1);
   c.moves=(src.attacks||[]).filter(a=>Number(a.damage)>0&&Array.isArray(a.cost)&&a.cost.every(k=>energyNames[k]))
    .map(a=>[a.cost.map(k=>energyNames[k]).join(''),Number(a.damage)]);
   if(!c.moves.length)c.moves=printedMoves(src.effect);
   if(!c.hp||!c.moves.length){
    // Estimated combat is counted and flagged, never treated as a printed effect.
    c.estimated=true;
    c.hp=c.hp||[90,140,220][c.stage];
    if(!c.moves.length)c.moves=[['C'.repeat(c.cost),[50,90,150][c.stage]]];
   }else c.estimated=false;
   if(c.stage&&!c.from)c.estimated=true;
  }
  c.cost=Math.min(...c.moves.map(m=>m[0].length));
  c.power=c.hp/70+Math.max(...c.moves.map(m=>m[1]))/60;
 }else if(game==='unionarena'){
  const req=/^\[([A-Za-z]+)(\d+|-)\]$/.exec(src.requiredEnergy);
  const gen=/^\[(Purple|Yellow|Red|Green|Blue|White)(\1)?\]$/.exec(src.generatedEnergy);
  if(req){
   c.requires=req[1];
   if(req[2]==='-'&&src.identity?.required?.some(x=>/0\.png$/.test(x))&&num(src.bp)!==null&&num(src.ap)!==null)c.estimated=false;
  }
  if(gen){c.produces=gen[1];c.gen=gen[2]?2:1}
  if(c.fighter&&(!num(src.ap)||!src.generatedEnergy))c.estimated=true;
 }else if(game==='gcg'){
  c.attack=num(src.ap??row.ap)??Math.round(c.power);
  c.hp=num(src.hp??row.hp)||Math.max(1,Math.round(c.power));
  if(c.fighter&&(num(src.ap??row.ap)===null||!num(src.hp??row.hp)||num(src.level??row.level)===null))c.estimated=true;
  c.blocker=/^<Blocker>/.test(src.effect||'');
 }else if(game==='opcg'){
  c.blocker=/^\[Blocker\]/.test(src.effect||'');
  c.rush=/^\[Rush\]/.test(src.effect||'');
  c.cross=String(src.traits||'').split('/').includes('Cross Guild');
 }
}
function shuffle(s){
 for(let i=s.pile.length-1;i>0;i--){
  const j=Math.floor(s.rand()*(i+1));
  [s.pile[i],s.pile[j]]=[s.pile[j],s.pile[i]];
 }
}
function draw(s,n=1){
 while(n-->0&&s.pile.length)s.cards.push(s.pile.pop());
}
function take(cards,ok,score=()=>0){
 let best=-Infinity,index=-1;
 for(let i=0;i<cards.length;i++)if(ok(cards[i])){
  const x=score(cards[i]);
  if(x>best){best=x;index=i}
 }
 return index<0?null:cards.splice(index,1)[0];
}
const fighter=(card,entered)=>({card,entered,damage:0,energy:[],rested:false});
function bench(s,round){
 while(s.board.length<6){
  const c=take(s.cards,x=>x.kind==='basic',x=>x.power-(s.style===1?x.cost*3:0));
  if(!c)break;
  s.board.push(fighter(c,round));
 }
}
function setup(s){
 const g=s.game;
 if(g==='ptcg'){
  s.board=s.board.map(c=>fighter(c,0));
  bench(s,0);
  s.reserve=s.pile.splice(-6);
  return;
 }
 const size=g==='unionarena'?7:5;
 // One optional redraw. GCG and UA set the old hand aside until the replacement is drawn.
 const keep=c=>g==='gcg'?c.fighter&&c.level<=4&&c.cost<=4:c.early;
 if(s.d.deck.some(keep)&&!s.cards.some(keep)){
  const old=s.cards;
  s.cards=[];
  if(g==='opcg'){s.pile.push(...old);shuffle(s)}
  draw(s,size);
  if(g!=='opcg'){s.pile.push(...old);shuffle(s)}
  s.mulligans=1;
 }
 s.reserve=s.pile.splice(-(g==='opcg'?s.d.goal-1:g==='gcg'?6:7));
 if(g==='gcg')s.baseHP=3;
 if(g==='opcg')s.don=0;
}
function start(g,lead,reply){
 if(!['ptcg','opcg','gcg','unionarena'].includes(g))return;
 setup(lead);setup(reply);
 if(g==='ptcg'){
  const delta=(lead.mulligans||0)-(reply.mulligans||0);
  if(delta){
   const s=delta>0?reply:lead;
   draw(s,Math.abs(delta));bench(s,0);
  }
 }
}
function compatible(card,base){
 return card.stage===base.stage+1&&!!card.from&&(card.from===base.id||card.from===base.identity);
}
function evolve(s,round){
 if(round===1)return;
 for(const u of s.board){
  if(u.entered>=round)continue;
  let next;
  if(!u.card.stage&&s.itemLock!==round&&s.cards.some(c=>c.id==='JP-48468')){
   next=take(s.cards,c=>c.stage===2&&pokemon[c.from]?.[2]===u.card.id);
   if(next)take(s.cards,c=>c.id==='JP-48468');
  }
  next=next||take(s.cards,c=>compatible(c,u.card),c=>c.power);
  if(next){u.card=next;u.entered=round;u.lock=0}
 }
}
function payable(cost,energy){
 if(cost.length>energy.length)return false;
 const types=energy.map(e=>e.energyType);
 for(const t of cost)if(t!=='C'){
  const i=types.indexOf(t);
  if(i<0)return false;
  types.splice(i,1);
 }
 return true;
}
function attach(s,unit){
 const needs=unit.card.moves.slice().sort((a,b)=>b[1]-a[1])[0][0].split('');
 for(const energy of unit.energy){
  const i=needs.indexOf(energy.energyType);
  if(i>=0)needs.splice(i,1);
 }
 const c=take(s.cards,c=>c.kind==='energy',c=>needs.includes(c.energyType)?1:0);
 if(c)unit.energy.push(c);
}
function pokemonTurn(s,o,r){
 const u=s.board[0],v=o.board[0];
 if(!u||!v)return 0;
 if(r>1||!s.first){
  if(take(s.cards,c=>c.id==='JP-47148')){
   const a=take(s.pile,c=>!!c.energyType),b=a&&take(s.pile,c=>c.energyType&&c.energyType!==a.energyType);
   if(a)s.cards.push(a);
   if(b)u.energy.push(b);
   shuffle(s);
  }else if(s.cards.length<=5&&take(s.cards,c=>c.id==='JP-48443')){
   s.pile.push(...s.cards);s.cards=[];shuffle(s);draw(s,s.reserve.length===6?8:6);
  }
 }
 if(s.itemLock!==r&&s.board.length<6&&take(s.cards,c=>c.id==='JP-48467')){
  for(let i=0;i<2&&s.board.length<6;i++){
   const c=take(s.pile,c=>c.kind==='basic'&&c.hp<=70);
   if(c)s.board.push(fighter(c,r));
  }
  shuffle(s);
 }
 bench(s,r);evolve(s,r);
 for(const p of s.board){
  if(p.card.id==='JP-45856'){
   const grass=take(s.cards,c=>c.energyType==='G');
   if(grass){p.energy.push(grass);draw(s)}
  }
 }
 if(u.card.id==='JP-48466')draw(s,2);
 attach(s,u);
 if(s.first&&r===1||u.lock===r)return 0;
 const attack=u.card.moves.filter(m=>payable(m[0],u.energy)).sort((a,b)=>b[1]-a[1])[0];
 if(!attack)return 0;
 let [,damage,effect]=attack;
 if(effect==='ex'&&v.card.prizes>1)damage+=90;
 if(effect==='benches')damage+=20*(s.board.length+o.board.length-2);
 if(effect==='attached')damage+=30*(u.energy.length+v.energy.length);
 if(effect==='rest')u.lock=r+1;
 if(effect==='lock')o.itemLock=r+(s.first?0:1);
 if(effect==='flip')for(let i=0;i<64&&s.rand()<.5;i++)damage+=50;
 if(effect==='discard'){
  const target=Math.ceil((v.card.hp-v.damage)/70);
  let n=0;
  for(const p of [...s.board.slice(1),u])for(let i=p.energy.length-1;i>=0&&n<target;i--){
   if(p.energy[i].energyType){p.energy.splice(i,1);n++}
  }
  damage=n*70;
 }
 v.damage+=damage;
 if(effect==='spread'){
  let left=60;
  const targets=o.board.slice(1).sort((a,b)=>(a.card.hp-a.damage)-(b.card.hp-b.damage));
  for(const p of targets){
   const delta=Math.min(left,p.card.hp-p.damage);p.damage+=delta;left-=delta;
   if(!left)break;
  }
 }
 if(effect==='return'){
  s.cards.push(u.card,...u.energy);s.board.shift();
  if(!s.board.length)s.lost=true;
 }
 for(let i=o.board.length-1;i>=0;i--){
  const p=o.board[i];
  if(p.damage<p.card.hp)continue;
  o.board.splice(i,1);
  for(let j=0;j<p.card.prizes&&s.reserve.length;j++){s.points++;s.cards.push(s.reserve.pop())}
 }
 if(!o.board.length)o.lost=true;
 return 1;
}
function choose(s,budget,can,slots){
 return s.style?take(s.cards,c=>c.fighter&&can(c),c=>c.power-(s.style===1?2*c.cost:0)):
  root.CardLabAdvanced.deploy(s.cards,can,budget,slots,false);
}
function remove(s,unit){const i=s.board.indexOf(unit);if(i>=0)s.board.splice(i,1)}
function refresh(s){for(const unit of s.board)unit.rested=false}
function block(o){
 return o.board.filter(x=>!x.rested&&x.card.blocker).sort((a,b)=>a.card.power-b.card.power)[0];
}
// Resolve only verified zero-cost events. Plan on a copy so an insufficient
// response cannot consume a card. A 3000 counter always costs another card.
function defendLeader(s,need){
 const value=c=>{
  if(c.kind==='character')return c.counter||0;
  if(c.id==='OP15-078')return 1000;
  if(['OP15-074','OP15-075','OP15-076'].includes(c.id)&&s.d.leader.id==='OP15-058')return 2000;
  if(c.id==='OP13-076'||c.id==='OP18-059')return 3000;
  return 0;
 };
 const hand=s.cards.slice();
 let draws=0;
 while(need>=0){
  const best=take(hand,c=>value(c)>0&&(value(c)<3000||hand.length>1),c=>{
   const x=value(c);
   return x>need?10000-x:x;
  });
  if(!best)return false;
  const x=value(best);
  if(x===3000)take(hand,()=>true,c=>-value(c)-(c.power||0));
  if(best.id==='OP15-078'&&s.don<=6)draws++;
  need-=x;
 }
 s.cards=hand;
 if(draws){
  draw(s,draws);
  if(!s.pile.length)s.lost=true;
 }
 return true;
}
function opTurn(s,o,r){
 const enel=s.d.leader.id==='OP15-058';
 const cap=enel?6:10;
 s.don=Math.min(cap,s.don+(r===1&&s.first?1:2));
 let budget=s.don,locked=false,unblockable=false;
 if(enel&&r>=2&&s.don<cap){
  budget++;s.don=Math.min(cap,s.don+5);
 }
 refresh(s);
 const buggy=s.d.leader.id==='OP09-042';
 const trash=()=>take(s.cards,()=>true,x=>-(x.counter||0)/1000-(x.power||0));
 function play(c){
  const u=fighter(c,r);
  s.board.push(u);
  if(c.id==='OP18-047'&&buggy)unblockable=true;
  if(c.id==='OP09-048'||c.id==='ST25-003'){draw(s,2);trash()}
  if(c.id==='OP16-051'&&s.cards.length<=5)draw(s,2);
  if(c.id==='ST25-001'&&buggy){draw(s,3);trash();trash()}
  if(c.id==='EB05-021')draw(s,2);
  if(!s.pile.length){s.lost=true;return}
  // Follow-up characters must strictly decrease in cost (9 -> 8 -> 4).
  if(c.id==='ST25-003'||c.id==='EB05-021'){
   const max=c.id==='ST25-003'?4:8;
   if(s.board.length<5){
    const child=take(s.cards,x=>x.fighter&&x.cross&&x.cost<=max&&x.cost<c.cost,x=>x.power);
    if(child)play(child);
   }
   if(c.id==='EB05-021')locked=true;
  }
  if(c.id==='OP09-051'){
   const other=take(o.board,()=>true,x=>x.card.power);
   if(other)o.pile.unshift(other.card);
   if(s.board.filter(p=>p.card.cost>=5).length<5){remove(s,u);s.pile.unshift(c)}
  }
  if(['OP15-061','OP15-066','OP15-067'].includes(c.id)&&s.don>budget&&r<4){
   s.don--;draw(s);if(!s.pile.length)s.lost=true;
  }
 }
 // Buggy may pay five and discard another card for a Cross Guild character.
 if(buggy&&budget>=5&&s.cards.length>1&&s.board.length<5){
  const c=take(s.cards,c=>c.fighter&&c.cross&&c.cost>5,c=>c.power);
  if(c){
   trash();
   budget-=5;play(c);
  }
 }
 if(s.lost)return 0;
 while(!locked&&budget>0&&s.board.length<5){
  const c=choose(s,budget,c=>c.cost<=budget,5-s.board.length);
  if(!c)break;
  budget-=c.cost;play(c);
  if(s.lost)return 0;
 }
 if(r===1)return 0;
 const attackers=s.board.filter(x=>x.entered<r||x.card.rush||(x.card.id==='OP15-067'&&s.don<=6));
 // Rested DON!! attachment is capped by the actual non-active pool.
 const bonus=enel?Math.min(4,s.don-budget):0;
 const recipient=attackers.slice().sort((a,b)=>b.card.power-a.card.power)[0];
 attackers.push(fighter(s.d.leader,0));
 attackers.sort((a,b)=>b.card.power-a.card.power);
 let attempts=0;
 for(const u of attackers){
  if(u.card.blocker&&s.style!==1&&o.points>=s.d.goal-2&&s.points<o.d.goal-1)continue;
  const boost=s.don<=6&&['OP15-060','OP15-118'].includes(u.card.id)?2:0;
  const base=u.card.power+boost+(u===recipient?bonus:0);
  const gap=Math.max(0,o.d.leader.power-base);
  if(gap>budget)continue;
  const give=Math.min(budget,Math.max(gap,s.style===2?3:1));
  const power=base+give;
  budget-=give;u.rested=true;attempts++;
  const enabled=o.board.filter(x=>x.card.cost>=5).length>=2;
  const blocker=u.card===s.d.leader&&unblockable?null:o.board.filter(x=>!x.rested&&
   (x.card.blocker||enabled&&['ST25-002','ST25-005'].includes(x.card.id))).sort((a,b)=>a.card.power-b.card.power)[0];
  if(blocker){
   blocker.rested=true;
   if(power>=blocker.card.power+(blocker.card.id==='ST25-002'?5:0)){
    remove(o,blocker);
    if(blocker.card.id==='ST25-005'&&o.d.leader.id==='OP09-042'&&o.cards.length<=3){
     draw(o);if(!o.pile.length){o.lost=true;break}
    }
   }
   continue;
  }
  const need=Math.round(1000*(power-o.d.leader.power));
  if(defendLeader(o,need)){if(o.lost)break;continue}
  s.points++;
  if(!o.reserve.length)break;
  o.cards.push(o.reserve.pop());
 }
 return attempts;
}
function gcgTurn(s,o,r){
 refresh(s);
 const regular=Math.min(10,r);
 let budget=regular+(s.first||!s.ex?0:1);
 const can=c=>c.cost<=budget&&c.level<=regular+(!s.first&&s.ex?1:0);
 function pay(c){budget-=c.cost;if(!budget)s.ex=false}
 while(s.board.length<6){
  const c=choose(s,budget,can,6-s.board.length);
  if(!c)break;
  pay(c);s.board.push(fighter(c,r));
 }
 if(!s.baseHP){
  const base=take(s.cards,c=>c.kind==='base'&&can(c),c=>c.hp);
  if(base){pay(base);s.baseHP=base.hp}
 }
 let attempts=0,held=false;
 const attackers=s.board.filter(u=>u.entered<r&&u.card.attack>0).sort((a,b)=>b.card.attack-a.card.attack);
 for(const u of attackers){
  if(!held&&u.card.blocker&&s.style!==1&&o.board.length&&attackers.length>1&&s.points<o.d.goal-1){held=true;continue}
  u.rested=true;attempts++;
  const defender=block(o);
  if(defender){
   defender.rested=true;
   defender.damage+=u.card.attack;
   u.damage+=defender.card.attack;
   if(defender.damage>=defender.card.hp)remove(o,defender);
   if(u.damage>=u.card.hp)remove(s,u);
   continue;
  }
  if(o.baseHP>0){o.baseHP=Math.max(0,o.baseHP-u.card.attack);continue}
  s.points++;
  if(!o.reserve.length)break;
  o.reserve.pop();
 }
 return attempts;
}
function uaTurn(s,o,r){
 refresh(s);
 let ap=r===1?(s.first?1:2):Math.min(r,3);
 const energy=color=>s.back.reduce((n,c)=>n+(!color||color===c.produces?c.gen:0),0);
 const can=c=>c.ap<=ap&&c.cost<=energy(c.requires);
 // Move before deploying. A unit from the previous round is now active.
 if(s.board.length<4&&s.back.length){
  const c=take(s.back,c=>c.fighter&&(energy()-c.gen>=3||r>=4&&!s.board.length),c=>c.power-c.gen);
  if(c)s.board.push(fighter(c,r-1));
 }
 while(ap>0&&s.back.length<4&&energy()<4){
  const c=take(s.cards,c=>(c.fighter||c.kind==='stage')&&can(c),c=>c.gen*10-c.power);
  if(!c)break;
  s.back.push(c);ap-=c.ap;
  if(energy()>=2&&s.cards.some(x=>x.fighter&&can(x)))break;
 }
 while(ap>0&&s.board.length<4){
  const c=take(s.cards,c=>c.fighter&&can(c),c=>c.power-(s.style===1?c.ap:0));
  if(!c)break;
  const unit=fighter(c,r);unit.rested=true;s.board.push(unit);ap-=c.ap;
 }
 let attempts=0;
 const attackers=s.board.filter(u=>!u.rested).sort((a,b)=>b.card.power-a.card.power);
 for(const u of attackers){
  if(s.style!==1&&attempts&&u===attackers.at(-1)&&o.board.length&&s.points<6&&o.points>=4)break;
  u.rested=true;attempts++;
  const ready=o.board.filter(x=>!x.rested).sort((a,b)=>a.card.power-b.card.power);
  const blocker=ready.find(x=>x.card.power>u.card.power)||(s.points>=5?ready[0]:null);
  if(blocker){
   blocker.rested=true;
   if(u.card.power>=blocker.card.power)remove(o,blocker);
  }else{
   o.reserve.pop();s.points++;
   if(!o.reserve.length)break;
  }
 }
 return attempts;
}
function step(g,s,o,r,legacy){
 if(g==='riftbound'||g==='marvel'){legacy(g,s,o,r);return}
 if(!['opcg','unionarena'].includes(g)||r>1||!s.first){
  if(g==='ptcg'&&!s.pile.length){s.lost=true;return}
  draw(s);
  if(g!=='ptcg'&&!s.pile.length){s.lost=true;return}
 }
 const attempts=g==='unionarena'?uaTurn(s,o,r):g==='ptcg'?pokemonTurn(s,o,r):g==='opcg'?opTurn(s,o,r):gcgTurn(s,o,r);
 if(attempts){
  if(!s.active&&r<=2)s.totals.fast++;
  s.active=true;
  s.totals.attacks+=attempts;
 }
 if(r<=2&&!s.board.length)s.totals.empty++;
}
function describe(game,t){
 switch(game){
 case 'unionarena':return t('按先后攻分配 AP，处理前线、能量线、休息与阻挡。未模拟突袭、事件及触发。','依先後攻分配 AP，處理前線、能量線、休息與阻擋。未模擬突襲、事件及觸發。','Seat-specific AP, movement, rest and blocking. No Raid, Events or Triggers.','先後のAP、移動、レスト、ブロックを処理。レイド、イベント、トリガーは未対応。');
 case 'opcg':return t('按领袖放置生命牌，模拟反击、部分阻挡、艾尼路和巴基的领袖效果。仅以领袖为攻击目标，不结算触发。','依領袖放置生命牌，模擬反擊、部分阻擋、艾涅爾和巴基的領袖效果。僅攻擊領袖，不結算觸發。','Leader Life, counters, selected Blockers and Enel/Buggy Leader actions. Leader targets only. No Triggers.','ライフ、カウンター、一部のブロッカー、エネルとバギーのリーダー効果を考慮。リーダーのみ攻撃、トリガーなし。');
 case 'gcg':return t('双方有 3 HP 的 EX 基地和六张护盾。按机体 AP、HP 和部分阻挡结算。未模拟驾驶员联动、爆发和指令。','雙方有 3 HP 的 EX 基地和六張護盾。按機體 AP、HP 和部分阻擋結算。未模擬駕駛員聯動、爆發和指令。','3 HP EX Bases, six Shields, unit AP, HP and selected Blockers. No Pilot links, Burst or Commands.','EXベースはHP3、シールド6枚。AP、HP、一部のブロッカーを使用。リンク、バースト、コマンドは未対応。');
 case 'ptcg':return t('模拟重抽补牌、六张奖赏、进化链、HP 和部分招式。仅执行已支持的进化与效果。未计弱点、抗性和撤退。','模擬重抽補牌、六張獎賞、進化鏈、HP 和部分招式。僅執行已支援的進化與效果。未計弱點、抗性和撤退。','Mulligan bonuses, six Prizes, HP, known evolutions and selected attacks. No Weakness, Resistance or retreat.','引き直しの追加ドロー、サイド6枚、HP、対応する進化とワザを使用。弱点、抵抗力、にげるは未対応。');
 }
}
root.CardLabRules=Object.freeze({decorate,start,step,describe,compatible,payable,defendLeader});
})(typeof self!=='undefined'?self:globalThis);
