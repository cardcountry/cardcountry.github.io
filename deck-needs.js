(() => {
'use strict'
const labels={
 'zh-cn':['缺卡清单','卡表需要','已有','还缺','给店员看','已备齐','数量只保存在这台设备，按卡图版本分别计算。','无法保存，数量仅本次有效。','仅显示缺卡','复制清单','已复制','请手动复制','收起清单'],
 zh:['缺卡清單','卡表需要','已有','還缺','給店員看','已備齊','數量只保存在這台裝置，按卡圖版本分開計算。','無法儲存，數量僅本次有效。','只顯示缺卡','複製清單','已複製','請手動複製','收起清單'],
 en:['Missing cards','Needed','Owned','Missing','Show staff','Deck complete','Counts stay on this device. Prints are counted separately.','Unable to save. Session only.','Missing only','Copy list','Copied','Copy manually','Hide list'],
 ja:['不足カード','必要','所持','不足','店員に見せる','すべて揃いました','所持枚数はこの端末に版別で保存されます。','保存できません。今回のみ有効です。','不足のみ','リストをコピー','コピー済み','手動でコピー','閉じる']
}
const quantityHelp={
 'zh-cn':['请检查已有数量','请输入 0 到 999 的整数，没有请填 0。','恢复为'],
 zh:['請檢查已有數量','請輸入 0 到 999 的整數，沒有請填 0。','恢復為'],
 en:['Check owned counts','Enter a whole number from 0 to 999. Use 0 for none.','Restore'],
 ja:['所持枚数を確認してください','0～999の整数を入力してください。未所持の場合は0です。','元に戻す']
}
const el=(tag,text)=>{const n=document.createElement(tag);n.textContent=text;return n}
const panel=el('details','')
panel.id='needs'
document.getElementById('studioPreview').before(panel)
const transient=new Map()
let filter=false
// Only the focused field can have an uncommitted valid edit.
let pendingSave=null
window.addEventListener('pagehide',()=>pendingSave?.())
function render(game,rows){
 pendingSave?.()
 panel.hidden=!rows.length
 panel.replaceChildren()
 if(panel.hidden)return
 const lang=document.querySelector('[data-tool-language]').value
 const l=labels[lang]||labels['zh-cn']
 const [check,range,restore]=quantityHelp[lang]||quantityHelp['zh-cn']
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
 const items=rows.map((c,index)=>{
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
  const fix=el('div',''),hint=el('small',range),undo=el('button','')
  fix.className='need-fix'
  fix.hidden=true
  hint.id='need-range-'+index
  undo.type='button'
  fix.append(hint,undo)
  row.append(art(c,edition),info,label,count,fix)
  const entry=el('div','')
  const description=el('div','')
  description.append(el('b',c.name),el('small',edition))
  const need=el('strong','')
  entry.append(art(c,edition),description,need)
  gallery.append(entry)
  panel.append(row)
  const item={row,count,c,edition,n,entry,need,invalid:false}
  function validate(invalid){
   item.invalid=invalid
   fix.hidden=!invalid
   if(invalid){
    input.setAttribute('aria-invalid','true')
    input.setAttribute('aria-describedby',hint.id)
    undo.textContent=restore+' '+n
   }else{
    input.removeAttribute('aria-invalid')
    input.removeAttribute('aria-describedby')
   }
  }
  // Preview each keystroke, but never save the "100" prefix of an invalid "1000".
  function save(){
   if(pendingSave!==save)return
   pendingSave=null
   if(item.invalid||n===item.n)return
   n=item.n
   transient.set(key,n)
   try{localStorage.setItem(key,String(n))}catch{storage.textContent=l[7]}
  }
  input.oninput=()=>{
   validate(!input.value||!input.validity.valid||!Number.isInteger(input.valueAsNumber))
   item.n=item.invalid?n:input.valueAsNumber
   pendingSave=item.invalid?null:save
   update()
  }
  input.onchange=save
  input.onblur=()=>{save();if(!item.invalid)input.value=item.n}
  undo.onclick=()=>{
   input.value=item.n
   input.focus()
   validate(false)
   update()
  }
  input.onkeydown=e=>{
   if(item.invalid&&e.key==='Escape'&&!e.isComposing){e.preventDefault();undo.click()}
  }
  // Keep keyboard focus stable when a completed row leaves the filtered list.
  row.addEventListener('focusout',()=>{
   setTimeout(()=>{row.hidden=filter&&!item.invalid&&item.n>=c.qty&&!row.contains(document.activeElement)},0)
  })
  return item
 })
 let copyAttempt=0
 panel.ontoggle=()=>{if(!panel.open)copyAttempt++}
 function update(){
  copyAttempt++
  const invalid=items.some(item=>item.invalid)
  let missing=0
  const lines=['CARD COUNTRY · '+game.toUpperCase()+' · '+l[0]]
  for(const item of items){
   const diff=Math.max(0,item.c.qty-item.n)
   item.row.hidden=filter&&!item.invalid&&!diff&&!item.row.contains(document.activeElement)
   item.entry.hidden=!diff
   item.need.textContent='× '+diff
   item.count.textContent=l[3]+' '+(item.invalid?'—':diff)
   if(diff)lines.push(diff+' × '+item.edition+'  '+item.c.name)
   missing+=diff
  }
  summary.textContent=l[0]+' · '+(invalid?check:missing?l[3]+' '+missing:l[5])
  only.setAttribute('aria-pressed',String(filter))
  show.disabled=invalid||!missing
  if(show.disabled)handoff.hidden=true
  show.textContent=handoff.hidden?l[4]:l[12]
  text.hidden=true
  text.value=invalid?'':lines.join('\n')
  copy.textContent=l[9]
 }
 only.onclick=()=>{filter=!filter;update()}
 show.onclick=()=>{handoff.hidden=!handoff.hidden;update()}
 copy.onclick=async()=>{
  if(handoff.hidden||show.disabled)return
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
