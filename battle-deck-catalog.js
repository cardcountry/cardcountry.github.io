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
function indexGame(game) {
  importScripts(...sources[game].map(name => name + '.js'+(name==='marvel-data'?'?v=2026122101':name==='unionarena-catalog-jp'?'?v=2026121901':'')));
  const index = new Map();
  function add(id, name, code, image, aliases = [], meta = {}) {
    if (!id || !name || !image) return;
    const prev=index.get(id);
    const cnKey=game==='unionarena'?id.replace(/_p\d+$/i,''):null;
    const translation=cnKey&&self.UA_ZH?.labels[self.UA_ZH.bridge[cnKey]||cnKey];
    const rawType=meta.type || prev?.type || '未分类';
    const type=types[normalize(rawType)] || String(rawType);
    index.set(id, {id,...(translation?{translation}:{}), name:name.trim(), code, image, type, set:String(meta.set || prev?.set || ''),family:meta.family || id,edition:meta.edition || '',alt:Boolean(meta.alt), search:normalize([id,name,code,...aliases].join(' '))});
  }
  if (game === 'ptcg') {
    for (const c of PTCG_OFFICIAL_DETAILS.cards) add(c.id,c.name,c.code || c.id,c.image,[c.printedNo,c.set?.name],{type:pokemonType(c),set:c.set?.name});
    for (const group of PTCG_LANGUAGE_LINKS.records) {
      const prints = Object.values(group.prints || {}).flat();
      const detailedTypes=new Set(prints.map(p=>{const k=pokemonType(p);return types[normalize(k)]||k;}).filter(t=>['物品','支援者','竞技场','宝可梦道具','基础宝可梦','一阶进化','二阶进化'].includes(t)));
      const sharedType=group.verified && detailedTypes.size===1 ? [...detailedTypes][0] : null;
      for (const c of prints) {
        const image = c.image?.startsWith('https://assets.tcgdex.net/') && !/\.(webp|png|jpg)$/i.test(c.image) ? c.image+'/high.webp' : c.image;
        add(c.id,c.name,c.code || c.id,image,prints.map(p=>p.name).concat(c.printedNo || ''),{family:group.verified?group.key:c.id,type:sharedType||pokemonType(c),set:c.set?.name,edition:[c.language,c.rarity].filter(Boolean).join(' · ')});
      }
    }
  } else if (game === 'opcg') {
    for (const c of OPCG_CARDS) add(c.code,c.name,c.code,OPCG_IMAGE_CACHE.cards[c.code]?.src || c.image,[c.name_ja,c.name_zh],{type:c.category,set:c.code.split('-')[0]});
  } else if (game === 'gcg') {
    for (const c of GCG_DATA.cards) add(c.code,c.name,c.code,/^https:\/\//.test(c.image)?c.image:'https://img.egmanevents.com/gundam/'+encodeURIComponent(c.image),[c.name_ja],{type:c.category,set:c.code.split('-')[0]});
  } else if (game === 'unionarena') {
    try { importScripts('ua-zh/names.js?v=2026121901'); } catch { /* Base catalog remains usable offline. */ }
    function aliasesFor(id){
      const n=id.replace(/_p\d+$/i,''), zh=self.UA_ZH, k=zh?.bridge[n]||n;
      return [...(zh?.labels[k]||[]),...(zh?.series[k.split('/').at(-1).split('-')[0]]||[])];
    }
    for (const c of UNION_ARENA_CATALOG.cards) add(c.number,c.name,c.number,c.image,[c.series,...aliasesFor(c.number)],{type:c.types?.[0],set:c.set,family:c.number.replace(/_p\d+$/i,''),alt:/_p\d+$/i.test(c.number),edition:c.number.match(/_p(\d+)$/i)?.[1]});
    for (const [id,name,path,series,set,,cardTypes] of UNION_ARENA_CATALOG_JP.cards) add(id,name,id,UNION_ARENA_CATALOG_JP.localImages?.[id] || new URL(path,'https://www.unionarena-tcg.com').href,[UNION_ARENA_CATALOG_JP.titles[series],...aliasesFor(id)],{set,type:cardTypes?.[0],family:id.replace(/_p\d+$/i,''),alt:/_p\d+$/i.test(id),edition:id.match(/_p(\d+)$/i)?.[1]});
  } else if (game === 'riftbound') {
    for (const c of RIFTBOUND_CARDS) add(c.id,c.l?.['zh-cn']?.[0] || c.name,c.code,c.image,[c.name,c.subtitle,...Object.values(c.l||{}).map(v=>v[0])],{set:c.set?.[0],type:c.type==='Unit'&&c.super?.includes('Champion')?'英雄单位':c.type,family:JSON.stringify([c.name,c.subtitle,c.type,c.text,c.energy,c.might]),alt:c.rarity==='Showcase',edition:c.rarity});
  } else {
    /* BP02 · Doomsday */
    for (const c of MARVEL_DATA.cards) {
      const key=c.fallback?.['zh-cn'] || Object.values(c.fallback || {})[0];
      add(c.id,c.names['zh-cn'] || c.names.en,c.code,key?'marvel-cards/'+key+'.webp':c.images?.['zh-cn'],[...Object.values(c.names),c.rarity,...(c.series==='BP02'?['Doomsday','BP-02','BP 02',c.code.replace('-','')]:[])],{type:c.type,set:c.series,family:c.code+'|'+(c.names.en || c.names['zh-cn']).trim(),edition:c.rarity});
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
let cards;
self.onmessage = ({data}) => {
  try {
    cards ??= indexGame(data.game);
    if(data.ids) {
      const wanted=new Set(data.ids);
      self.postMessage({metadata:cards.filter(c=>wanted.has(c.id)).map(c=>({id:c.id,type:c.type,edition:c.edition}))});
      return;
    }
    const terms = normalize(data.query).split(/\s+/);
    const matches = cards.filter(c=>(!data.family || c.family===data.family) && (!data.type || c.type===data.type) && (!data.set || c.set===data.set) && (!data.art || (data.art==='alt'?c.alt:c.versions>1)) && terms.every(term=>c.search.includes(term)));
    const locale=String(data.locale||'zh-Hans').toLowerCase();
    const lang=/^zh(?:$|-(?:hant|tw|hk|mo))/.test(locale)?'zh':locale.startsWith('zh')?'zh-cn':'en';
    const rows = matches.slice(0,data.limit).map(({search,localized,...card})=>localized?.[lang]?{...card,...localized[lang]}:card);
    self.postMessage({seq:data.seq,rows,total:matches.length, facets:data.facets?{hasAlt:cards.some(c=>c.alt),types:[...new Set(cards.map(c=>c.type))].sort(),sets:[...new Set(cards.map(c=>c.set).filter(Boolean))].sort()}:null});
  } catch { self.postMessage({seq:data.seq,error:true}); }
};
