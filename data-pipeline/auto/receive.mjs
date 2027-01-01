import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {gunzipSync} from 'node:zlib';

const endpoint='https://card-country-event-registration.sapphirepaste4.chatgpt.site/api/lab-delivery';
const audience='cardcountry-metalab-data-v1';
const names=['candidate.json','approved.json','gcg-events.json','activity-feed.json','feed-first-collected.json','ptcg-decks.json','opcg-decks.json','ua-official-decks.json'];
const compressedLimit=24*1024*1024,rawLimit=256*1024*1024;
const test=process.env.DRY_RUN!=='false';
async function headers(){
  const url=new URL(process.env.ACTIONS_ID_TOKEN_REQUEST_URL);
  if(url.protocol!=='https:'||!process.env.ACTIONS_ID_TOKEN_REQUEST_TOKEN)throw Error('Missing Actions identity');
  url.searchParams.set('audience',audience);
  const response=await fetch(url,{headers:{Authorization:'Bearer '+process.env.ACTIONS_ID_TOKEN_REQUEST_TOKEN},redirect:'error',signal:AbortSignal.timeout(20000)});
  if(!response.ok)throw Error('Identity request failed '+response.status);
  const {value}=await response.json();
  if(typeof value!=='string'||value.split('.').length!==3)throw Error('Invalid identity response');
  return {Authorization:'Bearer '+value,'Content-Type':'application/octet-stream','Cache-Control':'no-store'};
}

import {execFileSync} from 'node:child_process';
import os from 'node:os';
import {install} from './install.mjs';
import {registerPacket,requireDelivery} from './daily-confirmation.mjs';

function status(outcome, ready=false){
  console.log('Data snapshot: '+outcome);
  if(process.env.GITHUB_OUTPUT)fs.appendFileSync(process.env.GITHUB_OUTPUT,'ready='+String(ready)+'\n');
  if(process.env.GITHUB_STEP_SUMMARY)fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,'### META LAB · '+outcome+'\n');
  return outcome;
}
async function readBody(response){
  if(Number(response.headers.get('content-length'))>compressedLimit)throw Error('Oversize response');
  const chunks=[];let n=0;
  for await(const chunk of response.body){
    if((n+=chunk.byteLength)>compressedLimit)throw Error('Oversize response');
    chunks.push(chunk);
  }
  return Buffer.concat(chunks,n);
}
export function decode(bytes,box){
  if(!bytes.length||bytes.length>compressedLimit)throw Error('Invalid packet size');
  const data=JSON.parse(gunzipSync(bytes,{maxOutputLength:rawLimit}));
  if(!data||JSON.stringify(Object.keys(data).sort())!==JSON.stringify([...names].sort()))throw Error('Invalid transfer');
  for(const name of names){
    const s=data[name];
    if(typeof s!=='string'||s.length%4!==0)throw Error('Invalid encoding');
    const b=Buffer.from(s,'base64');
    if(!b.length||b.toString('base64')!==s)throw Error('Non-canonical encoding');
    fs.writeFileSync(path.join(box,name),b,{flag:'wx'});
  }
  return JSON.parse(fs.readFileSync(path.join(box,'candidate.json'),'utf8'));
}
export function verifyPacket(root,body,{now=Date.now(),head,apply=install}={}){
  const tmp=fs.realpathSync(process.env.RUNNER_TEMP||os.tmpdir());
  const inbox=fs.mkdtempSync(path.join(tmp,'metalab-reviewed-'));
  try{
    const candidate=decode(body,inbox);
    const at=Date.parse(candidate?.result?.checkedAt);
    if(!Number.isFinite(at)||at>now+300000||!/^[a-f0-9]{40}$/.test(candidate?.base))throw Error('Invalid snapshot');
    if(test&&now-at>36*3600000)return status('Expired snapshot skipped');
    const current=head||execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim();
    if(!test){
      const kind=registerPacket(root,body,candidate,current,()=>apply(root,inbox),now);
      return kind==='repeat'?status('Already received, verifying public bytes again'):status('Verified for publication',true);
    }
    if(current!==candidate.base)return status('Site changed since collection, old snapshot skipped');
    apply(root,inbox);
    return status(test?'Test snapshot verified, publishing disabled':'Verified for publication',true);
  }finally{
    if(path.dirname(inbox)===tmp&&path.basename(inbox).startsWith('metalab-reviewed-'))fs.rmSync(inbox,{recursive:true,force:true});
  }
}
export async function receive(root){
  if(process.env.GITHUB_REPOSITORY!=='cardcountry/cardcountry.github.io'||process.env.GITHUB_REF!=='refs/heads/main'||(!test&&process.env.METALAB_IMPORT_ENABLED!=='1'))throw Error('Unexpected context');
  const response=await fetch(endpoint+(test?'?test=1':''),{headers:await headers(),redirect:'error',signal:AbortSignal.timeout(100000)});
  requireDelivery(response.status,test);
  if(response.status===204||response.status===410)return status('No current snapshot');
  if(response.status!==200)throw Error('Delivery service HTTP '+response.status);
  return verifyPacket(root,await readBody(response));
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  try{await receive(path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..'));}
  catch(e){
    if(e.daily)console.error('Daily import stopped: '+e.daily);
    else console.error(/^Delivery service HTTP \d+$/.test(e.message)?e.message:'Import stopped before publication. Verify identity, bytes, age and site compatibility.');
    process.exitCode=1;
  }
}
