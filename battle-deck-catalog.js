/* Build a searchable index off the UI thread from the same snapshots as the card pages. */
self.window = self;
const sources = {
  ptcg: ['ptcg-card-types','ptcg-official-details','ptcg-language-links','ptcg-auto-decks'],
  opcg: ['opcg-data','opcg-op18-cards','opcg-image-cache','opcg-op18-images','battle-deck-prints'],
  gcg: ['gcg-data','gcg-preview-increment','battle-deck-prints'],
  unionarena: ['unionarena-catalog','unionarena-catalog-jp'],
  riftbound: ['riftbound-data'],
  marvel: ['marvel-data']
};
const normalize = value => String(value || '').normalize('NFKC').toLowerCase().trim();
const types = {
  basic:'基础宝可梦',stage1:'一阶进化',stage2:'二阶进化',supporter:'支援者',item:'物品',tool:'宝可梦道具',stadium:'竞技场',energy:'能量',
  pokemon:'宝可梦',trainer:'训练家',character:'角色',leader:'领袖',stage:'场地',event:'事件',unit:'单位',base:'基地',pilot:'驾驶员',command:'指令',
  'キャラクター':'角色','イベント':'事件','フィールド':'场地','アクションポイント':'行动点',field:'场地',site:'场地','unit-token':'单位衍生物',impact:'Impact','action point':'行动点', battlefield:'战场',spell:'法术',gear:'装备',rune:'符文',legend:'传奇'
};
function pokemonType(c) {
  const known=PTCG_CARD_TYPES.byKey[c.name+'|'+c.set?.name+'|'+c.printedNo]?.kind;
  if(known)return known;
  const first=String(c.effect||'').split('\n')[0].trim();
  return ({'グッズ':'item','サポート':'supporter','ポケモンのどうぐ':'tool','スタジアム':'stadium','たね':'basic','1 進化':'stage1','2 進化':'stage2','Basic':'basic','Stage1':'stage1','Stage2':'stage2'})[first] || c.trainerType || c.stage || c.category;
}
// Keep values stable across locales and never treat a missing numeric value as zero.
const deckColors = {'红色':'Red','蓝色':'Blue','黄色':'Yellow','绿色':'Green','橙色':'Orange','紫色':'Purple','赤':'Red','青':'Blue','黄':'Yellow','紫':'Purple','緑':'Green'};
function deckFields(fields) {
  const facets={};
  for(const [key,raw] of Object.entries(fields)){
    if(raw==null)continue;
    const list=[];
    for(const v of Array.isArray(raw)?raw:[raw]){
      const val=String(v??'').trim();
      if(val&&val!=='-'&&val!=='?'&&!list.includes(val))list.push(val);
    }
    if(list.length)facets[key]=list;
  }
  return facets;
}
function deckPokemonFields(c){
  const effect=c.effect||'', isPokemon=c.category==='Pokemon';
  const symbols={'草':'Grass','超':'Psychic','竜':'Dragon','無':'Colorless','炎':'Fire','水':'Water','闘':'Fighting',dark:'Darkness',steel:'Metal',electric:'Lightning'};
  const element=symbols[effect.match(/タイプ\n\[([^\]]+)\]/)?.[1]];
  const retreat=effect.match(/にげる\n[^\n]*\n[^\n]*\n((?:\[無\])+|--)\s*$/)?.[1];
  const trait=[];
  if(isPokemon&&(/^ex$/i.test(c.suffix)||/ex$/i.test(c.name.trim())))trait.push('ex');
  if(isPokemon&&(c.abilities?.some(x=>x.type==='Ability')||/(?:^|\n)特性\n|\[特性\]/.test(effect)))trait.push('Ability');
  return deckFields({category:c.category,language:c.language,rarity:c.rarity,hp:c.hp??(isPokemon?effect.match(/(?:^|\s)HP\s*(\d+)/)?.[1]:null),
    element:c.types||element,mark:c.regulationMark,trait,retreat:c.retreat??(retreat?(retreat.match(/\[無\]/g)||[]).length:null)});
}
function deckUaFields(id,series,colors,rarities,language){
  const values=self.UA_DECK_FACETS?.[id.replace(/_p\d+$/i,'')]?.split('|')||[];
  const [energy,ap,bp,trigger]=values;
  return deckFields({language,color:colors?.map(v=>deckColors[v]||v),rarity:rarities,series,energy,ap,bp,trigger});
}
function indexGame(game) {
  importScripts(...sources[game].map(name => name + '.js'+(name==='marvel-data'?'?v=2026122101':name==='unionarena-catalog-jp'?'?v=2026122602':'')));
  const index = new Map();
  function add(id, name, code, image, aliases = [], meta = {}) {
    if (!id || !name || !image) return;
    const prev=index.get(id);
    const cnKey=game==='unionarena'?id.replace(/_p\d+$/i,''):null;
    const translation=cnKey&&self.UA_ZH?.labels[self.UA_ZH.bridge[cnKey]||cnKey];
    const rawType=meta.type || prev?.type || '未分类';
    const type=types[normalize(rawType)] || String(rawType);
    const facets=prev?{...prev.facets,...meta.facets}:meta.facets||{};
    index.set(id, {id,...(translation?{translation}:{}), name:name.trim(), code, image, type, facets, set:String(meta.set || prev?.set || ''),family:meta.family || id,edition:meta.edition || '',alt:Boolean(meta.alt), search:normalize([id,name,code,...aliases].join(' '))});
  }
  if (game === 'ptcg') {
    for (const c of PTCG_OFFICIAL_DETAILS.cards) add(c.id,c.name,c.code || c.id,c.image,[c.printedNo,c.set?.name],{type:pokemonType(c),set:c.set?.name,facets:deckPokemonFields(c)});
    for (const group of PTCG_LANGUAGE_LINKS.records) {
      const prints = Object.values(group.prints || {}).flat();
      const detailedTypes=new Set(prints.map(p=>{const k=pokemonType(p);return types[normalize(k)]||k;}).filter(t=>['物品','支援者','竞技场','宝可梦道具','基础宝可梦','一阶进化','二阶进化'].includes(t)));
      const sharedType=group.verified && detailedTypes.size===1 ? [...detailedTypes][0] : null;
      for (const c of prints) {
        const image = c.image?.startsWith('https://assets.tcgdex.net/') && !/\.(webp|png|jpg)$/i.test(c.image) ? c.image+'/high.webp' : c.image;
        add(c.id,c.name,c.code || c.id,image,prints.map(p=>p.name).concat(c.printedNo || ''),{family:group.verified?group.key:c.id,type:sharedType||pokemonType(c),set:c.set?.name,edition:[c.language,c.rarity].filter(Boolean).join(' · '),facets:deckPokemonFields(c)});
      }
    }
  } else if (game === 'opcg') {
    for (const c of OPCG_CARDS){
      const leader=c.category==='Leader';
      const facets=deckFields({color:c.color?.split('/'),rarity:c.rarity,cost:leader?null:c.category==='Event'&&c.cost==='-'?0:c.cost,life:leader?c.cost:null,
        counter:c.category==='Character'&&c.counter==='-'?0:c.counter,power:c.category==='Character'&&c.power==='-'?0:c.power,attribute:c.attribute?.split('/'),trait:c.traits?.split('/'),
        trigger:c.trigger||c.trigger_ja?'Trigger':null,block:c.block});
      add(c.code,c.name,c.code,OPCG_IMAGE_CACHE.cards[c.code]?.src || c.image,[c.name_ja,c.name_zh,c.traits,c.traits_ja],{type:c.category,set:c.code.split('-')[0],facets});
    }
  } else if (game === 'gcg') {
    for (const c of GCG_DATA.cards) {
      const facets=deckFields({color:c.colors,rarity:c.rarity,level:c.level,cost:c.cost,ap:['Base','Command'].includes(c.category)?null:c.ap,hp:c.category==='Command'?null:c.hp,trait:c.types,location:c.locations,trigger:c.burst?'Burst':null});
      add(c.code,c.name,c.code,/^https:\/\//.test(c.image)?c.image:'https://img.egmanevents.com/gundam/'+encodeURIComponent(c.image),[c.name_ja,c.types?.join(' '),c.link],{type:c.category,set:c.code.split('-')[0],facets});
    }
  } else if (game === 'unionarena') {
    try { importScripts('ua-zh/names.js?v=2026122602'); } catch { /* Base catalog remains usable offline. */ }
    try { importScripts('ua-deck-facets.js?v=2026122201'); } catch { /* Base catalog remains usable offline. */ }
    function aliasesFor(id){
      const n=id.replace(/_p\d+$/i,''), zh=self.UA_ZH, k=zh?.bridge[n]||n;
      return [...(zh?.labels[k]||[]),...(zh?.series[k.split('/').at(-1).split('-')[0]]||[])];
    }
    for (const c of UNION_ARENA_CATALOG.cards) add(c.number,c.name,c.number,c.image,[c.series,...aliasesFor(c.number)],{type:c.types?.[0],set:c.set,family:c.number.replace(/_p\d+$/i,''),alt:/_p\d+$/i.test(c.number),edition:c.number.match(/_p(\d+)$/i)?.[1],facets:deckUaFields(c.number,c.series,c.colors,c.rarities,'en')});
    for (const [id,name,path,series,set,colors,cardTypes,rarities] of UNION_ARENA_CATALOG_JP.cards) add(id,name,id,UNION_ARENA_CATALOG_JP.localImages?.[id] || new URL(path,'https://www.unionarena-tcg.com').href,[UNION_ARENA_CATALOG_JP.titles[series],...aliasesFor(id)],{set,type:cardTypes?.[0],family:id.replace(/_p\d+$/i,''),alt:/_p\d+$/i.test(id),edition:id.match(/_p(\d+)$/i)?.[1],facets:deckUaFields(id,UNION_ARENA_CATALOG_JP.titles[series],colors,rarities,'ja')});
  } else if (game === 'riftbound') {
    for (const c of RIFTBOUND_CARDS) {
      const facets=deckFields({domain:c.domains,rarity:c.rarity,energy:c.energy,might:c.might,power:c.power,trait:c.tags,subtype:c.super,timing:[...(c.text||'').matchAll(/\[(Reaction|Action)\]/g)].map(m=>m[1])});
      add(c.id,c.l?.['zh-cn']?.[0] || c.name,c.code,c.image,[c.name,c.subtitle,...Object.values(c.l||{}).map(v=>v[0]),c.tags?.join(' ')],{set:c.set?.[0],type:c.type==='Unit'&&c.super?.includes('Champion')?'英雄单位':c.type,family:JSON.stringify([c.name,c.subtitle,c.type,c.text,c.energy,c.might]),alt:c.rarity==='Showcase',edition:c.rarity,facets});
    }
  } else {
    /* BP02 · Doomsday */
    for (const c of MARVEL_DATA.cards) {
      const key=c.fallback?.['zh-cn'] || Object.values(c.fallback || {})[0];
      const facets=deckFields({color:deckColors[c.color]||c.color,rarity:c.rarity,level:c.level,range:c.range,power:c.power,trait:(c.traits?.en||c.traits?.['zh-cn'])?.split('/')});
      add(c.id,c.names['zh-cn'] || c.names.en,c.code,key?'marvel-cards/'+key+'.webp':c.images?.['zh-cn'],[...Object.values(c.names),...Object.values(c.traits||{}),c.rarity,...(c.series==='BP02'?['Doomsday','BP-02','BP 02',c.code.replace('-','')]:[])],{type:c.type,set:c.series,family:c.code+'|'+(c.names.en || c.names['zh-cn']).trim(),edition:c.rarity,facets});
    }
  }
  if(game==='marvel'){
    for(const c of MARVEL_DATA.cards){
      const row=index.get(c.id);if(!row||c.series!=='BP02')continue;
      row.localized={};
      for(const locale of ['zh-cn','zh','en']){
        const name=c.names?.[locale]?.trim(),key=c.fallback?.[locale];
        if(name&&key)row.localized[locale]={name,image:'marvel-cards/'+key+'.webp'};
      }
    }
  }
  for(const [code,version,image] of self.BATTLE_DECK_PRINTS?.[game] || []) {
    const base=index.get(code);
    if(base)index.set(code+'_p'+version,{...base,id:code+'_p'+version,image,edition:'异图 '+version,alt:true,search:base.search+' '+normalize(code+'_p'+version)});
  }
  const counts=new Map();
  for(const c of index.values()) counts.set(c.family,(counts.get(c.family)||0)+1);
  for(const c of index.values()) c.versions=counts.get(c.family);
  return [...index.values()];
}
function deckFacetMenu(cards){
  const fields={}, types=new Set(), sets=new Set();
  for(const c of cards) {
    types.add(c.type); if(c.set)sets.add(c.set);
    for(const key in c.facets){
      const values=fields[key]??=new Set();
      for(const v of c.facets[key])values.add(v);
    }
  }
  const sort=new Intl.Collator('en',{numeric:true}).compare;
  for(const key in fields)fields[key]=[...fields[key]].sort(sort);
  return {fields,hasAlt:cards.some(c=>c.alt),types:[...types].sort(),sets:[...sets].sort(sort)};
}
async function attachDeckEffects(game,rows){
  if(game==='unionarena')return;
  if(!self.MetaLabCardText)importScripts('effect-reference.js?v=2026122809');
  const ref=self.MetaLabCardText,entries=await ref.source(game);
  const original={opcg:self.OPCG_CARDS,gcg:self.GCG_DATA?.cards,ptcg:self.PTCG_OFFICIAL_DETAILS?.cards,marvel:self.MARVEL_DATA?.cards,riftbound:self.RIFTBOUND_CARDS}[game];
  const simple=game==='opcg'||game==='gcg';
  const byKey=new Map((original||[]).map(c=>[simple?c.code:c.id,c]));
  for(const row of rows){
    const c=byKey.get(simple?row.code:row.id);
    if(!c)continue;
    const references=ref.texts(game,c,entries),tags=ref.tags(game,c);
    const zh=game==='opcg'?entries[row.code]?.name:game==='gcg'?entries[row.code]?.zh?.name:'';
    if(tags.length)row.facets.effectTag=tags;
    if(references.length)row.references=references;
    row.search+=' '+normalize([zh,ref.simplify(zh),...references.map(pair=>pair[1]),...tags.flatMap(k=>ref.labels[k])].join(' '));
  }
}
let cards,deckMenu,ready;
self.onmessage = async ({data}) => {
  try {
    cards ??= indexGame(data.game);
    if(data.ids) {
      const wanted=new Set(data.ids);
      self.postMessage({metadata:cards.filter(c=>wanted.has(c.id)).map(c=>({id:c.id,type:c.type,edition:c.edition}))});
      return;
    }
    // Missing supplementary text must not disable the base index.
    await (ready??=attachDeckEffects(data.game,cards).catch(()=>{}));
    const terms = normalize(data.query).split(/\s+/).filter(Boolean);
    const filters=Object.entries(data.filters||{}).filter(([,v])=>v);
    const matches = cards.filter(c=>(!data.family || c.family===data.family) && (!data.type || c.type===data.type) && (!data.set || c.set===data.set) && (!data.art || (data.art==='alt'?c.alt:c.versions>1))
      && filters.every(([key,value])=>c.facets[key]?.includes(value)) && terms.every(term=>c.search.includes(term)||(/^[a-z]{1,5}\d{3,}$/i.test(term)&&normalize(c.code).replace(/[-/]/g,'')===term)));
    const locale=String(data.locale||'zh-Hans').toLowerCase();
    const lang=/^zh(?:$|-(?:hant|tw|hk|mo))/.test(locale)?'zh':locale.startsWith('zh')?'zh-cn':'en';
    const rows = matches.slice(0,data.limit).map(({search,localized,facets,...card})=>localized?.[lang]?{...card,...localized[lang]}:card);
    self.postMessage({seq:data.seq,rows,total:matches.length,facets:data.facets?(deckMenu??=deckFacetMenu(cards)):null});
  } catch { self.postMessage({seq:data.seq,error:true}); }
};
