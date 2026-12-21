/* The BBX Vault configuration table has its own sampling window. Never
   combine its appearance counts with the separate tournament news feed. */
(()=>{
 'use strict';
 if(document.documentElement.dataset.pageView!=='usage'||document.documentElement.dataset.pageGame!=='beyblade')return;
 const snapshot=window.BEYX_DATA;
 if(!snapshot?.all?.length)return;
 const integrated=new Set(['Glory Valkyrie','Bullet Griffon','Hells Nether','HellsNether','Valor Bison','Cutter Shinobi','Rampart Aegis','Seize Jaguar'].map(normal));
 function normal(name){return String(name||'').toLowerCase().replace(/[^a-z0-9]/g,'')}
 const words={
  'zh-cn':['使用率排行榜','配置','样本范围','配置出现次数','仅按来源收录的配置次数计算。同一场赛事可记录多次。','内置固锁，不计入独立 Ratchet 排名','未知，未计入本榜','查看更多','查看来源','统计分类','暂无样本'],
  zh:['使用率排行榜','配置','樣本範圍','配置出現次數','僅按來源收錄的配置次數計算。同一場賽事可記錄多次。','內置固鎖，未列入獨立 Ratchet 排名','資料不明，未列入本榜','顯示更多','查看來源','統計分類','暫無樣本'],
  ja:['使用率ランキング','構成','集計期間','構成の出現回数','収録された構成の出現回数で集計。同じ大会の複数の構成を含みます。','ラチェット一体型のため単体ランキングから除外','データ不明のため除外','もっと見る','出典','集計対象','該当するデータなし'],
  en:['Usage ranking','Combination','Sample period','Combo appearances','Counts recorded combinations. One tournament may contribute multiple appearances.','Integrated Ratchet appearances excluded from the separate Ratchet ranking','Unknown entries excluded','Show more','Source','Rank by','No samples']
 };
 const today=()=>new Date(Date.now()+8*3600000).toISOString().slice(0,10);
 const date=s=>typeof s==='string'&&/^\d{4}-\d\d-\d\d$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s;
 function sourceData(data){
  const summary=data?.bbx||data?.summary,all=data?.all;
  if(!summary||!date(summary.start)||!date(summary.end)||summary.start>summary.end||summary.end>today()||!Array.isArray(all)||!all.length)return null;
  const unique=new Map();
  for(const row of all){
   if(!row||!Number.isSafeInteger(row.app)||row.app<1)return null;
   const key=JSON.stringify(['blade','ratchet','bit','assist'].map(k=>row[k]||''));
   if(unique.has(key)&&unique.get(key).app!==row.app)return null;
   unique.set(key,row);
  }
  return {summary,rows:[...unique.values()]};
 }
 let sample=sourceData(snapshot);
 const node=(tag,cls)=>{const n=document.createElement(tag);if(cls)n.className=cls;return n};
 const section=node('section','usage-ranking'),heading=node('h2'),label=node('small'),note=node('p'),source=node('a'),controls=node('div','usage-controls');
 const kind=node('select'),summary=node('p'),list=node('ol','usage-list'),more=node('button','load-more');
 section.id='usage-ranking';label.textContent='BEYBLADE X · BBX VAULT';
 source.href='https://www.bbxvault.com/';source.target='_blank';source.rel='noopener';source.style.textDecoration='underline';
 for(const key of ['combo','blade','ratchet','bit'])kind.add(new Option(key,key));
 summary.setAttribute('aria-live','polite');more.type='button';controls.append(kind);
 section.append(label,heading,note,controls,summary,list,more);
 (document.querySelector('main')||document.body).append(section);
 let limit=20;
 function render(){
  const w=words[document.getElementById('uiLang')?.value]||words['zh-cn'];
  const k=kind.value,counts=new Map();let total=0,builtIn=0,unknown=0;
  heading.textContent=w[0];source.textContent=w[8]+' ↗';note.replaceChildren(w[4]+' ',source);
  kind.setAttribute('aria-label',w[9]);more.textContent=w[7];
  [...kind.options].forEach((o,i)=>o.textContent=[w[1],'Blade','Ratchet','Bit'][i]);
  const present=value=>typeof value==='string'&&value.trim()&&!/^(?:unknown|n\/a|—|-)$/i.test(value.trim());
  for(const row of sample?.rows||[]){
   const internal=!row.ratchet&&integrated.has(normal(row.blade));
   if(k==='ratchet'&&internal){builtIn+=row.app;continue}
   const parts=k==='combo'?[row.blade,...(internal?[]:[row.ratchet]),row.bit,...(row.assist?[row.assist]:[])]:[row[k]];
   if(!parts.every(present)){unknown+=row.app;continue}
   const key=parts.map(x=>x.trim()).join(' / ');
   counts.set(key,(counts.get(key)||0)+row.app);total+=row.app;
  }
  summary.textContent=sample?[w[2]+' '+sample.summary.start+' — '+sample.summary.end,w[3]+' '+total,builtIn?w[5]+' '+builtIn:'',unknown?w[6]+' '+unknown:''].filter(Boolean).join(' · '):w[10];
  const rows=[...counts].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],'en'));
  list.replaceChildren();more.hidden=rows.length<=limit;
  let rank=0,prev=-1;
  for(const [i,[name,count]] of rows.slice(0,limit).entries()){
   if(count!==prev)rank=i+1;prev=count;
   const li=node('li'),title=node('span'),score=node('b'),bar=node('progress');
   title.textContent=rank+'. '+name;score.textContent=(100*count/total).toFixed(1)+'% · '+count;
   bar.max=total;bar.value=count;bar.setAttribute('aria-label',name);
   li.append(title,score,bar);list.append(li);
  }
  if(!total){const empty=node('li');empty.textContent=w[10];list.append(empty)}
 }
 kind.addEventListener('change',()=>{limit=20;list.scrollTop=0;render()});
 more.addEventListener('click',()=>{limit+=20;render()});
 document.getElementById('uiLang')?.addEventListener('change',render);
 // Existing sync loads this feed asynchronously. A failed, older or partial
 // snapshot must never replace the latest complete ranking.
 function refresh(){
  const next=sourceData(window.BBX_DATA);
  if(next&&(!sample||next.summary.end>=sample.summary.end))sample=next;
  render();
 }
 document.addEventListener('load',event=>{
  if(event.target?.tagName==='SCRIPT'&&event.target.src.startsWith('https://www.bbxvault.com/assets/js/data.js?'))refresh();
 },true);
 refresh();
})();
