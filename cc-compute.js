(()=>{
'use strict';
const endpoint='https://card-country-event-registration.sapphirepaste4.chatgpt.site/api/lab-compute';
const isPage=typeof document==='object';
const on=()=>!!document.getElementById('ccCloud')?.checked;
let current;
self.ccCompute=async(op,input)=>{
 if(isPage&&!on())throw Error('local');
 if(!['cards','bey'].includes(op)||location.origin!=='https://www.cardcountrymetalab.run.place')throw Error('local');
 const body=JSON.stringify({op,input});if(body.length>16384)throw Error('size');
 const c=new AbortController();current?.abort();current=c;
 const timer=setTimeout(()=>c.abort(),6500);
 try{
  const r=await fetch(endpoint,{method:'POST',credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',redirect:'error',headers:{'Content-Type':'application/json'},body,signal:c.signal});
  if(!r.ok||!r.headers.get('content-type')?.includes('application/json'))throw Error('unavailable');
  const value=await r.text();if(value.length>32768||c.signal.aborted||isPage&&!on())throw Error('invalid');
  return JSON.parse(value)
 }finally{clearTimeout(timer);if(c===current)current=null}
};
if(!isPage)return;
const t=(...a)=>a[{'zh-cn':0,zh:1,en:2,ja:3}[window.MetaLabToolsLocale?.language]||0];
window.ccCloudEnabled=on;
window.ccComputeLabel=cloud=>cloud?t('云端计算','雲端計算','Cloud calculation','クラウド計算'):t('本机计算','本機計算','On-device calculation','端末で計算');
window.ccConsent=(before,stop)=>{
 current?.abort();document.getElementById('ccComputeControl')?.remove();
 if(!before)return;
 const card=document.createElement('div'),label=document.createElement('label'),input=document.createElement('input'),info=document.createElement('small');
 card.id='ccComputeControl';input.type='checkbox';input.id='ccCloud';input.autocomplete='off';
 card.style.cssText='color:#c5c8d1;margin:12px 0;font-size:14px;line-height:1.6;text-align:left;max-width:100%;grid-column:1/-1';
 label.style.cssText='display:flex;align-items:center;gap:9px;cursor:pointer;min-height:40px;font-weight:650;color:#f3f3f5';
 input.style.cssText='width:19px;min-width:19px;height:19px;accent-color:#c6374e;margin:0';
 const text=t('本页使用云端计算','本頁使用雲端計算','Use cloud calculation on this page','このページでクラウド計算を使う');
 label.append(input,document.createTextNode(text));input.setAttribute('aria-describedby','ccPrivacy');
 info.id='ccPrivacy';info.style.cssText='display:block;color:#b8bec9;font-size:14px;line-height:1.5;font-weight:400;white-space:normal';
 info.textContent=t('发送对战数值、局数和复现用随机状态。完整卡表、名称与战报留在本机。超过 1,000 局或断线时自动改用本机。','傳送對戰數值、局數及重現用隨機狀態。完整牌組、名稱與戰報留在本機。超過 1,000 局或斷線時自動改用本機。','Sends numeric stats, trials and replay state. Full lists, names and records stay here. Over 1,000 trials or offline, calculation runs on this device.','数値、試行数、再現用の乱数状態を送信。デッキリスト、名前・戦績は端末に保持。1,000回超や通信失敗時は端末で計算します。');
 card.append(label,info);before.before(card);
 input.addEventListener('change',()=>{if(!input.checked)current?.abort();stop?.()});
};
window.addEventListener('pagehide',()=>current?.abort());
})();
