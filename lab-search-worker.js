/* Search the same versioned catalogs as the builder. Never execute a query or a feed value as code. */
'use strict';
self.window=self;
importScripts('multilingual-search.js?v=2026111301','battle-deck-catalog.js?v=2026122819');
const games=['ptcg','gcg','opcg','unionarena','riftbound','marvel','beyblade'];
const aliases=[
 /pok[eé]mon\s*tcg|\bptcg\b|宝可梦卡牌|寶可夢卡牌|ポケカ/iu,
 /gundam card game|\bgcg\b|高[达達]卡牌/iu,
 /one piece(?: card game)?|\bopcg\b|海[賊贼]王|航海王|ワンピカード/iu,
 /union\s*arena|\bua\b|ユニアリ/iu,
 /riftbound|符文战场|符文戰場/iu,
 /marvel(?: hero rush)?|\bmhr\b|漫威(?:超英[击擊][战戰])?/iu,
 /beyblade(?:\s*x)?|ベイブレード|陀螺/iu
];
const norm=MetaSearch.normalize,cache=new Map();
const typeLabels={
 '基础宝可梦':['基礎寶可夢','Basic','たね'],'一阶进化':['一階進化','Stage 1','1進化'],'二阶进化':['二階進化','Stage 2','2進化'],
 '支援者':['支援者','Supporter','サポート'],'物品':['物品','Item','グッズ'],'宝可梦道具':['寶可夢道具','Tool','ポケモンのどうぐ'],'竞技场':['競技場','Stadium','スタジアム'],'能量':['能量','Energy','エネルギー'],
 '宝可梦':['寶可夢','Pokémon','ポケモン'],'训练家':['訓練家','Trainer','トレーナー'],'角色':['角色','Character','キャラクター'],'领袖':['領袖','Leader','リーダー'],'场地':['場地','Field','フィールド'],'事件':['事件','Event','イベント'],'单位':['單位','Unit','ユニット'],'基地':['基地','Base','ベース'],'驾驶员':['駕駛員','Pilot','パイロット'],'指令':['指令','Command','コマンド'],'行动点':['行動點','Action Point','アクションポイント'],'单位衍生物':['單位衍生物','Unit token','トークン'],'战场':['戰場','Battlefield','戦場'],'法术':['法術','Spell','スペル'],'装备':['裝備','Gear','装備'],'符文':['符文','Rune','ルーン'],'传奇':['傳奇','Legend','レジェンド'],'英雄单位':['英雄單位','Champion unit','チャンピオンユニット'],'未分类':['未分類','Other','その他']
};
function typeLabel(type,lang){return typeLabels[type]?.[{zh:0,en:1,ja:2}[lang]]||type}
MetaSearch.registerAliases([['Japan','日本','Japanese','JP'],['Fezandipiti ex','キチキギスex','吉雉鸡ex','吉雉雞ex'],['Crushing Hammer','Crashing Hammer','粉碎之锤','粉碎之錘','クラッシュハンマー']]);
let feed;
function understand(query,game){
 let word=query.normalize('NFKC').trim();
 const inferred=aliases.findIndex(r=>r.test(word));
 if(inferred>=0&&(game==='all'||game===games[inferred])){game=games[inferred];word=word.replace(aliases[inferred],' ')}
 if(game==='all'){
  const byPrefix=[/^(?:sv\d|jp-\d)|多[龍龙]|ドラパルト|dragapult|pikachu|キチキギス|fezandipiti/i,/^gd0?\d|gundam|高[達达]/i,/^(?:op\d|eb05)|ルフィ|路[飛飞]|luffy/i,/^(?:ue|ua|ex)\d+(?:bt|st)|\/[a-z]{2,5}-\d-|bleach|死神/i,/^(?:ogn|unl|sfd)-\d/i,/^bp0\d|doomsday/i,/wizard\s*rod|dran\s*sword|魔[導导]杖|ratchet|^([ucb]x)-\d/i];
  const i=byPrefix.findIndex(r=>r.test(word.trim()));if(i>=0)game=games[i];
 }
 let intent='';
 const patterns={
  deck:/卡[组組表]|牌[组組表型]|[组組]牌|构筑|構築|デッキ(?:リスト)?|配置|配装|搭配|\b(?:decks?|decklists?|combos?|builds?)\b/giu,
  rules:/[规規][则則]|禁限(?:卡)?|ルール|禁止|\b(?:rules?|banlist|bans?)\b/giu,
  event:/[赛賽]事|比[赛賽]|战绩|戰績|大会|\b(?:events?|tournaments?|results?)\b/giu,
  product:/新品|新系列|発売|\bproducts?\b/giu,
  news:/[资資][訊讯]|[新消][闻聞息]|ニュース|\bnews\b/giu,
  parts:/零件|重量|重さ|パーツ|\b(?:parts?|weight|weigh)\b/giu,
  card:/卡牌|卡[片图圖号號]|[图圖][鉴鑑]|卡文|效果|効果|カード|\b(?:cards?|prints?|effects?)\b/giu
 };
 for(const [key,re] of Object.entries(patterns))word=word.replace(re,()=>{intent||=key;return ' '});
 if(!intent&&/(最新|最近|latest|recent)/i.test(word))intent='news';
 word=word.replace(/最新|最近|请帮我|請幫我|帮我|幫我|幫忙|帮忙|有哪些|有?多少[張张條条種种份]?|什[么麼]|查看|查找|找出|列出|搜[寻尋索]|[查搜找]一下|[查搜找]|[几幾][張张種种份]|[几幾]克|的|教えて|を探す|を検索|何枚|を見せて|一覧|\b(?:can you|please|give me|find|list|show me|search|latest|recent|how many|how much|what is|does|weigh|the|are|for|on|of|with|all)\b|[?!？。！,，]/giu,' ').trim();
 const winners=/(?:冠军|冠軍|優勝|\b(?:winners?|champions?)\b)/iu.test(word)&&intent==='deck';
 if(winners)word=word.replace(/冠军|冠軍|優勝|\b(?:winners?|champions?)\b/giu,' ');
 if(game==='beyblade'&&intent==='card')intent='parts';
 return {game,intent,word:word.trim(),winners};
}
function matcher(word){
 const q=norm(word),keys=v=>MetaSearch.queryVariants(v).slice(0,80);
 const forms=keys(word),words=word.split(/\s+/).map(keys).filter(a=>a.length);
 return (body,head='',code='')=>{
  if(!q)return 1;
  if(q===norm(code))return 30;
  if(forms.includes(norm(head)))return 20;
  const str=norm(body);
  if(forms.some(k=>str.includes(k)))return 12;
  return words.length>1&&words.every(group=>group.some(k=>str.includes(k)))?6:0;
 };
}
function loadGame(game){
 if(cache.has(game))return cache.get(game);
 if(game==='beyblade'){
  importScripts('beyblade-data.js?v=2026121112');
  const d=BEYX_DATA,arr=[];
  for(const [kind,rows] of [['Blade',d.blades],['Ratchet',d.ratchets],['Bit',d.bits]])for(const p of rows){
   const facets={part:[kind]};
   for(const k of ['type','spin','shape','height','contacts','gear','shaft'])if(p[k]!=null&&p[k]!=='')facets[k]=[String(p[k])];
   if(Number(p.weight)>0)facets.weight=[p.weight<5?'lt5':p.weight<10?'5–<10':p.weight<20?'10–<20':p.weight<30?'20–<30':p.weight<35?'30–<35':'35+'];
   arr.push({game,kind:'parts',title:p.name,code:p.code,image:p.image,weight:p.weight,facets,
    detail:[kind,p.type,p.spin,p.shape,p.weight? p.weight+' g':''].filter(Boolean).join(' · '),
    href:'beyblade-parts.html',source:'BeybladeHub',url:d.sources.find(x=>x.name==='BeybladeHub')?.url});
  }
  for(const p of d.meta)arr.push({game,kind:'deck',title:[p.blade,p.assist,p.ratchet,p.bit].filter(Boolean).join(' · '),detail:[p.cat,d.summary.start+' – '+d.summary.end].join(' · '),app:p.app,wins:p.wins,source:'BBX Vault',url:d.sources[0].url,href:'beyblade-configs.html'});
  cache.set(game,arr);return arr;
 }
 const rows=indexGame(game);
 const byId=new Map();
 if(game==='ptcg'){
  for(const c of PTCG_OFFICIAL_DETAILS.cards)byId.set(c.id,c);
  for(const group of PTCG_LANGUAGE_LINKS.records)for(const c of Object.values(group.prints||{}).flat())byId.set(c.id,c);
 }
 if(game==='marvel')for(const c of MARVEL_DATA.cards)byId.set(c.id,c);
 if(game==='opcg')for(const c of OPCG_CARDS)byId.set(c.code,c);
 if(game==='gcg')for(const c of GCG_DATA.cards)byId.set(c.code,c);
 if(game==='riftbound')for(const c of RIFTBOUND_CARDS)byId.set(c.id,c);
 if(game==='unionarena'){
  for(const c of UNION_ARENA_CATALOG.cards)byId.set(c.number,c);
  for(const [number,name,path,series,set,colors,types,rarities] of UNION_ARENA_CATALOG_JP.cards)
   byId.set(number,{name,set,colors,types,rarities,series:UNION_ARENA_CATALOG_JP.titles[series]});
 }
 const index={rows,byId};cache.set(game,index);return index;
}
async function withEffects(game){
 const data=loadGame(game);
 if(game!=='beyblade'&&game!=='unionarena'&&typeof attachDeckEffects==='function'){
  data.effectsReady??=attachDeckEffects(game,data.rows).catch(()=>{});
  await data.effectsReady;
 }
 return data;
}
function cardInfo(game,row,lang){
 const {byId}=cache.get(game),c=byId.get(row.id)||byId.get(row.family)||{};
 const text=[typeof c.effect==='string'?c.effect:'',c.trigger,...(c.attacks||[]).map(x=>[x.name,x.effect,x.damage].filter(Boolean).join(' '))].filter(Boolean).join('\n');
 const tuple=c.l?.[lang],zh=lang.startsWith('zh'),key=lang;
 let title=c.names?.[key]||tuple?.[0]||(lang==='ja'&&c.name_ja)||(game==='riftbound'&&c.name)||(zh&&row.translation?.[lang==='zh'?0:1])||(zh&&row.translation?.[0])||row.name;
 const refs=(row.references||[]).map(([tag,value])=>[tag,self.MetaLabCardText.names[tag]||tag,value]);
 const prefer=lang==='zh-cn'?['zh-Hans','zh-Hans*','zh-Hant']:lang==='zh'?['zh-Hant','zh-Hans','zh-Hans*']:[lang];
 const priority=x=>prefer.includes(x[0])?prefer.indexOf(x[0]):10;
 refs.sort((a,b)=>priority(a)-priority(b));
 const effect=refs[0]?.[2]||c.effects?.[key]||tuple?.[3]||(lang==='ja'&&c.effect_ja)||c.effects?.en||c.text||text;
 const bp=game==='marvel'&&c.series==='BP02';
 const f=row.facets||{},rarity=f.rarity?.join('/')||c.rarity;
 const subtitle=[row.set,rarity,typeLabel(row.type,lang),f.color?.join('/')||c.color];
 if(f.cost?.length)subtitle.push(['费用','費用','Cost','コスト'][{'zh-cn':0,zh:1,en:2,ja:3}[lang]]+' '+f.cost[0]);
 if(f.level?.length)subtitle.push('Lv '+f.level[0]);
 if(f.hp?.length)subtitle.push('HP '+f.hp[0]);
 if(f.counter?.length)subtitle.push('Counter '+f.counter[0]);
 if(f.power?.length)subtitle.push('P '+f.power[0]);
 if(row.alt)subtitle.push(['异图','異圖','Alt art','パラレル'][{'zh-cn':0,zh:1,en:2,ja:3}[lang]]);
 if(f.language?.length)subtitle.push(f.language[0].toUpperCase());
 return {game,kind:'card',title,code:row.code,image:row.localized?.[lang]?.image||row.image,
  detail:subtitle.filter(Boolean).join(' · '),
  references:refs,effect:String(effect||''),date:c.verifiedOn||c.checked||'',dateKind:'check',source:bp?'MARVEL HERO RUSH':'',url:c.sourceUrl||c.source,
  href:game+'-cards.html'+(bp?'?set=BP02':''),ua:game==='unionarena'?row.family:null,zhKey:game==='unionarena'?self.UA_ZH?.bridge?.[row.family]:null};
}
async function getFeed(){
 if(!feed){const r=await fetch('activity-feed.json',{cache:'no-cache'});if(!r.ok)throw Error();feed=await r.json()}
 return feed;
}
function feedRows(data,game,score,plan){
 const all=[];
 let extra;
 if(game==='gcg'&&plan.intent==='deck'&&plan.word){
  loadGame('gcg');
  if(!GCG_DATA.autoIngestion)importScripts('gcg-auto-events.js?v=2026121112');
  extra=new Map(GCG_DATA.tournaments.filter(e=>e.sourceUrl).map(e=>[e.sourceUrl,e.results]));
 }
 for(const d of data.items){
  if(game!=='all'&&d.game!==game)continue;
  let hit=score([d.title,d.originalTitle,d.format,d.region,d.summary,d.aliases,d.eventOn,d.publishedOn],d.title);
  if(extra?.has(d.sourceUrl)){
   const players=extra.get(d.sourceUrl).filter(r=>(!plan.winners||r.place===1)&&score([r.player,r.archetype,r.main.map(c=>c[0]),d.title,d.format,d.region]));
   if(players.length){
    all.push({game:d.game,kind:'deck',rank:hit||7,title:d.title,detail:players.slice(0,4).map(r=>r.player+' · '+(r.placementLabel||'#'+r.place)).join(' / '),source:d.sourceName,url:d.sourceUrl,href:d.internalUrl,dateKind:'event',date:d.eventOn,listCount:players.length});continue;
   }
  }
  if(!hit)continue;
  const type=d.type==='event'&&d.listCount?'deck':d.type;
  if(plan.winners&&(type!=='deck'||!d.eventOn||!/(?:優勝|冠军|冠軍|\b1st\b|#1\b|\bwinner\b)/iu.test([d.title,d.summary].join(' '))))continue;
  const dateKind=d.eventOn?'event':d.publishedOn?'publication':d.sourceUpdatedOn?'updated':'check';
  all.push({game:d.game,kind:type,rank:hit,title:d.title,detail:d.summary||d.originalTitle||'',source:d.sourceName,url:d.sourceUrl,href:d.internalUrl||d.game+'-news.html',dateKind,date:d.eventOn||d.publishedOn||d.sourceUpdatedOn||d.verifiedOn||'',listCount:d.listCount,example:d.sourceScope==='official-recommended'||d.usageEligible===false});
 }
 return all;
}
// Build one index per opened game, never on the main thread. Keyword searches
// for events and decklists remain independent of card-specific dimensions.
const facetIndex=new Map();
const fieldOrder={
 ptcg:'type set language rarity category element hp mark trait retreat art',
 gcg:'type color effectTag set rarity level cost ap hp location trait trigger art',
 opcg:'type color effectTag set rarity cost power counter attribute life trigger trait block art',
 unionarena:'type series color rarity language set energy ap bp trigger art',
 riftbound:'type set domain rarity energy might power timing subtype trait art',
 marvel:'type set color rarity level range power trait art',
 beyblade:'part type weight spin shape height contacts gear shaft'
};
function getFacetIndex(g){
 if(facetIndex.has(g))return facetIndex.get(g);
 const parts=g==='beyblade',data=loadGame(g);
 const fields=fieldOrder[g].split(' '),dictionary=new Map(fields.map(k=>[k,new Set()]));
 const rows=(parts?data.filter(r=>r.kind==='parts'):data.rows).map(row=>{
  const values={...row.facets};
  if(!parts){
   values.type=[row.type];
   if(row.set.trim())values.set=[row.set.trim()];
   values.art=[];
   if(row.alt)values.art.push('alt');
   if(row.versions>1)values.art.push('versions');
  }
  for(const key of fields)for(const v of values[key]||[])dictionary.get(key).add(v);
  return {row,values};
 });
 const order=new Intl.Collator('en',{numeric:true,sensitivity:'base'});
 const options={};
 for(const [key,set] of dictionary)if(set.size){
  const choices=[...set].sort(order.compare);
  if(key==='set')choices.reverse();
  if(key==='weight')choices.sort((a,b)=>(parseFloat(a)||0)-(parseFloat(b)||0));
  options[key]=choices;
 }
 const idx={parts,rows,options};facetIndex.set(g,idx);return idx;
}
let lastBrowse;
function resultBatch(offset){
 const {ranked,game,lang,parts}=lastBrowse;
 return ranked.slice(offset,offset+48).map(({row})=>parts?row:cardInfo(game,row,lang));
}
async function browseCatalog({seq,game,lang,query,filters={}}){
 await withEffects(game);
 const {parts,rows,options}=getFacetIndex(game),plan=understand(query,game);
 const match=plan.word?matcher(plan.word):null;
 const counts={},keys=Object.keys(options),active=keys.filter(k=>options[k].includes(filters[k]));
 for(const key of keys)counts[key]=new Map();
 const numbers=new Set(),distribution=new Map(),ranked=[];
 for(const {row,values} of rows){
  let missing=null,exclude=false;
  for(const key of active)if(!values[key]?.includes(filters[key])){
   if(missing){exclude=true;break}
   missing=key;
  }
  if(exclude)continue;
  const rank=!match?1:parts?match([row.title,row.code,row.detail],row.title,row.code):
   match([row.search,row.type,typeLabels[row.type],row.set,row.edition,...Object.values(row.facets||{})],row.name,row.code);
  if(!rank)continue;
  // Count alternatives for each drop-down ignoring only that field.
  for(const key of missing?[missing]:keys){
   const countsFor=counts[key];
   for(const v of values[key]||[])countsFor.set(v,(countsFor.get(v)||0)+1);
  }
  if(missing)continue;
  ranked.push({rank,row});
  if(!parts){
   numbers.add(String(row.code).replace(/_p\d+$/i,''));
   const label=typeLabel(row.type,lang);distribution.set(label,(distribution.get(label)||0)+1);
  }
 }
 ranked.sort((a,b)=>b.rank-a.rank);
 lastBrowse={game,lang,seq,parts,ranked};
 const facets={};
 for(const key of keys){
  facets[key]=options[key].map(v=>[v,counts[key].get(v)||0,key==='type'?typeLabel(v,lang):key==='effectTag'?self.MetaLabCardText.labels[v]?.[{'zh-cn':0,zh:1,en:2,ja:3}[lang]]||v:v]);
 }
 const focus=parts?'parts':'card';
 postMessage({seq,plan,facets,focus,failed:[],totals:{[focus]:ranked.length},pages:{[focus]:resultBatch(0)},
  distribution:[...distribution].sort((a,b)=>b[1]-a[1]).slice(0,4),unique:numbers.size});
}
async function search({query,game,lang,seq,browse,filters,offset}){
 if(offset>0&&lastBrowse?.seq===seq){
  postMessage({seq,offset,batch:resultBatch(offset)});return;
 }
 lastBrowse=null;
 if(browse&&games.includes(game))return browseCatalog({seq,game,lang,query,filters});
 const plan=understand(query,game),match=matcher(plan.word),gamesToLoad=games.filter(g=>plan.game==='all'||g===plan.game);
 const failed=[],pages={card:[],parts:[],deck:[],news:[]},stats={},numbers=new Set(),distribution=new Map();
 let activity;
 try{
  activity=await getFeed();
  for(const x of feedRows(activity,plan.game,match,plan)){
   const key=x.kind==='deck'?'deck':'news';
   if(plan.intent==='deck'&&key!=='deck')continue;
   if(['news','rules','product'].includes(plan.intent)&&key!=='news')continue;
   pages[key].push(x);
  }
 }catch{failed.push('feed')}
 const focus=['news','event','product','rules'].includes(plan.intent)?'news':plan.intent;
 const onlyFeed=focus==='news'||(focus==='deck'&&plan.game!=='beyblade');
 if(!onlyFeed||plan.game==='all'&&focus==='deck')for(const g of gamesToLoad){
  if(onlyFeed&&g!=='beyblade')continue;
  try{
   const data=await withEffects(g);
   if(g==='beyblade'){
    for(const p of data){
     const rank=match([p.title,p.code,p.detail],p.title,p.code);
     if(rank&&!plan.winners)pages[p.kind].push({...p,rank});
    }
   }else{
    let count=0;
    const bucket=[];
    for(const c of data.rows){
     const rank=match([c.search,c.type,typeLabels[c.type],c.set,c.edition],c.name,c.code);
     if(rank){
      count++;numbers.add(g+'|'+String(c.code).replace(/_p\d+$/i,''));bucket.push([rank,c]);
      const key=typeLabel(c.type,lang);distribution.set(key,(distribution.get(key)||0)+1);
     }
    }
    stats[g]=count;
    bucket.sort((a,b)=>b[0]-a[0]);
    for(const [rank,c] of bucket.slice(0,60))pages.card.push({...cardInfo(g,c,lang),rank});
   }
  }catch{failed.push(g)}
 }
 if(['rules','event','product'].includes(plan.intent)){
  pages.news=pages.news.filter(x=>x.kind===plan.intent);
  if(plan.intent==='event')pages.news.push(...pages.deck.filter(x=>x.listCount));
 }
 const totals={};for(const [key,arr] of Object.entries(pages)){
  totals[key]=key==='card'?Object.values(stats).reduce((a,b)=>a+b,0):arr.length;
  arr.sort((a,b)=>b.rank-a.rank||String(b.date||'').localeCompare(String(a.date||'')));
  pages[key]=arr.slice(0,60);
 }
 postMessage({seq,plan,failed,pages,totals,stats,focus,distribution:[...distribution].sort((a,b)=>b[1]-a[1]).slice(0,4),unique:numbers.size,builtOn:activity?.builtOn});
}
let queue=Promise.resolve();
self.onmessage=({data})=>{
 queue=queue.then(()=>search(data)).catch(()=>postMessage({seq:data.seq,error:true}));
};
