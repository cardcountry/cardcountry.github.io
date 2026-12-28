import fs from 'node:fs'
import {day,collect} from './sources.mjs'
import {openBundle,pack,seal,keyBytes} from './bundle.mjs'

const key=keyBytes(process.env.METALAB_PACKAGE_KEY)
const prior=fs.existsSync('snapshot/market.enc')?openBundle(fs.readFileSync('snapshot/market.enc'),key):null
if(prior?.day===day){
 console.log('Already built for '+day)
}else{
 const data=await collect({enabled:()=>{},previous:k=>prior?.feeds[k],save:()=>{}})
 const bundle=pack(data,prior)
 const bytes=seal(bundle,key)
 if(openBundle(bytes,key).day!==day)throw Error('Package verification failed')
 fs.writeFileSync('snapshot/market.enc',bytes)
 console.log('Verified build',day,bytes.length,'bytes')
}
