import {prepareCovers} from '../cover-delivery.mjs';
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {GENERATED_OUTPUTS as generated} from './output-schema.mjs';
import {renderPtcgDelta,renderOpcgDelta,renderUaDelta,renderGcgDelta} from './render.mjs';
import {catalogues,versionRepair} from './upgrade.mjs';
const publicRepo='https://github.com/cardcountry/cardcountry.github.io.git';
const paths=generated.filter(f=>f.endsWith('.json'));
const digest=b=>createHash('sha256').update(b).digest('hex');
const git=(dir,...args)=>execFileSync('git',args,{cwd:dir,encoding:'utf8'}).trim();
function check(ok,msg){if(!ok)throw Error(msg)}
function read(dir,p,max=128*1024*1024){
  const file=path.join(dir,p);
  const stat=fs.lstatSync(file);
  check(stat.isFile() && stat.size>0 && stat.size<=max && fs.realpathSync(file)===file,'Unsafe input '+p);
  return fs.readFileSync(file);
}
function checkout(dir){
  check([publicRepo,publicRepo.slice(0,-4)].includes(git(dir,'remote','get-url','origin')),'Unexpected repository');
  check(git(dir,'branch','--show-current')==='main','Requires main');
  check(!git(dir,'status','--porcelain','--untracked-files=no'),'Dirty checkout');
  const tracked=git(dir,'ls-files','-s');
  check(!/^(120000|160000) /m.test(tracked),'Symlink or submodule not allowed');
  return git(dir,'rev-parse','HEAD');
}

const manifestName='candidate.json';
function validate(meta,base){
  const r=meta?.result;
  check(meta?.base===base&&/^[a-f0-9]{40}$/.test(base),'Public main changed during collection');
  check(r?.schemaVersion===1&&typeof r.changed==='boolean','Invalid result');
  check(Array.isArray(r.sources)&&r.sources.length>0&&r.sources.some(x=>['success','not_modified','not_due'].includes(x.status)),'No usable sources');
  check(r.upgrade?.checkedPages===8&&r.upgrade?.review?.length===0,'Incomplete maintenance checks');
  const repairs=r.upgrade?.versionsRepaired;
  check(Array.isArray(repairs)&&new Set(repairs).size===repairs.length&&repairs.every(p=>catalogues.includes(p)),'Unexpected HTML path');
  check(Array.isArray(r.expectedFiles)&&r.expectedFiles.length===generated.length&&
    generated.every(p=>r.expectedFiles.some(f=>f.path===p&&/^[a-f0-9]{64}$/.test(f.sha256))),'Unexpected output manifest');
  return r;
}

export function install(dir,inbox){
  const base=checkout(dir);
  const allowed=[manifestName,...paths.map(p=>path.basename(p))].sort();
  check(JSON.stringify(fs.readdirSync(inbox).sort())===JSON.stringify(allowed),'Unexpected candidate files');
  const packet=JSON.parse(read(inbox,manifestName,20*1024*1024));
  const result=validate(packet,base);
  const data={},out=new Map();
  for(const p of paths){
    const b=read(inbox,path.basename(p));
    data[p]=JSON.parse(b); out.set(p,b);
  }
  for(const [p,key] of [['auto-data/gcg-events.json','events'],['auto-data/ptcg-decks.json','decks'],['auto-data/opcg-decks.json','decks'],['auto-data/ua-official-decks.json','decks'],['data-pipeline/auto/approved.json','items'],['activity-feed.json','items']]){
    const rows=data[p]?.[key],prior=JSON.parse(read(dir,p))?.[key];
    check(Array.isArray(prior)&&Array.isArray(rows)&&rows.length>=prior.length,'Unexpected data loss '+p);
    if(key==='decks'){
      const current=new Set(rows.map(r=>digest(JSON.stringify(r))));
      check(prior.every(r=>current.has(digest(JSON.stringify(r)))),'Existing deck changed '+p);
    }
  }
  const oldDates=JSON.parse(read(dir,'data-pipeline/feed-first-collected.json')).firstCollectedOn;
  const newDates=data['data-pipeline/feed-first-collected.json'].firstCollectedOn;
  check(Object.keys(oldDates).every(k=>newDates[k]===oldDates[k]),'First collection dates changed');
  // Regenerate JS and HTML from trusted private renderers, never run candidate code.
  out.set('gcg-auto-events.js',renderGcgDelta(data['auto-data/gcg-events.json'].events));
  out.set('ptcg-auto-decks.js',renderPtcgDelta(data['auto-data/ptcg-decks.json'].decks,dir));
  out.set('opcg-auto-decks.js',renderOpcgDelta(data['auto-data/opcg-decks.json'].decks));
  out.set('ua-auto-decks.js',renderUaDelta(data['auto-data/ua-official-decks.json'].decks));
  for(const {path:p,sha256} of result.expectedFiles){
    check(out.has(p)&&digest(out.get(p))===sha256,'Regenerated output mismatch '+p);
  }
  const versions=JSON.parse(read(dir,'data-pipeline/asset-versions.json'));
  for(const p of catalogues){
    const before=read(dir,p).toString(),after=versionRepair(before,versions);
    check(result.upgrade.versionsRepaired.includes(p)===(before!==after),'Mismatched repairs');
    if(before!==after)out.set(p,after);
  }
  const changed=[...out].filter(([p,b])=>digest(read(dir,p))!==digest(b));
  check(result.changed===(changed.length>0),'Incorrect changed flag');
  const covers=prepareCovers(dir,packet.covers??[]);
  const coverFiles=Array.from(covers,([path,b])=>({path,sha256:digest(b)}));
  for(const [p,b] of [...changed,...covers])fs.writeFileSync(path.join(dir,p),b);
  console.log('Verified cover updates:',covers.size);
  const receipt=path.join(dir,'.cache/metalab-auto');
  fs.mkdirSync(receipt,{recursive:true});
  fs.writeFileSync(path.join(receipt,'refresh-result.json'),JSON.stringify({...result,base,coverFiles,changed:result.changed||covers.size>0}));
  console.log(JSON.stringify({base,changed:changed.map(([p])=>p),items:result.added,decks:result.newDecks,events:result.newEvents,failures:result.failures}));
}
