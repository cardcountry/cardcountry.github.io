/* Build a searchable index off the UI thread from the same snapshots as the card pages. */
self.window = self;
const sources = {
  ptcg: ['ptcg-official-details','ptcg-language-links','ptcg-auto-decks'],
  opcg: ['opcg-data','opcg-op18-cards','opcg-image-cache','opcg-op18-images'],
  gcg: ['gcg-data','gcg-preview-increment'],
  unionarena: ['unionarena-catalog','unionarena-catalog-jp'],
  riftbound: ['riftbound-data'],
  marvel: ['marvel-data']
};
const normalize = value => String(value || '').normalize('NFKC').toLowerCase().trim();
function indexGame(game) {
  importScripts(...sources[game].map(name => name + '.js'));
  const index = new Map();
  function add(id, name, code, image, aliases = []) {
    if (!id || !name || !image) return;
    index.set(id, {id, name:name.trim(), code, image, search:normalize([id,name,code,...aliases].join(' '))});
  }
  if (game === 'ptcg') {
    for (const c of PTCG_OFFICIAL_DETAILS.cards) add(c.id,c.name,c.code || c.id,c.image,[c.printedNo,c.set?.name]);
    for (const group of PTCG_LANGUAGE_LINKS.records) {
      const prints = Object.values(group.prints || {}).flat();
      for (const c of prints) {
        const image = c.image?.startsWith('https://assets.tcgdex.net/') && !/\.(webp|png|jpg)$/i.test(c.image) ? c.image+'/high.webp' : c.image;
        add(c.id,c.name,c.code || c.id,image,prints.map(p=>p.name).concat(c.printedNo || ''));
      }
    }
  } else if (game === 'opcg') {
    for (const c of OPCG_CARDS) add(c.code,c.name,c.code,OPCG_IMAGE_CACHE.cards[c.code]?.src || c.image,[c.name_ja,c.name_zh]);
  } else if (game === 'gcg') {
    for (const c of GCG_DATA.cards) add(c.code,c.name,c.code,/^https:\/\//.test(c.image)?c.image:'https://img.egmanevents.com/gundam/'+encodeURIComponent(c.image),[c.name_ja]);
  } else if (game === 'unionarena') {
    for (const c of UNION_ARENA_CATALOG.cards) add(c.number,c.name,c.number,c.image,[c.series]);
    for (const [id,name,path,series] of UNION_ARENA_CATALOG_JP.cards) add(id,name,id,new URL(path,'https://www.unionarena-tcg.com').href,[UNION_ARENA_CATALOG_JP.titles[series]]);
  } else if (game === 'riftbound') {
    for (const c of RIFTBOUND_CARDS) add(c.id,c.l?.['zh-cn']?.[0] || c.name,c.code,c.image,[c.name,c.subtitle,...Object.values(c.l||{}).map(v=>v[0])]);
  } else {
    for (const c of MARVEL_DATA.cards) {
      const key=c.fallback?.['zh-cn'] || Object.values(c.fallback || {})[0];
      add(c.id,c.names['zh-cn'] || c.names.en,c.code,key?'marvel-cards/'+key+'.webp':c.images?.['zh-cn'],Object.values(c.names));
    }
  }
  return [...index.values()];
}
let cards;
self.onmessage = ({data}) => {
  try {
    cards ??= indexGame(data.game);
    const terms = normalize(data.query).split(/\s+/);
    const matches = cards.filter(c=>terms.every(term=>c.search.includes(term)));
    const rows = matches.slice(0,data.limit).map(({search,...card})=>card);
    self.postMessage({seq:data.seq,rows,total:matches.length});
  } catch { self.postMessage({seq:data.seq,error:true}); }
};
