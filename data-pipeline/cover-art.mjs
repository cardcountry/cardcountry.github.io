import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';

export const coverGuard='<script defer src="home-assets/cover-guard.js?v=2026122502"></script>';

// Resolve verified artwork while building. The original game art remains a local fallback.
export function makeCovers(site, games, catalog=JSON.parse(fs.readFileSync(path.join(site,'home-assets/covers.json'),'utf8')), readAsset=p=>fs.readFileSync(path.join(site,p))) {
 const byDefault=new Map();
 const today=new Date(Date.now()+8*3600000).toISOString().slice(0,10);
 for(const [key,data] of Object.entries(catalog)){
  const date=data.releaseDate||data.availableBy;
  if(!Object.hasOwn(games,key)||!date||!/^\d{4}-\d{2}-\d{2}$/.test(date)||date>today||
    !/^home-assets\/covers\/[a-z0-9-]+\.(jpg|webp|png)$/.test(data.asset)||!data.asset.startsWith('home-assets/covers/'+key+'-')||
    !data.code||!data.name||!data.locale||!data.productUrl?.startsWith('https://'))throw Error('Invalid cover: '+key);
  const buf=readAsset(data.asset);
  if(createHash('sha256').update(buf).digest('hex')!==data.sha256)throw Error('Damaged cover: '+key);
  byDefault.set(games[key].art,data);
 }
 const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
 return function withCovers(html){
  let count=0;
  const result=html.replace(/(<span class="home-(game|card)-art"><img|<img class="ml-overview-art") src="([^"]+)"/g,(match,tag,type,original)=>{
   const item=byDefault.get(original);if(!item)return match;
   count++;
   let style='';
   if(item.circle){
    style='object-fit:cover;object-position:center;clip-path:circle(28% at 50% 50%);transform-origin:center;transform:scale(1.49)';
    if(!type)style+=';width:auto;aspect-ratio:1;justify-self:center';
   }else if(type==='game'){
    const [x,y,zoom]=item.crop||[50,20,1.32];
    if(![x,y,zoom].every(Number.isFinite)||x<0||x>100||y<0||y>100||zoom<1||zoom>2.25)throw Error('Invalid thumbnail crop');
    style='object-position:'+x+'% '+y+'%;transform-origin:'+x+'% '+y+'%;transform:scale('+zoom+')';
   }
   return tag+' src="'+item.asset+'" data-cover-fallback="'+esc(original)+'" title="'+esc(item.name+' · '+item.code)+'"'+(style?' style="'+style+'"':'');
  });
  return count&&!result.includes(coverGuard)?result.replace('</head>',coverGuard+'</head>'):result;
 };
}
