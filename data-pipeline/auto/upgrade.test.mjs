import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {catalogues,inspectSite,versionRepair,verifyRepairs} from './upgrade.mjs';
import {publish,GENERATED} from './publish.mjs';

const site=fs.mkdtempSync(path.join(os.tmpdir(),'metalab-catalogues-'));
const stateDir=path.join(site,'.cache/metalab-auto');
const inspect=()=>inspectSite({site,stateDir,day:'2026-12-19'});
const write=(p,v)=>{
  const f=path.join(site,p);fs.mkdirSync(path.dirname(f),{recursive:true});
  fs.writeFileSync(f,typeof v==='string'?v:JSON.stringify(v)+'\n');
};
const read=p=>fs.readFileSync(path.join(site,p),'utf8');
const sha=p=>createHash('sha256').update(read(p)).digest('hex');
const registry={'card-atlas.js':'2026121901','card-atlas.css':'2026121901'};
const old='<script defer src="card-atlas.js?v=2026100100"></script><link href="card-atlas.css?v=2026121901">\n';
const current=old.replace('2026100100','2026121901');
const other='<script src="https://example.com/card-atlas.js?v=2026100100"></script><script src="card-atlas.js?x=foo"></script>';
assert.equal(versionRepair(old+other,registry),current+other);
assert.equal(versionRepair(old,{'card-atlas.js':'not-numeric'}),old);
for(const p of GENERATED)write(p,'{}');
for(const p of ['index.html',...catalogues])write(p,p===catalogues[0]?old:current);
for(const p of Object.keys(registry))write(p,'/* fixture */');
write('data-pipeline/asset-versions.json',registry);
const feed='activity-feed.json',log='data-pipeline/feed-first-collected.json';
const item={id:'ptcg-0000000000000001',firstCollectedOn:'2026-12-18',title:'手工资料',aliases:['Alias']};
const prior={schemaVersion:1,firstCollectedOn:{earlier:'2026-01-03'}};
write(log,prior);
for(const items of [[item,item],[{...item,firstCollectedOn:'2026-02-30'}],[{...item,firstCollectedOn:'2026-12-20'}]]){
  write(feed,{items});assert.throws(inspect,/review_required/);assert.equal(read(catalogues[0]),old);
}
write(feed,{items:[item]});
write(log,{schemaVersion:1,firstCollectedOn:{[item.id]:'2026-12-16'}});
assert.throws(inspect,/conflicting_date/);write(log,prior);
const original=sha(feed);
const git=args=>execFileSync('git',['-c','core.autocrlf=false','-c','user.name=Fixture','-c','user.email=test@example.org','-c','commit.gpgsign=false',...args],{cwd:site,encoding:'utf8'}).trimEnd();
git(['init','-q']);git(['add','--',...GENERATED,...catalogues,'index.html',...Object.keys(registry),'data-pipeline/asset-versions.json']);
git(['commit','-qm','local fixture']);const base=git(['rev-parse','HEAD']);
const report=inspect();
assert.equal(report.checkedPages,8);assert.equal(report.datesRestored,1);
assert.deepEqual(report.versionsRepaired,[catalogues[0]]);
assert.equal(read(catalogues[0]),current);assert.equal(original,sha(feed));
assert.deepEqual(JSON.parse(read(log)).firstCollectedOn,{...prior.firstCollectedOn,[item.id]:item.firstCollectedOn});
assert.equal(inspect().datesRestored,0);assert.deepEqual(inspect().versionsRepaired,[]);
const fromBase=p=>p===catalogues[0]?old:JSON.stringify(registry);
assert.throws(()=>verifyRepairs(site,['index.html'],fromBase),/invalid_repair_paths/);
write(catalogues[0],current+'changed');assert.throws(()=>verifyRepairs(site,report.versionsRepaired,fromBase),/unverified_page_repair/);
write(catalogues[0],current);
const env={GITHUB_TOKEN:'fixture-only',GITHUB_REPOSITORY:'example/demo',GITHUB_REF:'refs/heads/main'};
const expectedFiles=GENERATED.map(p=>({path:p,sha256:sha(p)}));
write('.cache/metalab-auto/refresh-result.json',{changed:true,expectedFiles,upgrade:report});
let pushes=0;
const gitImpl=args=>{
  if(args[0]==='remote')return 'https://github.com/example/demo';
  if(args.includes('ls-remote'))return git(['rev-parse','HEAD'])+'\trefs/heads/main';
  if(args.includes('push')){pushes++;return '';}
  return git(args);
};
const fetched=[];
const fetchImpl=async url=>{
  if(url.endsWith('/pages/builds/latest'))return Response.json({commit:git(['rev-parse','HEAD']),status:'built'});
  if(url.endsWith('/pages/builds'))return Response.json({});
  const p=new URL(url).pathname.slice(1);fetched.push(p);return new Response(read(p));
};
const run=()=>publish({site,env,gitImpl,fetchImpl,maxPolls:1});
const result=await run();
assert(result.published);assert.equal(result.files,GENERATED.length+1);assert(fetched.includes(catalogues[0]));
assert.equal(git(['diff','--name-only',base,'HEAD']),[log,catalogues[0]].sort().join('\n'));
write('.cache/metalab-auto/pending-publication.json',{commit:result.commit,expectedFiles:[...expectedFiles,{path:catalogues[0],sha256:sha(catalogues[0])}]});
write('.cache/metalab-auto/refresh-result.json',{changed:false,expectedFiles,upgrade:inspect()});
fetched.length=0;assert((await run()).resumed);assert(fetched.includes(catalogues[0]));assert.equal(pushes,1);
console.log(JSON.stringify({catalogueRepair:true,isolatedPublish:true,verifiedResume:true,realNetworkCalls:0}));
