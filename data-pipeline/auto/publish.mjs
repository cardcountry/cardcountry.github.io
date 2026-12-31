import {verifyCoverFiles,coverPath} from '../cover-delivery.mjs';
import {catalogues,verifyRepairs} from './upgrade.mjs';
import fs from'node:fs';import path from'node:path';import crypto from'node:crypto';import{fileURLToPath,pathToFileURL}from'node:url';import{execFileSync}from'node:child_process';
import{GENERATED_OUTPUTS}from'./output-schema.mjs';
export const GENERATED=GENERATED_OUTPUTS;
const hash=b=>crypto.createHash('sha256').update(b).digest('hex'),failure=code=>Object.assign(Error(code),{code});
export function validateResult(result,site){if(typeof result?.changed!=='boolean'||!Array.isArray(result.expectedFiles))throw failure('invalid_refresh_result');if(!result.changed)return[];if(result.expectedFiles.length!==GENERATED.length||new Set(result.expectedFiles.map(x=>x.path)).size!==GENERATED.length)throw failure('unexpected_generated_paths');for(const f of result.expectedFiles){if(!GENERATED.includes(f.path)||!/^([a-f0-9]{64})$/.test(f.sha256))throw failure('unexpected_generated_paths');const p=path.join(site,f.path);if(!fs.existsSync(p)||hash(fs.readFileSync(p))!==f.sha256)throw failure('generated_hash_mismatch');}return result.expectedFiles;}
export async function publish({site,env=process.env,fetchImpl=fetch,gitImpl,pause=ms=>new Promise(r=>setTimeout(r,ms)),maxPolls=40,pollMs=15000}={}){
 const stateDir=path.join(site,'.cache/metalab-auto'),resultPath=path.join(stateDir,'refresh-result.json'),pendingPath=path.join(stateDir,'pending-publication.json');
 if(!fs.existsSync(resultPath))throw failure('refresh_result_missing');let result;try{result=JSON.parse(fs.readFileSync(resultPath,'utf8'));}catch{throw failure('invalid_refresh_result');}
 let expected=validateResult(result,site);const hasPending=fs.existsSync(pendingPath);
 if(!result.changed&&!hasPending)return{status:'no_change',published:false,files:0};
 let priorPages=[];
 if(hasPending){try{const pending=JSON.parse(fs.readFileSync(pendingPath,'utf8'));if(!/^[a-f0-9]{40}$/.test(pending.commit)||!Array.isArray(pending.expectedFiles))throw Error();priorPages=pending.expectedFiles.map(f=>f.path).filter(p=>catalogues.includes(p)||coverPath(p));}catch{throw failure('invalid_pending_publication');}}
 // Resume against the verified CURRENT checkout, never an old outbox commit.
 if(!result.changed){const current=result.expectedFiles.length?result.expectedFiles:GENERATED.map(p=>({path:p,sha256:hash(fs.readFileSync(path.join(site,p)))}));expected=validateResult({changed:true,expectedFiles:current},site);}
 const token=env.GITHUB_TOKEN,repository=env.GITHUB_REPOSITORY;if(!token)throw failure('github_token_unavailable');if(!/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(repository||''))throw failure('repository_unavailable');if(env.GITHUB_REF!=='refs/heads/main')throw failure('publication_requires_main');
 const childEnv={...env,GH_TOKEN:token},git=gitImpl||((args)=>{try{return execFileSync('git',args,{cwd:site,env:childEnv,encoding:'utf8',stdio:['ignore','pipe','pipe']}).trimEnd();}catch{throw failure('git_operation_failed');}}),authArgs=['-c','credential.helper=','-c','credential.helper=!gh auth git-credential'];
 const origin=git(['remote','get-url','origin']);if(!['https://github.com/'+repository,'https://github.com/'+repository+'.git'].includes(origin))throw failure('unexpected_git_origin');const base=git(['rev-parse','HEAD']);if(!/^[a-f0-9]{40}$/.test(base))throw failure('invalid_git_head');const remote=git([...authArgs,'ls-remote','origin','refs/heads/main']).split(/\s/)[0];if(remote!==base)throw failure('remote_head_changed');
 const readTracked=p=>execFileSync('git',['show','HEAD:'+p],{cwd:site,encoding:'utf8',maxBuffer:4*1024*1024});
 const repaired=verifyRepairs(site,result.upgrade?.versionsRepaired??[],readTracked);
 if(!result.changed && repaired.length)throw failure('unexpected_page_repair');
 const artwork=verifyCoverFiles(result.coverFiles??[],site);
 if(artwork.length&&!result.changed)throw failure('unexpected_cover_files');
 const allowed=[...GENERATED,...repaired,...artwork];
 const verifyPages=new Set([...priorPages.filter(p=>fs.existsSync(path.join(site,p))),...repaired,...artwork]);
 expected=[...expected,...Array.from(verifyPages,p=>({path:p,sha256:hash(fs.readFileSync(path.join(site,p)))}))];
 const modified=git(['status','--porcelain=v1','--untracked-files=all']).split('\n').filter(Boolean);for(const line of modified){const p=line.slice(3);if(!allowed.includes(p)&&!p.startsWith('.cache/metalab-auto/'))throw failure('unexpected_worktree_change');if(!result.changed&&GENERATED.includes(p))throw failure('pending_uncommitted_data');}
 let commit=base,newCommit=false;
 if(result.changed){git(['add','--',...allowed]);const staged=git(['diff','--cached','--name-only']).split('\n').filter(Boolean);if(staged.some(p=>!allowed.includes(p)))throw failure('unexpected_staged_path');for(const p of [...repaired,...artwork]){if(!staged.includes(p)||git(['ls-files','-s','--',p]).split(' ')[0]!=='100644'||git(['rev-parse',':'+p])!==git(['hash-object','--no-filters','--',p]))throw failure('staged_page_mismatch');}if(!staged.length&&!hasPending)return{status:'no_git_change',published:false,files:0};if(staged.length){git(['config','user.name','github-actions[bot]']);git(['config','user.email','41898282+github-actions[bot]@users.noreply.github.com']);git(['commit','--quiet','-m','Update verified META LAB data']);commit=git(['rev-parse','HEAD']);newCommit=true;}}
 // Persist before push: an interrupted push/build must be resumed by the next run.
 const outbox={commit,expectedFiles:expected};fs.writeFileSync(pendingPath+'.tmp',JSON.stringify(outbox,null,2)+'\n');fs.renameSync(pendingPath+'.tmp',pendingPath);
 if(newCommit){try{git([...authArgs,'push','origin','HEAD:refs/heads/main']);}catch{throw failure('push_rejected_no_rebase');}}
 const api='https://api.github.com/repos/'+repository,headers={Accept:'application/vnd.github+json',Authorization:'Bearer '+token,'X-GitHub-Api-Version':'2026-03-10'};
 async function request(suffix,method='GET'){let r;try{r=await fetchImpl(api+suffix,{method,headers,redirect:'error',signal:AbortSignal.timeout(20000)});}catch{throw failure('pages_api_network_failed');}if(!r.ok)throw failure('pages_api_http_'+r.status);return r.json();}
 await request('/pages/builds','POST');let built=false;for(let i=0;i<maxPolls;i++){const b=await request('/pages/builds/latest');if(b.commit===commit&&(b.status==='errored'||b.error?.message))throw failure('pages_build_failed');if(b.commit===commit&&b.status==='built'){built=true;break;}if(i<maxPolls-1)await pause(pollMs);}if(!built)throw failure('pages_build_not_confirmed');
 // GITHUB_TOKEN pushes do not start a second push workflow. Notify after the explicit build.
 if(env.GITHUB_ACTIONS==='true' && !gitImpl){const {syncEdge}=await import('./edge-release.mjs');await syncEdge(commit,{env,read:fetchImpl,pause});}
 let matched=false;for(let i=0;i<maxPolls;i++){let ok=true;for(const f of expected){try{const r=await fetchImpl('https://www.cardcountrymetalab.run.place/'+f.path+'?autoVerify='+commit,{headers:{'Cache-Control':'no-cache'},redirect:'error',signal:AbortSignal.timeout(20000)}),b=new Uint8Array(await r.arrayBuffer());if(!r.ok||hash(b)!==f.sha256)ok=false;}catch{ok=false;}}if(ok){matched=true;break;}if(i<maxPolls-1)await pause(pollMs);}if(!matched)throw failure('public_source_hash_not_confirmed');
 const proof={status:'published',published:true,resumed:!newCommit,commit,files:expected.length,added:Number(result.added)||0,newEvents:Number(result.newEvents)||0,newLists:Number(result.newLists)||0,newDecks:Number(result.newDecks)||0,deckGames:result.deckGames||{},verifiedAt:new Date().toISOString()};fs.writeFileSync(path.join(stateDir,'publication-result.json'),JSON.stringify(proof,null,2)+'\n');fs.unlinkSync(pendingPath);return proof;
}
if(process.argv[1]&&pathToFileURL(path.resolve(process.argv[1])).href===import.meta.url){const site=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..');try{const r=await publish({site});console.log(JSON.stringify({status:r.status,published:r.published,files:r.files,added:r.added||0,newEvents:r.newEvents||0,newLists:r.newLists||0,newDecks:r.newDecks||0,deckGames:r.deckGames||{}}));}catch(e){const category=typeof e.code==='string'&&/^[a-z0-9_]+$/.test(e.code)?e.code:'publication_failed';console.error(JSON.stringify({status:'failed',category}));process.exitCode=1;}}
