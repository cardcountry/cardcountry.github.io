// Private offline data package for MetaLab. Never include inventory or local application state.
import {createCipheriv,createDecipheriv,randomBytes} from 'node:crypto'
import {gzipSync,gunzipSync} from 'node:zlib'
import {day,groups} from './sources.mjs'

export const maxSize=2000000
const format='metalab-market-v1'
const types=['timestamp','fx','allSetCards','allSTCards',...groups.flatMap(([id])=>[id+'-prices',id+'-products'])]
const valid=v=>Number.isFinite(v)&&v>0&&v<1000000
function project(k,r){
 if(k==='fx')return {date:r.date,jpy:r.jpy,usd:r.usd,rate_type:r.rate_type}
 if(k.endsWith('-prices'))return {productId:r.productId,subTypeName:r.subTypeName,marketPrice:r.marketPrice}
 if(k.endsWith('-products'))return {
  productId:r.productId,categoryId:r.categoryId,groupId:r.groupId,name:r.name,imageUrl:r.imageUrl,
  presaleInfo:{isPresale:r.presaleInfo?.isPresale===true},
  extendedData:r.extendedData.filter(x=>x.name==='Number').map(x=>({name:'Number',value:x.value}))
 }
 return {card_set_id:r.card_set_id,card_image_id:r.card_image_id,card_image:r.card_image,market_price:r.market_price,date_scraped:r.date_scraped}
}
export function pack({feeds,errors},prior){
 if(errors.length)throw Error('Source failure, keep previous build')
 const stamp=feeds.timestamp?.data
 if(!/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\+0000$/.test(stamp)||!(Date.parse(stamp)<=Date.now()+60000)||Date.now()-Date.parse(stamp)>72*3600000)throw Error('Invalid or stale price feed')
 const fx=feeds.fx?.data[0]
 if(!fx||fx.rate_type!=='middle'||![fx.jpy,fx.usd].every(valid)||!(fx.date<=day)||!(Date.parse(day)-Date.parse(fx.date)<=7*86400000))throw Error('Invalid or stale rates')
 const result={}
 for(const k of types){
 const f=feeds[k],prev=prior?.feeds[k]
 const group=k.includes('-')
 if(!f||f.version!==(group?stamp:day)||prev?.version>f.version)throw Error('Missing or inconsistent source '+k)
 let data=f.data
 if(k!=='timestamp'){
 if(!Array.isArray(data)||!data.length||data.length<(prev?.data.length||0)*.85)throw Error('Short feed '+k)
 if(k.endsWith('-products')&&!data.every(r=>r.categoryId===85&&r.groupId===Number(k.split('-')[0])))throw Error('Unexpected category')
 if(k.endsWith('-prices')&&!data.some(r=>valid(r.marketPrice)))throw Error('No market quotes')
 if(k.startsWith('all')&&data.filter(r=>valid(r.market_price)).length<(k==='allSetCards'?3000:400))throw Error('Incomplete English feed')
 data=data.map(r=>project(k,r))
 }
 result[k]={version:f.version,retrieved:f.retrieved,url:f.url,data}
 }
 return {format,day,feeds:result}
}
export function keyBytes(text){
 if(!/^[a-f0-9]{64}$/i.test(text||''))throw Error('A 32-byte private package key is required')
 return Buffer.from(text,'hex')
}
export function seal(bundle,key){
 const iv=randomBytes(12),cipher=createCipheriv('aes-256-gcm',key,iv)
 cipher.setAAD(Buffer.from(format))
 const encrypted=Buffer.concat([cipher.update(gzipSync(JSON.stringify(bundle))),cipher.final()])
 const payload=Buffer.concat([iv,cipher.getAuthTag(),encrypted])
 if(payload.length>maxSize)throw Error('Package too large')
 return payload
}
export function openBundle(bytes,key){
 if(bytes.length<29||bytes.length>maxSize)throw Error('Incorrect package size')
 const reader=createDecipheriv('aes-256-gcm',key,bytes.subarray(0,12))
 reader.setAAD(Buffer.from(format))
 reader.setAuthTag(bytes.subarray(12,28))
 const plain=Buffer.concat([reader.update(bytes.subarray(28)),reader.final()])
 const data=JSON.parse(gunzipSync(plain,{maxOutputLength:20000000}))
 if(data.format!==format||!/^\d{4}-\d\d-\d\d$/.test(data.day)||!(data.day<=day)||!types.every(k=>data.feeds?.[k]))throw Error('Invalid build')
 return data
}
