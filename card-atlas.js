/* Card Country catalogue controls. Use the original inputs so each game's
   matching, data loading, editions and detail views keep their own semantics. */
(() => {
 'use strict';
 const html = document.documentElement;
 if (html.dataset.pageView !== 'cards') return;
 const game = html.dataset.pageGame, ua = game === 'unionarena', pt = game === 'ptcg';
 const locales = ['zh-cn','zh','en','ja'];
 const bilingual=game==='opcg'||game==='gcg';
 const reference=bilingual?new Promise(resolve=>{
  const script=document.createElement('script');
  script.src='effect-reference.js?v=2026122809';
  script.onload=()=>resolve(window.MetaLabCardText);script.onerror=()=>resolve(null);
  document.head.append(script);
 }):null;
 const words = {
  effectTag:['效果关键词','效果關鍵字','Effect keyword','効果キーワード'],
  compare:['简体转写与原文对照','簡體轉寫與原文對照','Compare card text','カード本文を比較'],
  original:['暂无中文卡文 · 查看可用原文','暫無中文卡文 · 查看可用原文','Available card text','収録済み本文'],
  assist:['简体辅助转写 · 请以繁中原文为准','簡體輔助轉寫 · 請以繁中原文為準','Simplified transcription of Traditional Chinese','繁体字原文の簡体字表記'],
  effectSearch:['卡名、卡号或已收录效果','卡名、卡號或已收錄效果','Name, number or indexed effect','カード名・番号・収録済みの効果'],
  search:['搜索卡名或卡号','搜尋卡名或卡號','Search by name or number','カード名・番号で検索'],
  clear:['清空搜索','清空搜尋','Clear search','検索を消去'],
  reset:['全部清除','全部清除','Reset all','すべて解除'],
  filters:['筛选','篩選','Filters','絞り込み'],
  more:['更多筛选','更多篩選','More filters','詳細条件'],
  series:['系列','系列','Set','シリーズ'],
  title:['作品','作品','Title','作品'],
  region:['版本','版本','Edition','版'],
  color:['颜色','顏色','Color','色'],
  counter:['反击值','反擊值','Counter','カウンター'],
  power:['力量','力量','Power','パワー'],
  attribute:['属性','屬性','Attribute','属性'],
  trigger:['触发','觸發','Trigger','トリガー'],
  burst:['爆发','爆發','Burst','バースト'],
  traits:['特征','特徵','Trait','特徴'],
  tags:['标签','標籤','Tag','タグ'],
  block:['区块标记','區塊標記','Block','ブロック'],
  zone:['地形','地形','Terrain','地形'],
  keyword:['时机','時機','Timing','タイミング'],
  super:['子类型','子類型','Subtype','サブタイプ'],
  energy:['能量','能量','Energy','エナジー'],
  required:['所需能量','所需能量','Energy required','必要エナジー'],
  ap:['AP','AP','AP','AP'],
  bp:['BP','BP','BP','BP'],
  hp:['HP','HP','HP','HP'],
  might:['战力','戰力','Might','戦力'],
  rune:['符文费用','符文費用','Rune power','ルーンコスト'],
  range:['攻击范围','攻擊範圍','Attack range','射程'],
  print:['卡图印刷','卡圖印刷','Print','イラスト'],
  trainer:['训练家类别','訓練家類別','Trainer type','トレーナーズ'],
  stage:['进化阶段','進化階段','Stage','進化段階'],
  loading:['读取筛选选项中…','載入篩選選項中…','Loading filter options…','検索条件を読み込み中…'],
  retry:['部分条件未载入，点此重试','部分條件未載入，點此重試','Some filters unavailable. Retry','未取得の条件を再読み込み'],
  uaNote:['能量、AP、BP 与触发只筛选已核验卡文的卡牌。','能量、AP、BP 與觸發只篩選已核驗卡文的卡牌。','Energy, AP, BP and trigger filter verified card details only.','エナジー・AP・BP・トリガーは確認済みのカードのみ対象です。'],
  loaded:['张已载入','張已載入','cards loaded','枚を読み込み済み'],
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
 // Values are always canonical catalogue keys, independent of the UI language.
 const names={
  yes:['有','有','Yes','あり'],no:['无','無','No','なし'],
  alternate:['异图','異圖','Alternate art','パラレル'],base:['普通印刷','一般印刷','Base print','通常版'],
  Space:['宇宙','宇宙','Space','宇宙'],Earth:['地球','地球','Earth','地球'],
  Strike:['打','打','Strike','打'],Slash:['斩','斬','Slash','斬'],Ranged:['射','射','Ranged','射'],
  Wisdom:['知','知','Wisdom','知'],Special:['特殊','特殊','Special','特'],
  character:['角色','角色','Character','キャラクター'],impact:['冲击卡','衝擊卡','Impact','インパクト'],
  Reaction:['反应','反應','Reaction','リアクション'],Action:['行动','行動','Action','アクション'],
  Champion:['英雄','英雄','Champion','チャンピオン'],Signature:['专属','專屬','Signature','シグネチャー'],
  Token:['衍生物','衍生物','Token','トークン'],
  Pokemon:['宝可梦','寶可夢','Pokémon','ポケモン'],Energy:['能量','能量','Energy','エネルギー'],Trainer:['训练家','訓練家','Trainer','トレーナーズ'],
  Stadium:['竞技场','競技場','Stadium','スタジアム'],Item:['物品','物品','Item','グッズ'],Supporter:['支援者','支援者','Supporter','サポート'],
  Tool:['宝可梦道具','寶可夢道具','Pokémon Tool','ポケモンのどうぐ'],
  Basic:['基础','基礎','Basic','たね'],Stage1:['一阶进化','一階進化','Stage 1','1進化'],Stage2:['二阶进化','二階進化','Stage 2','2進化'],
  Colorless:['无色','無色','Colorless','無色'],Darkness:['恶','惡','Darkness','悪'],Dragon:['龙','龍','Dragon','ドラゴン'],
  Fighting:['斗','鬥','Fighting','闘'],Fire:['火','火','Fire','炎'],Grass:['草','草','Grass','草'],
  Lightning:['雷','雷','Lightning','雷'],Metal:['钢','鋼','Metal','鋼'],Psychic:['超','超','Psychic','超'],
  Water:['水','水','Water','水'],Fairy:['妖精','妖精','Fairy','フェアリー'],
  Draw:['抽卡','抽牌','Draw','ドロー'],Active:['激活','重置','Active','アクティブ'],Get:['获取','取得','Get','ゲット'],
  Raid:['突袭','突襲','Raid','レイド'],Color:['颜色','顏色','Color','カラー'],Final:['终结','終結','Final','ファイナル']
 };
 const valueText=value=>String(value??'').trim();
 const values=value=>Array.isArray(value)?value.map(valueText).filter(Boolean):[valueText(value)].filter(Boolean);
 const split=value=>valueText(value).split(/[/／]/).map(valueText).filter(v=>v&&v!=='-');
 const yes=value=>valueText(value)&&valueText(value)!=='-'?'yes':'no';
 const sorted=(rows,read)=>{
   const keys=new Set();
   for(const card of rows)for(const key of values(read(card)))if(key!=='-')keys.add(key);
   return [...keys].sort(new Intl.Collator('en',{numeric:true,sensitivity:'base'}).compare);
 };
 const localSpecs={
   gcg:[
     ['cost',c=>c.cost],['ap',c=>c.ap],['hp',c=>c.hp],['burst',c=>yes(c.burst)],
     ['zone',c=>c.locations],['traits',c=>c.types]
   ],
   opcg:[
     ['rarity',c=>c.rarity],['counter',c=>c.counter==='-'?'no':c.counter],['power',c=>c.power],
     ['trigger',c=>yes(c.trigger||c.trigger_ja)],['attribute',c=>split(c.attribute)],
     ['traits',c=>split(c.traits)],['block',c=>c.block]
   ],
   marvel:[
     ['type',c=>c.type],['power',c=>c.power],['range',c=>c.range],['traits',c=>split(c.traits?.en||c.traits?.['zh-cn'])]
   ],
   riftbound:[
     ['energy',c=>c.energy],['might',c=>c.might],['rune',c=>c.power],['super',c=>c.super],
     ['keyword',c=>['Action','Reaction'].filter(x=>c.text?.includes('['+x+']'))],['tags',c=>c.tags]
   ],
   unionarena:[['print',c=>/_p\d+$/i.test(c.number)?'alternate':'base']]
 };
 const ptSpecs=[
   ['type','category',['Pokemon','Trainer','Energy']],
   ['attribute','types',['Grass','Fire','Water','Lightning','Psychic','Fighting','Darkness','Metal','Dragon','Colorless','Fairy']],
   ['stage','stage',['Basic','Stage1','Stage2','VMAX','VSTAR','MEGA','BREAK','Baby','LEVEL-UP','RESTORED','V-UNION']],
   ['trainer','trainerType',['Item','Tool','Supporter','Stadium','Technical Machine',"Rocket's Secret Machine"]],
   ['hp','hp',['60','100','120','150','180','200','220','250','280','300','320','340']]
 ];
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
   let catalogue;
   document.dispatchEvent(new CustomEvent('metalab:atlas',{detail:{bindCatalog(api){catalogue=api}}}));
   let current = 0;
   const t = key => words[key][current];
   if(bilingual&&catalogue){
     const extend=async()=>{
       const ref=await reference;
       if(!ref)return;
       const entries=await ref.source(game);
       catalogue.effectFields=card=>{
         const record=entries[card.code],zh=game==='opcg'?record:record?.zh;
         return [zh?.name,ref.simplify(zh?.name),record?.ja?.name,
           ...ref.texts(game,card,entries).map(pair=>pair[1]),
           ...ref.tags(game,card).flatMap(key=>ref.labels[key])];
       };
       if(input.value.trim())catalogue.refresh();
     };
     input.addEventListener('input',extend,{once:true});
     if(input.value.trim())extend();
     const code=document.querySelector('#cardModalCode'),panel=document.querySelector('#cardModal .effect-panel');
     if(code&&panel){
       const box=node('details','ca-compare');panel.before(box);box.hidden=true;
       let previous='',revision=0;
       const refresh=async()=>{
         const version=++revision,id=code.textContent.split('·')[0].trim();
         if(id!==previous){box.hidden=true;box.open=false;previous=id}
         if(!id)return;
         const ref=await reference;
         if(!ref)return;
         const entries=await ref.source(game);
         if(version!==revision)return;
         const card=catalogue.rows().find(row=>row.code===id);
         const texts=card?ref.texts(game,card,entries):[];
         box.hidden=!texts.length;
         const hasZH=texts.some(([lang])=>lang==='zh-Hans*');
         box.replaceChildren(node('summary','',t(hasZH?'compare':'original')));
         for(const [lang,content] of texts){
           const body=node('p','',content);body.lang=lang.replace('*','');
           box.append(node('strong','',lang==='zh-Hans*'?t('assist'):ref.names[lang]),body);
         }
       };
       new MutationObserver(refresh).observe(code,{childList:true,subtree:true,characterData:true});
       document.addEventListener('metalab:section-language',()=>requestAnimationFrame(refresh));
       refresh();
     }
   }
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
      if(which===extra&&catalogue)loadFacets();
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
   if(advanced.length||catalogue){common.append(filters);extra.append(done);}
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
   // Each game binds the controls to its full collection, before it slices a page.
   const facets=[], valueLabels=new Map(), vocabularies=new Map();
   const loading=node('span','ca-hint'),retry=make('retry'),note=node('span','ca-hint');
   let loaded=false,pending=false,revision=0,edition=catalogue?.edition?.();
   for(const n of [loading,retry,note]){n.hidden=true;extra.append(n);}
   retry.onclick=()=>loadFacets();
   function labelFor(key,value){
     if(key==='effectTag')return window.MetaLabCardText?.labels[value]?.[current]||value;
     if(key==='hp'&&pt)return '≥ '+value;
     const labels=valueLabels.get(key)?.get(value);
     if(labels)return labels?.[locales[current]]||labels.en||value;
     if(key==='trigger'&&ua&&value!=='no'){
       const name=names[value]?.[current];
       return !name||current===2?value:name+' / '+value;
     }
     return ['traits','tags','series','rarity'].includes(key)?value:(names[value]?.[current]||value);
   }
   function fill(a){
     const oldValue=a.select.value;
     const options=[new Option(t(a.key)+' · '+t('all'),'')];
     for(const v of a.options)options.push(new Option(labelFor(a.key,v),v));
     a.select.replaceChildren(...options);a.select.value=a.options.includes(oldValue)?oldValue:'';
   }
   function translateFacets(){
     loading.textContent=t('loading');retry.textContent=t('retry');note.textContent=t('uaNote');
     for(const a of facets)fill(a);
   }
   function update(){
     if(!pt){
       const constraints=facets.filter(a=>a.select.value).map(a=>[a.read,a.select.value]);
       catalogue.test=constraints.length?card=>constraints.every(([read,wanted])=>{
         const v=read(card);return Array.isArray(v)?v.some(x=>valueText(x)===wanted):valueText(v)===wanted;
       }):null;
     }
     catalogue.refresh();sync();
   }
   function add(key,options,read,field){
      if(!options.length||facets.some(a=>a.key===key))return;
      const select=node('select'),wrap=node('label','ca-select'),caption=node('span','ca-label');
      select.dataset.caFacet=key;
      const entry={key,wrap,caption,select,options,read,field};
      facets.push(entry);anchors.push(entry);wrap.append(caption,select,icon('down'));
      extra.insertBefore(wrap,done);fill(entry);
      select.addEventListener('change',()=>{
        if(pt&&select.value){
          // A Trainer and a Pokémon cannot share the same type constraints.
          const pokemon=['hp','stage','attribute'];
          for(const other of facets){
            const k=other.key;
            if((key==='type'&&((select.value!=='Pokemon'&&pokemon.includes(k))||(select.value!=='Trainer'&&k==='trainer')))||
               (key==='trainer'&&(pokemon.includes(k)||(k==='type'&&other.select.value!=='Trainer')))||
               (pokemon.includes(key)&&(k==='trainer'||(k==='type'&&other.select.value!=='Pokemon'))))other.select.value='';
          }
        }
        update();
      });
   }
   function buildTerms(rows){
     const dictionary=new Map();
     if(game==='marvel'||game==='opcg'){
       for(const c of rows){
         const en=split(game==='marvel'?c.traits?.en:c.traits);
         for(const locale of game==='marvel'?['zh-cn','zh']:['ja']){
           const local=split(game==='marvel'?c.traits?.[locale]:c.traits_ja);
           if(en.length!==local.length)continue;
           en.forEach((v,i)=>{
             const labels=dictionary.get(v)||{en:v};
             if(local[i])labels[locale]=local[i];dictionary.set(v,labels);
           });
         }
       }
       valueLabels.set('traits',dictionary);
     }
   }
   async function uaFacets(rows){
     if(!window.UA_DECK_FACETS)await new Promise((resolve,reject)=>{
       const s=node('script');s.src='ua-deck-facets.js?v=2026122201';
       s.onload=resolve;s.onerror=reject;document.head.append(s);
     });
     if(!window.UA_DECK_FACETS)throw Error('No UA fields');
     const index=new Map();
     for(const c of rows){
       const raw=window.UA_DECK_FACETS[c.number.replace(/_p\d+$/i,'')];
       if(typeof raw==='string')index.set(c.number,raw.split('|'));
     }
     const keys=['required','ap','bp','trigger'];
     for(const [i,key] of keys.entries()){
       const read=c=>index.get(c.number)?.[i];
       add(key,sorted(rows,read),read);
     }
     note.hidden=false;
   }
   function switchEdition(next){
     if(edition===next)return;
     edition=next;revision++;loaded=false;pending=false;
     loading.hidden=retry.hidden=true;
     for(const a of facets){a.wrap.remove();anchors.splice(anchors.indexOf(a),1)}
     facets.length=0;sync();
     if(!extra.hidden)loadFacets();
   }
   async function tcgFacets(lang){
     if(!vocabularies.has(lang)){
       const get=async key=>{
         const cached=key==='sets'&&catalogue.sets?.get(lang);
         if(cached)return cached;
         const r=await fetch('https://api.tcgdex.net/v2/'+lang+'/'+key);
         if(!r.ok)throw Error('No filter options');
         const data=await r.json();if(!Array.isArray(data))throw Error('Invalid options');
         return data;
       };
       vocabularies.set(lang,Promise.all([get('sets'),get('rarities')]).catch(e=>{vocabularies.delete(lang);throw e;}));
     }
     const [sets,rarities]=await vocabularies.get(lang);
     if(edition!==lang)return;
     const labels=new Map();
     for(const s of sets){
       if(!s.id||!s.name||/\/tcgp\//i.test(s.logo||'')||/\/tcgp\//i.test(s.symbol||'')||/^(?:[AB]\d\w?|P-[AB])$/.test(s.id))continue;
       labels.set(s.id,{en:s.id+' · '+s.name});
     }
     valueLabels.set('series',labels);
     add('series',[...labels.keys()].sort(new Intl.Collator('en',{numeric:true}).compare),null,'set.id');
     add('rarity',rarities.filter(v=>typeof v==='string'&&!/^(Crown|(?:One|Two|Three|Four) (?:Diamond|Star|Shiny))$/.test(v)),null,'rarity');
   }
   if(pt&&catalogue)catalogue.params=(params,lang)=>{
     switchEdition(lang);
     for(const f of facets)if(f.select.value)params.set(f.field,(f.key==='hp'?'gte:':'eq:')+f.select.value);
   };
   async function loadFacets(){
     if(loaded||pending)return;
     const token=++revision;
     pending=true;loading.hidden=false;retry.hidden=true;
     try{
       if(pt){
         for(const [key,field,options]of ptSpecs){
           add(key,options.filter(v=>{
             if(edition==='en')return true;
             if(['Technical Machine',"Rocket's Secret Machine",'RESTORED'].includes(v))return false;
             if(edition==='zh-tw'&&['Fairy','MEGA','BREAK','Baby','LEVEL-UP','V-UNION'].includes(v))return false;
             return true;
           }),null,field);
         }
         sync();await tcgFacets(edition);
       }else{
         const rows=catalogue.rows();
         buildTerms(rows);
         if(bilingual){
           const ref=await reference;
           if(ref){
             const read=c=>ref.tags(game,c);
             add('effectTag',sorted(rows,read),read);
           }
         }
         for(const [key,read] of localSpecs[game]||[])add(key,sorted(rows,read),read);
         if(ua){sync();await uaFacets(rows);}
       }
       if(token===revision)loaded=true;
     }catch(error){if(token===revision)retry.hidden=false;}
     finally{if(token===revision){pending=false;loading.hidden=true;sync();}}
   }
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
     for(const a of facets)a.select.selectedIndex=0;
     if(catalogue)catalogue.test=null;
     if(originalReset)originalReset.click();
     else if(ua){input.value='';resetField(quick[0]);}
     else if(pt)setQuery('');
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
       const label=active?t(key)+' · '+text:key==='art'?text:t(key);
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
     moreTitle.textContent=t('filters')+(n?' '+n:'');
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
     const summary=figures?.slice(0,2);
     if(game==='opcg'&&value.includes('件中'))summary?.reverse();
     count.textContent=summary?.length?summary.join(' / ')+' '+t(pt?'loaded':'cards'):value;
     count.title=value;density();
   }
   function translate(){
     const chosen=document.getElementById('uiLang')?.value;
     const lng=locales.includes(chosen)?chosen:html.lang==='zh-Hant'?'zh':html.lang.startsWith('en')?'en':html.lang.startsWith('ja')?'ja':'zh-cn';
     current=locales.indexOf(lng);
     translateFacets();
     for(const [button,key]of actions){button.title=t(key);button.setAttribute('aria-label',t(key));}
     input.setAttribute('aria-label',t(bilingual?'effectSearch':'search'));input.placeholder=t(bilingual?'effectSearch':'search');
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
