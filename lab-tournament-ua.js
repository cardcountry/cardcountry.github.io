/* Tournament results only. Bandai's recommended builds have their own collection. */
(()=>{
'use strict';
const types={Character:'角色',Site:'场地',Event:'事件','キャラクター':'角色','フィールド':'场地','イベント':'事件'};
const normalize=s=>String(s||'').normalize('NFKC').replace(/\p{Variation_Selector}/gu,'').trim().replace(/\s+/g,' ');
// Resolve set + printed number on the correct language catalog. The product
// directory identifies the set even when a parallel-art filename uses a
// different regional prefix (e.g. UA-EN/BT01/…UE08BT_BLC…). Use base art.
function printID(c,japan){
 const m=/^https:\/\/files\.bandai-tcg-plus\.com\/card_image\/UA-(JA|EN)\/(P|(?:BT|ST|NC|EXBT|PCBT)\d+)\/[^/]+$/.exec(c.image);
 if(!m||(m[1]==='JA')!==japan||!/^[A-Z0-9]+-\d+-\d+$/.test(c.number))return;
 const prefix=japan?'UA':'UE',product=m[2],n=product.slice(-2);
 let set;
 if(product==='P')set=prefix+'PR';
 else if(product==='EXBT'+n)set=(japan?'EX':'UEX')+n+'BT';
 else if(japan&&product==='PCBT'+n)set='PC'+n+'BT';
 else if(/^(BT|ST|NC)\d{2}$/.test(product))set=prefix+n+product.slice(0,2);
 if(set)return set+'/'+c.number;
}
self.loadTournamentUA=async({all,byId,add})=>{
 importScripts('unionarena-data.js?v=2026111301','unionarena-recipes.js?v=2026111301','unionarena-jp-decks.js?v=2026110702');
 const recipes=new Map(self.UNION_ARENA_RECIPES.map(r=>[r.deckCode,r]));
 const titles=new Map();
 for(const c of all){
  const key=c.id.split('/').at(-1).split('-')[0];
  if(!titles.has(key))titles.set(key,new Set(self.UA_ZH?.series?.[key]||[]));
  for(const title of c.facets?.series||[])titles.get(key).add(title);
 }
 for(const e of self.UNION_ARENA_DATA.eventDecks){
  const recipe=recipes.get(e.deckCode),jp=e.gameTitleId===9;
  if(!e.event||!e.place||!e.series||!e.deckCode||![9,12].includes(e.gameTitleId)||recipe?.gameTitleId!==e.gameTitleId||
     e.recipe!=='https://www.bandai-tcg-plus.com/deck_code_recipe/'+e.deckCode||
     e.source!=='https://www.unionarena-tcg.com/'+(jp?'jp':'na')+'/decks/top-placing/'||
     recipe.composition?.total!==50||e.composition?.total!==50||!Array.isArray(recipe.cards))continue;
  const counts=new Map(),aliases=new Set([e.deckCode,jp?'Japanese 日本 日文':'English 北美 英文']);
  let total=0;
  for(const c of recipe.cards){
   const id=printID(c,jp),card=byId.get(id);
   if(!card||!types[c.type]||card.type!==types[c.type]||normalize(c.name)!==normalize(card.name)||!Number.isInteger(c.copies)||c.copies<1){total=-1;break}
   counts.set(id,(counts.get(id)||0)+c.copies);
   total+=c.copies;
   for(const title of titles.get(c.number.split('-')[0])||[])aliases.add(title);
  }
  if(total!==50)continue;
  const colour=/^[A-Z]+$/.test(e.colour)?e.colour[0]+e.colour.slice(1).toLowerCase():e.colour;
  add({name:[colour,e.series].filter(Boolean).join(' · '),player:'',place:e.place,event:e.event,
   date:e.revealed,dateKind:'published',region:e.region||(jp?'Japan':'North America'),
   format:e.event.match(/\b[13]on[13]\b/i)?.[0]||'',source:e.recipe,aliases:[...aliases]},[...counts]);
 }
};
})();
