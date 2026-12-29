/* Render observed simulation events only. No remote inference or deck uploads. */
(()=>{
 'use strict';
 function insights(r,{t,create,button,names,adjust}){
  const a=r.analysis,n=r.trials,x=a.sideA,y=a.sideB;
  const area=create('section','duel-insights'),table=create('table'),chart=create('section','di-chart');
  const stat=(value)=>value==null?'—':value.toFixed(2);
  const percent=v=>(100*v/n).toFixed(1)+'%';
  const options=[
   t('对局结束','對局結束','Match endings','決着'),
   t('首次进攻','首次進攻','First attack','初攻撃'),
   t('首次得分','首次得分','First point','初得点')
  ];
  const draw=t('平局','平局','Draw','引分');
  const aWin=t('A 胜','A 勝','A wins','A 勝'),bWin=t('B 胜','B 勝','B wins','B 勝');
  const round=t('回合','回合','Round','ラウンド');
  const pointTitle=t('对局节奏','對局節奏','Match tempo','対戦ペース');
  const statBox=create('section','di-stats');
  const title=create('h3','',pointTitle);
  statBox.append(title,table);
  const timing=t('平均首次进攻回合','平均首次進攻回合','Mean round of first attack','初攻撃の平均ラウンド');
  const scoring=t('平均首次得分回合','平均首次得分回合','Mean round of first point','初得点の平均ラウンド');
  const idle=t('未进攻场次','未進攻場次','Games without attacks','未攻撃の試合');
  const blank=t('未得分场次','未得分場次','Games without points','無得点の試合');
  const early=t('前两回合进攻率','前兩回合進攻率','Attacked by round 2','2ラウンド以内の攻撃率');
  const rows=[
   [early,percent(x.attackedBy2),percent(y.attackedBy2)],
   [timing,stat(x.meanFirstAttack),stat(y.meanFirstAttack)],
   [scoring,stat(x.meanFirstScore),stat(y.meanFirstScore)],
   [idle,x.noAttack,y.noAttack],[blank,x.noScore,y.noScore]
  ];
  function row(parent,values,head=false){
   const tr=create('tr');
   for(const [i,val] of values.entries()){
    const td=create(head||!i?'th':'td');
    if(head||!i)td.scope=head?'col':'row';
    if(val instanceof Node)td.append(val);else td.textContent=val;
    tr.append(td);
   }
   parent.append(tr);return tr;
  }
  const header=row(table.createTHead(),[t('指标','指標','Metric','指標'),'A','B'],true);
  names.forEach((name,i)=>header.children[i+1].title=name);
  const body=table.createTBody();
  for(const values of rows)row(body,values);
  const note=t('平均回合仅统计发生过该动作的对局。得分按模拟目标计算。','平均回合僅統計發生過該動作的對局。得分按模擬目標計算。','Means include only games where the event occurred. Points follow the model objective.','平均は該当する行動が起きた試合のみ。得点はモデルの目標に基づきます。');
  statBox.append(create('p','di-note',note));
  const caption=t('回合分布','回合分佈','Round breakdown','ラウンド分布');
  const select=create('select','di-select'),head=create('div','di-head'),grid=create('table'),foot=create('p','di-note');
  options.forEach((label,index)=>select.add(new Option(label,index)));
  select.setAttribute('aria-label',caption);grid.setAttribute('aria-label',caption);table.setAttribute('aria-label',pointTitle);
  head.append(create('h3','',caption),select);
  chart.append(head,grid,foot);
  const render=()=>{
   const index=Number(select.value),ends=index===0,field=index===1?'firstAttackByRound':'firstScoreByRound';
   const groups=a.byRound.map(({round,winsA,winsB,draws},i)=>[round,ends?[winsA,winsB,draws]:[x[field][i],y[field][i]]]);
   const skipped=index===1?[x.noAttack,y.noAttack]:[x.noScore,y.noScore];
   if(!ends)groups.push([t('无','無','None','なし'),skipped]);
   const peak=Math.max(1,...groups.map(([,v])=>v.reduce((s,c)=>s+c,0)));
   grid.replaceChildren();
   row(grid.createTHead(),[round,t('场次','場次','Games','試合数'),...(ends?[aWin,bWin,draw]:['A','B'])],true);
   const body=grid.createTBody();
   for(const [key,values] of groups){
    if(!values.some(Boolean))continue;
    const strip=create('div','di-strip');strip.setAttribute('aria-hidden','true');
    for(const value of values){
     const segment=create('i');segment.style.width=(value/peak*100)+'%';strip.append(segment);
    }
    row(body,[key,strip,...values])
   }
   foot.textContent=ends?t('达到回合上限仍未决出的对局计为平局。','達到回合上限仍未決出的對局計為平局。','Unresolved games at the round limit count as draws.','上限で未決着の場合は引き分けです。'):t('双方分别计数。同一局可同时计入 A 和 B。','雙方分別計數。同一局可同時計入 A 和 B。','Each side is counted separately. One game may contribute to both.','各側を別々に集計。同じ試合で双方が対象になることがあります。');
  };
  select.onchange=render;render();
  const peak=Math.max(...a.byRound.map(b=>b.trials));
  const busiest=a.byRound.filter(b=>b.trials===peak);
  const at=busiest[0].round;
  const highlight=busiest.length!==1?'':t(
   '第 '+at+' 回合结束的对局最多，共 '+peak+' 局（'+percent(peak)+'）。',
   '第 '+at+' 回合結束的對局最多，共 '+peak+' 局（'+percent(peak)+'）。',
   'Most frequent ending round was '+at+' with '+peak+' games ('+percent(peak)+').',
   '第'+at+'ラウンドで終了した試合が最多の'+peak+'試合（'+percent(peak)+'）でした。');
  const advice=create('div','di-advice');
  const diff=Math.abs(x.attackedBy2-y.attackedBy2),fast=x.attackedBy2>y.attackedBy2?'A':'B',slow=fast==='A'?'B':'A';
  const pp=(100*diff/n).toFixed(1);
  const message=n<100?t('样本偏少。保持双方配置不变，增加模拟次数后再比较。','樣本偏少。保持雙方配置不變，增加模擬次數後再比較。','Keep the settings and run more trials before comparing.','設定を保ち、試行回数を増やして比較してください。'):
   r.draws/n>=.2&&a.roundLimit<24?t('有 '+percent(r.draws)+' 的对局到上限仍未分胜负。可提高回合上限，观察平局比例。','有 '+percent(r.draws)+' 的對局到上限仍未分勝負。可提高回合上限，觀察平局比例。',percent(r.draws)+' of games reached the cap without a winner. Compare draw rates using a higher cap.',percent(r.draws)+' が上限で引き分け。上限を増やして比較してください。'):
   diff/n>=.05?t(fast+' 的前两回合进攻率高出 '+pp+' 个百分点。固定先攻和编号，试调 '+slow+' 的打法。',fast+' 的前兩回合進攻率高出 '+pp+' 個百分點。固定先攻和編號，試調 '+slow+' 的打法。',fast+' attacked early '+pp+' percentage points more often. Keep the turn order and seed fixed and vary '+slow+'’s strategy.',fast+' の序盤攻撃率が '+pp+' ポイント高め。先攻とシードを保ち '+slow+' の戦略を変えて比較してください。'):
   t('保留卡组与复现编号，只改变一方的打法，比较胜率与首次得分回合。','保留牌組與重現編號，只改變一方的打法，比較勝率與首次得分回合。','Keep both lists and the seed fixed. Change one strategy and compare win rates and first points.','デッキとシードを固定して片方の戦略だけを変え、勝率と初得点を比較してください。');
  const summary=create('p');
  if(highlight)summary.append(create('strong','',highlight+' '));
  summary.append(message);
  advice.append(summary,button(t('调整设置','調整設定','Edit settings','設定を変更'),adjust));
  area.append(statBox,chart,advice);
  return {area,text:[pointTitle,...rows.map(([label,l,r])=>label+'   A '+l+'   B '+r),note,highlight,message,caption,
   [round,aWin,bWin,draw].join('  '),
   ...a.byRound.map(b=>[b.round,b.winsA,b.winsB,b.draws].join('  '))].join('\n')};
 }
 window.LabInsights={insights};
})();
