/* One short-lived worker for the current game. Reuse the exact same public
   tournament adapters and card catalogue as the site's results and builder. */
'use strict';
importScripts('battle-deck-catalog.js?v=2026122201','multilingual-search.js?v=2026111301');
(()=>{
 const sizes={ptcg:60,gcg:50,opcg:51,unionarena:50,marvel:50,riftbound:40};
 const rowsByKey=new Map();
 const text=x=>String(x??'').replace(/\s+/g,' ').trim();
 const region=x=>({JP:'Japan',HK:'Hong Kong',SG:'Singapore',PH:'Philippines',CN:'China',ID:'Indonesia',TW:'Taiwan',MY:'Malaysia',DE:'Germany',US:'USA'}[x]||text(x));
 function dateText(raw){
  const s=text(raw),us=s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  const parts=us?[us[3],us[1],us[2]]:s.split(/[.-]/);
  if(parts.length!==3||!parts.every(x=>/^\d+$/.test(x)))return s;
  return parts.map(x=>x.padStart(2,'0')).join('-');
 }
 function loadOPCG({add,byId}){
   importScripts('opcg-recent-data.js','opcg-photo-data.js','opcg-eb05-jp.js','opcg-eb05-increment.js','opcg-op18-jp.js','opcg-auto-decks.js');
   for(const [key,groups] of Object.entries(OPCG_DATA.meta)){
    for(const g of groups)for(const d of g.lists||[]){
     const leader=d.leader||g.leader;
     if(!Array.isArray(d.cards)||byId.get(leader)?.type!=='领袖')continue;
     add({name:d.name||g.name||byId.get(leader).name,player:d.player,event:[d.event,d.host].filter(Boolean).join(' · '),place:d.placement,date:d.date,
       region:d.region||d.country,format:d.format||key,source:d.sourceUrl,aliases:[d.country,d.color,g.name,g.aliases,d.searchAliases,d.archetype,byId.get(leader).search]},
       [[leader,1],...d.cards.map(x=>[x.code,x.qty])]);
    }
   }
 }
 function loadGCG({add,byId}){
  importScripts('gcg-jp-recent.js','gcg-event-increment.js','gcg-auto-events.js');
  for(const e of GCG_DATA.tournaments)for(const d of e.results||[]){
   const keys=[d.primary,...(d.secondary||[])].filter(Boolean),names=keys.map(k=>byId.get(k)?.name).filter(Boolean);
   const archetype=d.archetype||'';
   const name=[names.join(' / '),archetype].filter(Boolean).join(' · ')||d.primary;
   add({name,player:d.player,place:d.placementLabel||(d.place>0?'#'+d.place:''),event:e.name,region:d.region||e.region,format:e.format,date:e.date,
      source:d.listUrl||d.sourceUrl||e.sourceUrl,cover:d.primary,aliases:[e.setGroup,keys,archetype,...keys.map(k=>byId.get(k)?.search)]},d.main);
  }
 }
 function loadRift({add,byCode,byId}){
  // Official lists may explicitly reference an alternate printing. Its full
  // number is unambiguous even when the catalogue marks it as Showcase.
  for(const c of RIFTBOUND_CARDS){
   if(!byCode.has(c.code)){
    const print=byId.get(c.id);if(print)byCode.set(c.code,print);
   }
  }
  // Some event reports specify the English name and role without the printing.
  // Require an exact full-name and role match, with identical model inputs.
  const names=new Map(),norm=MetaSearch.normalize;
  for(const c of RIFTBOUND_CARDS){
   const k=norm([c.name,c.subtitle].filter(Boolean).join(' '));
   if(!names.has(k))names.set(k,[]);
   names.get(k).push(c);
  }
  function code(x){
   if(x.code)return x.code;
   const match=(names.get(norm(x.name))||[]).filter(c=>c.type?.toLowerCase()===(x.group==='champion'?'unit':x.group)&&byCode.has(c.code));
   if(new Set(match.map(c=>[c.type,c.energy,c.might,c.power].join('|'))).size!==1)return;
   return (match.find(c=>c.rarity!=='Showcase'&&!/[a-z*]\//.test(c.code))||match[0]).code;
  }
  for(const d of RIFTBOUND_DECKS){
   const main=d.entries.filter(x=>['champion','unit','spell','gear'].includes(x.group));
   add({name:d.legend,place:d.placement,player:d.player,event:d.event,date:d.date,region:d.region,format:d.format,
    source:d.deckCheck||d.source,aliases:[d.domains,d.sourceLegend,main.map(x=>x.name)],basePrint:main.some(x=>!x.code)},main.map(x=>[code(x),x.count]));
  }
 }
 function loadMarvel({add}){
  for(const e of MARVEL_DATA.tournaments)for(const d of e.lists||[]){
   const source=d.sourceUrl||e.sourceUrl||(/^https:\/\//.test(e.source)?e.source:/MHR Deck Lab verified record/i.test(e.source)?'https://mhrdecklab.com/#tournaments':'');
   add({name:d.archetype,player:d.player,place:d.place,event:e.name,date:e.date,region:e.region,format:e.format,source,aliases:[d.sourceArchetype,e.location]},d.cards);
  }
 }
 async function load(game){
   if(!Object.hasOwn(sizes,game))throw Error();
   if(game==='ptcg')importScripts('decks-data.js');
   const all=indexGame(game),byId=new Map(all.map(r=>[r.id,r])),byCode=new Map();
   for(const r of all)if(!r.alt&&!byCode.has(r.code))byCode.set(r.code,r);
   const items=[],seen=new Set();
   function add(meta,pairs){
    if(!meta.name||!/^https:\/\//i.test(meta.source)||!Array.isArray(pairs)||!pairs.length||pairs.length>200)return false;
    const map=new Map();
    for(const [id,n] of pairs){
      const card=byId.get(id)||byCode.get(id);
      if(!card?.id||!card.name||!card.code||!card.image||!Number.isInteger(n)||n<1||n>sizes[game])return false;
      if(map.has(card.id))map.get(card.id).qty+=n;
      else map.set(card.id,{card,qty:n});
    }
    const rows=[...map.values()],count=rows.reduce((s,r)=>s+r.qty,0);
    if(count!==sizes[game])return false;
    if(game==='opcg'&&rows.reduce((s,r)=>s+(r.card.type==='领袖'?r.qty:0),0)!==1)return false;
    const item={key:String(items.length),count,basePrint:!!meta.basePrint};
    for(const k of ['name','player','place','event','format','source'])item[k]=text(meta[k]);
    item.region=region(meta.region);item.date=dateText(meta.date);
    const identity=JSON.stringify([item.event,item.date,item.player,item.place,item.source,rows.map(x=>x.card.id+'*'+x.qty).sort()]);
    if(seen.has(identity))return false;
    seen.add(identity);
    const cover=byId.get(meta.cover)||byCode.get(meta.cover)||rows[0].card;
    item.image=cover.image;item.coverId=cover.id;
    item.search=MetaSearch.normalize([item.name,item.player,item.place,item.event,item.date,item.region,item.format,meta.region,meta.aliases,
       rows.map(x=>[x.card.code,x.card.name])].join(' '));
    items.push(item);rowsByKey.set(item.key,{item,rows});return true;
   }
   const context={all,byId,byCode,add};
   if(game==='ptcg'){importScripts('lab-tournament-ptcg.js?v=2026122204');await self.loadTournamentPTCG(context)}
   else if(game==='unionarena'){importScripts('lab-tournament-ua.js?v=2026122204');await self.loadTournamentUA(context)}
   else ({gcg:loadGCG,opcg:loadOPCG,riftbound:loadRift,marvel:loadMarvel})[game](context);
   items.sort((a,b)=>a.date===b.date?0:a.date<b.date?1:-1);
   return items;
 }
 let started=false;
 self.onmessage=async({data})=>{
  try{
   if(!started&&data.game){
     started=true;
     const items=await load(data.game);if(!items.length)throw Error();
     self.postMessage({items});return;
   }
   const {item,rows}=rowsByKey.get(data.key);
   self.postMessage({selected:{...item,rows:rows.map(({card,qty})=>({id:card.id,name:card.name,code:card.code,image:card.image,type:card.type,edition:card.edition||'',qty}))}});
  }catch{self.postMessage({error:true})}
 };
})();
