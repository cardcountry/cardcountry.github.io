(()=>{
'use strict'
const $=id=>document.getElementById(id)
const names={ptcg:'PTCG',opcg:'OPCG',gcg:'GCG',unionarena:'Union Arena',riftbound:'Riftbound',marvel:'Marvel'}
const labels={
 'zh-cn':['卡价','首页','卡名或卡号','收藏','尚未接入经核实的价格来源。收藏仅保存在本机浏览器。','图鉴','暂无报价','正在读取图鉴…','未找到卡牌','读取失败，请重新选择游戏','显示更多','本机无法保存收藏','当前游戏暂无收藏'],
 zh:['卡價','首頁','卡名或卡號','收藏','尚未接入經核實的價格來源。收藏僅儲存在本機瀏覽器。','圖鑑','暫無報價','正在讀取圖鑑…','未找到卡牌','讀取失敗，請重新選擇遊戲','顯示更多','本機無法儲存收藏','目前遊戲暫無收藏'],
 en:['Card prices','Home','Card name or number','Saved','Verified pricing is not connected yet. Saved cards stay in this browser.','Cards','No quote','Loading cards…','No cards found','Load failed. Select a game to retry.','Show more','Cannot save in this browser','No saved cards for this game'],
 ja:['カード価格','ホーム','カード名・番号','お気に入り','確認済みの価格情報は未接続です。お気に入りはこのブラウザにのみ保存されます。','カード一覧','価格未登録','読み込み中…','該当なし','ゲームを選び直してください','もっと見る','保存できません','お気に入りはありません']
}
const params=new URLSearchParams(location.search)
let lang=params.get('lang')
try{lang ||= localStorage.getItem('metalab-section-language')||localStorage.getItem('metalab-home-language')}catch{}
if(!Object.hasOwn(labels,lang))lang='zh-cn'
let game=Object.hasOwn(names,params.get('game'))?params.get('game'):'ptcg'
let worker,seq=0,limit=24,only=false,t,favs,timer
const key=()=> 'cc-price-favs-v1-'+game
function search(){
 const id=++seq
 $('rows').replaceChildren()
 $('more').hidden=true
 $('status').textContent=t[7]
 $('saved').textContent=t[3]+' · '+favs.size
 $('saved').setAttribute('aria-pressed',String(only))
 clearTimeout(timer)
 timer=setTimeout(()=>{
 if(only&&!favs.size){$('status').textContent=t[12];return}
 if(!worker){$('status').textContent=t[9];return}
 worker.postMessage({game,seq:id,locale:lang,query:$('query').value,limit:only?100000:limit})
 },140)
}
function render({data}){
 if(data.seq!==seq)return
 if(data.error){$('status').textContent=t[9];return}
 const list=only?data.rows.filter(c=>favs.has(c.id)):data.rows
 const count=only?list.length:data.total
 $('status').textContent=count?names[game]+'   '+Math.min(limit,count)+' / '+count:t[8]
 $('more').hidden=count<=limit
 for(const card of list.slice(0,limit)){
 const row=document.createElement('article')
 const info=document.createElement('div')
 const name=document.createElement('b')
 name.textContent=card.name
 const code=document.createElement('small')
 code.textContent=[card.code||card.id,card.edition].filter(Boolean).join(' · ')
 info.append(name,code)
 const price=document.createElement('span')
 price.textContent=t[6]
 const btn=document.createElement('button')
 btn.setAttribute('aria-label',t[3]+' '+card.name+' '+card.id)
 function update(){
 btn.textContent=favs.has(card.id)?'★':'☆'
 btn.setAttribute('aria-pressed',String(favs.has(card.id)))
 }
 update()
 btn.onclick=()=>{
 const next=new Set(favs)
 if(next.has(card.id))next.delete(card.id);else next.add(card.id)
 try{localStorage.setItem(key(),JSON.stringify([...next]))}catch{$('status').textContent=t[11];return}
 favs=next
 if(only)search()
 else{update();$('saved').textContent=t[3]+' · '+favs.size}
 }
 row.append(info,price,btn)
 window.priceMarkets.attach(row,price,game,card)
 $('rows').append(row)
 }
}
function load(){
 worker?.terminate()
 worker=null
 limit=24
 t=labels[lang]
 document.documentElement.lang=lang==='zh'?'zh-Hant':lang==='zh-cn'?'zh-Hans':lang
 $('language').value=lang
 $('title').textContent=t[0]
 document.title=t[0]+' · CARD COUNTRY'
 $('back').textContent='← '+t[1]
 $('back').href='index.html?lang='+lang
 $('query').placeholder=t[2]
 $('query').setAttribute('aria-label',t[2])
 window.priceMarkets.init(lang,search)
 $('catalog').textContent=names[game]+' '+t[5]+' ↗'
 $('catalog').href=game+'-cards.html?lang='+lang
 $('more').textContent=t[10]
 $('games').replaceChildren()
 for(const [id,name] of Object.entries(names)){
 const b=document.createElement('button')
 b.textContent=name
 b.setAttribute('aria-pressed',String(id===game))
 b.onclick=()=>{game=id;only=false;$('query').value='';load()}
 $('games').append(b)
 }
 try{favs=new Set(JSON.parse(localStorage.getItem(key())||'[]'))}catch{favs=new Set()}
 history.replaceState(null,'','?game='+game+'&lang='+lang)
 try{
 worker=new Worker('battle-deck-catalog.js?v=2026122701')
 worker.onmessage=render
 worker.onerror=()=>{$('status').textContent=t[9]}
 }catch{}
 search()
}
$('query').oninput=()=>{limit=24;search()}
$('saved').onclick=()=>{only=!only;limit=24;$('query').value='';search()}
$('more').onclick=()=>{limit+=24;search()}
$('language').onchange=e=>{
 lang=e.target.value
 try{localStorage.setItem('metalab-section-language',lang);localStorage.setItem('metalab-home-language',lang)}catch{}
 load()
}
load()
})()
