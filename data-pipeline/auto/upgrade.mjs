import fs from 'node:fs';
import path from 'node:path';

// Only local, already present, versioned requests may change on these seven pages.
// The publisher repeats this calculation against the tracked HTML and registry.
export const catalogues = Object.freeze([
  'ptcg-cards.html','gcg-cards.html','opcg-cards.html','unionarena-cards.html',
  'riftbound-cards.html','marvel-cards.html','beyblade-parts.html'
]);
const local = /(<(?:script|link)\b[^<>]*?\s(?:src|href)\s*=\s*)(["'])([a-z0-9_/-]+(?:\.[a-z0-9_-]+)*\.(?:js|css))(\?v=\d+)?\2/gi;
const numeric = /^\d{8,12}$/;
export function versionRepair(html, registry) {
  return html.replace(local,(full,prefix,q,key,suffix)=>{
    if(!suffix || key.startsWith('/') || !Object.hasOwn(registry,key)) return full;
    const version = String(registry[key]);
    if(!numeric.test(version) || version.length!==suffix.length-3) return full;
    return prefix+q+key+'?v='+version+q;
  });
}
const regular = f => fs.existsSync(f) && fs.lstatSync(f).isFile();
const validDate = s => typeof s==='string' && /^\d{4}-\d{2}-\d{2}$/.test(s)
  && Number.isFinite(Date.parse(s)) && new Date(s).toISOString().slice(0,10)===s;
const ledger = 'data-pipeline/feed-first-collected.json';
const registryFile = 'data-pipeline/asset-versions.json';
export function inspectSite({site,stateDir,day,summary}) {
  const full = p=>path.join(site,p), read=p=>fs.readFileSync(full(p),'utf8');
  const report={day,checkedPages:0,localRefs:0,items:0,datesRestored:0,versionsRepaired:[],review:[]};
  const fixes=new Map(), missing=new Map();
  const problem=(p,code)=>report.review.push({page:p,code});
  if(regular(full(registryFile))){
    const versions=JSON.parse(read(registryFile));
    for(const page of ['index.html',...catalogues]){
      if(!regular(full(page))){problem(page,'missing_page');continue;}
      report.checkedPages++;
      const html=read(page);
      const refs=[...html.matchAll(local)].map(m=>m[3]).filter(x=>!x.startsWith('/'));
      report.localRefs+=refs.length;
      if(!refs.length||refs.some(p=>!regular(full(p))))problem(page,'missing_asset');
      if(page.endsWith('-cards.html') && ['card-atlas.js','card-atlas.css'].some(file=>refs.filter(f=>f===file).length!==1))
        problem(page,'catalogue_controls');
      if(!catalogues.includes(page))continue;
      const repaired=versionRepair(html,versions);
      if(html!==repaired)fixes.set(page,repaired);
    }
  }else if(regular(full('index.html')))problem(registryFile,'missing_registry');
  if(regular(full(ledger))&&regular(full('activity-feed.json'))){
    const log=JSON.parse(read(ledger)), feed=JSON.parse(read('activity-feed.json'));
    if(!Array.isArray(feed.items)||!feed.items.length||!log.firstCollectedOn||Array.isArray(log.firstCollectedOn)
      ||typeof log.firstCollectedOn!=='object'||log.schemaVersion!==1) problem(ledger,'invalid_feed');
    else{
      const seen=new Set();
      report.items=feed.items.length;
      for(const item of feed.items){
        const {id,firstCollectedOn:date}=item;
        if(seen.has(id)){problem(ledger,'duplicate_id');break;}
        seen.add(id);
        if(!/^(ptcg|opcg|gcg|marvel|unionarena|riftbound|beyblade)-[a-f0-9]{16}$/.test(id))continue;
        if(!validDate(date)||date>day){problem(ledger,'invalid_date');break;}
        if(!Object.hasOwn(log.firstCollectedOn,id))missing.set(id,date);
        else if(log.firstCollectedOn[id]!==date){problem(ledger,'conflicting_date');break;}
      }
      if(missing.size){
        Object.assign(log.firstCollectedOn,Object.fromEntries(missing));
        log.firstCollectedOn=Object.fromEntries(Object.entries(log.firstCollectedOn).sort(([a],[b])=>a.localeCompare(b)));
        fixes.set(ledger,JSON.stringify(log,null,2)+'\n');
      }
    }
  }
  if(!report.review.length){
    for(const [name,data] of fixes){
      fs.writeFileSync(full(name),data);
      if(name===ledger)report.datesRestored=missing.size;
      else report.versionsRepaired.push(name);
    }
  }
  fs.mkdirSync(stateDir,{recursive:true});
  fs.writeFileSync(path.join(stateDir,'upgrade-state.json'),JSON.stringify(report,null,2)+'\n');
  if(summary)fs.appendFileSync(summary,[
    '### META LAB · Catalogue checks',
    'Checked '+report.checkedPages+' pages, '+report.localRefs+' local references and '+report.items+' feed records.',
    'Prepared fixes for '+report.versionsRepaired.length+' page(s) and '+report.datesRestored+' missing collection dates.',
    ...report.review.map(r=>'- '+r.page+' · '+r.code), ''
  ].join('\n')+'\n');
  if(report.review.length)throw Error('upgrade_review_required: '+report.review[0].code);
  return report;
}

// Do not trust filenames or replacement content supplied in a cached job result.
export function verifyRepairs(site,names,readTracked){
  if(!Array.isArray(names)||new Set(names).size!==names.length||names.some(p=>!catalogues.includes(p)))throw Error('invalid_repair_paths');
  if(!names.length)return [];
  const versions=JSON.parse(readTracked(registryFile));
  return names.map(page=>{
    const original=readTracked(page),expected=versionRepair(original,versions),file=path.join(site,page);
    if(expected===original||!regular(file)||fs.readFileSync(file,'utf8')!==expected)throw Error('unverified_page_repair');
    return page;
  });
}
