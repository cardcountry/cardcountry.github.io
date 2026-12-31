(() => {
'use strict';
const uiText = value => globalThis.MetaLabToolsLocale?.t(value) ?? value;
const $ = id => document.getElementById(id);
const element = (tag, text) => { const el = document.createElement(tag); if (text != null) el.textContent = text; return el; };
const hosts = new Set(['www.pokemon-card.com','asia.pokemon-card.com','assets.tcgdex.net','images.pokemontcg.io','limitlesstcg.nyc3.cdn.digitaloceanspaces.com','en.onepiece-cardgame.com','www.onepiece-cardgame.com','img.egmanevents.com','www.gundam-gcg.com','www.unionarena-tcg.com','cmsassets.rgpub.io','marvel-tcg.janime.cn']);
function clean(rows) {
  if (rows == null) return [];
  if (!Array.isArray(rows) || rows.length > 200) throw Error(uiText('卡表最多支持 200 种卡'));
  const ids = new Set();
  return rows.map(row => {
    if (!row || !['id','name','code','image'].every(k=>typeof row[k]==='string' && row[k].length>0 && row[k].length<=1500) || !Number.isInteger(row.qty) || row.qty<1 || row.qty>999 || ids.has(row.id)) throw Error(uiText('卡表条目无效'));
    const url = new URL(row.image, location.href);
    if (!(url.origin===location.origin && ((/^JP-\d+$/.test(row.id)&&url.pathname==='/ptcg-card-images/'+row.id+'.jpg')||/^\/(marvel-cards|opcg-card-images)\/[\w.-]+$/.test(url.pathname)||(/^\/ua-card-images\/jp\/[A-Z0-9]+_[A-Z0-9-]+(?:_p\d+)?\.png$/.test(url.pathname)&&url.pathname==='/ua-card-images/jp/'+row.id.replace('/','_')+'.png'))) && !(url.protocol==='https:' && hosts.has(url.hostname))) throw Error(uiText('无法识别卡图来源'));
    ids.add(row.id);
    return {id:row.id,name:row.name,code:row.code,image:row.image,qty:row.qty,type:String(row.type||'').slice(0,100),edition:String(row.edition||'').slice(0,100)};
  });
}
const total = rows => rows.reduce((n,c)=>n+c.qty,0);
function artSources(card, forExport) {
  const original = new URL(card.image, location.href);
  if (original.origin === location.origin || !hosts.has(original.hostname)) return [original.href];
  const thumbnail = new URL('https://wsrv.nl/');
  thumbnail.searchParams.set('url', original.href);
  thumbnail.searchParams.set('w', '420');
  thumbnail.searchParams.set('output', 'webp');
  const blockedEmbed = ['www.unionarena-tcg.com','en.onepiece-cardgame.com','www.onepiece-cardgame.com'].includes(original.hostname);
  const preferThumbnail = blockedEmbed || (forExport && original.hostname !== 'assets.tcgdex.net');
  return preferThumbnail ? [thumbnail.href,original.href] : [original.href,thumbnail.href];
}
let lookup;
function uaPreview(card){
 const url=new URL(card.image,location.href);
 if(url.hostname!=='www.unionarena-tcg.com')return null;
 if(!lookup)lookup=new Promise(resolve=>{
   const tag=document.createElement('script');
   tag.src='ua-zh/prints.js?v=2026122602';
   tag.onload=()=>resolve(self.UA_PRINT_PREVIEWS);
   tag.onerror=()=>{lookup=null;resolve(null)};
   document.head.append(tag);
 });
 return lookup.then(lib=>lib?.preview(card.id)||'');
}
function cardThumbnail(card, missing) {
  const img = element('img');
  img.loading='lazy';img.referrerPolicy='no-referrer';img.alt=card.name;
  function render(preview){
   const sources=preview?[preview,card.image]:artSources(card,false);
   img.onerror=()=>{
    if(sources.length)img.src=sources.shift();
    else if(missing)missing(img);
    else img.alt=card.name+uiText(' · 图片暂时未载入');
   };
   img.src=sources.shift();
  }
  const loading=uaPreview(card);
  if(loading)loading.then(render);else render('');
  return img;
}
async function exportArt(card) {
  const preview=await uaPreview(card);
  const urls=preview?[preview]:artSources(card,true);
  for(const url of urls){
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.referrerPolicy = 'no-referrer';
    const ready = await new Promise(resolve => {
      const finish = ok => { clearTimeout(timer); img.onload = img.onerror = null; resolve(ok); };
      const timer = setTimeout(() => finish(false), 18000);
      img.onload = () => finish(true);
      img.onerror = () => finish(false);
      img.src = url;
    });
    if (ready) return img;
  }
  throw Error(uiText('未能载入 ') + card.code + uiText(' 的卡图，请稍后重试'));
}
function tile(card) {
  const figure = element('figure');
  const img = cardThumbnail(card);
  figure.append(img,element('figcaption',card.name),element('small',card.code));
  if(card.edition){const badge=element('small',card.edition);badge.className='deck-print';figure.append(badge);}
  return figure;
}
function composition(rows) {
  const groups = new Map();
  for(const card of rows) {
    const type=card.type||uiText('未分类');
    groups.set(type,(groups.get(type)||0)+card.qty);
  }
  return [...groups].sort((a,b)=>b[1]-a[1] || a[0].localeCompare(b[0]));
}
function display(host, rows) {
  if (!rows?.length) return;
  const area=element('section'); area.className='built-deck';
  area.append(element('h3',uiText('本场卡表 · ')+total(rows)+uiText(' 张')));
  const counts=composition(rows);
  const caption=element('p',counts.length+uiText(' 类 · ')+counts.map(([type,n])=>type+' '+n+uiText(' 张')).join(' / '));
  caption.className='deck-composition';area.append(caption);
  const grid=element('div'); grid.className='deck-card-grid';
  for (const card of rows) {const f=tile(card); f.append(element('b','×'+card.qty)); grid.append(f);}
  area.append(grid); host.append(area);
}

const typeLabels={
 '基础宝可梦':['基礎寶可夢','Basic','たね'],'一阶进化':['一階進化','Stage 1','1進化'],'二阶进化':['二階進化','Stage 2','2進化'],
 '支援者':['支援者','Supporter','サポート'],'物品':['物品','Item','グッズ'],'宝可梦道具':['寶可夢道具','Tool','ポケモンのどうぐ'],'竞技场':['競技場','Stadium','スタジアム'],'能量':['能量','Energy','エネルギー'],
 '宝可梦':['寶可夢','Pokémon','ポケモン'],'训练家':['訓練家','Trainer','トレーナー'],'角色':['角色','Character','キャラクター'],'领袖':['領袖','Leader','リーダー'],'场地':['場地','Field','フィールド'],'事件':['事件','Event','イベント'],'单位':['單位','Unit','ユニット'],'基地':['基地','Base','ベース'],'驾驶员':['駕駛員','Pilot','パイロット'],'指令':['指令','Command','コマンド'],'行动点':['行動點','Action Point','アクションポイント'],'单位衍生物':['單位衍生物','Unit token','トークン'],'战场':['戰場','Battlefield','戦場'],'法术':['法術','Spell','スペル'],'装备':['裝備','Gear','装備'],'符文':['符文','Rune','ルーン'],'传奇':['傳奇','Legend','レジェンド'],'英雄单位':['英雄單位','Champion unit','チャンピオンユニット'],'未分类':['未分類','Other','その他']
};
function typeLabel(type,lang){return typeLabels[type]?.[{zh:0,en:1,ja:2}[lang]]||type}

const deckFieldNames={
 effectTag:['效果关键词','效果關鍵字','Effect keyword','効果キーワード'],
 play:['登场时','登場時','On Play','登場時'],attack:['攻击时','攻擊時','When Attacking','アタック時'],
 main:['主要阶段发动','主要階段發動','Activate Main','起動メイン'],once:['每回合一次','每回合一次','Once per Turn','ターン1回'],
 blocker:['阻挡者','阻擋者','Blocker','ブロッカー'],rush:['速攻','速攻','Rush','速攻'],
 deploy:['配置时','配置時','Deploy','配備時'],burst:['爆发','爆發','Burst','バースト'],
 readText:['查看效果','查看效果','Card text','効果を見る'],closeText:['关闭','關閉','Close','閉じる'],
 queryHint:['卡名、卡号或已收录效果','卡名、卡號或已收錄效果','Name, number or indexed effect','カード名・番号・収録済みの効果'],
 transcription:['简体转写 · 以繁中原文为准','簡體轉寫 · 以繁中原文為準','Simplified transcription of Traditional Chinese','繁体字原文の簡体字表記'],
 noText:['暂无此语言卡文，以下为收录原文。','暫無此語言卡文，以下為已收錄原文。','No card text in this language. Available texts below.','この言語の本文は未収録です。収録済みの本文を表示します。'],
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
 more:['更多条件','更多條件','More filters','詳細条件'],
 all:['全部','全部','Any','すべて']
};
const deckLabels={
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

let detailMenu;
function showText(card,refs){
 const dialog=element('dialog');dialog.className='deck-text';
 const title=card.code+' · '+card.name;
 dialog.setAttribute('aria-label',title);
 const head=element('header'),close=button(facetTitle('closeText'),()=>dialog.close());
 head.append(element('strong',title),close);dialog.append(head);
 const current=document.documentElement.lang;
 const names={'zh-Hans*':facetTitle('transcription'),'zh-Hans':'简体中文','zh-Hant':'繁體中文',en:'English',ja:'日本語',und:'Original'};
 if(!refs.some(([lang])=>lang.replace('*','')===current))dialog.append(element('small',facetTitle('noText')));
 for(const [lang,text] of [...refs].sort((a,b)=>Number(b[0].startsWith(current))-Number(a[0].startsWith(current)))){
  const p=element('p',text);p.lang=lang.replace('*','');
  dialog.append(element('b',names[lang]||lang),p);
 }
 dialog.onclose=()=>dialog.remove();
 document.body.append(dialog);dialog.showModal();
}
const chosen=element('div');chosen.className='deck-chips';
$('deckFamily').before(chosen);
function showFilters(){
 chosen.replaceChildren();
 const fields=[$('deckType'),$('deckSet'),$('deckArt'),...document.querySelectorAll('#builtDialog [data-deck-field]')];
 for(const field of fields){
  if(!field.value)continue;
  const text=field.selectedOptions[0].textContent;
  const label=field.dataset.deckField?facetTitle(field.dataset.deckField)+' · '+text:text;
  const chip=button(label+' ×',()=>{field.value='';field.dispatchEvent(new Event('change'));(chosen.firstChild||$('builtSearch')).focus()});
  chip.setAttribute('aria-label',uiText('清除筛选')+' '+label);chosen.append(chip);
 }
}
function extraFields(){
 return Object.fromEntries([...document.querySelectorAll('#builtDialog [data-deck-field]')].filter(x=>x.value).map(x=>[x.dataset.deckField,x.value]));
}
function detailTitle(){
 if(!detailMenu)return;
 const n=Object.keys(extraFields()).length;
 detailMenu.firstElementChild.textContent=facetTitle('more')+(n?' · '+n:'');
 detailMenu.classList.toggle('chosen',!!n);
}
function facetTitle(key){
 const i=({'zh-cn':0,zh:1,en:2,ja:3})[globalThis.MetaLabToolsLocale?.language]??({'zh-Hans':0,'zh-Hant':1,en:2,ja:3})[document.documentElement.lang]??0;
 return deckFieldNames[key]?.[i]||deckLabels[key]?.[i]||key;
}
function renderFilters(fields){
 detailMenu?.remove();
 const entries=Object.entries(fields||{}).filter(([,arr])=>arr?.length);
 if(!entries.length)return;
 detailMenu=element('details');detailMenu.className='deck-refine';
 const panel=element('div');detailMenu.append(element('summary'),panel);
 $('deckReset').closest('.deck-filters').after(detailMenu);
 for(const [key,choices] of entries){
  const label=element('label',facetTitle(key)),select=element('select');
  select.dataset.deckField=key;select.add(new Option(facetTitle('all'),''));
  for(const v of choices)select.add(new Option(['set','series','rarity','trait','trigger','domain'].includes(key)?v:facetTitle(v),v));
  select.onchange=()=>{limit=24;detailTitle();search()};
  label.append(select);panel.append(label);
 }
 detailTitle();
}

let family='', needFacets=true;
let worker, workerGame, seq=0, limit=24, selected=[], commit, timer;
function button(label, action) {const b=element('button',label); b.type='button'; b.addEventListener('click',action); return b;}
function tally() {
  $('builtCount').textContent=selected.length+uiText(' 种 · ')+total(selected)+uiText(' 张');
  const list=$('builtSelection'); list.replaceChildren();
  for(const card of selected) {
    const row=element('div'); row.className='deck-quantity';
    const minus=button('−',()=>change(card,-1)); minus.ariaLabel=uiText('减少 ')+card.name;
    const plus=button('＋',()=>change(card,1)); plus.ariaLabel=uiText('增加 ')+card.name;
    row.append(element('span',card.name+' · '+card.code+(card.edition?' · '+card.edition:'')),minus,element('b',card.qty),plus);
    list.append(row);
  }
}
function change(card, by) {
  const found=selected.find(c=>c.id===card.id);
  if(found) {found.qty=Math.min(999,found.qty+by); if(!found.qty)selected=selected.filter(c=>c!==found);}
  else if(by>0 && selected.length<200) selected.push({...card,qty:1});
  tally();
}
function search() {
  showFilters();clearTimeout(timer);
  const request=++seq;
  timer=setTimeout(()=>worker?.postMessage({seq:request,/* BP02 · Doomsday */game:workerGame,locale:document.documentElement.lang,query:$('builtSearch').value,limit,family,type:$('deckType').value,set:$('deckSet').value,art:$('deckArt').value,filters:extraFields(),facets:needFacets}),90);
}
function open(game, rows, save) {
  const input=$('builtSearch');
  input.placeholder=game==='unionarena'?uiText('输入卡名或卡号'):facetTitle('queryHint');
  selected=clean(rows); commit=save; resetFilters();detailMenu?.remove();detailMenu=null;needFacets=true;
  if(workerGame!==game || !worker) {
    worker?.terminate(); workerGame=game;
    worker=new Worker('battle-deck-catalog.js?v=2026122809');
    worker.onmessage=({data})=>{
      if(data.seq!==seq)return;
      const results=$('builtResults');results.replaceChildren();
      $('builtMore').hidden=data.error || data.rows.length>=data.total;
      $('builtStatus').textContent=data.error?uiText('图鉴读取失败，请重新打开制作卡表。'):data.total?uiText('找到 ')+data.total+uiText(' 张卡'):uiText('没有匹配卡牌，可换卡名或卡号搜索。');
      if(data.error){worker.terminate();worker=null;return;}
      if(data.facets){
        renderFilters(data.facets.fields);
        $('deckArt').options[1].hidden=!data.facets.hasAlt;
        for(const [id,values] of [['deckType',data.facets.types],['deckSet',data.facets.sets]]) {
          const field=$(id),value=field.value;field.length=1;
          for(const v of values)field.add(new Option(id==='deckType'?typeLabel(v,globalThis.MetaLabToolsLocale?.language):v,v));
          field.value=value;
        }
        needFacets=false;
      }
      if(data.rows.some(x=>x.translation)&&document.documentElement.lang.startsWith('zh')){
        const by=element('a','路基亞 · rugiacreation.com');by.href='https://rugiacreation.com/ua/search?Name=HK';by.target='_blank';by.rel='noopener';
        $('builtStatus').append(' · ',by);
      }
      if(!data.total&&chosen.children.length){
        $('builtStatus').append(' ',button(uiText('清除筛选'),()=>{
          const query=$('builtSearch').value;resetFilters();$('builtSearch').value=query;search();
        }));
      }
      for(const {translation,references,...c} of data.rows){
        const locale=document.documentElement.lang;
        const translated=translation&&locale.startsWith('zh')?(locale==='zh-Hant'||locale==='zh'?translation[0]:translation[1]||translation[0]):null;
        const wrap=element('div');wrap.className='deck-pick';const b=button('',()=>change(c,1));b.ariaLabel=uiText('加入 ')+c.name+' '+c.code;b.append(tile(translated?{...c,name:translated}:c));if(translated)b.ariaLabel=uiText('加入 ')+translated+' '+c.code;wrap.append(b);
        if(references?.length){
          const read=button(facetTitle('readText'),()=>showText(c,references));
          read.className='deck-read';read.setAttribute('aria-label',facetTitle('readText')+' '+c.code);
          wrap.append(read);
        }
        if(c.versions>1&&!family){
          const variants=button(uiText('选版本 · ')+c.versions,()=>{resetFilters();family=c.family;$('deckFamily').hidden=false;search();});
          wrap.append(variants);
        }
        results.append(wrap);
      }
    };
    worker.onerror=()=>{$('builtStatus').textContent=uiText('图鉴读取失败，请重新打开制作卡表。');worker?.terminate();worker=null;};
  }
  $('builtResults').replaceChildren();$('builtStatus').textContent=uiText('正在读取图鉴…');$('builtMore').hidden=true;
  $('builtSearch').value=''; tally(); $('builtDialog').showModal();search();
}
function resetFilters(){
  limit=24;family='';if(detailMenu){for(const field of detailMenu.querySelectorAll('select'))field.value='';detailMenu.open=false;detailTitle()}$('deckFamily').hidden=true;
  for(const id of ['builtSearch','deckType','deckSet','deckArt'])$(id).value='';
}
for(const id of ['deckType','deckSet','deckArt'])$(id).onchange=()=>{limit=24;search();};
for(const id of ['deckFamily','deckReset'])$(id).onclick=()=>{resetFilters();search();};
$('builtSearch').oninput=()=>{limit=24;search();};
$('builtMore').onclick=()=>{limit+=24;search();};
$('builtCancel').onclick=()=>$('builtDialog').close();
$('builtApply').onclick=()=>{commit(clean(selected));$('builtDialog').close();};
async function restoreTypes(game,rows) {
  if(!game || !rows?.some(c=>!c.type)) return rows;
  const index=new Worker('battle-deck-catalog.js?v=2026122809');
  try{
    const metadata=await new Promise((resolve,reject)=>{
      const timeout=setTimeout(()=>reject(Error(uiText('图鉴读取超时，请重试'))),15000);
      index.onmessage=({data})=>{clearTimeout(timeout);data.metadata?resolve(data.metadata):reject(Error(uiText('图鉴读取失败，请重试')));};
      index.onerror=()=>{clearTimeout(timeout);reject(Error(uiText('图鉴读取失败，请重试')));};
      index.postMessage({game,ids:rows.filter(c=>!c.type).map(c=>c.id)});
    });
    const byId=new Map(metadata.map(c=>[c.id,c]));
    return rows.map(c=>c.type?c:{...c,...byId.get(c.id),type:byId.get(c.id)?.type||uiText('未分类')});
  }finally{index.terminate();}
}
async function appendPng(base,rows,game) {
  if(!rows?.length)return base;
  rows=await restoreTypes(game,rows);
  const counts=composition(rows), summaryRows=Math.ceil(counts.length/3);
  const width=base.width, col=5, step=(width-60)/col, height=Math.ceil(rows.length/col)*280+100+summaryRows*34;
  if(base.height+height>32000)throw Error(uiText('战报过长，请使用打印 / PDF'));
  const canvas=element('canvas');canvas.width=width;canvas.height=base.height+height;
  const ctx=canvas.getContext('2d');ctx.fillStyle='#12161d';ctx.fillRect(0,0,width,canvas.height);ctx.drawImage(base,0,0);
  ctx.fillStyle='white';ctx.font='bold 28px system-ui';ctx.fillText(uiText('卡表 · ')+total(rows)+uiText(' 张 · ')+counts.length+uiText(' 类'),30,base.height+44);
  ctx.font='22px system-ui';
  counts.forEach(([type,n],i)=>ctx.fillText(type+' · '+n+uiText(' 张'),30+i%3*340,base.height+80+Math.floor(i/3)*34,325));
  let next=0;
  async function draw(){while(next<rows.length){
    const i=next++,c=rows[i],x=30+(i%col)*step,y=base.height+66+summaryRows*34+Math.floor(i/col)*280;
    let img;
    try{img=await exportArt(c)}catch(error){
      if(game!=='unionarena')throw error;
      const label=({ja:'画像なし',en:'Text only','zh-Hant':'僅卡文'})[document.documentElement.lang]||'仅文字';
      ctx.save();ctx.fillStyle='#222831';ctx.fillRect(x,y,step-12,220);ctx.fillStyle='#d94355';ctx.fillRect(x,y,step-12,5);
      ctx.fillStyle='#ddd';ctx.font='bold 15px system-ui';ctx.fillText('UNION ARENA',x+8,y+30,step-28);
      ctx.fillStyle='white';ctx.font='bold 18px system-ui';ctx.fillText(c.name,x+8,y+95,step-28);ctx.font='14px system-ui';ctx.fillText(c.code,x+8,y+124,step-28);
      ctx.fillStyle='#ffbdc5';ctx.fillText(label,x+8,y+198,step-28);ctx.restore();canvas.dataset.textOnly=String(Number(canvas.dataset.textOnly||0)+1);
    }
    if(img){
    const scale = Math.min((step-12)/img.width,220/img.height);
    ctx.drawImage(img,x,y,img.width*scale,img.height*scale);}
    ctx.fillStyle='white';ctx.font='bold 17px system-ui';ctx.fillText(c.name,x,y+242,step-12);ctx.fillText(c.code+'  ×'+c.qty,x,y+264,step-12);
  }}
  await Promise.all(Array.from({length:Math.min(rows.length,8)},draw));return canvas;
}
window.BattleDeckBuilder={cardThumbnail,clean,total,display,open,appendPng,restoreTypes,artSources};
})();
