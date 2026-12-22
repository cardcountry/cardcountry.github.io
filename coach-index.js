'use strict';
const visualOnly=new URL(self.location.href).searchParams.has('fan');
if(!visualOnly)importScripts('battle-deck-catalog.js?v=2026122201','multilingual-search.js?v=2026111301');
(()=>{
 const norm=self.MetaSearch?.normalize;
 let deck;
 const printedMoves=new Map();
 function load(game){
  if(!['ptcg','opcg','gcg','unionarena','marvel','riftbound'].includes(game))throw Error();
  const rows=indexGame(game);
  const aliases=new Map();
  if(game==='ptcg')for(const f of PTCG_LANGUAGE_LINKS.records){
   const prints=Object.values(f.prints||{}).flat();
   const shared=f.verified&&prints.find(p=>p.attacks?.length);
   for(const p of prints){
    const attacks=p.attacks?.length?p.attacks:shared?.attacks;
    if(attacks?.length)printedMoves.set(p.id,attacks.filter(a=>a.name&&a.damage!=null&&/^\d+$/.test(String(a.damage))).map(a=>({name:a.name,damage:+a.damage,cost:a.cost||[]})));
   }
  }
  if(game==='opcg')for(const c of OPCG_CARDS)aliases.set(c.code,[c.name_ja,c.name_zh]);
  if(game==='gcg')for(const c of GCG_DATA.cards)aliases.set(c.code,[c.name_ja]);
  if(game==='riftbound')for(const c of RIFTBOUND_CARDS)aliases.set(c.id,[c.name,...Object.values(c.l||{}).map(v=>v[0])]);
  if(game==='marvel')for(const c of MARVEL_DATA.cards)aliases.set(c.id,Object.values(c.names));
  const seen=new Set();
  return rows.filter(x=>{
   const key=x.family+'|'+x.code+'|'+x.name;
   if(x.alt||seen.has(key))return false;seen.add(key);return true;
  }).map(c=>({card:c,code:norm(c.code),name:norm(c.name),hay:norm(c.search),aliases:(aliases.get(c.id)||[]).map(norm).filter(a=>a.length>1)}));
 }
 let library;
 const output=c=>({id:c.id,name:c.name,code:c.code,type:c.type,qty:1,stats:c.facets,moves:printedMoves.get(c.id)});
 async function prepare(){
  const files=Promise.all([fetch('coach-gcg.bin?v=2026122206'),fetch('coach-gcg-rows.json?v=2026122207')]);
  importScripts('coach-vision.js?v=2026122207');
  const [ref,text]=await files;
  if(!ref.ok||!text.ok)throw Error('Index unavailable');
  const [buf,rows]=await Promise.all([ref.arrayBuffer(),text.json()]);
  return {index:FanVision.load(buf),rows};
 }
 if(visualOnly)library=prepare().catch(()=>null);
 async function visualize(frame){
  const {index,rows}=await (library??=prepare());
  return FanVision.identify(FanVision.prepare(frame),index).filter(hit=>rows[hit.code]).map(hit=>{
   const [name,zh,ja,type,level,cost,ap,hp]=rows[hit.code];
   const stats={};for(const [key,v] of Object.entries({level,cost,ap,hp}))if(v!=null)stats[key]=[v];
   return {...hit,card:{id:hit.code,code:hit.code,name,type,qty:1,stats},ja,zh};
  });
 }
 self.onmessage=async({data:{game,q,seq,auto,frame}})=>{
  try{
   if(frame&&game==='gcg')return postMessage({seq,hits:await visualize(frame)});
   deck??=load(game);
   const word=norm(q),candidates=[],queries=auto?[]:MetaSearch.queryVariants(q);
   if(!word)return postMessage({seq,rows:[]});
   const lines=auto?String(q).split('\n').map(norm).filter(Boolean):[];
   for(const {card:c,code,name,hay,aliases} of deck){
    let rank=0;
    if(auto){
     if(code.length>=5&&word.includes(code))rank=1000;
     else if(name.length>=3&&word.includes(name))rank=400+name.length;
     else if(name.length>=2&&lines.includes(name))rank=300;
     else if(aliases.some(a=>a.length>=3?word.includes(a):lines.includes(a)))rank=280;
    }else if(code===word||name===word)rank=1000;
    else if(name.startsWith(word)||code.startsWith(word))rank=600;
    else if(queries.some(v=>v&&hay.includes(v)))rank=100;
    if(rank)candidates.push({c,rank});
   }
   candidates.sort((a,b)=>b.rank-a.rank);
   const rows=candidates.slice(0,24).map(({c})=>output(c));
   postMessage({seq,rows});
  }catch{postMessage({seq,error:true})}
 };
})();
