/* Card Country catalogue controls. Use the original inputs so each game's
   matching, data loading, editions and detail views keep their own semantics. */
(() => {
 'use strict';
 const html = document.documentElement;
 if (html.dataset.pageView !== 'cards') return;
 const game = html.dataset.pageGame, ua = game === 'unionarena', pt = game === 'ptcg';
 const locales = ['zh-cn','zh','en','ja'];
 const words = {
  search:['搜索卡名或卡号','搜尋卡名或卡號','Search by name or number','カード名・番号で検索'],
  clear:['清空搜索','清空搜尋','Clear search','検索を消去'],
  reset:['全部清除','全部清除','Reset all','すべて解除'],
  filters:['筛选','篩選','Filters','絞り込み'],
  more:['更多筛选','更多篩選','More filters','詳細条件'],
  series:['系列','系列','Set','シリーズ'],
  title:['作品','作品','Title','作品'],
  region:['版本','版本','Edition','版'],
  color:['颜色','顏色','Color','色'],
  type:['类型','類型','Type','種類'],
  level:['等级','等級','Level','レベル'],
  cost:['费用','費用','Cost','コスト'],
  domain:['领域','領域','Domain','ルーン'],
  rarity:['稀有度','稀有度','Rarity','レアリティ'],
  art:['卡图语言','卡圖語言','Artwork','カード画像'],
  sources:['资料与来源','資料與來源','Sources & notes','収録情報'],
  promos:['预告','預告','Preview','予告'],
  recent:['最近搜索','最近搜尋','Recent searches','検索履歴'],
  remove:['删除记录','刪除記錄','Clear history','履歴を消去'],
  empty:['查看卡片后，搜索词会保存在本机。','檢視卡片後，搜尋詞會儲存在本機。','Open a card to save the search on this device.','カードを開くと検索語をこの端末に保存します。'],
  cards:['张','張','cards','枚'],
  view:['显示方式','顯示方式','Display','表示形式'],
  standard:['大图','大圖','Large cards','大きく表示'],
  compact:['紧凑','緊湊','Compact grid','一覧表示'],
  list:['卡名列表','卡名清單','Name list','カード名リスト'],
  all:['全部','全部','All','すべて'],
  editions:['卡牌版本','卡牌版本','Card edition','カードの版'],
  apply:['收起','收合','Done','閉じる']
 };
 const graphics = {
  search:'<circle cx="10" cy="10" r="6.4"/><path d="m15 15 5.5 5.5"/>',
  clear:'<path d="m6 6 12 12M6 18 18 6"/>',
  history:'<path d="M3 4v5h5M3 9a9 9 0 1 1 .7 8M12 7v5l3 1.8"/>',
  more:'<path d="M3 7h4m5 0h9m-18 10h9m5 0h4"/><circle cx="9.5" cy="7" r="2.5"/><circle cx="14.5" cy="17" r="2.5"/>',
  sources:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.3"/>',
  down:'<path d="m6 9 6 6 6-6"/>',
  standard:'<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/>',
  compact:'<path stroke-width="3.6" stroke-linecap="butt" d="M3 5h4m3 0h4m3 0h4M3 12h4m3 0h4m3 0h4M3 19h4m3 0h4m3 0h4"/>',
  list:'<path d="M3 5h2m4 0h12M3 12h2m4 0h12M3 19h2m4 0h12"/>'
 };
 const node = (tag, cls, text) => {
   const el = document.createElement(tag);
   if (cls) el.className = cls;
   if (text !== undefined) el.textContent = text;
   return el;
 };
 const icon = name => {
   const span = node('span','ca-icon');
   span.innerHTML = '<svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8">'+graphics[name]+'</svg>';
   return span;
 };
 const store = (key, value) => {
   try { if (value === undefined) return localStorage.getItem(key);
     if (value === null) localStorage.removeItem(key);
     else localStorage.setItem(key,value);
   } catch {}
 };
 function mount(){
   const section = document.querySelector('.ml-active-section:not([hidden]):not([inert])');
   const root = section?.querySelector(ua?'.ua-local-library':pt?'.wrap':'.card-toolbar')?.closest(ua?'.ua-local-library':pt?'.wrap':'section');
   if (!root || root.hasAttribute('data-atlas')) return;
   const q = s => root.querySelector(s);
   const input = q(ua?'input[type="search"]':'#cardSearch'), grid=q(ua?'.ua-catalog-grid':'#cardGrid');
   const result = q(ua?'.ua-library-status':pt?'#resultCount':'#cardResultCount');
   const old = q(ua?'h2':pt?'.dex-toolbar':'.card-toolbar');
   const toggle=q('.view-toggle'), originalReset=q('.card-clear-button'), langs=q('#dexLangs');
   if(!input||!grid||!old||!result||(pt&&!langs))return;
   const fields = ua?Array.from(root.querySelectorAll('.usage-controls select')):pt?[]:
     ['setFilter',game==='marvel'?'colorFilter':'typeFilter','colorFilter','domainFilter','rarityFilter','levelFilter','costFilter','artEdition']
       .filter((id,i,a)=>a.indexOf(id)===i).map(id=>q('#'+id)).filter(Boolean);
   if(!pt&&fields.length<3)return;
   let current = 0;
   const t = key => words[key][current];
   const fieldKeys=ua?['region','title','series','color','type','rarity']:fields.map(f=>({setFilter:'series',artEdition:'art'})[f.id]||f.id.replace('Filter',''));
   // Read only the user's own confirmed queries. Never send them elsewhere.
   const historyKey='cc-atlas-history-v1-'+game;
   let history=[];
   try { const saved = JSON.parse(store(historyKey)); if(Array.isArray(saved)) history=saved.filter(s=>typeof s==='string'&&s.length<=96).slice(0,6); } catch {}
   const densityKey='cc-atlas-density-v1';
   let compact=store(densityKey)==='compact';
   const shell=node('div','ca-shell'), box=node('div','ca-box'), bar=node('div','ca-search'), common=node('div','ca-common');
   const extra=node('div','ca-extra'), recent=node('div','ca-recent'), chips=node('div','ca-chips'), info=node('div','ca-info');
   const tools=node('div','ca-tools'), count=node('span','ca-total'), modes=node('div','ca-modes');
   const make=(cls,name)=>{
     const btn=node('button','ca-button ca-'+cls);btn.type='button';if(name)btn.append(icon(name));return btn;
   };
   const clear=make('clear','clear'), clock=make('history','history'), filters=make('filter','more'), source=make('source','sources');
   const standard=make('standard','standard'),dense=make('compact','compact'),list=make('list','list');
   const actions=[[clear,'clear'],[clock,'recent'],[filters,'more'],[source,'sources'],[standard,'standard'],[dense,'compact'],[list,'list']];
   const reset=make('reset'), done=make('done');
   const openers = new Map([[recent,clock],[extra,filters],[info,source]]);
   function show(which){
      for(const [panel,btn] of openers){
        panel.hidden=panel!==which;
        btn.setAttribute('aria-expanded',String(!panel.hidden));
      }
   }
   for(const [panel,btn] of openers){
     panel.id=panel.className+'-panel';btn.setAttribute('aria-controls',panel.id);
     btn.addEventListener('click',()=>show(panel.hidden?panel:null));
   }
   show(null);
   shell.addEventListener('keydown',e=>{
     if(e.key==='Escape')for(const [panel,btn] of openers)if(!panel.hidden){show(null);btn.focus();break;}
   });
   document.addEventListener('pointerdown',e=>{if(!recent.hidden&&!shell.contains(e.target))show(null);},{passive:true});
   const quick=fields.slice(0,2),advanced=fields.slice(2);
   const artLabel=q('#artEdition')?.closest('label');
   const above=q('.section-head'), sectionNote=q('.smart-search-note'),coverage=q('#catalogCoverage'),guide=q('.language-note,.language-image-note');
   const uaCredit=ua?q(':scope > p:not(.ua-library-status)'):null;
   const preview=ua?q('.ua-upcoming'):null;
   const displaced=ua?[q(':scope > .usage-controls'),q(':scope > .ua-advanced')]:pt?[q('.searchbar')]:[q('.card-results-head')];
   const ptDetails=pt?[q('.dex-status'),q('.dex-aside')]:[];
   const viewBtn=value=>toggle?.querySelector('[data-view="'+value+'"]');
   const anchors=fields.map((select,i)=>{
     const wrap=node('label','ca-select'),caption=node('span','ca-label');
     wrap.append(caption,select,icon('down'));(i<2?common:extra).append(wrap);
     return {select,caption,wrap,key:fieldKeys[i]};
   });
   const metaNodes=ua?[]:[...ptDetails,coverage,sectionNote,guide,above].filter(Boolean);
   const captionHistory=node('strong'),clearHistory=make('forget'),historyHead=node('div','ca-history-head'),historyItems=node('div','ca-history-items');
   historyHead.append(captionHistory,clearHistory);recent.append(historyHead,historyItems);
   shell.append(box,tools,info);
   root.insertBefore(shell,root.firstChild);
   bar.append(icon('search'),input,clear,clock);input.setAttribute('enterkeyhint','search');
   box.append(bar,recent,common,extra,chips);
   if(langs){common.classList.add('ca-language');common.append(langs)}
   if(advanced.length){common.append(filters);extra.append(done);}
   if(uaCredit){uaCredit.classList.add('ca-credit');info.append(uaCredit);}
   for(const item of metaNodes)info.append(item);
   if(preview)info.append(preview);
   chips.append(reset);
   count.setAttribute('role','status');count.setAttribute('aria-atomic','true');modes.setAttribute('role','group');
   tools.append(count,source,modes);modes.append(standard,dense);
   if(toggle)modes.append(list);
   for(const el of [old,...displaced,result,artLabel])if(el)el.setAttribute('data-ca-replaced','');
   const moreTitle=node('span','ca-text'),sourceTitle=node('span','ca-text'),promo=node('span','ca-promo');
   filters.append(moreTitle);source.append(sourceTitle);
   if(ua)source.append(promo);
   root.dataset.atlas=game;section.classList.add('ca-section');grid.classList.add('ca-grid');
   const setQuery=value=>{
     input.value=value;input.dispatchEvent(new Event('input',{bubbles:true}));sync();
   };
   function drawHistory(){
     historyItems.replaceChildren();clearHistory.hidden=!history.length;
     if(!history.length)historyItems.append(node('span','ca-none',t('empty')));
     for(const val of history){
       const b=make('term');b.textContent=val;b.onclick=()=>{show(null);setQuery(val);remember();};
       historyItems.append(b);
     }
   }
   function remember(){
     const val=input.value.trim();
     if(!val||val.length>96)return;
     history=[val,...history.filter(s=>s!==val)].slice(0,6);store(historyKey,JSON.stringify(history));drawHistory();
   }
   clearHistory.onclick=()=>{history=[];store(historyKey,null);drawHistory();clock.focus();};
   grid.addEventListener('click',e=>{if(e.target.closest('.card-item,.ua-catalog-card'))remember()},true);
   input.addEventListener('keydown',e=>{
     if(e.key==='Enter'&&!e.isComposing&&e.keyCode!==229){remember();input.blur();}
   });
   input.addEventListener('input',()=>{clear.hidden=!input.value;if(!recent.hidden)show(null);});
   clear.onclick=()=>{setQuery('');input.focus();};
   done.onclick=()=>{show(null);filters.focus();};
   function resetField(select){
     if(!select.options.length)return;
     select.selectedIndex=0;select.dispatchEvent(new Event('change',{bubbles:true}));
   }
   reset.onclick=()=>{
     if(originalReset)originalReset.click();
     else if(ua){input.value='';resetField(quick[0]);}
     if(ua)for(const f of fields)if(f.selectedIndex>0)resetField(f);
     show(null);sync();
   };
   function sync(){
     clear.hidden=!input.value;
     chips.replaceChildren();
     let n=0;
     for(const {select,wrap,caption,key}of anchors){
       const active=select.selectedIndex>0&&key!=='art';
       const text=(select.selectedOptions[0]?.textContent||'').trim();
       const label=active||key==='art'?text:t(key);
       caption.textContent=label;wrap.classList.toggle('ca-on',active);
       wrap.title=t(key)+' · '+label;select.setAttribute('aria-label',t(key));
       if(active){
         n++;
         const b=make('chip');b.append(node('span','',label),icon('clear'));
         b.setAttribute('aria-label',t('clear')+' · '+t(key)+' · '+label);
         b.onclick=()=>{resetField(select);sync();(extra.hidden&&extra.contains(select)?filters:select).focus();};
         chips.append(b);
       }
     }
     filters.classList.toggle('ca-on',n>0);
     if(n)chips.append(reset);
     chips.hidden=!n;
     if(ua){
       const amount=preview&&!preview.hidden?preview.querySelectorAll('li').length:0;
       promo.hidden=!amount;
       promo.textContent=amount?t('promos')+' '+amount:'';
       source.setAttribute('aria-label',[t('sources'),promo.textContent].filter(Boolean).join(' · '));
     }
     if(langs)for(const btn of langs.querySelectorAll('button'))btn.setAttribute('aria-pressed',String(btn.classList.contains('active')));
   }
   for(const f of fields)f.addEventListener('change',()=>queueMicrotask(sync));
   langs?.addEventListener('click',()=>queueMicrotask(sync));
   function density(){
     const name=!!viewBtn('name')?.classList.contains('active');
     root.dataset.caDensity=name?'list':compact?'compact':'standard';
     for(const [btn,value]of [[standard,'standard'],[dense,'compact'],[list,'list']])btn.setAttribute('aria-pressed',String(root.dataset.caDensity===value));
   }
   function layout(small){
     compact=small;store(densityKey,small?'compact':'standard');
     if(viewBtn('name')?.classList.contains('active'))viewBtn('image').click();
     density();
   }
   standard.onclick=()=>layout(false);dense.onclick=()=>layout(true);
   list.onclick=()=>{viewBtn('name').click();density();};
   function counts(){
     const value=result.textContent.trim();
     const figures=value.match(/[\d]+(?:[,\u202f]\d{3})*\+?/g);
     count.textContent=figures?.length?figures.slice(0,2).join(' / ')+' '+t('cards'):value;
     count.title=value;density();
   }
   function translate(){
     const chosen=document.getElementById('uiLang')?.value;
     const lng=locales.includes(chosen)?chosen:html.lang==='zh-Hant'?'zh':html.lang.startsWith('en')?'en':html.lang.startsWith('ja')?'ja':'zh-cn';
     current=locales.indexOf(lng);
     for(const [button,key]of actions){button.title=t(key);button.setAttribute('aria-label',t(key));}
     input.setAttribute('aria-label',t('search'));input.placeholder=t('search');
     moreTitle.textContent=t('more');sourceTitle.textContent=t('sources');
     reset.textContent=t('reset');done.textContent=t('apply');modes.setAttribute('aria-label',t('view'));
     if(langs)langs.setAttribute('aria-label',t('editions'));
     captionHistory.textContent=t('recent');clearHistory.textContent=t('remove');
     drawHistory();sync();counts();
   }
   document.addEventListener('metalab:section-language',()=>queueMicrotask(translate));
   document.querySelector('#uiLang')?.addEventListener('change',()=>requestAnimationFrame(translate));
   new MutationObserver(counts).observe(result,{childList:true,subtree:true,characterData:true});
   for(const field of fields)new MutationObserver(sync).observe(field,{childList:true});
   translate();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();
