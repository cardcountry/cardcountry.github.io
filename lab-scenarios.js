(()=>{
'use strict';
const base='https://card-country-event-registration.sapphirepaste4.chatgpt.site/api/lab-scenarios';
const enabled=document.documentElement.dataset.community==='v1';
const consent='cc-share-parameters-v1', valid=a=>Array.isArray(a)&&a.length===8&&a.every(n=>Number.isFinite(n)&&n>=0&&n<=10);
const get=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
const make=(tag,txt)=>{const el=document.createElement(tag);if(txt)el.textContent=txt;return el};
const net={credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',cache:'no-store'};
function mount(game,lang,change){
 const t=(...v)=>v[({'zh-cn':0,zh:1,en:2,ja:3})[lang]??0];
 const key='cc-params-v1-'+game,logKey=key+'-runs';
 const box=make('section'),row=make('div'),mode=make('select'),head=make('label'),help=make('small'),count=make('small'),status=make('small'),label=make('label'),share=make('input'),clear=make('button');
 box.className='cc-scene';status.setAttribute('role','status');count.setAttribute('aria-live','polite');
 const text={
 standard:t('标准','標準','Standard','標準'),
 local:t('本机变化','本機變化','Local variation','端末の傾向'),
 pool:t('社区变化','社群變化','Community variation','みんなの傾向'),
 wait:t('读取中…','讀取中…','Loading…','読込中…'),
 offline:t('社区数据暂不可用','社群資料暫不可用','Community unavailable','集計データを取得できません'),
 short:t('社区未满 5 组','社群未滿 5 組','Fewer than 5 community pairs','共有データが5組未満です'),
 unit:t(' 组',' 組',' pairs','組')
 };
 const summary=t('模拟方式','模擬方式','Simulation mode','試算モード');
 head.textContent=summary;mode.setAttribute('aria-label',summary);mode.className='cc-mode';
 for(const k of (enabled?['standard','local','pool']:['standard','local']))mode.add(new Option(text[k],k));
 head.append(mode);row.append(head,count);box.append(row);
 share.type='checkbox';share.className='cc-contribute';share.checked=get(consent)===true;
 label.append(share,document.createTextNode(t('贡献此设备各游戏的分档参数和模拟结果','貢獻此裝置各遊戲的分組參數和試算結果','Share grouped stats and results across games on this device','この端末の全ゲームで集計値と試算結果を共有')));
 clear.type='button';clear.textContent=t('清空本机样本','清除本機樣本','Clear local samples','端末の履歴を消去');
 const desc=make('details');desc.append(make('summary',t('样本与隐私','樣本與隱私','Samples & privacy','サンプルとプライバシー')),make('p',t(
 '每个游戏在本机保留最近 48 组不同的参数。勾选后，各游戏每次成功模拟会发送分档参数、局数、先后手和模拟结果。完整卡表、零件名称、复现编号和私人战报不会上传。取消勾选即可停止后续贡献。社区只使用近 90 天的参数分布，不把模拟胜负计入赛事统计。',
 '每款遊戲在本機保留最近 48 組不同的參數。勾選後，各遊戲每次試算成功會傳送分組參數、局數、先後手與試算結果。完整牌組、零件名稱、重現編號與私人戰報不會上傳。取消勾選即停止後續貢獻。社群僅使用近 90 天的參數分布，試算不計入賽事統計。',
 'This browser keeps the last 48 distinct parameter pairs per game. Opt in to share grouped stats, trials, turn order and simulated results after successful runs across games. Deck lists, part names, seeds and personal records stay private. Uncheck to stop future sharing. Variation uses 90 days of inputs only. Simulations never count as tournament results.',
 'ゲーム別に直近48組の数値を端末に保存します。同意すると全ゲームで試算後に区分した数値、回数、先後と結果を送信します。デッキ、パーツ名、シード、個人戦績は送信しません。解除すると以後の共有を停止します。直近90日の入力傾向のみを使用し、大会集計には含めません。')),clear);
 box.append(help);
 if(enabled){
  box.append(label,status);
  const notice=make('small',t('使用社区变化无需贡献。每个游戏近 90 天满 5 组不同配置后启用。','使用社群變化無需貢獻。每款遊戲近 90 天滿 5 組不同配置後啟用。','Sharing is optional. Each game needs 5 distinct pairs in the last 90 days.','共有は任意です。ゲームごとに直近90日間で5組以上の異なる設定が必要です。'));
  box.append(notice);
 }
 else desc.querySelector('p').textContent=t(
 '本机为每个游戏保留最近 48 组不同的分档参数。选择本机变化，可让之前的模拟影响下一次试算。清空样本会保留卡表和战报。没有样本时先用标准模式。',
 '本機為每款遊戲保留最近 48 組不同的分組參數。本機變化會參考先前試算。清除樣本不影響牌組和戰報。尚無樣本時使用標準模式。',
 'The last 48 distinct groups of parameters per game stay on this device. Local variation uses them on subsequent runs. Clearing samples preserves decks and records. With no samples, standard mode is used.',
 'ゲーム別に直近48組の集計値を端末内のみに保存。次回から試算に反映します。削除してもデッキと戦績は残ります。サンプルがない場合は標準モードです。');
 box.append(desc);
 let remote=null,epoch=0,pending=false;
 const read=()=>{const rows=get(key);return Array.isArray(rows)?rows.filter(x=>Array.isArray(x)&&x.length===2&&x.every(valid)).slice(-48):[]};
 const context=()=>{
  const rows=read();
  if(mode.value==='pool'&&remote?.means)return {source:'pool',means:remote.means,total:remote.total};
  if(mode.value!=='standard'&&rows.length){
   const means=rows[0][0].map((_,i)=>Math.round(rows.reduce((n,p)=>n+p[0][i]+p[1][i],0)*50/rows.length)/100);
   return {source:'local',means,total:rows.length};
  }
  return {source:'standard',total:0,means:null};
 };
 const qty=n=>n+(lang==='en'&&n===1?' pair':text.unit);
 const marker=p=>text[p.source]+(p.total?' · '+qty(p.total):'');
 const total=make('small');desc.insertBefore(total,clear);
 function paint(){
  const current=context(),n=read().length;
  const prefix=mode.value==='pool'&&!remote?.means?(pending?text.wait:remote?text.pool+' '+remote.total+'/5':text.offline)+' → ':'';
  count.textContent=prefix+(mode.value==='standard'||current.source==='local'?'':marker(current)+' · ')+t('本机 ','本機 ','Local ','端末 ')+qty(n);
  const log=get(logKey),trials=Array.isArray(log)?log.reduce((s,x)=>s+(Number.isSafeInteger(x?.n)?x.n:0),0):0;
  total.textContent=trials?t('最近模拟局数 ','近期試算局數 ','Recent trials: ','直近の試算回数 ')+trials.toLocaleString():'';
  clear.hidden=!n;
  help.textContent=mode.value==='standard'?t('固定策略，同参数与编号可复现。','固定策略，同參數與編號可重現。','Fixed strategy. Replay with identical settings and seed.','固定方針。同じ設定とシードで再現できます。'):
   game==='beyblade'?t('按发射参数分布轻微调整力度和角度波动。','依發射參數分布調整力度和角度波動。','Vary launch power and tilt slightly using sample trends.','サンプルに応じて強さと角度を少し変動させます。'):t('根据样本构成，在快速展开与优先战力之间切换策略。','依樣本構成，在快速展開與優先戰力之間切換策略。','Mix early deployment and power-first strategies using sample trends.','サンプルに応じて速攻と戦力優先の方針を切り替えます。');
 }
 async function load(refresh=false){
  const id=++epoch;pending=mode.value==='pool';if(!refresh)remote=null;paint();
  if(!pending)return;
  try{
   const r=await fetch(base+'?game='+game,{...net,signal:AbortSignal.timeout(4500)});
   if(!r.ok)throw Error();
   const v=await r.json();if(id!==epoch)return;
   if(v.v===1&&v.game===game&&Number.isSafeInteger(v.total)&&v.total>=0&&(v.total<5?v.means===null:valid(v.means)))remote=v;
  }catch{}finally{if(id===epoch){pending=false;paint()}}
 }
 mode.onchange=()=>{change();load()};
 clear.onclick=()=>{put(key,[]);put(logKey,[]);change();paint()};
 share.onchange=()=>{
  if(!put(consent,share.checked)){share.checked=false;status.textContent=t('无法保存设置','無法儲存設定','Setting unavailable','設定を保存できません');return}
  status.textContent=share.checked?t('从下一次模拟开始贡献','從下一次試算開始貢獻','Sharing starts on your next run','次回から共有します'):t('已停止贡献','已停止貢獻','Sharing off','共有を停止しました');
 };
 function snapshot(){return {...context(),share:enabled&&share.checked&&get(consent)===true}}
 let nonce=0;
 async function save(params,p,n,win,draw,first){
  const id=++nonce;
  if(!Array.isArray(params)||params.length!==2||!params.every(v=>valid(v)&&v.every(Number.isInteger)))return;
  const ordered=params.slice().sort((a,b)=>JSON.stringify(a)<JSON.stringify(b)?-1:1);
  const old=read().filter(x=>JSON.stringify(x)!==JSON.stringify(ordered));
  const kept=[...old,ordered].slice(-48),previous=get(logKey);
  const runs=Array.isArray(previous)?previous.filter(x=>x&&kept.some(v=>JSON.stringify(v)===JSON.stringify(x.pair))):[];
  runs.push({pair:ordered,reverse:ordered[0]!==params[0],n,win,draw,first,source:p.source});
  put(key,kept);put(logKey,runs.slice(-48));paint();
  if(!enabled||!p.share||!share.checked||get(consent)!==true)return;
  const payload={game,v:1,a:params[0],b:params[1],n,win,draw,first,varied:p.means?1:0};
  try{
   const r=await fetch(base,{...net,method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:AbortSignal.timeout(5500)});
   if(!r.ok||!(await r.json()).ok)throw Error();
   if(id===nonce&&share.checked){
    status.textContent=t('已贡献分档参数和模拟结果','已貢獻分組參數和試算結果','Grouped stats and results shared','集計値と試算結果を共有しました');
    if(mode.value==='pool'&&box.isConnected)load(true);
   }
  }catch{if(id===nonce&&share.checked)status.textContent=t('本次未计入社区样本','本次未計入社群樣本','Run not added to community','今回は共有されませんでした')}
 }
 paint();return {box,snapshot,marker,save};
}
window.LabScenarios={mount};
})();
