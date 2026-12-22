/* Only competitive lists with set/number or official Japanese print identity. */
(()=>{
 'use strict';
 const norm=v=>String(v).normalize('NFKC').replace(/\s+/g,'').toLowerCase();
 const labels={basic:'基础宝可梦',stage1:'一阶进化',stage2:'二阶进化',supporter:'支援者',item:'物品',tool:'宝可梦道具',stadium:'竞技场',energy:'能量'};
 self.loadTournamentPTCG=async({byId,byCode,add})=>{
  importScripts('ptcg-jp-recent.js','ptcg-jp-increment.js');
  function resolve(c,category,jp){
   let id,image,code;
   if(jp){
    const found=c.image?.match(/\/0*(\d+)_/);
    const card=c.officialCardId||found?.[1];
    if(!card||!/^\d+$/.test(card)||(found&&String(card)!==found[1]))return;
    id='JP-'+card;image=c.image;code=c.code||(c.set&&c.no?c.set+'-'+String(c.no).split('/')[0]:id);
   }else{
    const set=String(c.set||'').toUpperCase(),raw=String(c.no||'').toUpperCase();
    if(!/^[A-Z0-9]+$/.test(set)||!/^[A-Z0-9]+$/.test(raw))return;
    const no=/^\d+$/.test(raw)?raw.padStart(3,'0'):raw;
    id='LL-EN-'+set+'-'+raw;code=set+'-'+no;
    image='https://limitlesstcg.nyc3.cdn.digitaloceanspaces.com/tpci/'+set+'/'+set+'_'+no+'_R_EN_SM.png';
    const known=byId.get(id)||byCode.get(code)||byCode.get(set+'-'+raw);
    if(known&&norm(known.name)===norm(c.name)&&Object.values(labels).includes(known.type))return known.id;
   }
   const current=byId.get(id);
   if(current&&norm(current.name)!==norm(c.name))return;
   if(current&&Object.values(labels).includes(current.type))return current.id;
   const kind=c.kind||self.PTCG_CARD_TYPES.byKey[[c.name,c.set,c.no].join('|')]?.kind;
   const type=labels[kind]||(category==='Energy'?'能量':category==='Trainer'?'训练家':'宝可梦');
   if(!image||!c.name)return;
   byId.set(id,{id,code,name:c.name,image,type,edition:jp?'ja':'en'});return id;
  }
  for(const group of decklists)for(const d of group.lists||[]){
    if(d.competitive===false||!d.event||!d.categories?.length||!d.player&&!d.place)continue;
    const jp=d.region==='Japan',pairs=[];
    for(const g of d.categories)for(const c of g.cards)pairs.push([resolve(c,g.name,jp),c.qty]);
    if(pairs.some(([id])=>!id))continue;
    const names=[d.variant,group.name,...(d.searchAliases||[])].filter(Boolean).map(norm);
    const cover=pairs.find(([id])=>names.includes(norm(byId.get(id).name)))?.[0];
    add({name:group.name||d.variant,cover,player:d.player,place:d.sourceReportedPlacement||d.place,event:d.event,date:d.eventOn||d.date,region:d.region,
      format:d.format,source:d.listUrl||d.sourceUrl,aliases:[d.variant,d.searchAliases,group.aliases,d.language,d.division]},pairs);
  }
 };
})();
