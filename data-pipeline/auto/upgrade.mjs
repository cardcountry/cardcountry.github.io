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
const registryFile = 'data-pipeline/asset-versions.json';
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
