/* Local decision support. Only confirmed cards, public board and entered
   resources are used. Unknown costs never count as zero. */
(()=>{
'use strict';
const copy=lang=>(...v)=>v[{'zh-cn':0,zh:1,en:2,ja:3}[lang]??0];
function fields(game,lang){
 const t=copy(lang),num=(key,max,...l)=>({key,label:t(...l),type:'number',max}),flag=(key,...l)=>({key,label:t(...l),type:'checkbox'});
 if(game==='ptcg')return [
  num('hp',999,'对手战斗宝可梦剩余 HP','對手戰鬥寶可夢剩餘 HP','Opposing Active HP left','相手の残りHP'),
  num('damage',9999,'可用招式最终伤害','可用招式最終傷害','Available attack damage','使えるワザの最終ダメージ'),
  num('bench',20,'备战空位','備戰空位','Bench spaces','ベンチの空き'),
  flag('attach','本回合还可以手贴能量','本回合仍可手貼能量','Manual attachment available','手貼り可能'),
  flag('attack','已确认能量和攻击条件','已確認能量與攻擊條件','Attack requirements met','ワザの条件を確認済み')];
 const primary={
 opcg:['可用 DON!!','可用 DON!!','Ready DON!!','使用可能なドン!!'],
 gcg:['可用资源','可用資源','Ready resources','使用可能リソース'],
 unionarena:['可用 AP','可用 AP','Ready AP','使用可能 AP'],
 marvel:['目前可登场的最高等级','目前可登場的最高等級','Highest playable level','登場可能な最大レベル'],
 riftbound:['可用 Energy','可用 Energy','Ready Energy','使用可能エネルギー']}[game];
 const a=[num('budget',99,...primary)];
 if(game==='gcg')a.push(num('level',99,'当前等级','目前等級','Current level','現在のレベル'));
 if(game==='unionarena')a.push(num('level',99,'对应颜色可用能量','對應顏色可用能量','Matching energy','対応する色のエナジー'));
 if(game==='riftbound')a.push(num('level',99,'对应领域可用 Power','對應領域可用 Power','Matching Power','対応ドメインのパワー'));
 if(game!=='marvel')a.push(num('reserve',99,'本回合预留资源','本回合預留資源','Reserve for responses','残したいリソース'));
 a.push(flag('defend','优先防守，保留应对手段','優先防守，保留應對手段','Prioritize defense','防御を優先'));
 return a;
}
const number=x=>{const raw=String(Array.isArray(x)?x[0]:x??'').trim();return /^\d+$/.test(raw)?Number(raw):null};
const value=(c,k)=>number(c?.stats?.[k]);
const label=c=>c.name+' · '+c.code;
const pokemon=c=>/宝可梦|寶可夢|[一二]阶进化|basic|stage\s*[12]/i.test(c.type)&&!c.type.includes('道具');
function suggest({game,lang,hand,mine,foe,state:s}){
 const t=copy(lang),steps=[],cautions=[];
 const tip=(title,reason)=>steps.push({title,reason}),warn=x=>cautions.push(x);
 const qty=l=>l.reduce((n,c)=>n+c.qty,0);
 const title=t('优先考虑 ','優先考慮 ','Consider ','優先候補 ');
 const missing=t('补充场面信息','補充場面資訊','Complete the position','場の情報を補足');
 if(!foe.length)warn(t('未确认对手场面，无法判断交战结果。','未確認對手場面，無法判斷交戰結果。','Opponent not confirmed. Combat outcome is unknown.','相手の場が未確認のため戦闘結果は不明です。'));
 if(game==='ptcg'){
  const active=mine.find(pokemon),target=foe.find(pokemon);
  const basics=hand.filter(c=>c.type==='基础宝可梦').sort((a,b)=>(value(b,'hp')||0)-(value(a,'hp')||0));
  const energy=hand.find(c=>c.type==='能量'),hp=s.hp,d=s.damage;
  const ready=s.attack&&active&&target&&hp>0&&d!=null;
  if(ready&&d>=hp){
   tip(title+active.name,t('已输入的伤害足以达到 ','已輸入的傷害足以達到 ','Entered damage reaches the HP of ','入力したダメージは次の相手の残りHP以上です ')+target.name+' · '+d+' ≥ '+hp+' HP');
  }
  const best=basics[0];
  if(best&&(!active||s.bench>0)){
   tip((active?t('补充备战 ','補充備戰 ','Bench ','ベンチ候補 '):t('开局基础候选 ','開局基礎候選 ','Starting Basic candidate ','初手のたね候補 '))+label(best),
    t('手中基础宝可梦 ','手中基礎寶可夢 ','Basic Pokémon in hand ','手札のたね ')+qty(basics)+(value(best,'hp')?' · '+value(best,'hp')+' HP':'')+' · '+t('按已知 HP 优先考虑生存，先检查特性和备战风险。','依已知 HP 優先考慮生存，先檢查特性與備戰風險。','Ranked by printed HP. Check Abilities and Bench exposure.','HP順の候補。特性とベンチのリスクを確認。'));
  }
  if(s.attach&&energy&&!(ready&&d>=hp)){
   tip(t('检查手贴目标','檢查手貼目標','Check attachment target','手貼り先を確認'),
    label(energy)+' · '+t('先核对所需能量属性，能让本回合发动招式时优先贴给战斗宝可梦。','先核對能量屬性，能讓本回合發動招式時優先貼給戰鬥寶可夢。','Check energy type. Prioritize the Active if this enables an attack this turn.','必要なタイプを確認。今回ワザが使えるならバトル場を優先。'));
  }
  if(ready&&d<hp)tip(t('评估追击','評估追擊','Plan a follow-up','次の攻撃を検討'),target.name+' · '+hp+' − '+d+' = '+(hp-d)+' HP · '+t('考虑下一回合能否补足伤害。','考慮下回合能否補足傷害。','Check if your next attack can cover this gap.','次のワザで届くか確認。'));
  if(!ready)tip(missing,t('确认双方战斗宝可梦及剩余 HP，输入考虑弱点、抗性和效果后的伤害，再判断能否击倒。','確認雙方戰鬥寶可夢與剩餘 HP，輸入計入弱點、抗性及效果後的傷害。','Confirm both Active Pokémon, HP left and damage after Weakness, Resistance and effects.','両方のバトルポケモン、残りHPと弱点・抵抗力・効果適用後のダメージを確認。'));
  return {steps:steps.slice(0,3),cautions};
 }
 const [cost,level,power,unit]={
  opcg:['cost',null,'power',['角色']],gcg:['cost','level','ap',['单位']],
  unionarena:['ap','energy','bp',['角色']],marvel:['level',null,'power',['角色']],
  riftbound:['energy','power','might',['单位','英雄单位']]
 }[game];
 const metric=({ap:'AP',bp:'BP',might:'Might',power:'Power'})[power];
 const relevant=l=>l.filter(c=>unit.includes(c.type));
 const strongest=l=>relevant(l).filter(c=>value(c,power)!=null).sort((a,b)=>value(b,power)-value(a,power))[0];
 const own=strongest(mine),other=strongest(foe);
 const reserve=game==='marvel'?0:(s.reserve??0);
 const held=game==='opcg'&&s.defend&&hand.filter(c=>value(c,'counter')>0).sort((a,b)=>value(b,'counter')-value(a,'counter'))[0];
 const enough=s.budget!=null&&s.budget>=reserve;
 const budget=enough?s.budget-reserve:0;
 const cards=relevant(hand),legal=cards.filter(c=>enough&&value(c,cost)!=null&&value(c,cost)<=budget&&value(c,power)!=null&&
 (!level||(value(c,level)!=null&&s.level!=null&&value(c,level)<=s.level))&&!(held===c&&c.qty===1));
 legal.sort((a,b)=>{
   const score=c=>{
    const p=value(c,power),extra=game==='gcg'&&s.defend?value(c,'hp')||0:0;
    return (p+extra)/(s.defend?1+value(c,cost)*.28:1);
   };return score(b)-score(a)||value(a,cost)-value(b,cost);
 });
 const best=legal[0];
 if(!enough||(level&&s.level==null)){
   tip(missing,t('填入可用资源、对应条件及合理预留，才能筛出登场候选。','填入可用資源、對應條件與合理預留，才能篩出登場候選。','Set available resources and requirements. Reserve cannot exceed the budget.','使用可能量と条件を入力し、残す量を予算内にしてください。'));
 }else if(best){
  const n=value(best,cost),budgetLabel=fields(game,lang)[0].label;
  const numbers=game==='marvel'?'Lv '+n+' ≤ '+budget:budgetLabel+' '+s.budget+' − '+n+' = '+(s.budget-n);
  const extra=level?' · '+fields(game,lang)[1].label+' '+value(best,level)+' ≤ '+s.level:'';
  tip(title+label(best),numbers+extra+' · '+metric+' '+value(best,power)+' · '+t('符合已填数值条件的单位种类 ','符合已填數值條件的單位種類 ','Units matching the entered limits ','数値条件に合う種類 ')+legal.length);
  if(legal.length>1&&s.defend)tip(t('备选 ','備選 ','Alternative ','代替案 ')+label(legal[1]),metric+' '+value(legal[1],power)+' · '+budgetLabel+' '+value(legal[1],cost)+' · '+t('防守排序兼顾强度和资源消耗。','防守排序兼顧強度和資源消耗。','Defensive order balances stats and cost.','防御時は数値とコストのバランスを優先。'));
 }else tip(t('先保留资源','先保留資源','Hold resources for now','リソースを温存'),
  t('暂未找到符合条件且数值齐全的单位。检查事件、支援牌及费用减免。','暫未找到符合條件且數值齊全的單位。檢查事件、支援與費用減免。','No unit with full stats matches. Check support, events and cost reductions.','数値が揃った候補なし。補助カードや軽減効果を確認。'));
 if(best&&!s.defend&&game!=='marvel'){
  const top=legal.slice(0,40);
  let pair,high=value(best,power);
  for(let i=0;i<top.length;i++)for(let j=i;j<top.length;j++){
   const a=top[i],b=top[j],spent=value(a,cost)+value(b,cost),total=value(a,power)+value(b,power);
   if((i===j&&a.qty<2)||spent>budget||total<high)continue;
   if(game==='riftbound'&&value(a,level)+value(b,level)>s.level)continue;
   if(total===high&&(!pair||spent>=pair.spent))continue;
   high=total;pair={a,b,spent};
  }
  if(pair)tip(t('另一个选择：连续部署','另一個選擇：連續部署','Two-unit option','2枚を展開する候補'),
   label(pair.a)+' + '+label(pair.b)+' · '+fields(game,lang)[0].label+' '+s.budget+' − '+pair.spent+' = '+(s.budget-pair.spent)+' · '+metric+' '+high+
   t('（两张面板合计，非直接伤害）。确认有两个空位，第一张登场后重新检查条件。','（兩張面板合計，非直接傷害）。確認有兩個空位，第一張登場後重新檢查條件。',' combined printed stats. Check two open slots and recheck requirements after the first play.','（2枚の合計値）。空き枠と1枚目の登場後の条件を確認。'));
 }
 if(held)tip(t('预留反击 ','預留反擊 ','Hold for Counter ','カウンター用に残す ')+label(held),'Counter +'+value(held,'counter'));
 if(other){
  const p=value(other,power),a=own||best;
  const compare=a?label(a)+' · '+metric+' '+value(a,power)+' / '+p+' · ':'';
  tip(t('留意对手的 ','留意對手的 ','Watch ','要警戒 ')+label(other),
   compare+t('对方场上已知最高面板。交战前确认合法目标和修正值。','對方場上已知最高面板。交戰前確認合法目標與修正值。','Highest known opposing stat. Check targeting and modifiers before committing.','相手の既知の最大値。対象にできるか、補正値も確認。'));
 }
 warn(t('只按已确认的单位面板筛选。颜色、位置、状态、时机和特殊效果请逐项核对。','只按已確認的單位數值篩選。顏色、位置、狀態、時機與特殊效果請逐項核對。','Unit stats only. Check color, position, readiness, timing and card text.','ユニットの数値のみ。色・位置・状態・タイミング・効果を確認してください。'));
 return {steps:steps.slice(0,3),cautions};
}
self.CCPlan={fields,suggest,pokemon};
})();
