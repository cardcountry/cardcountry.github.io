// GitHub-hosted runner only. No long-lived secret and no publication before Pages success.
import {createHash} from 'node:crypto'
import {pathToFileURL} from 'node:url'
const repo='cardcountry/cardcountry.github.io'
const target='https://cardcountry-metalab-aegis.sapphirepaste4.chatgpt.site/_meta/release'
const origin='https://www.cardcountrymetalab.run.place/'
const fail=code=>{throw Object.assign(new Error(code),{code})}
const wait=ms=>new Promise(r=>setTimeout(r,ms))
export async function syncEdge(commit,{env=process.env,read=fetch,pause=wait,attempts=36}={}){
 if(!/^[0-9a-f]{40}$/.test(commit)||env.GITHUB_REPOSITORY!==repo||env.GITHUB_REF!=='refs/heads/main'||
   !env.GITHUB_TOKEN||!env.ACTIONS_ID_TOKEN_REQUEST_TOKEN)fail('invalid_runner')
 const request=async(url,init={})=>read(url,{...init,redirect:'error',signal:AbortSignal.timeout(30000)})
 const api=async path=>{
  const r=await request('https://api.github.com/repos/'+repo+'/'+path,{headers:{
   Authorization:'Bearer '+env.GITHUB_TOKEN,Accept:'application/vnd.github+json'}})
  if(!r.ok)fail('release_api_'+r.status)
  return r.json()
 }
 async function current(){
  if((await api('git/ref/heads/main')).object.sha!==commit)fail('release_superseded')
 }
 await current()
 let deployment
 for(let i=0;i<attempts;i++){
  const [d]=await api('deployments?environment=github-pages&per_page=1')
  if(d?.sha===commit && d.ref==='main' && d.environment==='github-pages' && Number.isSafeInteger(d.id)){
   const [s]=await api('deployments/'+d.id+'/statuses?per_page=1')
   if(s?.state==='success'){deployment=d;break}
   if(['error','failure','inactive'].includes(s?.state))fail('release_not_successful')
  }
  if(i+1<attempts)await pause(12000)
 }
 if(!deployment)fail('release_unconfirmed')
 const tree=await api('git/trees/'+commit+'?recursive=1')
 if(tree.sha!==commit||tree.truncated!==false||!Array.isArray(tree.tree))fail('invalid_release_tree')
 const files=tree.tree.filter(x=>x.type==='blob').map(x=>[x.path,x.mode,x.sha,x.size])
 const body=JSON.stringify({commit,published:Date.parse(deployment.created_at),deployment:deployment.id,files})
 if(Buffer.byteLength(body)>1900000)fail('release_too_large')
 await current()
 const u=new URL(env.ACTIONS_ID_TOKEN_REQUEST_URL)
 if(u.protocol!=='https:'||!u.hostname.endsWith('.actions.githubusercontent.com'))fail('invalid_oidc_provider')
 u.searchParams.set('audience',target+'#'+createHash('sha256').update(body).digest('hex'))
 const identity=await request(u,{headers:{Authorization:'Bearer '+env.ACTIONS_ID_TOKEN_REQUEST_TOKEN}})
 if(!identity.ok)fail('identity_request_'+identity.status)
 const {value}=await identity.json()
 if(!value||typeof value!=='string'||/\s/.test(value))fail('missing_identity')
 // Send proof in the bounded body, never in a URL, log, artifact, or source file.
 for(let i=0;i<3;i++){
  const r=await request(target,{method:'POST',headers:{'Content-Type':'application/octet-stream'},body:value+'\n'+body}).catch(()=>null)
  if(r?.status===204&&r.headers.get('x-metalab-release')===commit)break
  if(i===2||r&&r.status<500)fail('edge_delivery_'+(r?.status||'network'))
  await pause(5000*(i+1))
 }
 for(let i=0;i<15;i++){
  const r=await request(origin,{method:'HEAD',headers:{'Cache-Control':'no-cache'}}).catch(()=>null)
  if(r?.status===200&&r.headers.get('x-metalab-release')===commit&&r.headers.get('x-metalab-waf')==='static-1'){
   console.log('Verified public gateway',commit,'Pages deployment',deployment.id)
   return
  }
  if(i<14)await pause(5000)
 }
 fail('edge_public_verification_failed')
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 try{await syncEdge(process.env.GITHUB_SHA)}
 catch(e){
  const code=/^[a-z0-9_]+$/.test(e.code||'')?e.code:'edge_release_failed'
  if(code==='release_superseded')console.log('Newer main revision is pending')
  else {console.error(code);process.exitCode=1}
 }
}
