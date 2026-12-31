(() => {
'use strict'
const labels={
 'zh-cn':['缺卡清单','卡表需要','已有','还缺','给店员看','已备齐','数量只保存在这台设备，按卡图版本分别计算。','无法保存，数量仅本次有效。','仅显示缺卡','复制清单','已复制','请手动复制','收起清单'],
 zh:['缺卡清單','卡表需要','已有','還缺','給店員看','已備齊','數量只保存在這台裝置，按卡圖版本分開計算。','無法儲存，數量僅本次有效。','只顯示缺卡','複製清單','已複製','請手動複製','收起清單'],
 en:['Missing cards','Needed','Owned','Missing','Show staff','Deck complete','Counts stay on this device. Prints are counted separately.','Unable to save. Session only.','Missing only','Copy list','Copied','Copy manually','Hide list'],
 ja:['不足カード','必要','所持','不足','店員に見せる','すべて揃いました','所持枚数はこの端末に版別で保存されます。','保存できません。今回のみ有効です。','不足のみ','リストをコピー','コピー済み','手動でコピー','閉じる']
}
const el=(tag,text)=>{const n=document.createElement(tag);n.textContent=text;return n}
const panel=el('details','')
panel.id='needs'
document.getElementById('studioPreview').before(panel)
const transient=new Map()
let filter=false
function render(game,rows){
 panel.hidden=!rows.length
 panel.replaceChildren()
 if(panel.hidden)return
 const lang=document.querySelector('[data-tool-language]').value
 const l=labels[lang]||labels['zh-cn']
 const summary=el('summary','')
 const storage=el('small',l[6])
 const toolbar=el('div','')
 toolbar.className='needs-tools'
 const show=el('button',l[4]),only=el('button',l[8])
 toolbar.append(only,show)
 const handoff=el('section','')
 handoff.hidden=true
 const missingLabel={'zh-cn':'暂无卡图',zh:'暫無卡圖',en:'No image',ja:'画像なし'}[lang]
 function art(c,edition){
  const holder=el('span','')
  holder.className='need-art'
  const img=window.BattleDeckBuilder.cardThumbnail(c,()=>{holder.textContent=missingLabel})
  img.alt=c.name+' · '+edition
  holder.append(img)
  return holder
 }
 // Retain the original card's caption, edition and quantity when artwork fails.
 for(const img of document.querySelectorAll('#studioPreview .deck-card-grid img')){
  const placeholder=()=>{
   if(!img.isConnected)return
   const fallback=el('span',missingLabel)
   fallback.className='deck-missing-art'
   img.replaceWith(fallback)
  }
  img.addEventListener('error',()=>{if(img.complete&&!img.naturalWidth)placeholder()})
  if(img.currentSrc&&img.complete&&!img.naturalWidth)placeholder()
 }
 const gallery=el('div','')
 gallery.className='need-gallery'
 const text=el('textarea','')
 text.readOnly=true
 text.setAttribute('aria-label',l[0])
 const copy=el('button',l[9])
 copy.setAttribute('aria-live','polite')
 handoff.append(gallery,copy,text)
 text.hidden=true
 panel.append(summary,storage,toolbar,handoff)
 const items=rows.map(c=>{
  const key='cc-owned-v1:'+JSON.stringify([game,c.id])
  let n=transient.get(key)
  if(n===undefined)try{n=Number(localStorage.getItem(key))}catch{storage.textContent=l[7]}
  if(!Number.isInteger(n)||n<0||n>999)n=0
  const row=el('div','')
  row.className='need'
  const info=el('div','')
  const edition=[c.code,c.edition,c.id!==c.code?c.id:''].filter(Boolean).join(' · ')
  info.append(el('b',c.name),el('small',edition),el('small',l[1]+' '+c.qty))
  const label=el('label',l[2])
  const input=el('input','')
  input.type='number';input.min='0';input.max='999';input.step='1';input.inputMode='numeric'
  input.value=n
  input.setAttribute('aria-label',l[2]+' '+edition)
  label.append(input)
  const count=el('strong','')
  count.setAttribute('aria-live','polite')
  row.append(art(c,edition),info,label,count)
  const entry=el('div','')
  const description=el('div','')
  description.append(el('b',c.name),el('small',edition))
  const need=el('strong','')
  entry.append(art(c,edition),description,need)
  gallery.append(entry)
  panel.append(row)
  const item={row,count,c,edition,n,entry,need}
  input.oninput=()=>{
   if(!input.validity.valid||!input.value)return
   item.n=input.valueAsNumber
   transient.set(key,item.n)
   try{localStorage.setItem(key,String(item.n))}catch{storage.textContent=l[7]}
   update()
  }
  input.onblur=()=>{input.value=item.n}
  // Keep keyboard focus stable when a completed row leaves the filtered list.
  row.addEventListener('focusout',()=>{
   setTimeout(()=>{row.hidden=filter&&item.n>=c.qty&&!row.contains(document.activeElement)},0)
  })
  return item
 })
 let copyAttempt=0
 panel.ontoggle=()=>{if(!panel.open)copyAttempt++}
 function update(){
  copyAttempt++
  let missing=0
  const lines=['CARD COUNTRY · '+game.toUpperCase()+' · '+l[0]]
  for(const item of items){
   const diff=Math.max(0,item.c.qty-item.n)
   item.row.hidden=filter&&!diff&&!item.row.contains(document.activeElement)
   item.entry.hidden=!diff
   item.need.textContent='× '+diff
   item.count.textContent=l[3]+' '+diff
   if(diff)lines.push(diff+' × '+item.edition+'  '+item.c.name)
   missing+=diff
  }
  summary.textContent=l[0]+' · '+(missing?l[3]+' '+missing:l[5])
  only.setAttribute('aria-pressed',String(filter))
  show.disabled=!missing
  if(!missing)handoff.hidden=true
  show.textContent=handoff.hidden?l[4]:l[12]
  text.hidden=true
  text.value=lines.join('\n')
  copy.textContent=l[9]
 }
 only.onclick=()=>{filter=!filter;update()}
 show.onclick=()=>{handoff.hidden=!handoff.hidden;update()}
 copy.onclick=async()=>{
  const attempt=++copyAttempt
  const snapshot=text.value
  const current=()=>attempt===copyAttempt&&text.value===snapshot&&!handoff.hidden&&panel.open&&copy.isConnected
  try{
   await navigator.clipboard.writeText(snapshot)
   if(!current())return
   text.hidden=true
   copy.textContent=l[10]
  }catch{
   if(!current())return
   text.hidden=false;text.focus();text.select();copy.textContent=l[11]
  }
 }
 update()
}
window.CardCountryNeeds={render}
})()
