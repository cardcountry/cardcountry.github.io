// Accept today's MYT packet, including a delayed overnight recovery. During the
// pre-08:00 catch-up only, the preceding day's 08:17 collection is also eligible.
// Cache identifies a previously installed packet. It never supplies files to publish.
import fs from 'node:fs'
import path from 'node:path'
import {createHash} from 'node:crypto'
import {execFileSync} from 'node:child_process'
import {pathToFileURL} from 'node:url'
import {GENERATED_OUTPUTS} from './output-schema.mjs'
import {catalogues} from './upgrade.mjs'
import {coverPath} from '../cover-delivery.mjs'
import {syncEdge} from './edge-release.mjs'
const origin='https://www.cardcountrymetalab.run.place/'
const sha=b=>createHash('sha256').update(b).digest('hex')
const rev=/^[a-f0-9]{40}$/
const state=(root,name)=>path.join(root,'.cache','metalab-auto',name+'.json')
const readJSON=file=>JSON.parse(fs.readFileSync(file,'utf8'))
const save=(file,value)=>{
 fs.writeFileSync(file+'.tmp',JSON.stringify(value)+'\n')
 fs.renameSync(file+'.tmp',file)
}
function requireCheck(ok,code){
 if(!ok)throw Object.assign(new Error(code),{daily:code})
}
export function checkFresh(at,now){
 const hour=3600000,day=24*hour
 const midnight=Math.floor((now+8*hour)/day)*day-8*hour
 const since=now-midnight<8*hour?midnight-16*hour:midnight
 requireCheck(Number.isFinite(at)&&at<=now+300000&&at>=since,'no_fresh_daily_snapshot')
}
export function requireDelivery(status,trial){
 if(!trial)requireCheck(status!==204&&status!==410,'daily_snapshot_missing')
}
export function registerPacket(root,body,candidate,current,apply,now){
 const at=Date.parse(candidate.result.checkedAt)
 checkFresh(at,now)
 const receipt=state(root,'daily-confirmation'),packet=sha(body)
 const old=fs.existsSync(receipt)?readJSON(receipt):null
 const same=old?.packet===packet&&old.checkedAt===at
 if(same && (old.confirmed || current!==candidate.base)){
  // A repeated delivery must still pass local and public byte checks.
  return 'repeat'
 }
 requireCheck(current===candidate.base,'snapshot_base_changed')
 requireCheck(same || !old || old.checkedAt<at,'snapshot_not_newer')
 apply()
 const result=readJSON(state(root,'refresh-result'))
 const extra=[...result.upgrade.versionsRepaired,...result.coverFiles.map(f=>f.path)]
 const files=[...GENERATED_OUTPUTS,...new Set(extra)].map(name=>[name,sha(fs.readFileSync(path.join(root,name)))])
 save(receipt,{packet,checkedAt:at,changed:result.changed,files})
 return 'installed'
}
export async function verifyDaily({root,commit,now=Date.now(),read=fetch,sync=syncEdge,wait=ms=>new Promise(r=>setTimeout(r,ms))}){
 requireCheck(rev.test(commit),'invalid_main_revision')
 requireCheck(!fs.existsSync(state(root,'pending-publication')),'publication_still_pending')
 const receipt=state(root,'daily-confirmation')
 const proof=readJSON(receipt)
 checkFresh(proof.checkedAt,now)
 requireCheck(Array.isArray(proof.files)&&proof.files.length<=35&&
  new Set(proof.files.map(f=>f[0])).size===proof.files.length&&
  GENERATED_OUTPUTS.every(name=>proof.files.some(f=>f[0]===name)),'incomplete_daily_receipt')
 for(const [name,hash] of proof.files){
  requireCheck(typeof name==='string'&&(GENERATED_OUTPUTS.includes(name)||catalogues.includes(name)||coverPath(name)),'unexpected_daily_path')
  requireCheck(sha(fs.readFileSync(path.join(root,name)))===hash,'local_data_drift')
 }
 const get=async (url,method)=>{
  for(let i=0;i<3;i++){
   const r=await read(url,{method,headers:{'Cache-Control':'no-cache'},redirect:'error',signal:AbortSignal.timeout(25000)}).catch(()=>null)
   if(r?.status===200)return r
   if(r&&r.status<500)requireCheck(false,'public_http_'+r.status)
   if(i<2)await wait((i+1)*3000)
  }
  requireCheck(false,'public_unavailable')
 }
 const matches=r=>r.headers.get('x-metalab-release')===commit&&r.headers.get('x-metalab-waf')==='static-1'
 const home=await get(origin,'HEAD')
 requireCheck(home.headers.get('x-metalab-waf')==='static-1','public_protection_missing')
 if(!matches(home)){
  // The sender independently requires current main and a successful Pages deployment.
  await sync(commit)
  requireCheck(matches(await get(origin,'HEAD')),'public_revision_stale')
 }
 for(const [name,hash] of proof.files){
  const r=await get(origin+name+'?autoVerify='+commit,'GET')
  requireCheck(matches(r),'public_revision_changed')
  requireCheck(sha(new Uint8Array(await r.arrayBuffer()))===hash,'public_data_mismatch')
 }
 const status=proof.confirmed?'rechecked':proof.changed?'published':'no_change'
 save(receipt,{...proof,confirmed:commit})
 return {status,checkedAt:new Date(proof.checkedAt).toISOString(),commit,files:proof.files.length}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 try{
  const git=(...args)=>execFileSync('git',args,{encoding:'utf8'}).trim()
  requireCheck(process.env.GITHUB_REPOSITORY==='cardcountry/cardcountry.github.io'&&process.env.GITHUB_REF==='refs/heads/main','wrong_context')
  requireCheck(!git('status','--porcelain','--untracked-files=no'),'uncommitted_daily_changes')
  const result=await verifyDaily({root:process.cwd(),commit:git('rev-parse','HEAD')})
  const line='Daily data verified '+JSON.stringify(result)
  console.log(line)
  if(process.env.GITHUB_STEP_SUMMARY)fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,line+'\n')
 }catch(e){console.error(e.daily||'daily_confirmation_failed');process.exitCode=1}
}
