import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {makeCovers,coverGuard} from './cover-art.mjs';
const games=['ptcg','gcg','opcg','unionarena','riftbound','marvel','beyblade'];
const catalog='home-assets/covers.json', manifest='section-pages-manifest.json';
const hash=b=>createHash('sha256').update(b).digest('hex');
const date=r=>r.releaseDate||r.availableBy;
const day=s=>typeof s==='string'&&/^\d{4}-\d\d-\d\d$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s;
const check=(ok,error)=>{if(!ok)throw Error('cover_'+error)};
const json=value=>Buffer.from(JSON.stringify(value,null,2)+'\n');

const pattern=/src="(home-assets\/covers\/[a-z0-9.-]+)" data-cover-fallback="((?:home|bey)-assets\/[a-zA-Z0-9_.-]+)" title="[^"]*"(?: style="[^"]*")?/g;
export function coverPath(p){
 return p===catalog||p===manifest||p==='index.html'||games.some(g=>p===g+'.html'||new RegExp('^home-assets/covers/'+g+'-[a-f0-9]{16}\\.(jpg|png|webp)$').test(p));
}
export function verifyCoverFiles(rows,site){
 check(Array.isArray(rows)&&rows.length<=17&&new Set(rows.map(x=>x.path)).size===rows.length,'files');
 for(const r of rows){
  check(coverPath(r.path)&&/^[a-f0-9]{64}$/.test(r.sha256),'path');
  const target=path.join(site,r.path);
  check(fs.lstatSync(target).isFile()&&r.sha256===hash(fs.readFileSync(target)),'digest');
 }
 return rows.map(r=>r.path);
}
function metadata(g,row,b,today){
 const value={};
 for(const k of ['name','code','set','variant','locale','releaseDate','availableBy','availabilityUrl','productUrl','cardUrl','imageUrl','checkedOn','sha256']){
  const v=row[k];if(v==null)continue;
  check(typeof v==='string'&&v.trim().length&&v.length<=(k.endsWith('Url')?1600:220)&&!/[<>\u0000-\u001f\u007f]/.test(v),'text');
  if(k.endsWith('Url')){
   const u=new URL(v);
   check(u.protocol==='https:'&&!u.username&&!u.password&&!u.port,'url');
  }
  value[k]=v;
 }
 for(const k of ['name','code','set','locale','productUrl','cardUrl','imageUrl'])check(value[k],'missing');
 check(day(date(value))&&day(value.checkedOn)&&date(value)<=value.checkedOn&&value.checkedOn<=today,'date');
 check((value.releaseDate&&!value.availableBy)||(!value.releaseDate&&value.availabilityUrl),'evidence');
 if(row.crop!==undefined){
  const z=row.crop;
  check(Array.isArray(z)&&z.length===3&&z.every(Number.isFinite)&&z[0]>=0&&z[0]<=100&&z[1]>=0&&z[1]<=100&&z[2]>=1&&z[2]<=2.25,'crop');
  value.crop=z;
 }
 if(g==='beyblade'&&row.circle===true)value.circle=true;
 check(b.length>=8000&&b.length<=2000000&&hash(b)===value.sha256,'image');
 const type=b.subarray(0,8).toString('hex')==='89504e470d0a1a0a'&&b.subarray(-8).toString('hex')==='49454e44ae426082'?'png':
 b.toString('ascii',0,4)==='RIFF'&&b.toString('ascii',8,12)==='WEBP'&&b.readUInt32LE(4)+8===b.length?'webp':
 b[0]===255&&b[1]===216&&b[2]===255&&b.at(-2)===255&&b.at(-1)===217?'jpg':null;
 check(type,'format');
 value.asset='home-assets/covers/'+g+'-'+value.sha256.slice(0,16)+'.'+type;
 return value;
}
// Only checked image bytes and metadata cross the boundary. No paths or markup from the packet.
export function prepareCovers(site,offers,now=Date.now()){
 const updates=new Map();
 check(Array.isArray(offers)&&offers.length<=games.length,'count');
 if(!offers.length)return updates;
 const read=p=>fs.readFileSync(path.join(site,p)),old=JSON.parse(read(catalog)),next={...old},changed=new Set();
 const today=new Date(now+8*3600000).toISOString().slice(0,10);
 check(Object.keys(old).length===7&&games.every(k=>Object.hasOwn(old,k)),'catalog');
 for(const {game:g,record,bytes} of offers){
  check(games.includes(g)&&!changed.has(g)&&typeof bytes==='string'&&bytes.length<2700000,'candidate');
  const b=Buffer.from(bytes,'base64');check(b.toString('base64')===bytes,'base64');
  const row=metadata(g,record,b,today);
  check(date(row)>date(old[g])&&(old[g].code!==row.code||old[g].set!==row.set),'stale');
  check(!Object.values(next).some(other=>other.sha256===row.sha256),'duplicate');
  check(!fs.existsSync(path.join(site,row.asset)),'exists');
  changed.add(g);next[g]=row;updates.set(row.asset,b);
 }
 const pages=JSON.parse(read(manifest)),defaults={};
 const index=read('index.html').toString();
 for(const [,asset,art] of index.matchAll(pattern)){
  const g=games.find(k=>old[k].asset===asset);check(g&&(!defaults[g]||defaults[g].art===art),'binding');defaults[g]={art};
 }
 check(Object.keys(defaults).length===games.length,'defaults');
 const before=makeCovers(site,defaults),after=makeCovers(site,defaults,next,p=>updates.get(p)??read(p));
 for(const p of ['index.html',...Array.from(changed,g=>g+'.html')]){
  const html=p==='index.html'?index:read(p).toString();
  // Later styles may follow the guard. Preserve its exact position through the round trip.
  check(html.split('</head>',1)[0].includes(coverGuard)&&(html.match(/home-assets\/cover-guard\.js/g)||[]).length===1,'guard');
  const template=html.replace(pattern,'src="$2"');
  check(before(template)===html,'template_drift');
  const content=after(template);
  check(content!==html&&(content.match(/data-cover-fallback=/g)||[]).length===(p==='index.html'?10:1),'image_count');
  updates.set(p,Buffer.from(content));
  if(p!=='index.html'){
   const entry=pages.pages.find(row=>row.path===p&&row.view==='overview');
   check(entry,'manifest');entry.bytes=Buffer.byteLength(content);
  }
 }
 updates.set(catalog,json(next));
 const encoded=json(pages);if(!read(manifest).equals(encoded))updates.set(manifest,encoded);
 return updates;
}
