(()=>{
 'use strict';
 const pageView=document.documentElement?.getAttribute?.('data-page-view')||'';
 // Independent documents own one topic; do not mount a second hidden ranking.
 if(pageView&&pageView!=='usage')return;
  // One sampling identity shared with gcg.js; raw event/result arrays stay intact.
  const gcgResultIdentity=window.MetaLabGcgResultIdentity||(window.MetaLabGcgResultIdentity=(()=>{
    const unknownEvents=new WeakMap(),unknownRows=new WeakMap();let eventSequence=0,rowSequence=0;
    const text=value=>String(value??'').normalize('NFKC').replace(/\s+/g,' ').trim();
    const unknown=value=>!value||/^(?:n\/?a|unknown|undefined|null|none|—|-|未注明|未公開|匿名|不明)$/i.test(value);
    const recipe=entries=>{if(!Array.isArray(entries))return null;const counts=new Map();for(const row of entries){if(!Array.isArray(row)||row.length<2)return null;const code=text(row[0]),qty=Number(row[1]);if(!code||!Number.isInteger(qty)||qty<=0)return null;counts.set(code,(counts.get(code)||0)+qty);}return[...counts].sort((a,b)=>a[0].localeCompare(b[0]));};
    return(event,result,index)=>{
      const eventId=text(event?.id);let scope=eventId;if(!scope){if(!unknownEvents.has(event))unknownEvents.set(event,++eventSequence);scope='unidentified-event-'+unknownEvents.get(event);}
      const source=text(result?.sourceUrl),id=text(result?.id),explicit=text(result?.sourceResultId||result?.resultId);
      // These id namespaces are produced by the reviewed result adapters, never by card/Leader records.
      const adapterId=/^gcg-(?:jp|auto|reviewed)-[a-f0-9]{16,24}$/i.test(id),egmanResultId=/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(id)&&/^https:\/\/deckbuilder\.egmanevents\.com\/gundam\//.test(source)&&result?.verification==='50-card-total-card-codes-copy-limits-and-official-EN-restrictions-checked';
      const confirmed=explicit&&result?.sourceResultIdVerified===true?explicit:adapterId||egmanResultId?id:'';
      if(confirmed)return JSON.stringify(['gcg-result',scope,'confirmed-result-id',confirmed]);
      const player=text(result?.player),rawPlace=result?.place??result?.placementLabel??result?.placement,place=text(rawPlace),main=recipe(result?.main),side=recipe(result?.side||[]);
      if(!unknown(player)&&!unknown(place)&&place!=='0'&&main?.length&&side)return JSON.stringify(['gcg-result',scope,'source-tuple',place,player,main,side]);
      if(Number.isInteger(index)&&index>=0)return JSON.stringify(['gcg-result',scope,'unresolved-source-row',index]);
      if(!unknownRows.has(result))unknownRows.set(result,++rowSequence);return JSON.stringify(['gcg-result',scope,'unresolved-object',unknownRows.get(result)]);
    };
  })());

 function validSampleDate(value){return typeof value==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(value)&&!Number.isNaN(Date.parse(value))&&new Date(value+'T00:00:00Z').toISOString().slice(0,10)===value?value:'';}
 // Legacy OPCG imports use explicitly recorded M/D/YYYY; preserve them without permissive Date.parse rollover.
 function normalizeSampleDate(value){const raw=String(value??'').trim();let candidate=raw.replace(/^(\d{4})[./](\d{2})[./](\d{2})$/,'$1-$2-$3');const us=raw.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);if(us)candidate=us[3]+'-'+us[1].padStart(2,'0')+'-'+us[2].padStart(2,'0');return validSampleDate(candidate);}
 function malaysiaToday(){const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kuala_Lumpur',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).map(x=>[x.type,x.value]));return p.year+'-'+p.month+'-'+p.day;}
 function inCalendarPeriod(value,today,days){const date=validSampleDate(value);if(!date||date>today)return false;const gap=(Date.parse(today+'T00:00:00Z')-Date.parse(date+'T00:00:00Z'))/86400000;return gap>=0&&gap<days;}
 function mountRanking(){
 const old=document.querySelector('#usage-ranking');const previous=old?[...old.querySelectorAll('select')].map(s=>s.value):[];old?.remove();
 const rows=[];let label='',note='每份已收录卡表计一次；上位及公开卡表样本有收录偏差，不代表全体参赛者使用率。',fixedRange='';
 const sourceField=value=>{const text=String(value??'').trim();return text&&!/^(?:unknown|n\/?a|—|-)$/i.test(text)?text:'';};
 const sourceEdition=record=>{const region=sourceField(record.region),printLanguage=sourceField(record.printLanguage);return region||printLanguage?[region,printLanguage?printLanguage.toUpperCase():'卡牌语种未注明'].filter(Boolean).join(' · '):'来源未注明版本';};
 const add=(name,id,date,format,source,weight=1,version='来源未注明版本',metadata={})=>{if(name&&id)rows.push({name:String(name).replace(/\s+/g,' ').trim(),id:String(id),date:normalizeSampleDate(date)||String(date||'').replaceAll('.','-'),format:format||'未注明赛制',source,weight,version,...metadata});};
 if(window.UNION_ARENA_DATA){label='UNION ARENA';for(const d of window.UNION_ARENA_DATA.eventDecks||[])add(d.colour+' · '+d.series,d.id||d.event+'|'+d.place,d.revealed,(d.region==='Japan'?'日本':'英文北美')+' · '+(d.event.includes('3on3')?'3on3':'1on1'),d.source,1,d.region==='Japan'?'日文 · 日本':'英文 · 北美');note+=' UA 日期采用官方卡表公开日期；3on3 每份成员卡表计一次，名次为队伍成绩。';}
 else if(window.OPCG_DATA){label='OPCG';const cards=new Map((window.OPCG_CARDS||[]).map(c=>[c.code,c]));for(const [format,decks] of Object.entries(window.OPCG_DATA.meta))for(const d of decks)for(const l of d.lists||[])add((cards.get(d.leader)?.name||d.name)+' · '+d.leader,l.id||l.sourceUrl,l.date,l.format||format,l.sourceUrl,1,l.region==='Japan'||l.language==='Japanese'||format==='EB05JP'?'日文 · 日本':l.language||'国际资料 · 卡牌语言未注明');}
 else if(window.GCG_DATA){label='GCG';for(const e of window.GCG_DATA.tournaments)for(const [i,d] of e.results.entries())add(d.archetype||d.primary,gcgResultIdentity(e,d,i),e.date,e.format,d.sourceUrl||e.sourceUrl,1,e.region==='Japan'?'日文 · 日本':'国际赛事 · 卡牌语言未注明');}
 else if(window.RIFTBOUND_DATA){label='RIFTBOUND';for(const d of window.RIFTBOUND_DECKS||[])add(d.legend,d.id,d.date,sourceField(d.format),d.source,1,sourceEdition(d),{region:sourceField(d.region),printLanguage:sourceField(d.printLanguage)});}
 else if(window.MARVEL_DATA){label='MARVEL HERO RUSH';for(const e of window.MARVEL_DATA.tournaments)for(const [i,d] of e.lists.entries())add(d.archetype,e.id+'|'+(d.player||i),e.date,sourceField(e.format),/^https?:/.test(e.source)?e.source:window.MARVEL_DATA.sources?.[0]?.url,1,sourceEdition(e),{region:sourceField(e.region),printLanguage:sourceField(e.printLanguage)});}
 else if(window.BEYX_DATA){label='BEYBLADE X';const d=window.BEYX_DATA;fixedRange=d.summary.start+' — '+d.summary.end;for(const c of d.all)add([c.blade,c.ratchet,c.bit,c.assist].filter(Boolean).join(' / '),[c.blade,c.ratchet,c.bit,c.assist].join('|'),d.summary.end,'配置',d.sources[0].url,Number(c.app));note='按来源记录的配置出现次数统计，同一赛事可有多次配置记录；不是玩家使用率。';}
 else if(typeof decklists!=='undefined'){label='PTCG';for(const d of decklists)for(const l of d.lists||[])if(l.competitive!==false)add(d.name,l.listId||l.listUrl,l.date,(l.region==='Japan'?'日本 · ':'国际 · ')+(l.format||'Standard'),l.listUrl||l.sourceUrl,1,l.region==='Japan'?'日文 · 日本':l.language||'国际赛事 · 卡牌语言未注明');}
 if(!label)return;
 const unique=[...new Map(rows.map(r=>[r.id,r])).values()].filter(r=>Number.isFinite(r.weight)&&r.weight>0);
 const node=(tag,text)=>{const n=document.createElement(tag);if(text)n.textContent=text;return n;};
 const section=node('section');section.id='usage-ranking';section.className='usage-ranking';section.append(node('small',label+' · LIVE SAMPLE RANKING'),node('h2','使用率排行榜'),node('p',note));
 const controls=node('div');controls.className='usage-controls';const format=node('select');format.setAttribute('aria-label','统计赛制');for(const s of ['全部已收录赛制',...new Set(unique.map(r=>r.format))]){const o=node('option',s);o.value=s;format.append(o);}
 const version=node('select');version.setAttribute('aria-label','卡表地区与版本');for(const s of ['全部地区与版本',...new Set(unique.map(r=>r.version))]){const o=node('option',s);o.value=s;version.append(o);}
 const period=node('select');period.setAttribute('aria-label','统计时间');for(const [v,t] of [['all','全部已收录时间'],['30','最近 30 天'],['90','最近 90 天']]){const o=node('option',t);o.value=v;period.append(o);}if(fixedRange)period.disabled=true;
 const kind=node('select');kind.setAttribute('aria-label','陀螺统计分类');for(const k of ['配置','Blade','Ratchet','Bit'])kind.append(node('option',k));controls.append(format,version,period);if(fixedRange)controls.append(kind);section.append(controls);
 if(label==='OPCG'){if(unique.some(r=>r.format==='JP OP18'))format.value='JP OP18';else if(unique.some(r=>r.format==='JP EB05'))format.value='JP EB05';}
 let limit=20;const more=node('button','显示更多排名');more.className='load-more';more.addEventListener('click',()=>{limit+=20;render()});
 const summary=node('p');summary.setAttribute('aria-live','polite');const list=node('ol');list.className='usage-list';section.append(summary,list,more);
 function render(){const today=malaysiaToday(),days=Number(period.value);const selected=unique.filter(r=>(format.selectedIndex===0||r.format===format.value)&&(version.selectedIndex===0||r.version===version.value)&&(period.value==='all'||inCalendarPeriod(r.date,today,days)));const groups=new Map();let total=0;for(const r of selected){const name=fixedRange&&kind.value!=='配置'?r.id.split('|')[{Blade:0,Ratchet:1,Bit:2}[kind.value]]:r.name;const groupName=name||('未注明 '+kind.value);const g=groups.get(groupName)||{name:groupName,count:0,source:r.source};g.count+=r.weight;groups.set(groupName,g);total+=r.weight;}const dates=selected.map(r=>validSampleDate(r.date)).filter(d=>d&&d<=today).sort(),undated=selected.filter(r=>!validSampleDate(r.date)).reduce((n,r)=>n+r.weight,0),future=selected.filter(r=>validSampleDate(r.date)&&r.date>today).reduce((n,r)=>n+r.weight,0);summary.textContent=`${total} ${fixedRange?'次配置记录':'份去重卡表'} · ${fixedRange||(dates.length?dates[0]+' — '+dates.at(-1):'暂无日期')} · 按份数自动排序`+(!fixedRange&&undated?' · '+undated+' 份日期未注明或无效':'')+(!fixedRange&&future?' · '+future+' 份未来日期':'');list.replaceChildren();let rank=0,prior=-1;const sorted=[...groups.values()].sort((a,b)=>b.count-a.count||a.name.localeCompare(b.name));more.hidden=sorted.length<=limit;sorted.slice(0,limit).forEach((g,i)=>{if(g.count!==prior)rank=i+1;prior=g.count;const row=node('li'),title=node('span',`${rank}. ${g.name}`),value=node('b',`${(g.count/total*100).toFixed(1)}% · ${g.count}`);row.append(title,value);const bar=node('progress');bar.max=total;bar.value=g.count;bar.setAttribute('aria-label',g.name+' 样本使用率');row.append(bar);if(typeof g.source==='string'&&/^https?:\/\//.test(g.source)){const a=node('a','来源 ↗');a.href=g.source;a.target='_blank';a.rel='noopener';row.append(a);}list.append(row);});if(!total)list.append(node('li','当前范围没有可统计样本。'));}
 [format,version,period,kind].forEach(x=>x.addEventListener('change',()=>{limit=20;render()}));const main=document.querySelector('main')||document.body;main.append(section);[format,version,period,kind].forEach((s,i)=>{if(previous[i]&&[...s.options].some(o=>o.value===previous[i]))s.value=previous[i]});render();
 const nav=document.querySelector('header nav');if(!pageView&&nav&&!nav.querySelector('a[href="#usage-ranking"],a[data-section-view="usage"],a[href*="-usage.html"]')){const a=node('a','使用率');a.href='#usage-ranking';nav.append(a);}
 }
 mountRanking();document.addEventListener('metalab:data-updated',mountRanking);
})();
