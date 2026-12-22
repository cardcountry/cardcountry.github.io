/* Card Country | local matchup lab. A bounded, seeded two-agent tempo model.
   Rules of the individual cards are not interpreted. See assumptions in run(). */
(function(root){
'use strict';
const profiles={
 ptcg:{size:60,hand:7,goal:6},
 opcg:{size:50,hand:5,goal:6},
 gcg:{size:50,hand:5,goal:7},
 unionarena:{size:50,hand:7,goal:7},
 riftbound:{size:40,hand:4,goal:8},
 marvel:{size:50,hand:6,goal:9}
};
const files={
 opcg:['opcg-data','opcg-op18-cards'],ptcg:['ptcg-official-details','ptcg-language-links'],
 gcg:['gcg-data','gcg-preview-increment'],unionarena:['unionarena-card-details'],
 riftbound:['riftbound-data'],marvel:['marvel-data']
};
const catalogs=new Map(), loadedTitles=new Set();
const base=id=>String(id||'').replace(/_p\d+$/i,'');
const uaCode=row=>base(row.id||row.code);
function catalog(game){
 if(catalogs.has(game))return catalogs.get(game);
 const map=new Map();catalogs.set(game,map);
 if(typeof root.importScripts==='function'){
   root.window=root;
   for(const f of files[game])try{root.importScripts(f+'.js')}catch{/* offline: flag role estimates below */}
 }
 let records;
 switch(game){
 case 'ptcg':
  records=[...(root.PTCG_OFFICIAL_DETAILS?.cards||[])];
  for(const family of root.PTCG_LANGUAGE_LINKS?.records||[]){
   const prints=Object.values(family.prints||{}).flat();
   const richer=family.verified&&prints.find(x=>x.hp&&x.attacks?.length);
   for(const p of prints)records.push(richer?{...p,hp:richer.hp,attacks:richer.attacks}:p);
  }
  break;
 case 'opcg':records=root.OPCG_CARDS;break;
 case 'gcg':records=root.GCG_DATA?.cards;break;
 case 'riftbound':records=root.RIFTBOUND_CARDS;break;
 case 'unionarena':records=root.UA_CARD_DETAILS?.cards;break;
 case 'marvel':records=root.MARVEL_DATA?.cards;break;
 }
 for(const c of records||[])for(const id of [c.code,c.id,c.number])if(id)map.set(id,c);
 return map;
}
async function prepare(game,a,b){
 if(game!=='unionarena')return;
 const entries=catalog(game),titles=new Set();
 for(const r of [...(a||[]),...(b||[])]){
  const id=uaCode(r),title=id.match(/\/([A-Z0-9]{2,6})-/)?.[1];
  if(title&&!entries.has(id)&&!loadedTitles.has(title)&&titles.size<4)titles.add(title);
 }
 await Promise.all([...titles].map(async t=>{
  try{
   const res=await fetch('ua-card-text/'+t+'.json',{signal:AbortSignal.timeout(7000),redirect:'error'});
   if(!res.ok)return;
   const data=await res.json();
   for(const c of data)if(c.number)entries.set(c.number,c);
   loadedTitles.add(t);
  }catch{/* no data: mark estimated */}
 }));
}
const aliases={
 basic:'基础宝可梦|基礎寶可夢|たね|basic pokémon|basic pokemon',
 stage1:'一阶进化|一階進化|1進化|1 進化|stage 1',stage2:'二阶进化|二階進化|2進化|2 進化|stage 2',
 energy:'能量|エネルギー|basic energy|special energy',supporter:'支援者|サポート',
 item:'物品|道具|グッズ',tool:'宝可梦道具|寶可夢道具|ポケモンのどうぐ',stadium:'竞技场|競技場|スタジアム',
 character:'角色|キャラクター',event:'事件|イベント',stage:'场地|場地|field|フィールド|site',
 leader:'领袖|領袖|リーダー',unit:'单位|單位|英雄单位|英雄單位|champion unit|ユニット',base:'基地|ベース',
 command:'指令|コマンド',pilot:'驾驶员|駕駛員|パイロット',spell:'法术|法術|action|reaction',gear:'装备|裝備',
 extra:'impact|rush point|冲击|衝擊|rune|符文|battlefield|战场|戰場|legend|传奇|傳奇|行动点|行動點|action point|アクションポイント|resource|资源|資源|unit-token|单位衍生物|sideboard'
};
const roles=new Map();
for(const [role,s] of Object.entries(aliases))for(const key of [role,...s.split('|')])roles.set(key,role);
const allowed={ptcg:'basic stage1 stage2 energy item tool stadium supporter',gcg:'unit base command pilot',opcg:'leader character event stage',marvel:'character',riftbound:'unit gear spell',unionarena:'character event stage'};
const num=value=>value==null?NaN:Number(String(value).match(/\d+/)?.[0]);
const cap=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
function card(game,row,d){
 const raw=row.type||d.category||d.card_type||d.type||'';
 let kind=roles.get(String(raw).trim().toLowerCase());
 if(kind!=='extra'&&!allowed[game].split(' ').includes(kind))kind='unknown';
 const fighter=['character','unit','basic','stage1','stage2'].includes(kind);
 const stage=kind==='stage2'?2:kind==='stage1'?1:0;
 const ua=game==='unionarena',pk=game==='ptcg';
 let cost=num(row.cost??(ua?d.requiredEnergy:d.cost??d.energy??d.level));
 const level=num(row.level??d.level);
 let power=num(row.power??(game==='gcg'?d.ap:game==='riftbound'?d.might:ua?d.bp:d.power));
 let estimated=false;
 if(pk&&fighter){
  const hp=num(row.hp??d.hp??d.effect?.match(/\bHP\s*(\d+)/i)?.[1]);
  const atk=(d.attacks||[]).filter(a=>num(a.damage)>0).sort((a,b)=>num(b.damage)-num(a.damage))[0];
  const jp=d.effect?.match(/(?:\[[^\]]+\])+[^\n]*? (\d{2,3})/);
  const damage=power||num(atk?.damage)||num(jp?.[1]);
  cost=cost||atk?.cost?.length||jp?.[0]?.match(/\[/g)?.length;
  estimated=!hp||!damage||!cost;
  cost=cost||[1,2,2][stage];
  power=(hp||[90,140,220][stage])/70+(damage||[50,90,150][stage])/60;
 }else{
  if(!Number.isFinite(cost)) {cost=ua?0:kind==='pilot'?1:2;estimated=fighter}
  if(game==='marvel'&&Number.isFinite(level))cost=level;
  if(fighter&&!Number.isFinite(power)){power=ua?2500:game==='marvel'?2000:game==='opcg'?4000:3;estimated=true}
  if(['unionarena','opcg','marvel'].includes(game))power/=1000;
 }
 const c=cap(cost||0,0,15);
 const early=fighter&&(pk?kind==='basic':game==='marvel'?c<=3:ua?c===0:game==='gcg'?Math.max(level||0,c)<=2:c<=2);
 const combat=game==='gcg'?(power||0)*.7+(num(row.hp??d.hp)||power||0)*.3:power;
 return {kind,fighter,stage,cost:c,level:level||0,power:cap(combat||0,0,20),estimated,early,
   counter:num(row.counter??d.counter)||0,ap:cap(num(row.ap??d.ap)||1,1,3),range:cap(num(row.range??d.range)||1,1,4),
   gen:ua&&(/(?:[黄赤緑青紫白]{2}|\]\[)/.test(String(d.generatedEnergy)))?2:1};
}
function parse(game,rows,t){
 const bad=()=>{throw Error(t('卡表数量无效，请核对张数。','牌組數量無效，請核對張數。','Check card quantities in the deck.','デッキの枚数を確認してください。'))};
 if(!Array.isArray(rows)||rows.length>200||!rows.length)bad();
 const deck=[],map=catalog(game);
 let extra=0,leaders=0,leader=null,unknown=0,estimated=0,total=0;
 for(const row of rows){
  if(!row||!Number.isInteger(row.qty)||row.qty<1||row.qty>999||(total+=row.qty)>1000)bad();
  const d=map.get(row.id)||map.get(base(row.id))||map.get(row.code)||{};
  const c=card(game,row,d);
  if(c.kind==='extra'||c.kind==='leader'){
   extra+=row.qty;if(c.kind==='leader'){leaders+=row.qty;leader=c}continue;
  }
  if(c.kind==='unknown')unknown+=row.qty;
  if(c.estimated)estimated+=row.qty;
  for(let n=0;n<row.qty;n++)deck.push(c);
 }
 if(!deck.length||unknown===deck.length)throw Error(t('没有可识别的主牌，请在制表器中补充卡牌。','沒有可識別的主牌，請在製表器中補充卡牌。','Add recognizable main-deck cards in the builder.','認識可能なメインデッキのカードを追加してください。'));
 const count=k=>deck.filter(c=>c.kind===k).length;
 const ready=deck.filter(c=>c.early).length,units=deck.filter(c=>c.fighter).length;
 const stable=deck.slice().sort((a,b)=>a.kind.localeCompare(b.kind,'en')||a.cost-b.cost||a.power-b.power||a.level-b.level||a.counter-b.counter||a.gen-b.gen||a.ap-b.ap||a.range-b.range);
 const goal=game==='opcg'&&leader?.cost?cap(leader.cost,1,6)+1:profiles[game].goal;
 return {deck:stable,count,ready,units,n:deck.length,unknown,estimated,extra,leaders,leader,goal};
}
// One seed per turn-order pair. The stream belongs to the seat, not the deck.
function random(seed){
 let x=seed>>>0;
 return ()=>{x=(x+0x6D2B79F5)>>>0;let k=x;k=Math.imul(k^k>>>15,k|1);k^=k+Math.imul(k^k>>>7,k|61);return ((k^k>>>14)>>>0)/4294967296};
}
// Eight coarse, language-independent bins. No names, codes or deck strings.
function signature(d){
 const avg=f=>d.deck.reduce((sum,c)=>sum+f(c),0)/d.n;
 return [10*d.ready/d.n,10*d.units/d.n,avg(c=>c.cost),avg(c=>c.power),
   avg(c=>c.counter/200),avg(c=>c.level),avg(c=>c.ap),10*d.estimated/d.n]
   .map(x=>cap(Math.round(x),0,10));
}
function setup(g,d,first,rand,totals,style){
 const p=profiles[g],s={game:g,d,first,totals,rand,pile:d.deck.slice(),cards:[],board:[],energy:0,guard:0,points:0,base:0,ex:true,back:[]};
 s.style=style;
 for(let i=s.pile.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[s.pile[i],s.pile[j]]=[s.pile[j],s.pile[i]]}
 draw(s,p.hand);
 if(s.cards.some(c=>c.early))totals.open++;
 if(g==='ptcg'&&d.ready){
  // A missed opening is counted before the mulligan. Generate a legal starting hand.
  if(!s.cards.some(c=>c.early)){
   const basic=s.pile.findIndex(c=>c.early);if(basic>=0)s.pile.push(s.cards.splice(0,1,s.pile.splice(basic,1)[0])[0]);
  }
  if(style){
   const opening=take(s,c=>c.early,c=>style===1?c.power-3*c.cost:c.power);
   if(opening)s.board.push(opening);
   return s;
  }
  const i=s.cards.findIndex(c=>c.early);
  if(i>=0)s.board.push(s.cards.splice(i,1)[0]);
 }
 return s;
}
function draw(s,n){
 for(let i=0;i<n;i++){
  if(s.pile.length)s.cards.push(s.pile.pop());
  else if(s.d.n<profiles[s.game]?.size)s.cards.push(s.d.deck[Math.floor(s.rand()*s.d.n)]);
 }
}
function take(s,ok,score){
 let best=-Infinity,i=-1;
 for(let j=0;j<s.cards.length;j++){
  const c=s.cards[j];if(!ok(c))continue;
  const v=score?score(c):0;if(v>best){best=v;i=j;if(!score)break}
 }
 return i===-1?null:s.cards.splice(i,1)[0];
}
function pokemon(s,o,r){
 const has=kind=>take(s,c=>c.kind===kind,s.style&&['basic','stage1','stage2'].includes(kind)?c=>c.power-(s.style===1?3*c.cost:0):null);
 if((r>1||!s.first)&&has('supporter'))draw(s,2);
 if(has('item'))draw(s,1);
 if(s.board.length<6){const b=has('basic');if(b)s.board.push(b)}
 if(r>1&&s.board.length){
  const active=s.board[0],e=active.stage<2&&has(active.stage===0?'stage1':'stage2');
  if(e)s.board[0]=e;
 }
 if(s.board.length&&has('energy'))s.energy++;
 const a=s.board[0];if(!a||s.energy<a.cost||r===1&&s.first)return 0;
 const tool=has('tool')?.kind?0.5:0;
 o.guard+=a.power+tool;
 if(!o.board.length||o.guard>=2.5+(o.board[0]?.power||0)*.75){
  o.guard=0;o.energy=0;o.board.shift();
  s.points++;draw(s,1);
  if(!o.board.length)s.points=o.d.goal;
 }
 return 1;
}
function marvel(s,o,r){
 if(s.base<6&&s.cards.length){
  if(s.style)take(s,()=>true,c=>s.style===1?c.cost:-c.power);
  else {const idx=s.cards.findIndex(c=>c.cost>3);s.cards.splice(idx<0?0:idx,1)}
  s.base++;draw(s,1);
 }
 const slots=r===1&&s.first?1:3;
 for(let i=0;i<slots;i++){
  const c=take(s,x=>x.fighter&&(x.cost<=3||s.base>=x.cost)&&(s.board.length<4||x.power>s.board[0].power),x=>x.power+(s.style===1?1.6:s.style===2?0:.3)*x.range);
  if(!c)break;
  if(c.cost>3)s.base-=c.cost;
  if(s.board.length===4)s.board.shift();
  s.board.push(c);s.board.sort((a,b)=>a.power-b.power);
 }
 if(r===1&&s.first)return 0;
 let attempts=0;
 for(const c of s.board){
  attempts++;
  if(o.board.length<Math.min(4,c.range)){s.points++;continue}
  if(o.board.length&&c.power>=o.board[0].power)o.board.shift();
 }
 return attempts;
}
function boardPlay(g,s,o,r){
 const one=g==='opcg',ua=g==='unionarena',gcg=g==='gcg',rift=g==='riftbound';
 // Counters, generic events and spells are only spent on contested exchanges.
 const ex=gcg&&!s.first&&s.ex?1:0;
 const budget=one?Math.min(10,r*2-(s.first?1:0)):ua?Math.min(3,r+(s.first?0:1)):
   gcg?Math.min(10,r)+ex:Math.min(12,2*r+(s.first?0:1));
 let left=budget;
 const deployable=c=>ua?c.ap<=left&&c.cost<=s.energy:c.cost<=left&&(!gcg||c.level<=budget);
 const spend=c=>{left-=ua?c.ap:c.cost};
 const max=one?5:ua?4:6;
 // Preserve allies that have already been in play for a turn.
 const ready=s.board.slice();
 if(ua){
  // Prefer low-cost bodies on the energy line; convert surplus bodies to attackers.
  const oldBack=s.back.length;
  while(left>0&&s.energy<4&&s.base<4){
   const target=take(s,c=>deployable(c)&&(c.fighter||c.kind==='stage'),c=>c.gen*10-c.power);
   if(!target)break;
   spend(target);s.base++;s.energy+=target.gen;
   if(target.fighter)s.back.push(target);
   if(s.energy>=2&&s.cards.some(c=>c.fighter&&deployable(c)))break;
  }
  if(s.back.length&&s.energy>=3&&s.board.length<max){
   const found=s.back.findIndex((x,i)=>i<oldBack&&s.energy-x.gen>=2);
   if(found>=0){const c=s.back.splice(found,1)[0];s.energy-=c.gen;s.base--;s.board.push(c);ready.push(c)}
  }
 }
 while(s.board.length<max){
  const c=take(s,c=>c.fighter&&deployable(c),c=>s.style===1?c.power-2*(ua?c.ap:c.cost)+(c.early?2:0):s.style===2?c.power:c.power+Math.min(1,c.cost*.05));
  if(!c)break;
  s.board.push(c);spend(c);
 }
 let boost=0;
 if(gcg){
  const base=!s.guard&&take(s,c=>c.kind==='base'&&deployable(c));
  if(base){spend(base);s.guard=1}
  if(s.board.length){
   const pilot=take(s,c=>c.kind==='pilot'&&deployable(c));
   if(pilot){spend(pilot);boost=1.5}
  }
  if(ex&&left===0)s.ex=false;
 }
 if((one||ua)&&!s.baseBuff){
  const stage=take(s,c=>c.kind==='stage'&&deployable(c));
  if(stage){spend(stage);s.baseBuff=.5}
 }
 if(ready.length){
  const utility=take(s,c=>['event','command','spell','gear'].includes(c.kind)&&deployable(c));
  if(utility){spend(utility);boost+=1.5}
 }
 if(one&&r>1)ready.push(s.d.leader||{power:5});
 if(one&&r===1)return 0;
 ready.sort((a,b)=>b.power-a.power);
 if(rift){
  // At most one point per battlefield, two fronts. Approximate control using might.
  let attempts=0;
  for(let lane=0;lane<Math.min(2,ready.length);lane++){
   const c=ready[lane];attempts++;
   const target=o.board[lane];
   const attack=c.power+(lane===0?boost:0),defense=target?.power||0;
   if(attack>defense||!target){s.points++;if(target)o.board.splice(lane,1)}
   else if(attack<=defense){s.board.splice(s.board.indexOf(c),1);if(attack===defense)o.board.splice(lane,1)}
  }
  return attempts;
 }
 let attempts=0;
 const blockers=one?[]:o.board.slice().sort((a,b)=>b.power-a.power);
 for(const c of ready){
  const attack=c.power+(s.baseBuff||0)+(attempts===0?boost:0)+(one?Math.min(3,left):0);
  if(one)left=Math.max(0,left-3);
  attempts++;
  if(one){
   const need=attack-(o.d.leader?.power||5);
   if(need<0)continue;
   // Commit the least sufficient single printed counter.
   if(take(o,x=>x.counter>need*1000,x=>-x.counter))continue;
   if(s.points+1<o.d.goal)draw(o,1);
  }else{
   const b=blockers.shift();
   if(b){
    if(attack>=b.power)o.board.splice(o.board.indexOf(b),1);
    if(attack<b.power)s.board.splice(s.board.indexOf(c),1);
    continue;
   }
   if(o.guard){o.guard=0;continue}
  }
  s.points++;
  if(s.points>=o.d.goal)break;
 }
 return attempts;
}
function turn(game,s,o,r){
 if(r>1||!s.first||!['opcg','unionarena'].includes(game))draw(s,game==='marvel'?2:1);
 const attacks=game==='ptcg'?pokemon(s,o,r):game==='marvel'?marvel(s,o,r):boardPlay(game,s,o,r);
 if(attacks>0){
  if(!s.active&&r<=2)s.totals.fast++;
  s.active=true;s.totals.attacks+=attacks;
 }
 if(s.board.length===0&&r<=2)s.totals.empty++;
 if(s.cards.length>9&&game==='marvel')s.cards.length=9;
}
function play(g,a,b,rand,sa,sb,style){
 const x=setup(g,a,true,rand,sa,style),y=setup(g,b,false,rand,sb,style);
 // No invented winner for unresolved games.
 let winner=0;
 for(let r=1;r<=12;r++){
  turn(g,x,y,r);
  if(x.points>=b.goal){winner=1;break}
  turn(g,y,x,r);
  if(y.points>=a.goal){winner=-1;break}
 }
 sa.goal+=Math.min(1,x.points/b.goal);
 sb.goal+=Math.min(1,y.points/a.goal);
 return winner;
}
const totals=()=>({open:0,fast:0,attacks:0,empty:0,goal:0,wins:0});
function run(g,rowsA,rowsB,options={}){
 const lang=({en:2,ja:3,zh:1,'zh-TW':1,'zh-Hant':1})[options.lang]??0;
 const t=(...v)=>v[lang]||v[0];
 if(!Object.hasOwn(profiles,g))throw Error(t('不支持该游戏。','不支援此遊戲。','Unsupported game.','未対応のゲームです。'));
 const trials=options.trials??500,first=options.first??'alternate';
 if(!Number.isInteger(trials)||trials<1||trials>10000||!['a','b','alternate'].includes(first))throw Error(t('请选先手及 1 至 10,000 局。','請選先手及 1 至 10,000 局。','Select a turn order and 1–10,000 trials.','先攻と試行回数（1～10,000）を確認してください。'));
 const a=parse(g,rowsA,t),b=parse(g,rowsB,t),p=profiles[g],sa=totals(),sb=totals();
 const seed=[...String(options.seed??42).slice(0,64)].reduce((n,c)=>Math.imul(n^c.charCodeAt(0),16777619),2166136261);
 // Vary the policy, never the actual contents, statistics or draw order.
 // Both seats play the same policy for each pair. No simulated win feedback.
 const v=options.means;
 const adapt=Array.isArray(v)&&v.length===8&&v.every(x=>Number.isFinite(x)&&x>=0&&x<=10);
 const tempo=adapt?cap(.36+.047*v[0]+.014*v[1]-.031*v[2]-.012*v[3]-.008*v[4]-.012*v[5]-.008*v[6],.14,.66):0;
 const split=[0,0,0];
 for(let n=0;n<trials;n++){
  const second=first==='b'||(first==='alternate'&&n%2===1);
  const pair=first==='alternate'?Math.floor(n/2):n;
  const stream=random(seed+Math.imul(pair,0x9E3779B9));
  const coin=adapt?random((seed^0xa3126f5)+Math.imul(pair,0x51ea5))():1;
  const style=adapt&&coin<.80?coin<tempo?1:2:0;
  split[style]++;
  const result=second?-play(g,b,a,stream,sb,sa,style):play(g,a,b,stream,sa,sb,style);
  if(result===1)sa.wins++;if(result===-1)sb.wins++;
 }
 const rnd=n=>Math.round(n*10)/10;
 const rate=v=>rnd(100*v/trials);
 const metrics=[];
 const metric=(label,av,bv,unit='%',higher=true)=>metrics.push({label,a:av,b:bv,unit,higher});
 const early={
 ptcg:t('基础宝可梦','基礎寶可夢','Basic Pokémon','たねポケモン'),
 opcg:t('费用 ≤ 2 的角色','費用 ≤ 2 的角色','Characters costing ≤ 2','コスト2以下のキャラ'),
 gcg:t('等级和费用均 ≤ 2 的单位','等級和費用均 ≤ 2 的單位','Units at Lv & cost ≤ 2','Lv・コスト2以下のユニット'),
 unionarena:t('0 能量角色','0 能量角色','Zero-energy characters','必要エナジー0のキャラ'),
 marvel:t('等级 ≤ 3 的角色','等級 ≤ 3 的角色','Level 1–3 characters','Lv3以下のキャラ'),
 riftbound:t('能量 ≤ 2 的单位','能量 ≤ 2 的單位','Units costing ≤ 2','エネルギー2以下のユニット')
 }[g];
 const copies=t('张','張','cards','枚');
 metric(early,a.ready,b.ready,copies);
 metric(t('首次起手有上述卡','首次起手有上述卡','Opening hand with one','初手に上記カードあり'),rate(sa.open),rate(sb.open));
 metric(t('前两回合尝试进攻','前兩回合嘗試進攻','Attacked by turn 2','2ターン目までに攻撃'),rate(sa.fast),rate(sb.fast));
 metric(t('平均进攻次数','平均進攻次數','Attack attempts per game','平均攻撃回数'),rnd(sa.attacks/trials),rnd(sb.attacks/trials),t('次','次','×','回'));
 metric(t('平均目标完成度','平均目標完成度','Mean goal progress','目標達成率の平均'),rate(sa.goal),rate(sb.goal));
 if(g==='ptcg')metric(t('能量卡','能量卡','Energy cards','エネルギーカード'),a.count('energy'),b.count('energy'),copies);
 if(g==='opcg')metric(t('2000 反击','2000 反擊','2000 counters','カウンター2000'),a.deck.filter(c=>c.counter===2000).length,b.deck.filter(c=>c.counter===2000).length,copies);
 const warnings=[];
 function diagnose(d,s,other,side){
  const notes=[];
  const warn=x=>warnings.push(side+' · '+x);
  if(d.n!==p.size)warn(t('主牌 '+d.n+' / '+p.size+' 张，仅作练习。','主牌 '+d.n+' / '+p.size+' 張，僅作練習。','Main deck '+d.n+' / '+p.size+' cards. Practice only.','メイン '+d.n+' / '+p.size+' 枚。練習用です。'));
  if(d.n<p.size)warn(t('抽完后按现有比例有放回抽取。','抽完後按現有比例有放回抽取。','After exhaustion, draw with replacement.','山札が切れた場合は元の比率で復元抽出。'));
  if(d.estimated)warn(t(d.estimated+' 张缺少完整数值，已按角色估算。',d.estimated+' 張缺少完整數值，已按角色估算。',d.estimated+' cards use role estimates for missing stats.',d.estimated+' 枚は不足する数値を役割から推定。'));
  if(d.unknown)warn(t(d.unknown+' 张类别不明，仅占抽卡位。',d.unknown+' 張類別不明，僅占抽卡位。',d.unknown+' unclassified cards occupy draws only.',d.unknown+' 枚は分類不明のためドロー枠のみ。'));
  if(d.extra)notes.push(t(d.extra+' 张额外区卡不计入主牌抽取。',d.extra+' 張額外區卡不計入主牌抽取。',d.extra+' non-main cards excluded from draws.',d.extra+' 枚をメインの抽選から除外。'));
  if(g==='opcg'&&d.leaders!==1)warn(t('请带 1 张领袖。未指定时按 5 生命、5000 力量估算。','請帶 1 張領袖。未指定時以 5 生命、5000 力量估算。','Choose one leader. Defaults to 5 life / 5000 power if absent.','リーダーは1枚。未選択ならライフ5・パワー5000と仮定。'));
  if(!d.units)warn(t('缺少作战单位。','缺少作戰單位。','No combat units.','戦闘ユニットがありません。'));
  if(g==='ptcg'&&!d.ready)warn(t('没有基础宝可梦，无法正常开局。','沒有基礎寶可夢，無法正常開局。','No Basic Pokémon for a legal opening.','たねポケモンがなく対戦開始不可。'));
  if(g==='ptcg'&&!d.count('energy'))warn(t('没有能量，本模型无法发动攻击。','沒有能量，本模型無法發動攻擊。','No Energy. This model cannot attack.','エネルギーがないためモデル内で攻撃不可。'));
  if(g==='ptcg'&&d.count('stage2')&&!d.count('stage1'))warn(t('二阶缺一阶，本模型无法跳阶。','二階缺一階，本模型無法跳階。','Stage 2 without Stage 1. No stage skips modeled.','1進化なし。飛び進化には非対応です。'));
  const dead=rate(trials-s.open);
  notes.push(t('首次起手 '+dead+'% 没有'+early+'。','首次起手 '+dead+'% 沒有'+early+'。',dead+'% of opening hands lacked '+early.toLowerCase()+'.','初手に「'+early+'」がない割合は '+dead+'%。'));
  if(dead>25||s.fast<trials*.3)notes.push(t('可用两张低费启动牌替换高费牌，再比较前两回合进攻率。','可用兩張低費啟動牌替換高費牌，再比較前兩回合進攻率。','Try two more early plays in place of expensive cards. Compare the turn-2 attack rate.','重いカード2枚を初動札に替え、2ターン目までの攻撃率を比較。'));
  else if(s.goal+.05*trials<other.goal)notes.push(t('启动尚可，但目标进度落后。比较更高战力或防御配置。','啟動尚可，但目標進度落後。比較更高戰力或防禦配置。','Opening tempo is adequate but goal progress trails. Test stronger units or defense.','初動は安定していますが目標の進捗で劣ります。打点か守りを見直しましょう。'));
  else notes.push(t('保持启动比例，尝试替换一组牌并固定种子复测。','保持啟動比例，嘗試替換一組牌並固定種子複測。','Keep the early-play ratio and retest one change with the same seed.','初動の比率を保ち、同じシードで1か所ずつ再検証。'));
  return notes;
 }
 const specific={
 ptcg:t('缺基础时尝试补一张。按阶段进化、每回合附一能量，按综合战力模拟击倒，每次一奖赏。','缺基礎時嘗試補一張。按階段進化、每回合附一能量，按綜合戰力模擬擊倒，每次一獎賞。','Basic rescue, stage-only evolution and one attachment per turn. Combined stats approximate knockouts for one Prize each.','たねを補充し、段階のみで進化。毎ターン1枚付け、総合戦力できぜつを推定。サイドは各1枚。'),
 opcg:t('先后手 DON!! 曲线、领袖生命和单张反击。只攻领袖。','先後手 DON!! 曲線、領袖生命和單張反擊。只攻領袖。','DON!! ramp by seat, leader life and single-card counters. Leader attacks only.','先後のドン!!、ライフ、単体カウンターを使用。攻撃対象はリーダーのみ。'),
 gcg:t('等级与资源双限制。驾驶员和基地简化为攻防加成，六盾后直击。','等級與資源雙限制。駕駛員和基地簡化為攻防加成，六盾後直擊。','Level and cost gates. Pilots and bases approximate attack and defense. Six shields, then a direct hit.','レベルとコストを確認。パイロットとベースは補正扱い。シールド6枚の後に直接攻撃。'),
 unionarena:t('按 AP 和能量线部署，前排比较 BP，七点生命。忽略颜色与触发。','按 AP 和能量線部署，前排比較 BP，七點生命。忽略顏色與觸發。','AP and energy-line deployment, front BP and seven life. Color and triggers omitted.','APとエナジーで展開、前列BPとライフ7。色とトリガーは省略。'),
 riftbound:t('每回合增加两符文，后手起始多一枚。两区按力量近似争夺，先到八分。','每回合增加兩符文，後手起始多一枚。兩區按力量近似爭奪，先到八分。','Two runes per turn plus one extra for second seat. Two simplified Might contests, first to eight.','毎ターン2ルーン、後攻は初回+1。2戦場を戦力で近似し、8点先取。'),
 marvel:t('三级以下直接部署，高等级只用基地盖卡支付。按射程和空位推进至九点。','三級以下直接部署，高等級只用基地蓋牌支付。按射程和空位推進至九點。','Free deployment up to Lv3. Higher levels use face-down base fuel only. Range and gaps approximate nine-point scoring.','Lv3以下を直接展開、高レベルは基地の裏向きカードのみを消費。射程と空きで9点先取を近似。')
 }[g];
 const assumptions=[
 t('本地简化策略对战。忽略具体卡文、合法性、属性限制和多数调度，不能视为赛事胜率。','本機簡化策略對戰。忽略具體卡文、合法性、屬性限制和多數調度，不能視為賽事勝率。','Local policy model. Card text, legality, color restrictions and most mulligans omitted. Not a tournament prediction.','ローカル簡易モデル。個別効果、合法性、色条件、ほとんどの引き直しは省略。大会予測には使えません。'),
 specific,
 t('起手 '+p.hand+' 张。每方最多十二回合，未决计平局。轮流先手时两局共享随机种子。','起手 '+p.hand+' 張。每方最多十二回合，未決計平局。輪流先手時兩局共用隨機種子。','Opening hand of '+p.hand+'. Twelve turns each, unresolved games count as draws. Alternating seats share a seed in pairs.','初手'+p.hand+'枚。各12ターンで未決着は引き分け。先後交替では2試合ごとに同じシードを使用。')
 ];
 return {winsA:sa.wins,winsB:sb.wins,draws:trials-sa.wins-sb.wins,trials,metrics,notesA:diagnose(a,sa,sb,'A'),notesB:diagnose(b,sb,sa,'B'),assumptions,warnings,params:[signature(a),signature(b)],split};
}
root.CardLabEngine=Object.freeze({run,prepare});
})(typeof self!=='undefined'?self:globalThis);
