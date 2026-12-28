(()=>{
'use strict';
const names={all:'META LAB',ptcg:'PTCG',gcg:'GCG',opcg:'OPCG',unionarena:'UNION ARENA',riftbound:'RIFTBOUND',marvel:'MARVEL HERO RUSH',beyblade:'BEYBLADE X'};
const labels={
 effectTag:['效果关键词','效果關鍵字','Effect keyword','効果キーワード'],
 compareText:['对照其他语言','對照其他語言','Compare languages','他言語と比較'],
 fallback:['暂无对应译文，以下为已收录文本。','暫無對應譯文，以下為已收錄文字。','Translation unavailable. Showing the available text.','翻訳なし。収録済みの本文を表示します。'],
 restart:['清空搜索和筛选','清空搜尋及篩選','Clear search and filters','検索と条件をクリア'],
 matches:['查看结果','查看結果','Show results','結果を表示'],
 refine:['筛选卡牌','篩選卡牌','Card filters','カード絞り込み'],refineParts:['筛选零件','篩選零件','Part filters','パーツ絞り込み'],
 refineAll:['卡牌与零件筛选','卡牌與零件篩選','Card & part filters','カード・パーツ絞り込み'],
 pick:['先选择游戏，再按资料库中的参数组合筛选。','先選擇遊戲，再依資料庫中的參數組合篩選。','Choose a game to browse its filters.','ゲームを選んで条件を指定できます。'],
 any:['全部','全部','Any','すべて'],reset:['清除筛选','清除篩選','Clear filters','条件をクリア'],
 filtersMore:['更多条件','更多條件','More filters','詳細条件'],filtersLess:['收起条件','收起條件','Fewer filters','閉じる'],
 narrow:['可不填关键词。只按已收录的参数筛选。','可不填關鍵字。只依已收錄的參數篩選。','Keywords are optional. Filters use recorded values only.','キーワードなしでも登録済みの項目から絞り込めます。'],
 noMatch:['没有符合的记录，请放宽筛选条件或清空关键词。','沒有符合的記錄，請放寬篩選條件或清空關鍵字。','No match. Remove a filter or clear your keywords.','該当なし。条件を減らすかキーワードを消してください。'],
 part:['零件','零件','Part','パーツ'],type:['类别','類別','Type','種類'],set:['系列','系列','Set','収録弾'],category:['大类','大類','Category','カテゴリー'],
 color:['颜色','顏色','Color','色'],series:['作品','作品','Title','作品'],rarity:['稀有度','稀有度','Rarity','レアリティ'],
 language:['印刷语言','印刷語言','Print language','印刷言語'],element:['属性','屬性','Element','タイプ'],mark:['赛制标记','賽制標記','Regulation mark','レギュレーションマーク'],
 trait:['特征','特徵','Trait','特徴'],retreat:['撤退费用','撤退費用','Retreat cost','にげる'],art:['卡图版本','卡圖版本','Print style','イラスト'],
 power:['力量','力量','Power','パワー'],cost:['费用','費用','Cost','コスト'],counter:['反击值','反擊值','Counter','カウンター'],attribute:['属性','屬性','Attribute','属性'],
 life:['生命','生命','Life','ライフ'],trigger:['触发','觸發','Trigger','トリガー'],block:['区块编号','區塊編號','Block','ブロック番号'],
 level:['等级','等級','Level','レベル'],location:['适应地形','適應地形','Terrain','地形'],domain:['领域','領域','Domain','ドメイン'],
 energy:['能量','能量','Energy','エナジー'],might:['战力','戰力','Might','戦力'],timing:['时机','時機','Timing','タイミング'],subtype:['子类','子類','Supertype','特殊タイプ'],
 range:['射程','射程','Range','射程'],weight:['重量 (g)','重量 (g)','Weight (g)','重さ (g)'],spin:['旋转方向','旋轉方向','Spin','回転方向'],shape:['形状','形狀','Shape','形状'],
 height:['高度','高度','Height','高さ'],contacts:['接触点','接觸點','Contacts','接触点'],gear:['齿数','齒數','Gear teeth','ギアの歯数'],shaft:['轴','軸','Shaft','軸'],
 hp:['HP','HP','HP','HP'],ap:['AP','AP','AP','AP'],bp:['BP','BP','BP','BP'],
 placeholder:['输入问题、卡名、选手或零件','輸入問題、卡名、選手或零件','Ask about a card, player or part','質問・カード名・選手・パーツ'],
 find:['搜索','搜尋','Search','検索'],try:['试试','試試','Try','例'],all:['全部游戏','全部遊戲','All games','全ゲーム'],
 card:['卡图版本','卡圖版本','Card prints','収録カード'],parts:['陀螺零件','陀螺零件','Parts','パーツ'],
 deck:['卡表与配置','牌組與配置','Decks & builds','デッキ・構成'],news:['资讯与赛程','資訊與賽程','News & dates','ニュース・日程'],
 source:['原始资料','原始資料','Source','出典'],browse:['进入分类','進入分類','Browse','カテゴリを見る'],
 event:['赛事','賽事','Event','大会'],publication:['发布','發布','Published','公開'],updated:['来源更新','來源更新','Updated','更新'],
 check:['核验','核驗','Checked','確認'],read:['卡文','卡文','Card text','カード本文'],noText:['请在图鉴查看此印刷的可用卡文。','請在圖鑑查看此印刷的可用卡文。','Check the catalog for available card text.','本文の収録状況は図鑑でご確認ください。'],
 sample:['仅统计站内收录，赛事、官方示例和配置按来源条目列出。','僅統計站內收錄，賽事、官方範例和配置按來源條目列出。','Counts cover indexed entries, including events, official recipes and builds.','大会・公式サンプル・構成はサイト内の出典ごとに集計。'],
 ready:['根据站内资料检索，简中、繁中、英文和日文译名可互查。','根據站內資料檢索，簡中、繁中、英文和日文譯名可互查。','Search the catalog and public records using indexed names in four languages.','収録された中国語・英語・日本語の名前で横断検索できます。'],
 partial:['部分资料库无法读取，数量仅供参考。','部分資料庫無法讀取，數量僅供參考。','Some sources are unavailable. Counts are partial.','一部の資料が未取得のため、集計は暫定です。'],
 more:['显示更多','顯示更多','Show more','さらに表示'],cap:['仅显示前 60 条，输入卡号或选手名可缩小范围。','僅顯示前 60 條，輸入卡號或選手名可縮小範圍。','Top 60 shown. Narrow by card code or player.','上位60件を表示。番号や選手名で絞り込めます。'],
 loading:['正在查找站内资料…','正在查找站內資料…','Searching the collection…','資料を検索中…'],
 empty:['找不到符合的资料。试试卡号、原文名或更短的关键词。','找不到符合的資料。試試卡號、原文名或更短的關鍵字。','No indexed match. Try a card number, original name or shorter phrase.','見つかりません。カード番号や短い名前でお試しください。'],
 failed:['暂时无法读取资料，请重试。','暫時無法讀取資料，請重試。','Could not load data. Please retry.','資料を読み込めません。もう一度お試しください。'],
 sampleDeck:['构筑示例','構築範例','Sample build','構築例'],lists:['份卡表','份牌組','lists','デッキ'],
 ask:['用本机 AI 解读','用本機 AI 解讀','Explain with device AI','端末のAIで要約'],
 caveat:['本机 AI 仅参考前几条资料，请对照原文。','本機 AI 僅參考前幾條資料，請對照原文。','Device AI uses the first few matches. Check the sources.','端末AIは上位の資料を要約します。出典でもご確認ください。'],
 unavailable:['本机 AI 暂不可用，仍可查看以下检索结果。','本機 AI 暫不可用，仍可查看以下搜尋結果。','Device AI is unavailable. Results remain available below.','端末AIは利用できません。下記の検索結果をご利用ください。'],
 pending:['整理中…','整理中…','Summarizing…','要約中…'],analysis:['资料摘要','資料摘要','Summary','検索メモ'],
 appearances:['出场','出場','Appearances','採用'],wins:['胜场','勝場','Wins','勝利'],
 printNote:['同卡号的异图分开统计。','同卡號的異圖分開統計。','Alternate art counts as separate prints.','絵違いは別々に集計します。'],
 dataset:['资讯库整理日','資訊庫整理日','Feed compiled','情報一覧の集計日'],
 through:['收录至','收錄至','Through','収録日'],
 translate:['中文参考','中文參考','Chinese reference','中国語訳'],
 exact:['个卡号','個卡號','card numbers','種類の番号'],
 noEffect:['此 RUSH POINT 无效果文字。','此 RUSH POINT 無效果文字。','This RUSH POINT has no effect text.','このRUSH POINTには効果テキストがありません。']
};
const values={
 alt:['已标记异图','已標記異圖','Alt art','パラレル'],versions:['含多个版本','含多個版本','Multiple prints','複数の印刷'],
 ja:['日文','日文','Japanese','日本語'],en:['英文','英文','English','英語'],'zh-tw':['繁体中文','繁體中文','Traditional Chinese','繁体字中国語'],
 Pokemon:['宝可梦','寶可夢','Pokémon','ポケモン'],Trainer:['训练家','訓練家','Trainer','トレーナーズ'],Energy:['能量','能量','Energy','エネルギー'],
 Grass:['草','草','Grass','草'],Fire:['火','火','Fire','炎'],Dragon:['龙','龍','Dragon','ドラゴン'],Metal:['钢','鋼','Metal','鋼'],Lightning:['雷','雷','Lightning','雷'],
 Water:['水','水','Water','水'],Psychic:['超','超','Psychic','超'],Fighting:['斗','鬥','Fighting','闘'],Darkness:['恶','惡','Darkness','悪'],Colorless:['无色','無色','Colorless','無色'],Ability:['特性','特性','Ability','特性'],
 Red:['红','紅','Red','赤'],Blue:['蓝','藍','Blue','青'],Green:['绿','綠','Green','緑'],Yellow:['黄','黃','Yellow','黄'],Purple:['紫','紫','Purple','紫'],
 White:['白','白','White','白'],Black:['黑','黑','Black','黒'],Orange:['橙','橙','Orange','橙'],
 Strike:['打','打','Strike','打'],Slash:['斩','斬','Slash','斬'],Ranged:['射','射','Ranged','射'],Special:['特殊','特殊','Special','特'],Wisdom:['知','知','Wisdom','知'],
 Space:['宇宙','宇宙','Space','宇宙'],Earth:['地球','地球','Earth','地球'],
 Champion:['英雄','英雄','Champion','チャンピオン'],Signature:['专属','專屬','Signature','シグネチャー'],Token:['衍生物','衍生物','Token','トークン'],Basic:['基础','基礎','Basic','基本'],
 Action:['行动','行動','Action','アクション'],Reaction:['反应','反應','Reaction','リアクション'],
 Attack:['攻击型','攻擊型','Attack','アタック'],Defense:['防御型','防禦型','Defense','ディフェンス'],Stamina:['持久型','持久型','Stamina','スタミナ'],Balance:['平衡型','平衡型','Balance','バランス'],
 R:['右回旋','右迴旋','Right','右回転'],L:['左回旋','左迴旋','Left','左回転'],Flat:['平头','平頭','Flat','フラット'],Round:['圆头','圓頭','Round','ラウンド'],Sharp:['尖头','尖頭','Sharp','シャープ'],'Multi-mode':['多模式','多模式','Multi-mode','モード切替'],
 lt5:['<5','<5','<5','<5']
};
const memory=new WeakMap();
let artIndex;
function verifiedPrint(code){
 if(!artIndex)artIndex=new Promise(resolve=>{
   if(window.UA_PRINT_PREVIEWS)return resolve(window.UA_PRINT_PREVIEWS);
   const script=document.createElement('script');
   script.src='ua-zh/prints.js?v=2026121901';
   script.onload=()=>resolve(window.UA_PRINT_PREVIEWS);
   script.onerror=()=>{artIndex=null;resolve(null)};
   document.head.append(script);
 });
 return artIndex.then(lib=>({src:lib?.preview(code),credit:lib?.attribution(code)}));
}
const examples={
 all:['BP02-001','OPCG 路飞卡表','Wizard Rod'],ptcg:['Dragapult','キチキギスex','City League'],gcg:['GD06','Gundam','Zaku'],opcg:['OP18-005','Doramon','Luffy'],
 unionarena:['BLEACH','MHA-1-088','鬼滅の刃'],riftbound:['Ahri','Azir','Radiance'],marvel:['BP02','Thor','BP02-001'],beyblade:['Wizard Rod','1-60','Hexa']
};
const make=(tag,name,text)=>{
 const el=document.createElement(tag);if(name)el.className='sl-'+name;if(text!=null)el.textContent=String(text);return el;
};
function safeHref(value,mode){
 if(typeof value!=='string'||!value.trim())return null;
 try{
  const u=new URL(value,location.href);
  if(u.username||u.password||u.protocol!=='https:'&&u.origin!==location.origin)return null;
  if(mode==='internal'&&(u.origin!==location.origin||!/^\/(?:beyblade|gcg|ptcg|marvel|unionarena|opcg|riftbound)(?:-[a-z]+)?\.html$/.test(u.pathname)))return null;
  if(mode==='external'&&!/^https:\/\//i.test(value))return null;
  if(mode==='image'&&(!/^(?:https:\/\/|[a-z0-9_.-]+\/)/i.test(value)||u.searchParams.has('token')))return null;
  return u.href;
 }catch{return null}
}
function link(caption,value,external=false){
 const url=safeHref(value,external?'external':'internal');
 if(!url)return make('span','muted',external?'':'');
 const a=make('a','link',caption+(external?' ↗':' →'));a.href=url;
 if(external){a.target='_blank';a.rel='noopener noreferrer'}return a;
}
function button(label,className,onClick){
 const b=make('button',className,label);b.type='button';b.onclick=onClick;return b;
}
function mount(container,{lang='zh-cn',game='all',query='',ask=null}={}){
 container.__slDestroy?.();
 if(!Object.hasOwn(names,game))game='all';
 const i=({'zh-cn':0,zh:1,en:2,ja:3})[lang]??0,t=key=>labels[key]?.[i]||key;
 const box=make('section','panel'),form=make('form','form'),input=make('input','input'),submit=make('button','submit',t('find'));
 let worker=null,seq=0,watch,dead=false,runId=0,active='',request='',acceptBatch;
 input.type='search';input.autocomplete='off';input.placeholder=t('placeholder');input.setAttribute('aria-label',t('placeholder'));input.maxLength=150;
 if(['opcg','gcg'].includes(game))input.placeholder=['输入卡号、卡名或效果关键词','輸入卡號、卡名或效果關鍵字','Card number, name or effect keyword','カード番号・名前・効果で検索'][i];
 // Keep selections through a language switch within this workbench only.
 const owner=container.parentElement?.id==='workbench'?container.parentElement:container;
 const prev=memory.get(owner);
 const restore=prev?.game===game&&prev.query===query;
 let open=prev?.open||false,advanced=restore&&prev.advanced,filters=restore?prev.filters:{},facets={};
 const expand=button(t(game==='beyblade'?'refineParts':game==='all'?'refineAll':'refine'),'filter-toggle',()=>{
  open=!open;paintFilters();
  if(open&&game!=='all'&&(!Object.keys(facets).length||input.value.trim()!==request))run();
 });
 const toolbar=make('div','filter-bar'),pane=make('div','filter-pane'),selected=make('div','selected');
 const apply=button(t('matches'),'apply',()=>{open=false;paintFilters();content.scrollIntoView({block:'start'});content.focus({preventScroll:true})});
 const reset=button(t('reset'),'reset',()=>{filters={};paintFilters();run()});
 const grid=make('div','fields'),extra=button('', 'extra',()=>{advanced=!advanced;paintFilters()});
 toolbar.append(expand,reset);
 function optionText(k,v,label){
  if(k==='effectTag'||k==='trigger'||k==='rarity'||k==='set'||k==='series'||k==='domain'||k==='part'||k==='trait'&&game!=='ptcg')return label;
  if((v==='R'||v==='L')&&k!=='spin')return label;
  return values[v]?.[i]||label;
 }
 function clearField(k){delete filters[k];paintFilters();run()}
 function paintFilters(){
  const size=Object.keys(filters).length;
  reset.hidden=!size;selected.hidden=!size;selected.replaceChildren();
  expand.setAttribute('aria-expanded',String(open));
  pane.hidden=!open;chips.hidden=open||!!size;
  grid.replaceChildren();
  let n=0;
  for(const [key,choices] of Object.entries(facets)){
   const chosen=filters[key],heading=t(key),field=make('label','field'),select=make('select','choice');
   select.dataset.filter=key;
   select.add(new Option(t('any'),''));
   // Keep explicit zeros. A player can still change an incompatible choice.
   for(const [v,count,label] of choices){
    const localized=optionText(key,v,label);
    const opt=new Option(localized+' · '+count.toLocaleString(),v);
    select.add(opt);
    if(v===chosen)selected.append(button(heading+' · '+localized+' ×','pill',()=>clearField(key)));
   }
   select.value=chosen||'';
   select.onchange=()=>{
    if(select.value)filters[key]=select.value;else delete filters[key];
    field.classList.toggle('chosen',!!filters[key]);
    run();
   };
   field.append(make('span','field-title',heading),select);
   field.classList.toggle('chosen',!!chosen);field.hidden=n++>=4&&!advanced;
   grid.append(field);
  }
  extra.hidden=n<=4;extra.setAttribute('aria-expanded',String(advanced));
  extra.textContent=advanced?t('filtersLess'):t('filtersMore')+'  +'+(n-4);
 }
 submit.type='submit';
 const status=make('p','status',t('ready'));status.role='status';status.setAttribute('aria-live','polite');
 const chips=make('div','examples'),content=make('div','content');
 chips.append(make('span','muted',t('try')));
 for(let term of examples[game]){
  if(term==='OPCG 路飞卡表')term=['OPCG 路飞卡表','OPCG 魯夫牌組','OPCG Luffy decks','OPCG ルフィ デッキ'][i];
  chips.append(button(term,'example',()=>{input.value=term;run()}));
 }
 if(game==='all'){
  pane.append(make('p','muted',t('pick')));
  const picker=make('div','pick');
  for(const [g,label] of Object.entries(names))if(g!=='all')picker.append(button(label,'pick-game',()=>{
   const outside=document.getElementById('game');
   if(outside){outside.value=g;outside.dispatchEvent(new Event('change',{bubbles:true}))}
   else mount(container,{game:g,lang,query:input.value,ask});
  }));
  pane.append(picker);
 }else pane.append(grid,extra,apply);
 content.tabIndex=-1;apply.hidden=true;
 form.append(input,submit);box.append(form,toolbar,selected,pane,chips,status,content);container.replaceChildren(box);
 paintFilters();
 function cardText(r,body){
  const details=make('details','text'),summary=make('summary','read',t('read')),bodyText=make('p','effect',r.effect||(/rush point/i.test(r.title)&&/^BP02-1/.test(r.code)?t('noEffect'):t('noText')));
  details.append(summary,bodyText);body.append(details);
  if(r.references?.length){
   const [[tag,locale],...other]=r.references;
   const preferred=[/^zh-Hans/,/^zh-Hant/,/^en$/, /^ja$/][i].test(tag);
   summary.textContent=t('read')+' · '+locale;
   if(!preferred)details.insertBefore(make('small','fallback',t('fallback')),bodyText);
   if(other.length){
    const compare=make('details','compare');compare.append(make('summary','read',t('compareText')));
    for(const [,name,value] of other)compare.append(make('strong','locale',name),make('p','effect',value));
    details.append(compare);
   }
  }
  if(!r.ua)return;
  details.ontoggle=async()=>{
   if(!details.open||details.dataset.loaded)return;
   const id=r.ua,code=id.split('/').pop().split('-')[0];if(!/^[A-Z0-9]{1,12}$/.test(code))return;
   details.dataset.loaded='1';bodyText.textContent=t('loading');
   try{
    if(i<2){
     const zhId=r.zhKey||id,zhCode=zhId.split('/').pop().split('-')[0];
     if(/^[A-Z0-9]{1,12}$/.test(zhCode)){
      const bundle=await fetch('ua-zh/'+zhCode+'.json').then(x=>x.ok?x.json():null).catch(()=>null);
      const parts=bundle?.items?.[zhId];
      const effect=parts&&(parts.slice(i===0?3:0,i===0?6:3).filter(Boolean).join('\n')||parts.slice(0,3).filter(Boolean).join('\n'));
      if(effect){bodyText.textContent=effect;details.append(link(t('translate'),bundle.source,true));return}
     }
    }
    const rows=await fetch('ua-card-text/'+code+'.json').then(r=>r.json());
    const x=rows.find(c=>c.number===id);bodyText.textContent=[x?.effect,x?.trigger].filter(Boolean).join('\n')||t('noText');
    if(x?.source)details.append(link(t('source'),x.source,true));
   }catch{bodyText.textContent=t('noText');delete details.dataset.loaded}
  };
 }
 function addResult(r,list){
  const row=make('article','item'),body=make('div','body'),meta=make('div','meta');
  meta.append(make('span','game',names[r.game]));
  if(r.code)meta.append(make('span','code',r.code));
  if(r.date)meta.append(make('span','date',t(r.dateKind)+' '+r.date));
  if(r.example)meta.append(make('span','muted',t('sampleDeck')));
  if(r.listCount)meta.append(make('span','muted',r.listCount+' '+t('lists')));
  const src=safeHref(r.image,'image');
  if(src){
   const preview=make('a','art'),img=make('img','image');
   preview.href=src;preview.target='_blank';preview.rel='noopener noreferrer';preview.setAttribute('aria-label',r.title);
   img.loading='lazy';img.decoding='async';img.referrerPolicy='no-referrer';img.alt=String(r.title);
   const direct=()=>{
    const candidates=window.BattleDeckBuilder?.artSources?.({image:src},false)||[src];
    img.onload=null;
    const next=()=>{
     const candidate=candidates.shift();
     if(!candidate){img.onerror=null;preview.remove();return}
     preview.href=candidate;img.src=candidate;
    };
    img.onerror=next;next();
   };
   if(r.ua&&new URL(src).hostname==='www.unionarena-tcg.com'){
    // Only the exact print may supply artwork. The effect-text bridge can
    // point to a different language or illustration and is never used here.
    verifiedPrint(r.code).then(({src:alt,credit})=>{
      const url=safeHref(alt,'image');if(!url)return direct();
      img.onerror=direct;
      img.onload=()=>{if(credit)buttons.append(link(credit[0],credit[1],true))};
      preview.href=url;img.src=url;
    }).catch(direct);
   }else direct();
   preview.append(img);row.append(preview);
  }
  body.append(meta,make('h3','title',r.title));
  if(r.detail)body.append(make('p','detail',r.detail));
  if(r.app!=null)body.append(make('p','detail',t('appearances')+' '+r.app+' · '+t('wins')+' '+r.wins));
  const buttons=make('div','links');if(r.kind==='card')cardText(r,buttons);
  buttons.append(link(t('browse'),r.href));
  if(r.url)buttons.append(link(r.source||t('source'),r.url,true));
  body.append(buttons);row.append(body);list.append(row);
 }
 function show(d){
  if(d.facets){
   const focus=grid.contains(document.activeElement)?document.activeElement.dataset.filter:null;
   facets=d.facets;paintFilters();
   if(focus)grid.querySelector('[data-filter="'+focus+'"]')?.focus({preventScroll:true});
  }
  const total=d.totals;
  const keys=['card','parts','deck','news'].filter(k=>total[k]>0);
  if(d.facets){
   const qty=total[d.focus]||0;
   apply.hidden=!qty;apply.disabled=false;
   apply.textContent=t('matches')+' · '+qty.toLocaleString();
  }
  if(!keys.length){
   status.textContent=d.failed.length?t('failed'):d.facets?t('noMatch'):t('empty');
   if(game!=='all')content.append(button(t('restart'),'example',()=>{input.value='';filters={};open=true;paintFilters();run();input.focus()}));
   return
  }
  const warn=d.failed.length?t('partial')+' ':'';
  status.textContent=warn+(d.plan.game==='all'?t('all'):names[d.plan.game])+' · '+keys.map(k=>t(k)+' '+total[k]).join(' / ');
  const tabs=make('div','tabs'),summary=make('section','summary'),list=make('div','list'),footer=make('div','footer');
  content.append(tabs,summary,list,footer);
  const switchTo=key=>{
   active=key;const stamp=++runId;
   for(const b of tabs.children)b.setAttribute('aria-pressed',String(b.dataset.type===key));
   const records=d.pages[key],n=total[key],first=records[0];
   const count=n.toLocaleString(),next=first.title,sub=key==='card'?t('printNote'):key==='deck'?t('sample'):key==='news'&&d.builtOn?t('dataset')+' '+d.builtOn:'';
   const fact=key==='parts'&&first.weight?first.weight+' g':key==='card'&&d.unique?d.unique+' '+t('exact'):key==='deck'&&first.listCount?first.listCount+' '+t('lists'):first.date&&first.dateKind?t(first.dateKind)+' '+first.date:'';
   const title=key==='parts'&&first.weight?next+' · '+fact:count+' '+t(key)+(fact?'  /  '+fact:'');
   summary.replaceChildren(make('span','eyebrow',t('analysis')),make('strong','count',title));
   const summaryText=key==='card'&&first.effect&&n<=4?first.title+' · '+first.effect.slice(0,165)+(first.effect.length>165?'…':''):key==='parts'?first.detail:next;
   if(key==='card'&&n>4&&d.distribution?.length){
    const bars=make('div','bars');
    for(const [category,value] of d.distribution){
     const line=make('div','stat'),meter=make('span','track'),fill=make('span','bar');
     fill.style.width=100*value/n+'%';meter.append(fill);line.append(make('span','group',category),meter,make('span','value',value.toLocaleString()));bars.append(line);
    }
    summary.append(bars);
   }else summary.append(make('p','digest',summaryText));
   if(sub)summary.append(make('p','muted',sub));
   if(typeof ask==='function'){
    const answer=make('p','answer');
    const more=button(t('ask'),'ask',async()=>{
     more.disabled=true;answer.textContent=t('pending');
     const refs=records.slice(0,4).map(({game,title,code,detail,effect,date,dateKind,source,app,wins})=>({game,title,code,detail:detail?.slice(0,180),text:effect?.slice(0,220),date,dateKind,source,app,wins}));
     try{
      const res=await ask(request,JSON.stringify({lang,category:key,total:n,entries:refs}));
      if(dead||stamp!==runId)return;
      if(typeof res!=='string'||!res.trim())throw Error();
      answer.textContent=res;more.remove();summary.append(make('p','muted',t('caveat')));
     }catch{answer.textContent=t('unavailable');more.disabled=false}
    });
    summary.append(more,answer);
   }
   list.replaceChildren();let offset=0;
   const add=()=>{
    for(const row of records.slice(offset,offset+8))addResult(row,list);
    offset+=8;footer.replaceChildren();
    if(offset<records.length)footer.append(button(t('more'),'more',add));
    else if(d.facets&&records.length<n){
     const b=button(t('more'),'more',()=>{
      b.disabled=true;b.textContent=t('loading');
      acceptBatch=data=>{
       if(data.offset!==records.length||!data.batch?.length)return failure();
       records.push(...data.batch);add();
      };
      watch=setTimeout(failure,60000);
      worker.postMessage({seq,offset:records.length});
     });
     footer.append(b);
    }
    else if(records.length<n)footer.append(make('p','muted',t('cap')));
   };
   add();
  };
  for(const key of keys){
   const b=button(t(key)+' '+total[key],'tab',()=>switchTo(key));b.dataset.type=key;tabs.append(b);
  }
  switchTo(keys.includes(d.focus)?d.focus:keys[0]);
 }
 function failure(){
  clearTimeout(watch);worker?.terminate();worker=null;status.textContent=t('failed');submit.disabled=false;
 }
 function run(){
  if(dead)return;
  const val=input.value.trim().slice(0,150),browse=game!=='all'&&(open||!!Object.keys(filters).length||!val);
  if(!val&&game==='all'){open=true;paintFilters();status.textContent=t('pick');return}
  apply.disabled=true;request=val;runId++;seq++;clearTimeout(watch);acceptBatch=null;content.replaceChildren();status.textContent=t('loading');submit.disabled=true;
  try{
   if(!worker){
    worker=new Worker('lab-search-worker.js?v=2026122819');
    worker.onerror=failure;
    worker.onmessage=({data})=>{
     if(dead||data.seq!==seq)return;
     if(data.error){failure();return}
     clearTimeout(watch);submit.disabled=false;
     if(data.batch)return acceptBatch?.(data);
     show(data);
    };
   }
   worker.postMessage({seq,game,query:request,lang,browse,filters});watch=setTimeout(failure,60000);
  }catch{failure()}
 }
 form.onsubmit=e=>{e.preventDefault();run()};
 input.onsearch=()=>{if(!input.value&&game!=='all')run()};
 const destroy=()=>{
  memory.set(owner,{game,query,text:input.value,open,filters,advanced});
  dead=true;clearTimeout(watch);worker?.terminate();if(container.__slDestroy===destroy)delete container.__slDestroy
 };
 container.__slDestroy=destroy;
 if(restore||open&&prev?.game==='all')input.value=prev.text;
 else input.value=String(query).slice(0,150);
 if(input.value||game!=='all'&&(open||Object.keys(filters).length))run();
 return {destroy};
}
window.SearchLab={mount};
})();
