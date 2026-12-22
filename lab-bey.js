/* Card Country · single-round Beyblade X sensitivity model v1 */
(() => {
'use strict';
const labels={
  system:['系统','系統','System','システム'],
  uxi:['UX 固锁一体','UX 固鎖一體','UX integrated','UX 一体型'],
  blade:['战刃','戰刃','Blade','ブレード'],
  lockChip:['锁芯','鎖芯','Lock chip','ロックチップ'],
  mainBlade:['主战刃','主戰刃','Main blade','メイン'],
  assist:['辅助战刃','輔助戰刃','Assist blade','アシスト'],
  metalBlade:['金属战刃','金屬戰刃','Metal blade','メタル'],
  overBlade:['上层战刃','上層戰刃','Over blade','オーバー'],
  ratchet:['棘轮','棘輪','Ratchet','ラチェット'],
  bit:['轴心','軸心','Bit','ビット'],
  mass:['战刃总成实测 (g)','戰刃總成實測 (g)','Blade assembly (g)','ブレード実測 (g)'],
  power:['发射力度 (%)','發射力度 (%)','Launch power (%)','発射強度 (%)'],
  tilt:['倾角 (°)','傾角 (°)','Tilt (°)','傾き (°)'],
  estimate:['含估值','含估值','Estimated','推定値あり'],
  weight:['总重','總重','Total','総重量'],
  seed:['随机种子','隨機種子','Seed','シード'],
  runs:['模拟局数','模擬局數','Rounds','試行回数'],
  start:['开始模拟','開始模擬','Run simulation','シミュレーション開始'],
  draw:['平局','平手','Draws','引き分け'],
  even:['胜负接近','勝負接近','Close matchup','ほぼ互角'],
  ahead:['在模拟中领先','在模擬中領先','leads in this simulation','がシミュレーションで優勢'],
  wins:['获胜','獲勝','wins','勝'],
  attack:['攻击','攻擊','Attack','攻撃'],
  defense:['防御','防禦','Defense','防御'],
  stamina:['持久','持久','Stamina','持久'],
  burst:['爆裂抗性','爆裂抗性','Burst resistance','バースト耐性'],
  control:['操控','操控','Control','操作性'],
  ring:['击出场外','擊出場外','Ring-outs','場外勝ち'],
  break:['击爆对手','擊爆對手','Bursts','バースト勝ち'],
  spin:['持久胜','持久勝','Spin finishes','スピン勝ち'],
  profile:['组装台指数 · 满分 100','組裝台指數 · 滿分 100','Build ratings · out of 100','組立指標 · 100点満点'],
  finishes:['获胜方式 · 局数','獲勝方式 · 局數','Wins by finish','決まり手別勝利数'],
  test:['同一种子，双方倾角改为 0° 后的胜率','同一種子，雙方傾角改為 0° 後的勝率','Win share with both tilts at 0°, same seed','同じシードで両者の傾きを0°にした場合の勝率'],
  title:['双陀螺模拟','雙陀螺模擬','Beyblade matchup','ベイの対戦比較'],
  load:['正在读取零件…','正在讀取零件…','Loading parts…','パーツ読込中…'],
  error:['零件读取失败，点此重试','零件讀取失敗，點此重試','Parts unavailable · retry','パーツ読込失敗 · 再試行'],
  hint:['单局模拟估算，不能代表实战胜率。只有勾选贡献后才发送分档统计。','單局模擬估算，不能代表實戰勝率。僅在勾選貢獻後傳送分組統計。','Single-round estimates. Grouped statistics are shared only if you opt in.','単戦の推定値です。集計値は共有を選んだ場合のみ送信します。'],
  note:['计算方式与限制','計算方式與限制','Method and limits','計算方法と限界'],
  method:[
   '以组装台的五项指数和重量为基础。每局随机模拟发射偏差和碰撞。倾角增大可提高冲击，也会加快失速。受击方按防御和爆裂抗性判定出界、爆裂或继续消耗。近乎同时停止计平局。相邻两局互换随机条件。种子与参数相同即可重现。未按真实比赛校准，未模拟场地、旋向、磨损或特殊机构。缺少重量时沿用组装台估值，可填写实测战刃总重。仅核对模型支持的零件槽位，赛事合法性须另查。',
   '以組裝台的五項指數和重量為基礎。每局隨機模擬發射偏差和碰撞。傾角增大可提高衝擊，也會加快失速。受擊方按防禦和爆裂抗性判定出界、爆裂或繼續消耗。近乎同時停止計平手。相鄰兩局互換隨機條件。種子與參數相同即可重現。未按真實比賽校準，未模擬場地、旋向、磨損或特殊機構。缺少重量時沿用組裝台估值，可填寫實測戰刃總重。僅核對模型支援的零件槽位，賽事合法性須另查。',
   'Builder ratings and mass set the starting conditions. Each round samples launch variation and impacts. Tilt increases impact and spin loss. Defense and burst resistance affect ring-outs and bursts. Near-simultaneous stops draw. Paired trials swap random conditions. Repeat the seed and settings to reproduce results. Uncalibrated model. Stadium, spin direction, wear and special mechanisms are excluded. Missing weights use builder estimates. Enter measured blade mass to override it. Slots are checked, tournament legality is not.',
   '組立の5指標と重量から発射のばらつきと衝突を試算。傾けるほど衝撃と減速が大きくなります。防御とバースト耐性で場外やバーストを判定し、ほぼ同時に止まれば引き分けです。2戦ごとに乱数条件を入れ替え、同じシードと設定で再現できます。実戦データによる補正はなく、スタジアム・回転方向・摩耗・特殊機構は考慮しません。重量不明の場合は推定値を使います。大会の使用制限は別途ご確認ください。'
  ],
  invalid:['不支持该组合，请重新选择零件。','不支援該組合，請重新選擇零件。','Unsupported combination. Reselect parts.','未対応の組み合わせです。パーツを選択し直してください。'],
  imported:['已带入组装台配置','已帶入組裝台配置','Imported from builder','組立から読み込み済み'],
  swap:['交换 A / B','交換 A / B','Swap A / B','A / B を入替'],
  defaults:['恢复示例','恢復範例','Reset examples','例に戻す'],
  builder:['完整组装台','完整組裝台','Full builder','組立画面'],
  total:['模拟局数','模擬局數','Rounds simulated','試行回数'],
  small:['样本偏少','樣本偏少','Small sample','試行不足'],
  angleTest:['各自调整倾角','各自調整傾角','Test one tilt at a time','片側ずつ傾きを変える'],
  angleNote:[
    '固定对手和种子，分别测试 0°、10°、20°。仅展示模拟胜率改善较大的角度，可用实物复测。',
    '固定對手和種子，分別測試 0°、10°、20°。僅展示模擬勝率改善較大的角度，可用實物複測。',
    'Opponent and seed held fixed. Tested 0°, 10° and 20° on each side. Larger gains are candidates for a real test.',
    '相手とシードを固定し、片側ずつ0°、10°、20°で比較。改善幅が大きい条件は実機でも確認してください。'
  ],
  noGain:['未见明显改善','未見明顯改善','No clear gain','明確な改善なし']
};
const esc=x=>String(x??'').replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[c]));
const clip=(x,lo,hi)=>Math.max(lo,Math.min(hi,x));
const fields={bxux:['blade','ratchet','bit'],uxi:['blade','bit'],cx:['lockChip','mainBlade','assist','ratchet','bit'],expand:['lockChip','metalBlade','overBlade','assist','ratchet','bit']};
const kinds={ratchet:'ratchets',bit:'bits',lockChip:'lockChips',mainBlade:'mainBlades',assist:'assistBlades',metalBlade:'metalBlades',overBlade:'overBlades'};
const systems=Object.keys(fields);
const type=b=>b.system==='cx'&&b.structure==='expand'?'expand':b.system;
const picks=(s,k)=>{
  const p=window.BeyLabParts;
  const list=k==='blade'?p.builderBlades(s):p.componentParts[kinds[k]];
  return Array.from(new Set(list.filter(x=>x.name&&(k!=='bit'||!p.isLocklessBit(x))).map(x=>x.name))).sort();
};
function setup(system){
  const b={...window.BeyLabParts.emptyBuild(),system:system==='expand'?'cx':system,structure:system==='expand'?'expand':'standard',power:90,tilt:7};
  for(const k of fields[system])b[k]=picks(system,k)[0];
  return b;
}
function examples(){
  return [{...setup('bxux'),blade:'WizardRod',ratchet:'1-60',bit:'Hexa',tilt:3},{...setup('bxux'),blade:'SharkScale',ratchet:'1-70',bit:'Low Rush',tilt:12}];
}
function valid(b){
  const s=b&&type(b);
  return systems.includes(s)&&fields[s].every(k=>picks(s,k).includes(b[k]))&&+b.power>=25&&+b.power<=100&&b.tilt!==''&&+b.tilt>=0&&+b.tilt<=30&&(b.bladeWeight===''||(+b.bladeWeight>=15&&+b.bladeWeight<=80));
}
function profile(b){
  if(!valid(b))throw new Error('Invalid build');
  const p=window.BeyLabParts, parts=p.buildParts(b),calc=p.calculateBuild(b);
  const primary=parts[b.system==='cx'?b.structure==='expand'?'metalBlade':'mainBlade':'blade'];
  const approx=fields[type(b)].some(k=>!(parts[k].weight>0)&&(!b.bladeWeight||k==='ratchet'||k==='bit'));
  const [atk,def,stam,res,ctrl]=calc.scores.map(n=>n/100);
  return {...calc,approx,image:primary.image,baseMass:p.bladeAssemblyWeight({...b,bladeWeight:''},parts),atk,def,stam,res,ctrl,mass:clip(calc.weight/45,.68,1.32),tilt:+b.tilt/30,launch:+b.power/100};
}
// Independent paired rounds, swapping the random stream assigned to each side.
// Dimensionless coefficients are sensitivity assumptions, not measured odds.
function round(a,b,key){
  function u(){key=(Math.imul(key,1664525)+1013904223)>>>0;return key/4294967296}
  const power=x=>x.launch*(1+(u()-.5)*(.55-.32*x.ctrl));
  const pa=power(a),pb=power(b);
  const reserve=(x,p)=>p*(.7+.66*x.stam)*Math.sqrt(x.mass);
  const drag=x=>.083+.025*x.tilt+.012*x.atk;
  const hit=(x,p,e)=>p*(.3+.84*x.atk+.23*x.tilt)*Math.sqrt(x.mass)*(.46+.54*e)*(.46+.9*u());
  function finish(x,impulse){
    const ring=clip(.26*(impulse-.4*x.def-.15*x.ctrl-.23*x.mass),0,.54);
    const burst=clip(.124*(impulse-.66*x.res-.23),0,.23);
    const f=u();return f<ring?'ring':f<ring+burst?'break':null;
  }
  let ea=reserve(a,pa),eb=reserve(b,pb);
  for(let i=0;i<32&&ea>0&&eb>0;i++){
    const contact=u()<.37+.16*(a.atk+b.atk);
    const ha=contact?hit(a,pa,ea):0,hb=contact?hit(b,pb,eb):0;
    const lossA=finish(a,hb),lossB=finish(b,ha);
    if(lossA||lossB)return lossA&&lossB?[0,'draw']:lossB?[1,lossB]:[-1,lossA];
    const da=drag(a)*(.83+.34*u())+.105*hb*(1-.55*a.def);
    const db=drag(b)*(.83+.34*u())+.105*ha*(1-.55*b.def);
    if(ea<=da||eb<=db){
      const margin=ea/da-eb/db;
      return Math.abs(margin)<.09?[0,'draw']:[Math.sign(margin),'spin'];
    }
    ea-=da;eb-=db;
  }
  return [0,'draw'];
}
function bins(x){
 return [x.launch,x.tilt,clip((x.weight-20)/50,0,1),x.atk,x.def,x.stam,x.res,x.ctrl].map(v=>clip(Math.round(v*10),0,10));
}
function run(a,b,n,seed,means){
  if(!Number.isInteger(n)||n<1||n>10000||!Number.isInteger(seed)||seed<1||seed>2147483647)throw new Error('Invalid settings');
  const out={a:0,b:0,draw:0,ring:[0,0],break:[0,0],spin:[0,0]};
  for(let i=0;i<n;i++){
    const swap=i%2,key=(seed+Math.imul(i>>1,2654435769))>>>0;
    let x=a,y=b;
    if(means){
      // Identical perturbations per paired round and sensitivity probe.
      // Launch ranges are bounded; the chosen parts and their stats never change.
      let state=key^0x31964ee;
      const delta=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/2147483648-1};
      const force=.015+.0025*means[0]+.002*(10-means[7])+.001*means[3];
      const angle=.025+.006*means[1]+.002*means[2];
      const jitter=z=>({...z,launch:clip(z.launch+force*delta(),.25,1),tilt:clip(z.tilt+angle*delta(),0,1)});
      x=jitter(a);y=jitter(b);
    }
    const [winner,reason]=swap?round(y,x,key):round(x,y,key);
    if(!winner){out.draw++;continue}
    const side=winner*(swap?-1:1)>0?0:1;
    out[side?'b':'a']++;out[reason][side]++;
  }
  return out;
}

