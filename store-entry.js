// Read only the public event projection. Keep the event hub reachable on any error.
(()=>{
 const link=document.querySelector('.store-call')
 if(!link)return
 const labels={
  'zh-cn':['店家活动报名','查看活动','前往报名','按场次'],
  zh:['店家活動報名','查看活動','前往報名','按場次'],
  en:['In-store events','View events','Register','Per session'],
  ja:['店舗イベント','詳細を見る','参加申込','回ごと']
 }
 let event
 function render(){
  const value=document.getElementById('homeLang')?.value
  const lang=Object.hasOwn(labels,value)?value:'zh-cn'
  const [title,more,register,per]=labels[lang]
  const target=new URL('events.html',location.href)
  target.searchParams.set('lang',lang)
  const direct=event?.open===true&&/^[\w-]{1,80}$/.test(event.id||'')
  if(direct){
   const page=new URL('https://register.cardcountrymetalab.run.place/')
   page.searchParams.set('lang',lang)
   page.searchParams.set('event',event.id)
   link.href=page.href
  }else link.href=target.href
  link.toggleAttribute('data-open',direct)
  link.querySelector('.store-time').textContent=event?[event.date,event.time,event.fee==='Per session'?per:event.fee].filter(Boolean).join(' · ')||'CARD COUNTRY':'CARD COUNTRY'
  link.querySelector('.store-name').textContent=event?.title||title
  link.querySelector('.store-action').textContent=direct?register:more
 }
 window.addEventListener('metalab:home-language',render)
 render()
 async function refresh(){
  const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),8000)
  try{
   const res=await fetch('https://register.cardcountrymetalab.run.place/api/public-event',{mode:'cors',credentials:'omit',cache:'no-store',signal:controller.signal})
   const data=res.ok?await res.json():null,e=data?.event
   event=data?.schemaVersion===1&&e&&e.title&&['date','time','fee','title'].every(k=>typeof e[k]==='string')?e:null
  }catch{event=null}finally{clearTimeout(timeout);render()}
 }
 refresh()
 window.addEventListener('pageshow',e=>{if(e.persisted)refresh()})
})()
