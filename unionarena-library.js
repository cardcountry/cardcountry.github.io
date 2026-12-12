(()=>{
 'use strict';
 const pageView=document.documentElement?.dataset?.pageView||'';
 if(pageView&&!['cards','decks'].includes(pageView))return;
 const data=window.UNION_ARENA_DATA,recipes=window.UNION_ARENA_RECIPES||[],en=window.UNION_ARENA_CATALOG,jpRaw=window.UNION_ARENA_CATALOG_JP;
 const jp=jpRaw?{...jpRaw,cards:jpRaw.cards.map(c=>({number:c[0],name:c[1],image:jpRaw.localImages?.[c[0]] || 'https://www.unionarena-tcg.com'+c[2],series:jpRaw.titles[c[3]],set:c[4],colors:c[5],types:c[6],rarities:c[7],source:'https://www.unionarena-tcg.com/jp/cardlist/detail_iframe.php?card_no='+encodeURIComponent(c[0])}))}:null;
 // Join official localizations only for unique printed numbers with matching game attributes.
 const oldCardText=window.MetaLabUACardText;
 if(oldCardText){
  const details=new Map(),bySuffix=new Map(),requests=new Map();
  const sets=new Set(["AND","AOT","ARK","BCV","BLC","BLK","BTR","CGD","CGH","CSM","DGM","DST","EVA","FMA","GIM","GMR","GNT","HIQ","HTR","IMC","IMS","IYS","JJK","KGD","KGR","KIN","KJ8","KJN","KMR","KMY","MCR","MGS","MHA","MMM","MSS","MST","NGR","NIK","OPM","REZ","RLY","RNK","SAO","SHY","SLG","SMD","SNF","STG","SYN","TKG","TKN","TLR","TOA","TRK","TSK","TTG","WBK","YYH"]);
  function add(row){
   const suffix=row.number.split('/')[1];
   if(!suffix||!['ja','en'].includes(row.language)||details.has(row.number))return;
   details.set(row.number,row);
   if(!bySuffix.has(suffix))bySuffix.set(suffix,{ja:[],en:[]});
   bySuffix.get(suffix)[row.language].push(row);
  }
  for(const row of [...(window.UA_CARD_DETAILS?.cards||[]),...(window.UA_OFFICIAL_RECOMMENDED?.nativeDetails||[])])add(row);
  function signature(row){
   const s=row?.identity;
   if(!s?.type||!s.ap||![s.required,s.generated,s.trigger].every(Array.isArray))return null;
   return JSON.stringify([s.type,s.ap,s.bp||'',s.required,s.generated,s.trigger]);
  }
  function resolve(card,lang){
   const existing=oldCardText.resolve(card,lang);if(existing)return existing;
   const number=(card.number||'').replace(/_p\d+$/,''),native=details.get(number);
   if(native?.language===lang)return native;
   const group=bySuffix.get(number.split('/')[1]);
   if(!native||group?.en.length!==1||group.ja.length!==1)return null;
   const candidate=group[lang]?.[0],s=signature(native);
   return candidate&&s&&s===signature(candidate)?candidate:null;
  }
  async function loadSeries(card){
   const key=card.number?.split('/')[1]?.split('-')[0];
   if(!sets.has(key))return false;
   if(!requests.has(key)){
    const request=fetch('ua-card-text/'+key+'.json?v=2026121113').then(async response=>{
     if(!response.ok)throw Error('Card text HTTP '+response.status);
     const rows=await response.json();for(const row of rows)add(row);
     return true;
    }).catch(()=>{requests.delete(key);return false;});
    requests.set(key,request);
   }
   return requests.get(key);
  }
  window.MetaLabUACardText={...oldCardText,resolve,loadSeries,available:card=>['en','ja'].filter(lang=>resolve(card,lang))};
 }
 const officialArtByNumber=new Map((jpRaw?.cards||[]).map(row=>[row[0],'https://www.unionarena-tcg.com'+row[2]]));
 for(const card of en?.cards||[])officialArtByNumber.set(card.number,card.image);
 const printImages=(card)=>[jpRaw?.localImages?.[card.number],card.image,officialArtByNumber.get(card.number)].filter((src,i,arr)=>src&&arr.indexOf(src)===i);
 function attachPrint(img,card,onFailure){
  const sources=printImages(card);let index=0;
  img.onerror=()=>{if(++index<sources.length)img.src=sources[index];else onFailure?.();};
  if(sources.length)img.src=sources[0];else onFailure?.();
 }
 const catalogs={all:{cards:[...(jp?.cards||[]),...(en?.cards||[])],coverage:[...(jp?.coverage||[]),...(en?.coverage||[])],checked:'2026-11-07'},jp,na:en};
 const aliasGroups=new Map();for(const c of [...catalogs.all.cards,...(window.UA_CARD_DETAILS?.cards||[])]){const key=c.number.split('/').at(-1).replace(/_p\d+$/,'');if(!aliasGroups.has(key))aliasGroups.set(key,[]);aliasGroups.get(key).push(c.name);}// Link title labels through existing official franchise codes; printed/source language is untouched.
 for(const card of catalogs.all.cards){const franchise=card.number.split('/').at(-1).match(/^([A-Z]+)-(?:\d+|P)-\d+(?:_p\d+)?$/)?.[1];if(!franchise||!card.series)continue;const key='title:'+franchise;if(!aliasGroups.has(key))aliasGroups.set(key,[]);aliasGroups.get(key).push(card.series);}
 for(const title of data.titles||[]){if(!title||typeof title!=='object')continue;const names=[title.name,title.title,...Object.values(title.names||{}),...(title.aliases||[])].filter(value=>typeof value==='string');if(names.length>1)aliasGroups.set('title-metadata:'+(title.id||title.code||names[0]),names);}
 aliasGroups.set('title:BLEACH-known-aliases',['BLEACH','ブリーチ','死神','境界']);
 window.MetaSearch?.registerAliases([...aliasGroups.values()]);
 const matches=(q,fields)=>window.MetaSearch?window.MetaSearch.matches(q,fields):fields.join(' ').toLowerCase().includes(q.toLowerCase());
 // Cache immutable catalog search fields; compile each query before filtering card rows.
 const cardSearchIndex=new WeakMap();
 function cardSearchEntry(card,api){let entry=cardSearchIndex.get(card);if(!entry){const fields=[card.number,card.name,card.series];entry={fields,hay:api.normalize(fields.filter(value=>value!=null).join(' '))};cardSearchIndex.set(card,entry);}return entry;}
 function compileCardQuery(query){const q=String(query).trim(),api=window.MetaSearch;if(!q)return ()=>true;if(!api?.queryVariants||!api?.normalize)return card=>matches(q,[card.number,card.name,card.series]);const variants=api.queryVariants(q),words=q.split(/\s+/),wordVariants=words.length>1?words.map(word=>api.queryVariants(word)):[];return card=>{const entry=cardSearchEntry(card,api);if(variants.some(value=>entry.hay.includes(value)))return true;if(!wordVariants.length||!wordVariants.every(values=>values.some(value=>entry.hay.includes(value))))return false;return api.matches(q,entry.fields);};}

 const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n;};
 const image=(src,name)=>{const n=el('img');n.src=src;n.alt=name;n.loading='lazy';return n;};
 const button=(text,fn,cls='search-submit')=>{const n=el('button',text,cls);n.type='button';n.onclick=fn;return n;};
 const labels={'赤':'红 · Red','Red':'红 · Red','青':'蓝 · Blue','Blue':'蓝 · Blue','黄':'黄 · Yellow','Yellow':'黄 · Yellow','緑':'绿 · Green','Green':'绿 · Green','紫':'紫 · Purple','Purple':'紫 · Purple','キャラクター':'角色 · Character','Character':'角色 · Character','フィールド':'场所 · Site','Site':'场所 · Site','イベント':'事件 · Event','Event':'事件 · Event','アクションポイント':'AP','Action Point':'AP'};
 const select=(name)=>{const n=el('select');n.setAttribute('aria-label',name);return n;};
 const options=(select,values,label)=>{select.replaceChildren();const all=el('option',label);all.value='';select.append(all);values.forEach(v=>{const o=el('option',labels[v]||v);o.value=v;select.append(o);});};
 const stats=c=>{const box=el('div',null,'event-composition');[['energyCharacter','能量角色'],['special','SPECIAL'],['colour','COLOR'],['final','FINAL']].forEach(([key,label])=>{const n=el('span');n.append(el('b',String(c[key])),el('small',label));box.append(n);});return box;};
 const tile=(card,copies)=>{const n=el('article',null,'ua-list-card');const art=el('img');art.alt=card.name||card.number;art.loading='lazy';attachPrint(art,card);n.append(art,el('b',card.name||'官方未标注卡名'),el('span',card.number));if(copies)n.append(el('strong','×'+copies));return n;};
 const modal=document.querySelector('#uaDeckModal');let opener;
 function close(){modal.classList.add('hidden');document.body.style.overflow='';opener?.focus();}
 document.querySelector('#uaDeckClose').onclick=close;modal.addEventListener('click',e=>{if(e.target===modal)close();});
 modal.addEventListener('keydown',e=>{if(e.key==='Escape')close();if(e.key==='Tab'){const a=[...modal.querySelectorAll('button,a[href]')];if(e.shiftKey&&document.activeElement===a[0]){e.preventDefault();a.at(-1).focus();}else if(!e.shiftKey&&document.activeElement===a.at(-1)){e.preventDefault();a[0].focus();}}});

 function recommendedCopy(){const language=document.documentElement.lang||'';return language.startsWith('en')?{title:'Official recommended builds',more:'More recommended builds',note:'Complete 50-card examples from the official site; excluded from tournament usage.',count:'official recommended builds',empty:'No official recommended build matches these filters.',eventCount:'verified complete tournament lists',eventNote:'3on3 placings refer to teams; dates are official reveal dates',badge:'Official recommendation',region:{Japan:'Japan','North America':'North America'},published:'Source published',updated:'Source updated',checked:'Verified',unknown:'Original publication date unknown',notEvent:'Not a tournament result'}:language.startsWith('ja')?{title:'公式おすすめデッキ',more:'おすすめをさらに表示',note:'公式サイトの50枚構築例。大会使用率の集計対象外です。',count:'件の公式おすすめ構築',empty:'条件に一致する公式おすすめ構築はありません。',eventCount:'件の確認済み大会デッキ',eventNote:'3on3の順位はチーム成績。日付は公式公開日です',badge:'公式おすすめ',region:{Japan:'日本','North America':'北米'},published:'公式公開',updated:'情報更新',checked:'確認',unknown:'初公開日は不明',notEvent:'大会結果ではありません'}:/Hant|TW|HK/i.test(language)?{title:'官方推薦構築',more:'更多推薦構築',note:'官方網站的完整50張構築示例，不計入賽事使用率。',count:'份官方推薦構築',empty:'沒有符合條件的官方推薦構築。',eventCount:'份已核驗完整賽事卡表',eventNote:'3on3名次為隊伍成績，日期為官方公開日期',badge:'官方推薦',region:{Japan:'日本','North America':'北美'},published:'來源公開',updated:'來源更新',checked:'核驗',unknown:'原始發布日期未提供',notEvent:'非賽事成績'}:{title:'官方推荐构筑',more:'更多推荐构筑',note:'官方网站的完整50张构筑示例，不计入赛事使用率。',count:'份官方推荐构筑',empty:'没有符合条件的官方推荐构筑。',eventCount:'份已核验完整赛事卡表',eventNote:'3on3名次为队伍成绩，日期为官方公开日期',badge:'官方推荐',region:{Japan:'日本','North America':'北美'},published:'来源公开',updated:'来源更新',checked:'核验',unknown:'原始发布日期未提供',notEvent:'非赛事成绩'};}
 function recommendedDates(deck){const t=recommendedCopy(),parts=[];if(deck.publishedOn)parts.push(t.published+' '+deck.publishedOn);else parts.push(t.unknown);if(deck.sourceUpdatedOn)parts.push(t.updated+' '+deck.sourceUpdatedOn);parts.push(t.checked+' '+deck.checked);return parts.join(' · ');}
 let recommendedPage=1;const recommendedMore=button('',()=>{recommendedPage++;renderRecommended();},'search-submit');recommendedMore.id='uaRecommendedMore';
 function renderRecommended(){const entries=window.UA_OFFICIAL_RECOMMENDED?.records||[];if(!entries.length)return;let host=document.querySelector('#uaOfficialRecommended');if(!host){host=el('section');host.id='uaOfficialRecommended';deckMore.after(host);}const q=deckSearch.value.trim(),found=entries.filter(deck=>(!deckRegion.value||regionOf(deck)===deckRegion.value)&&(!deckSeries.value||deck.series===deckSeries.value)&&matches(q,[deck.series,deck.colour,deck.sourceLanguage,deck.printLanguage,...deck.cards.flatMap(card=>[card.name,card.number,card.officialPrintNumber])])),t=recommendedCopy(),grid=el('div',null,'event-deck-grid');host.replaceChildren(el('h2',t.title),el('p',found.length+' / '+entries.length+' '+t.count,'ua-library-status'),el('p',t.note),grid,recommendedMore);recommendedMore.textContent=t.more;recommendedMore.hidden=recommendedPage*12>=found.length;for(const deck of found.slice(0,recommendedPage*12)){const b=button('',()=>openDeck(deck,deck,b),'event-deck-card'),copy=el('div',null,'event-deck-copy');copy.append(el('span',t.badge+' · '+(t.region[deck.region]||deck.region)+' · '+deck.colour),el('h3',deck.series),el('p',recommendedDates(deck)),stats(deck.composition));b.append(image(deck.thumbnail,deck.series),copy);grid.append(b);}if(!found.length)grid.append(el('p',t.empty,'ua-recommended-empty'));}
 function openDeck(deck,recipe,source){modal.dataset.recommendedCode=deck.kind==='official-recommended'?deck.deckCode:'';opener=source;document.querySelector('#uaDeckName').textContent=deck.series;document.querySelector('#uaDeckMeta').textContent=deck.kind==='official-recommended'?recommendedCopy().badge+' · '+(recommendedCopy().region[deck.region]||deck.region)+' · '+deck.colour:(deck.region==='Japan'?'日本':'英文北美')+' · '+deck.place+' · '+deck.colour;document.querySelector('#uaDeckEvent').textContent=deck.kind==='official-recommended'?recommendedCopy().notEvent+' · '+recommendedDates(deck):deck.event+' · 公开 '+deck.revealed+' · 核验 '+(deck.checked||'2026-11-06');const img=document.querySelector('#uaDeckImage');img.src=deck.thumbnail;img.alt=deck.series;document.querySelector('#uaDeckSource').href=deck.recipe;document.querySelector('#uaDeckComposition').replaceChildren(...stats(recipe.composition).children);document.querySelector('#uaDeckStatus').textContent='50 / 50 · 不含 AP';document.querySelector('#uaCardList').replaceChildren(...recipe.cards.map(c=>{const catalog=(deck.region==='Japan'?jp:en)?.cards||[],found=c.officialPrintNumber?catalog.find(card=>card.number===c.officialPrintNumber):(catalog.find(card=>card.number===c.number)||catalog.find(card=>card.number.endsWith('/'+c.number))),card=found||{...c,number:c.officialPrintNumber||c.number,series:deck.series,set:(c.officialPrintNumber||c.number).split('/')[0],source:c.source||deck.recipe},entry=button('',()=>openCard(card),'ua-deck-card');entry.setAttribute('aria-label','查看 '+(c.name||c.number)+' 卡牌详情');entry.append(tile({...c,number:card.number,image:card.image||c.image},c.copies));return entry;}));const context={archetype:deck.series,name:deck.series,series:deck.series,colour:deck.colour,cards:recipe.cards.flatMap(c=>[c.number,c.name]),format:deck.event,region:deck.region,date:deck.revealed,deckId:deck.deckCode};let related=document.querySelector('#uaDeckRelated');if(!related){related=el('div',null,'deck-related-videos');related.id='uaDeckRelated';document.querySelector('#uaCardList').after(related)}const videos=window.MetaLabMedia?.cards?.('unionarena',context)||'';related.innerHTML=videos?'<h3>相关教学与对战</h3><div class="video-grid">'+videos+'</div>':'';related.hidden=!videos;let matchup=document.querySelector('#uaDeckMatchups');if(!matchup){matchup=el('div');matchup.id='uaDeckMatchups';related.after(matchup)}matchup.innerHTML=deck.kind==='official-recommended'?'':window.MetaLabMatchups?.render?.('unionarena',context)||'';modal.classList.remove('hidden');document.body.style.overflow='hidden';document.querySelector('#uaDeckClose').focus();}
 const decks=(data.eventDecks||[]).filter(d=>recipes.some(r=>r.deckCode===d.deckCode&&r.composition.total===50)).sort((a,b)=>b.revealed.localeCompare(a.revealed));
 const deckControls=el('div',null,'usage-controls'),deckRegion=select('卡组地区'),deckSeries=select('卡组作品'),deckSearch=el('input');deckSearch.type='search';deckSearch.placeholder='搜索作品、赛事或名次';deckSearch.setAttribute('aria-label','搜索 UA 卡组');
 options(deckRegion,['Japan','English (U.S./Canada)'],'全部地区');deckRegion.options[1].textContent='日本';deckRegion.options[2].textContent='英文北美';
 const deckCount=el('p',null,'ua-library-status'),deckGrid=document.querySelector('#eventDeckGrid');let deckPage=1;
 const deckMore=button('更多赛事卡组',()=>{deckPage++;renderDecks();});
 function regionOf(d){return d.region==='Japan'?'Japan':(!d.region||d.region==='North America'||d.region==='English (U.S./Canada)'?'English (U.S./Canada)':d.region);}
 function refreshDeckSeries(){const entries=[...decks,...(window.UA_OFFICIAL_RECOMMENDED?.records||[])];options(deckSeries,[...new Set(entries.filter(d=>!deckRegion.value||regionOf(d)===deckRegion.value).map(d=>d.series))],'全部作品');}
 function renderDecks(){const q=deckSearch.value.trim().toLowerCase(),found=decks.filter(d=>(!deckRegion.value||regionOf(d)===deckRegion.value)&&(!deckSeries.value||d.series===deckSeries.value)&&matches(q,[d.series,d.event,d.place,d.colour,...(recipes.find(r=>r.deckCode===d.deckCode)?.cards||[]).flatMap(c=>[c.name,c.number])]));deckCount.textContent=found.length+' '+recommendedCopy().eventCount+' · '+recommendedCopy().eventNote;deckGrid.replaceChildren(...found.slice(0,deckPage*12).map(d=>{const r=recipes.find(r=>r.deckCode===d.deckCode),b=button('',()=>openDeck(d,r,b),'event-deck-card'),copy=el('div',null,'event-deck-copy');copy.append(el('span',d.place+' · '+d.colour),el('h3',d.series),el('p',d.event+' · 公开 '+d.revealed),stats(r.composition));b.append(image(d.thumbnail,d.series),copy);return b;}));deckMore.hidden=deckPage*12>=found.length;if(!found.length)deckGrid.append(el('p','没有符合条件的已核验卡表。'));renderRecommended();}
 if(!pageView||pageView==='decks'){deckControls.append(deckRegion,deckSeries,deckSearch);deckGrid.before(deckControls,deckCount);deckGrid.after(deckMore);refreshDeckSeries();deckRegion.onchange=()=>{deckPage=1;recommendedPage=1;refreshDeckSeries();renderDecks();};deckSeries.onchange=deckSearch.oninput=()=>{deckPage=1;recommendedPage=1;renderDecks();};renderDecks();}
 if(!pageView||pageView==='decks'){document.querySelector('#uiLang')?.addEventListener('change',()=>{recommendedPage=1;renderDecks();if(!modal.classList.contains('hidden')&&modal.dataset.recommendedCode){const deck=window.UA_OFFICIAL_RECOMMENDED?.records.find(d=>d.deckCode===modal.dataset.recommendedCode);if(deck){document.querySelector('#uaDeckMeta').textContent=recommendedCopy().badge+' · '+(recommendedCopy().region[deck.region]||deck.region)+' · '+deck.colour;document.querySelector('#uaDeckEvent').textContent=recommendedCopy().notEvent+' · '+recommendedDates(deck);}}});}
 const cardDialog=el('dialog',null,'ua-card-dialog'),dialogClose=button('关闭 ×',()=>cardDialog.close(),'ua-card-dialog-close'),dialogContent=el('div');cardDialog.append(dialogClose,dialogContent);document.body.append(cardDialog);cardDialog.addEventListener('click',e=>{if(e.target===cardDialog)cardDialog.close();});
 let cardRequest=0,preferredTextLanguage='';cardDialog.addEventListener('close',()=>{cardRequest++;});
 function openCard(card,loaded=false){
  const token=++cardRequest,api=window.MetaLabUACardText,available=api?.available(card)||[],artLanguage=api?.artLanguage(card)||(/\/jp\//.test(card.image||'')?'ja':/\/na\//.test(card.image||'')?'en':''),languageName=language=>language==='ja'?'日文':language==='en'?'英文':'未标注';
  const text=el('div',null,'ua-card-copy'),art=el('div',null,'ua-card-art'),img=el('img'),imageStatus=el('p',null,'ua-card-image-status');img.alt=card.name||card.number;img.loading='eager';attachPrint(img,card,()=>{if(token!==cardRequest)return;img.hidden=true;imageStatus.textContent='卡图暂时无法载入，仍可阅读下方原文。';});art.append(img,el('small','卡图：'+languageName(artLanguage)),imageStatus);
  text.append(el('small',card.number),el('h2',card.name),el('p',(card.series||'')+' · '+(card.set||'')));
  const controls=el('label',null,'ua-card-text-language'),switcher=select('卡牌效果文字语言');controls.append(el('span','卡文语言'),switcher);
  for(const [language,name] of [['en','英文原文'],['ja','日文原文']]){const option=el('option',name+(available.includes(language)?'':' · 尚未收录'));option.value=language;option.disabled=!available.includes(language);switcher.append(option);}
  const wanted=preferredTextLanguage||(document.documentElement.lang?.startsWith('ja')?'ja':'en');switcher.value=available.includes(wanted)?wanted:available[0]||artLanguage||'ja';switcher.disabled=!available.length;text.append(controls);
  const body=el('section',null,'ua-card-effect-panel');body.setAttribute('aria-live','polite');text.append(body);
  function renderText(){if(token!==cardRequest)return;const detail=api?.resolve(card,switcher.value);body.replaceChildren();
   if(!detail){body.append(el('p','此卡的可复制官方卡文尚未收录。保留原始卡图与下方官方单卡来源；不会用同角色的其他卡代替。','ua-card-text-pending'));return;}
   const language=detail.language;body.lang=language;body.append(el('small','卡文：'+languageName(language)+' · 官方原文 · 核验 '+detail.checked),el('h3',detail.name));
   if(artLanguage&&artLanguage!==language)body.append(el('p','文字切换为已核验同卡版本；上方卡图保留原印刷语言。','ua-card-text-note'));
   const attrs=el('dl',null,'ua-card-facts');for(const [label,value] of [['卡号',detail.number],['需要能量',detail.requiredEnergy],['AP',detail.ap],['BP',detail.bp],['产生能量',detail.generatedEnergy],['类型',detail.category],['特征',detail.affinity]]){if(!value)continue;attrs.append(el('dt',label),el('dd',value));}body.append(attrs);
   for(const [heading,value] of [[language==='en'?'Effect':'効果',detail.effect],[language==='en'?'Trigger':'トリガー',detail.trigger]]){body.append(el('h4',heading),el('p',value&&value!=='-'?value:'—（官方未列此项效果）','ua-card-rules'));}
   const source=el('a','查看这段卡文的官方原页 ↗');source.href=detail.source;source.target='_blank';source.rel='noopener';body.append(source);
   if(!available.includes('en'))body.append(el('p','此卡已核验的英文同卡效果尚未收录，先显示日文原文。','ua-card-text-note'));
  }
  switcher.onchange=()=>{if(token!==cardRequest)return;preferredTextLanguage=switcher.value;renderText();};renderText();
  const original=el('a','查看原卡官方来源 ↗');original.href=card.source;original.target='_blank';original.rel='noopener';text.append(original);dialogContent.replaceChildren(art,text);if(!cardDialog.open)cardDialog.showModal();
  if(!loaded&&available.length<2)api?.loadSeries?.(card).then(ok=>{if(ok&&token===cardRequest&&cardDialog.open)openCard(card,true);});
 }
 const panel=el('div',null,'ua-local-library');panel.append(el('h2','站内卡牌图鉴'));const intro=el('p');panel.append(intro);const keyword=el('input');keyword.type='search';keyword.placeholder='输入卡名 / 卡号，例如 ニコ、BLC-4-025';keyword.setAttribute('aria-label','搜索站内 UA 卡牌');
 const controls=el('div',null,'usage-controls'),region=select('卡牌地区'),series=select('作品'),set=select('系列'),color=select('颜色'),type=select('类型'),rarity=select('稀有度');
 for(const [value,name] of [['all','全部版本 · 跨语言搜索'],['jp','日文版 · 日本'],['na','英文版 · 北美']])if(catalogs[value]){const o=el('option',name);o.value=value;region.append(o);}
 controls.append(region,series);const advanced=el('details',null,'ua-advanced');advanced.append(el('summary','更多筛选：系列、颜色、类型、稀有度'));const advancedControls=el('div',null,'usage-controls');advancedControls.append(set,color,type,rarity);advanced.append(advancedControls);
 const count=el('p',null,'ua-library-status');count.setAttribute('aria-live','polite');const grid=el('div',null,'ua-catalog-grid');let page=1;
 const more=button('加载更多卡牌',()=>{page++;renderCards();});let active;
 function resetProducts(){options(set,[...new Set(active.cards.filter(c=>!series.value||c.series===series.value).map(c=>c.set))],'全部系列');}
 function incrementalCatalogNote(){const increments=region.value==='na'?[]:(jpRaw?.incrementalCoverage||[]);return increments.map(row=>' · 日本'+row.set+'新增'+row.addedPrints+'项分类核验 '+row.checkedOn).join('');}
 function setCatalog(){active=catalogs[region.value];intro.textContent=`${active.cards.length.toLocaleString()} 个已公开卡图条目（含异画） · ${region.value==='all'?'多地区作品目录':active.coverage.length+' 个作品目录'} · ${region.value==='all'?'全部日文与英文版本':region.value==='jp'?'日本日文版':'英文北美版'} · 基线核验 ${active.checked}${incrementalCatalogNote()}。仅展示已公布卡图；中英日名称可跨版本检索，地区为可选筛选。`;options(series,[...new Set(active.cards.map(c=>c.series))],'全部作品');resetProducts();for(const [node,key,label] of [[color,'colors','全部颜色'],[type,'types','全部类型'],[rarity,'rarities','全部稀有度']])options(node,[...new Set(active.cards.flatMap(c=>c[key]||[]))],label);page=1;renderCards();}
 function renderCards(){if(cardComposing)return;const q=keyword.value.trim().toLowerCase(),matchCard=compileCardQuery(q),cards=active.cards.filter(c=>(!series.value||c.series===series.value)&&(!set.value||c.set===set.value)&&(!color.value||c.colors?.includes(color.value))&&(!type.value||c.types?.includes(type.value))&&(!rarity.value||c.rarities?.includes(rarity.value))&&matchCard(c));count.textContent=`${cards.length.toLocaleString()} 张卡牌 · 已显示 ${Math.min(cards.length,page*60)} 张`;grid.replaceChildren(...cards.slice(0,page*60).map(c=>{const b=button('',()=>openCard(c),'ua-catalog-card');b.setAttribute('aria-label',c.name+' · '+c.number);b.append(tile(c));return b;}));more.hidden=page*60>=cards.length;if(!cards.length)grid.append(el('p','没有匹配卡牌，可尝试卡号、常用译名，或清除作品与版本筛选。'));}
 let cardSearchTimer=null,cardComposing=false;const cancelCardSearch=()=>{clearTimeout(cardSearchTimer);cardSearchTimer=null;},refreshCards=()=>{cancelCardSearch();page=1;renderCards();};function scheduleCardSearch(event){cancelCardSearch();if(cardComposing||event.isComposing)return;if(!keyword.value.trim()){refreshCards();return;}cardSearchTimer=setTimeout(refreshCards,150);}region.onchange=()=>{cancelCardSearch();setCatalog();};series.onchange=()=>{cancelCardSearch();page=1;resetProducts();renderCards();};[set,color,type,rarity].forEach(n=>n.onchange=refreshCards);keyword.oninput=scheduleCardSearch;keyword.addEventListener('compositionstart',()=>{cardComposing=true;cancelCardSearch();});keyword.addEventListener('compositionend',event=>{cardComposing=false;scheduleCardSearch(event);});panel.append(keyword,controls,advanced,count,grid,more);if((!pageView||pageView==='cards')&&(en||jp)){document.querySelector('#catalog .wrap').prepend(panel);setCatalog();}
 const titleCount=document.querySelector('#titleCount');if(titleCount&&(jp||en))titleCount.textContent=String(jp?.coverage.length||en?.coverage.length||0);
 const byline=document.querySelector('.hero-byline b');if(byline)byline.textContent='资料核验 · 2026.11.07';
 const sourceGrid=document.querySelector('.source-grid');for(const [title,url] of [['日本官方卡牌图鉴','https://www.unionarena-tcg.com/jp/cardlist/'],['日本官方赛事卡组','https://www.unionarena-tcg.com/jp/decks/top-placing/'],['日本规则与禁限卡','https://www.unionarena-tcg.com/jp/rules/']]){const a=el('a');a.href=url;a.target='_blank';a.rel='noopener';a.append(el('b',title),el('span','UNION ARENA · JAPAN ↗'));sourceGrid?.append(a);}
})();