let setupPromise;
const load=url=>new Promise((ok,no)=>{
  const s=document.createElement('script');s.src=url;s.dataset.beyEngine='';
  s.onload=ok;s.onerror=no;document.head.append(s);
});
function initialize(){
  return setupPromise??=(async()=>{
    if(!window.BEYX_DATA)await load('beyblade-data.js?v=2026121112');
    if(!window.BeyLabParts)await load('beyblade.js?v=2026122103');
    if(!window.BeyLabParts)throw Error('Part engine missing');
  })();
}
function renderResult(a,b,n,seed,t,stats,means){
  const flat=run({...a,tilt:0},{...b,tilt:0},n,seed,means);
  const pct=x=>(x*100/n).toFixed(1)+'%';
  const lead=n<30?t('small'):Math.abs(stats.a-stats.b)<=Math.max(.03*n,1.96*Math.sqrt(n))?t('even'):(stats.a>stats.b?'A':'B')+' '+t('ahead');
  function sensitivity(side){
    const original=side==='a'?a:b;
    let wins=stats[side],angle=original.tilt*30;
    for(const deg of [0,10,20]){
      const probe={...original,tilt:deg/30};
      const trial=side==='a'?run(probe,b,n,seed,means):run(a,probe,n,seed,means);
      if(trial[side]>wins){wins=trial[side];angle=deg}
    }
    const gain=wins-stats[side];
    const label=gain>Math.max(n*.02,1.96*Math.sqrt(n))
      ?Math.round(original.tilt*30)+'° → '+angle+'° · '+pct(stats[side])+' → '+pct(wins)
      :t('noGain');
    return '<div><b>'+side.toUpperCase()+'</b> '+label+'</div>';
  }
  const metrics=['attack','defense','stamina','burst','control'];
  function compare(key,av,bv,cap){
    return '<div class="bl-metric"><b>'+av+'</b><i><em style="width:'+av*100/cap+'%"></em></i><span>'+t(key)+'</span><i><em style="width:'+bv*100/cap+'%"></em></i><b>'+bv+'</b></div>';
  }
  return '<header><h3>'+lead+'</h3><small>'+t('total')+' '+n+' · '+t('seed')+' '+seed+'</small></header>'+
    '<div class="bl-rates">'+['a','draw','b'].map(k=>'<div><b>'+pct(stats[k])+'</b><span>'+(k==='draw'?t('draw'):k.toUpperCase()+' '+t('wins'))+' · '+stats[k]+'</span></div>').join('')+'</div>'+
    '<div class="bl-split" aria-hidden="true">'+['a','draw','b'].map(k=>'<i style="flex:'+stats[k]+'"></i>').join('')+'</div>'+
    '<p class="bl-trial">'+t('test')+' <strong>A '+pct(flat.a)+' / B '+pct(flat.b)+'</strong></p>'+
    '<h4>'+t('finishes')+'</h4>'+['ring','break','spin'].map(k=>compare(k,...stats[k],n)).join('')+
    '<h4>'+t('profile')+'</h4>'+metrics.map((k,i)=>compare(k,a.scores[i],b.scores[i],100)).join('')+
    (n<100?'':'<h4>'+t('angleTest')+'</h4><small>'+t('angleNote')+'</small><div class="bl-sensitivity">'+sensitivity('a')+sensitivity('b')+'</div>')+
    '<small>'+t('hint')+'</small>';
}
async function mount(container,{lang='zh-cn'}={}){
  const idx=({'zh-cn':0,zh:1,en:2,ja:3})[lang]??0;
  const t=k=>labels[k]?.[idx]||k;
  const wrapper=document.createElement('div');wrapper.className='bey-lab';wrapper.textContent=t('load');
  container.replaceChildren(wrapper);
  try{await initialize()}catch{
    setupPromise=null;
    wrapper.innerHTML='<button type="button">'+t('error')+'</button>';
    wrapper.querySelector('button').onclick=()=>mount(container,{lang});return;
  }
  if(wrapper.parentNode!==container)return;
  const form=document.createElement('form');form.className='bl-form';wrapper.replaceChildren(form);
  let builds=examples(),incoming='',n=1000,seed=1521;
  const read=k=>{try{return JSON.parse(sessionStorage.getItem(k))}catch{return null}};
  const draft=read('cc-bey-duel-v1'),transfer=read('cc-bey-import');
  if(Array.isArray(draft?.builds)&&draft.builds.length===2&&draft.builds.every(valid)){
    builds=draft.builds;
    if(Number.isInteger(draft.n)&&draft.n>0&&draft.n<=10000)n=draft.n;
    if(Number.isInteger(draft.seed)&&draft.seed>0&&draft.seed<=2147483647)seed=draft.seed;
  }
  if(Array.isArray(transfer)){
    try{sessionStorage.removeItem('cc-bey-import')}catch{}
    const pairs=transfer.slice(0,2).map(x=>({...x,power:90,tilt:7}));
    if(pairs.length&&pairs.every(valid)){
      pairs.forEach((x,i)=>builds[i]=x);
      incoming=t('imported')+' · '+(pairs.length===2?'A + B':'A');
    }else incoming=t('invalid');
  }
  function save(){
    try{sessionStorage.setItem('cc-bey-duel-v1',JSON.stringify({builds,n,seed}))}catch{}
  }
  const systemLabels={bxux:'BX / UX',uxi:t('uxi'),cx:'CX',expand:'CX Expand'};
  const select=(key,value,choices,names={})=>'<label><span>'+t(key)+'</span><select data-key="'+key+'">'+choices.map(x=>'<option value="'+esc(x)+'" '+(x===value?'selected':'')+'>'+esc(names[x]||x)+'</option>').join('')+'</select></label>';
  const num=(key,val,lo,hi,hint='')=>'<label><span>'+t(key)+'</span><input type="number" inputmode="'+(key==='mass'?'decimal':'numeric')+'" data-key="'+key+'" value="'+esc(val)+'" min="'+lo+'" max="'+hi+'" step="'+(key==='mass'?'any':'1')+'" '+(key==='mass'?'placeholder="'+esc(hint)+'"':'required')+'></label>';
  function panel(i){
    const b=builds[i],s=type(b),c=profile(b);
    const img=c.image&&/^bey-assets\/[\w.-]+$/.test(c.image)?'<img alt="" width="54" height="54" src="'+esc(c.image)+'">':'';
    return '<section class="bl-team" data-team="'+i+'"><div class="bl-top"><b>'+(i?'B':'A')+'</b>'+img+'<div><strong>'+esc(c.name)+'</strong><small data-weight>'+weight(c)+'</small></div></div><div class="bl-parts">'+
      select('system',s,systems,systemLabels)+fields[s].map(k=>select(k,b[k],picks(s,k))).join('')+
      '</div><div class="bl-params">'+num('mass',b.bladeWeight,15,80,c.baseMass.toFixed(2))+num('power',b.power,25,100)+num('tilt',b.tilt,0,30)+'</div></section>';
  }
  function weight(c){return t('weight')+' '+c.weight.toFixed(2)+' g'+(c.approx?' · '+t('estimate'):'')}
  const scenarios=LabScenarios.mount('beyblade',lang,invalidate);
  function refresh(){
    form.innerHTML='<div class="bl-heading"><div><h3>'+t('title')+'</h3><small>'+t('hint')+'</small></div><a href="beyblade-builder.html">'+t('builder')+' ↗</a></div>'+
      (incoming?'<output class="bl-notice">'+incoming+'</output>':'')+
      '<div class="bl-pair">'+panel(0)+panel(1)+'</div>'+
      '<div class="bl-tools"><button type="button" data-swap>⇄ '+t('swap')+'</button><button type="button" data-reset>'+t('defaults')+'</button></div>'+
      '<div class="bl-rail">'+num('runs',n,1,10000)+num('seed',seed,1,2147483647)+'<button type="submit">'+t('start')+' →</button></div>'+
      '<div class="bl-result" tabindex="-1" hidden aria-live="polite"></div><details><summary>'+t('note')+'</summary><p>'+t('method')+'</p></details>';
    form.querySelector('.bl-rail').before(scenarios.box);
    save();
  }
  function invalidate(){form.querySelector('.bl-result').hidden=true}
  form.addEventListener('error',e=>{if(e.target.tagName==='IMG')e.target.hidden=true},true);
  form.addEventListener('click',event=>{
    if(!event.target.closest('[data-swap],[data-reset]'))return;
    if(event.target.closest('[data-swap]'))builds.reverse();
    else {builds=examples();n=1000;seed=1521}
    incoming='';refresh();
  });
  form.addEventListener('input',e=>{
    const el=e.target,k=el.dataset.key;
    if(!k||el.tagName!=='INPUT')return;
    invalidate();incoming='';
    if(!el.validity.valid)return;
    if(k==='runs')n=+el.value;
    else if(k==='seed')seed=+el.value;
    else {
      const team=el.closest('[data-team]'),b=builds[+team.dataset.team];
      if(k==='mass')b.bladeWeight=el.value;else b[k]=+el.value;
      if(valid(b))team.querySelector('[data-weight]').textContent=weight(profile(b));
    }
    save();
  });
  form.addEventListener('change',e=>{
    const el=e.target,k=el.dataset.key;
    if(!k||el.tagName!=='SELECT')return;
    const team=el.closest('[data-team]'),i=+team.dataset.team,b=builds[i];
    if(k==='system'&&el.value===type(b))return;
    if(k==='system')builds[i]={...setup(el.value),power:b.power,tilt:b.tilt};
    else {b[k]=el.value;if(!['ratchet','bit'].includes(k))b.bladeWeight=''}
    team.outerHTML=panel(i);
    form.querySelector('[data-team="'+i+'"] [data-key="'+k+'"]').focus({preventScroll:true});
    incoming='';form.querySelector('.bl-notice')?.remove();invalidate();save();
  });
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const box=form.querySelector('.bl-result');
    try{
      const [a,b]=builds.map(profile);
      const context=scenarios.snapshot(),stats=run(a,b,n,seed,context.means);
      box.innerHTML=renderResult(a,b,n,seed,t,stats,context.means);
      const label=document.createElement('small');label.className='cc-breakdown';
      label.textContent=scenarios.marker(context);box.querySelector('header').after(label);
      scenarios.save([bins(a),bins(b)],context,n,stats.a,stats.draw,0);
      window.LabExport?.bey(box,{lang,n,a,b,stats,t,source:context.source});
    }catch{box.textContent=t('invalid')}
    box.hidden=false;box.focus({preventScroll:true});box.scrollIntoView({block:'start'});
  });
  refresh();
}
window.BeyLab={mount,run,profile};
})();
