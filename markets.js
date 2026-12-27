(()=>{
'use strict'
const $=id=>document.getElementById(id)
const words={
 'zh-cn':'全部市场|马来西亚|日本|本机记录 · 未经市场核实|记录报价 / 走势|挂牌价|成交价|卡牌语言、版次、稀有度、品相|来源网址|保存到本机|同一来源和版本至少需要两个日期的记录|价格变动超过 15%，请复核来源及版本。确认保留这笔个人记录？|无法保存，请检查输入或本机存储|来源|暂无可用汇率|汇率日期|打开卡牌可记录报价，收藏和报价仅保存在此浏览器。|输入金额|暂无记录|汇率超过 7 天，暂停换算',
 zh:'全部市場|馬來西亞|日本|本機紀錄 · 未經市場核實|記錄報價 / 走勢|掛牌價|成交價|卡牌語言、版次、稀有度、品相|來源網址|儲存到本機|同一來源和版本至少需要兩個日期的紀錄|變動超過 15%，請核對。確認儲存？|無法儲存，請檢查輸入或本機儲存|來源|暫無可用匯率|匯率日期|打開卡牌記錄報價，收藏和報價僅儲存在本機。|輸入金額|暫無紀錄|匯率超過 7 天，暫停換算',
 en:'All markets|Malaysia|Japan|Local notes · unverified|Log price / history|Listing|Sold|Language, edition, rarity, condition|Source URL|Save locally|Two dates for the same source and variant are needed|Change exceeds 15%. Check source and variant. Keep this personal note?|Check input and browser storage|Source|FX unavailable|Rate date|Open a card to log prices. Prices and favourites stay in this browser.|Amount|No records|Rate over 7 days old. Conversion paused',
 ja:'全市場|マレーシア|日本|端末の記録 · 未確認|価格記録・推移|出品価格|取引価格|言語・版・レア度・状態|出典URL|端末に保存|同じ出典と仕様で2日以上の記録が必要です|15%を超える変動です。確認して保存しますか？|入力とストレージをご確認ください|出典|為替情報なし|為替日|カードを開いて価格を記録。価格とお気に入りはブラウザ内に保存されます。|金額|記録なし|7日以上経過したため換算停止'
}
const day=()=>new Date(Date.now()+28800000).toISOString().slice(0,10)
const root=document.createElement('section')
root.id='markets'
$('notice').after(root)
let w,market='all',rate,rerender
const markets=['all','MY','JP']
const node=(parent,tag,text)=>{
 const el=document.createElement(tag)
 if(text!==undefined)el.textContent=text
 parent.append(el)
 return el
}
const fresh=()=>rate&&(Date.parse(day())-Date.parse(rate.date))<=604800000
const money=(m,n)=>m==='MY'?'RM '+n.toFixed(2):'¥'+n.toLocaleString('en')
const amount=(m,n)=>Number.isFinite(n)&&n>0&&n<1e9&&(m==='MY'?Number(n.toFixed(2))===n:Number.isInteger(n))
const fxURL='https://api.data.gov.my/data-catalogue?id=exchangerates_daily_0900&filter=middle@rate_type&sort=-date&include=date,jpy,rate_type&limit=7'
function toolbar(){
 root.replaceChildren()
 const tabs=node(root,'div')
 markets.forEach((m,i)=>{
 const b=node(tabs,'button',w[i])
 b.setAttribute('aria-pressed',String(market===m))
 b.onclick=()=>{market=m;toolbar();rerender()}
 })
 const fx=node(root,'small',rate?(fresh()?'100 JPY ≈ RM '+(100*rate.jpy).toFixed(4):w[19])+' · '+w[15]+' '+rate.date+' · ':w[14]+' · ')
 const credit=node(fx,'a','BNM / data.gov.my')
 credit.href='https://data.gov.my/data-catalogue/exchangerates_daily_0900'
 credit.target='_blank';credit.rel='noopener noreferrer'
 const licence=node(fx,'a',' CC BY 4.0')
 licence.href='https://creativecommons.org/licenses/by/4.0/'
 licence.target='_blank';licence.rel='noopener noreferrer'
}
async function refresh(){
 try{
 const response=await fetch(fxURL,{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(9000)})
 if(!response.ok)return
 const [r]=await response.json()
 if(r.rate_type!=='middle'||!Number.isFinite(r.jpy)||r.jpy<=0||!/^\d{4}-\d\d-\d\d$/.test(r.date)||!Number.isFinite(Date.parse(r.date))||r.date>day())return
 rate=r
 if(w)toolbar()
 }catch{}
}
refresh()
function chart(parent,entries){
 const daily=[...new Map(entries.map(r=>[r.date,r])).values()]
 if(daily.length<2){node(parent,'p',w[10]);return}
 const values=daily.map(r=>r.value)
 const lo=Math.min(...values),hi=Math.max(...values)
 const start=Date.parse(daily[0].date),end=Date.parse(daily.at(-1).date)
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
 svg.setAttribute('viewBox','0 0 300 82')
 svg.setAttribute('aria-hidden','true')
 const points=daily.map(r=>[5+290*(Date.parse(r.date)-start)/(end-start),hi===lo?41:75-68*(r.value-lo)/(hi-lo)])
 const line=document.createElementNS(svg.namespaceURI,'polyline')
 line.setAttribute('points',points.join(' '))
 svg.append(line)
 for(const [x,y] of points){
 const dot=document.createElementNS(svg.namespaceURI,'circle')
 dot.setAttribute('cx',x);dot.setAttribute('cy',y);dot.setAttribute('r',2.7);svg.append(dot)
 }
 parent.append(svg)
}
const same=(a,b)=>a.market===b.market&&a.variant===b.variant&&a.type===b.type&&new URL(a.source).host===new URL(b.source).host
function attach(row,price,game,card){
 const key='cc-history-v1:'+JSON.stringify([game,card.id])
 const empty=price.textContent
 const read=()=>{
 const data=JSON.parse(localStorage.getItem(key)||'[]')
 if(!Array.isArray(data)||!data.every(r=>['MY','JP'].includes(r.market)&&amount(r.market,r.value)&&typeof r.variant==='string'&&[5,6].includes(r.type)&&new URL(r.source).protocol==='https:'&&typeof r.date==='string'&&(!r.fx||Number.isFinite(r.fx.jpy))))throw Error()
 return data
 }
 const box=node(row,'details')
 node(box,'summary',w[4])
 function draw(){
 let all
 try{all=read()}catch{price.textContent=w[12];return}
 const shown=all.filter(r=>market==='all'||market===r.market)
 price.textContent=shown.length?w[3]+' · '+['MY','JP'].map(m=>shown.findLast(r=>r.market===m)).filter(Boolean).map(r=>money(r.market,r.value)+' '+w[r.type]+' · '+r.date).join(' / '):empty
 if(!box.open)return
 box.querySelector('section')?.remove()
 const panel=node(box,'section')
 node(panel,'small',w[3])
 const form=node(panel,'form')
 const select=node(form,'select')
 select.setAttribute('aria-label',w[0])
 for(const [i,m] of ['MY','JP'].entries())select.add(new Option(w[i+1]+' · '+(m==='MY'?'MYR':'JPY'),m))
 select.value=market==='JP'?'JP':'MY'
 const type=node(form,'select')
 type.setAttribute('aria-label',w[5]+' / '+w[6])
 for(const i of [5,6])type.add(new Option(w[i],i))
 function input(label,kind){
 const el=node(form,'input')
 el.type=kind;el.placeholder=label;el.required=true;el.setAttribute('aria-label',label)
 return el
 }
 const value=input(w[17],'number')
 value.max='999999999'
 function units(){value.min=value.step=select.value==='MY'?'0.01':'1'}
 units();select.onchange=units
 const variant=input(w[7],'text')
 variant.maxLength=100
 const source=input(w[8]+' https://','url')
 source.pattern='https://.+';source.maxLength=500
 node(form,'button',w[9])
 const message=node(panel,'output')
 form.onsubmit=e=>{
 e.preventDefault()
 try{
 const url=new URL(source.value)
 const m=select.value,n=value.valueAsNumber
 if(url.protocol!=='https:'||url.username||url.password||!variant.value.trim()||!amount(m,n))throw Error()
 const r={market:m,value:n,type:Number(type.value),variant:variant.value.trim(),source:url.href,date:day(),at:new Date().toISOString(),fx:m==='JP'&&fresh()?rate:null}
 const prior=read()
 const last=prior.findLast(x=>same(x,r))
 if(last&&Math.abs(last.value-n)>last.value*.15&&!confirm(w[11]))return
 if(last&&last.value===n&&last.date===r.date&&last.source===r.source)return
 localStorage.setItem(key,JSON.stringify([...prior,r]))
 if(market!=='all'&&market!==m){market=m;toolbar();rerender()}else draw()
 }catch{message.textContent=w[12]}
 }
 if(!shown.length)node(panel,'p',w[18])
 const groups=[]
 for(const r of shown){
 let g=groups.find(a=>same(a[0],r))
 if(!g){g=[];groups.push(g)}
 g.push(r)
 }
 for(const g of groups){
 const r=g[0]
 node(panel,'h3',w[r.market==='JP'?2:1]+' · '+w[r.type]+' · '+r.variant+' · '+new URL(r.source).host)
 chart(panel,g)
 for(const x of g.slice().reverse()){
 const p=node(panel,'p',x.date+' · '+money(x.market,x.value)+(x.fx?' ≈ RM '+(x.value*x.fx.jpy).toFixed(2)+' ('+w[15]+' '+x.fx.date+')':'')+' · ')
 const a=node(p,'a',w[13]);a.href=x.source;a.target='_blank';a.rel='noopener noreferrer'
 }
 }
 }
 box.ontoggle=draw
 draw()
}
window.priceMarkets={attach,init(lang,search){w=words[lang].split('|');rerender=search;$('notice').textContent=w[16];toolbar()}}
})()
