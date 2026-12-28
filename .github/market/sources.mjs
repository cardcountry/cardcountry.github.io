import {setTimeout as pause} from 'node:timers/promises'
export const day=new Date(Date.now()+28800000).toISOString().slice(0,10)
const fxURL='https://api.data.gov.my/data-catalogue/?id=exchangerates_daily_0900&filter=middle@rate_type&sort=-date&include=date,jpy,usd,rate_type&limit=7'
const sets='24956:m7 24721:m6a 24791:m6 24711:M5 24653:m4 24600:M3 24499:M2a 24459:M2 24399:m1L 24400:m1S 24349:SV11B 24350:SV11W 24310:SV10 24260:SV9a 24173:SV9 23909:SV8a 23777:SV8 23604:SV7a 23615:SV7 23603:SV6a 23614:SV6 23602:SV5a 23612:SV5K 23613:SV5M 23601:SV4a 23610:SV4K 23611:SV4M 23600:SV3a 23609:SV3 23599:SV2a 23608:SV2D 23607:SV2P 23598:SV1a 23605:SV1S 23606:SV1V 23645:S12a'
export const groups=sets.split(' ').map(v=>v.split(':'))
export async function collect({enabled,previous,save}){
 enabled()
 async function get(key,url,version=day){
 const prev=previous(key)
 if(prev){
 if(prev.version===version)return prev
 if(prev.version>version)throw Error('Older feed')
 }
 await pause(160)
 enabled()
 const response=await fetch(url,{headers:{'User-Agent':'MetaLabInventory/1.0'},redirect:'error',signal:AbortSignal.timeout(key.startsWith('all')?95000:25000)})
 if(!response.ok)throw Error('HTTP '+response.status)
 const raw=await response.text()
 if(raw.length>30000000)throw Error('Oversized response')
 const data=key==='timestamp'?raw.trim():JSON.parse(raw)
 if(key==='timestamp'){
 if(!/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\+0000$/.test(data)||!(Date.parse(data)<=Date.now()+60000))throw Error('Invalid timestamp')
 }else if(!Array.isArray(data.results??data)||!(data.results??data).length)throw Error('Empty response')
 const entry={version,url,retrieved:new Date().toISOString(),data:data.results??data}
 save(key,entry)
 return entry
}

 const errors=[],feeds={}
 async function pull(key,url,version){
 try{return feeds[key]=await get(key,url,version)}
 catch(e){errors.push([key,e.message]);console.warn(key,e.message)}
 }
 const stamp=await pull('timestamp','https://tcgcsv.com/last-updated.txt')
 if(stamp)for(const [id] of groups){
 if(errors.length>=3)break
 for(const resource of ['products','prices']){
 const file=id+'-'+resource
 await pull(file,'https://tcgcsv.com/tcgplayer/85/'+id+'/'+resource,stamp.data)
 }
 }
 await pull('fx',fxURL)
 await pull('allSetCards','https://www.optcgapi.com/api/allSetCards/')
 await pull('allSTCards','https://optcgapi.com/api/allSTCards/')
 enabled()
 return {feeds,errors}
}
