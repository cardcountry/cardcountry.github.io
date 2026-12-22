/* Keep imported research readable on Card Country. Resource URLs and
   provenance in the underlying data remain available to the import process. */
(()=>{
 'use strict';
 const services=new Set(['https://register.cardcountrymetalab.run.place','https://metalab-private-log-7ff5.sapphirepaste4.chatgpt.site','https://card-country-event-registration.sapphirepaste4.chatgpt.site','https://cardcountry-events.dynv6.net']);
 function outside(raw){
  if(!raw||/^(?:#|blob:|data:image\/)/i.test(raw))return null;
  try{
   const u=new URL(raw,document.baseURI);
   return u.origin===location.origin||services.has(u.origin)?null:u;
  }catch{return null}
 }
 function local(el){
  if(el.matches('form')){
   if(outside(el.getAttribute('action'))){el.removeAttribute('action');el.removeAttribute('target');el.dataset.referenceOnly='1'}
   return;
  }
  if(el.hasAttribute('formaction')&&outside(el.getAttribute('formaction'))){el.removeAttribute('formaction');el.removeAttribute('formtarget')}
  const u=outside(el.getAttribute('href'));if(!u)return;
  el.removeAttribute('href');el.removeAttribute('target');el.removeAttribute('ping');el.removeAttribute('download');
  const host=u.hostname.replace(/^www\./,'');
  el.dataset.sourceSite=host;el.removeAttribute('tabindex');
  if(!el.children.length){
    const label=el.textContent.trim().replace(/[↗→]\s*$/,'').trim();
    const action=/^(?:(?:点击|前往|打开|查看|打開|檢視|阅读|閱讀|观看|觀看|访问|造訪|前往查看)?(?:官网|官網|官方页面|官方网站|官方網站|原表|原文|原站|原帖|来源|來源|资料来源|原始链接|原始連結|原始卡表|原视频|原影片|官方卡表|官方卡图|官方卡圖)|source|open source|source link|original|original list|decklist|view source|view original|official site|出典|原文を見る|公式サイト|https?:\/\/.*)$/i;
    if(action.test(label)&&host)el.textContent=host;
    else if(label)el.textContent=label;
  }
  if(!el.hasAttribute('title')&&host)el.title=host;
 }
 const selector='a[href],area[href],form[action],[formaction]';
 function scan(node){
  if(node.nodeType!==1)return;
  if(node.matches(selector))local(node);
  for(const a of node.querySelectorAll(selector))local(a);
 }
 new MutationObserver(list=>{
  for(const m of list)if(m.type==='attributes'){if(m.target.matches(selector))local(m.target)}
  else for(const n of m.addedNodes)scan(n);
 }).observe(document,{subtree:true,childList:true,attributes:true,attributeFilter:['href','action','formaction']});
 function guard(e){
  const el=e.target.closest?.(selector);if(!el)return;
  if(outside(el.getAttribute('href')||el.getAttribute('formaction'))){
   e.preventDefault();e.stopImmediatePropagation();local(el);
  }
 }
 for(const event of ['click','auxclick','contextmenu','dragstart'])window.addEventListener(event,guard,true);
 window.addEventListener('submit',e=>{
   const f=e.target;
   if(f.id==='catalogSearch'){
    e.preventDefault();
    const q=f.querySelector('#freewords')?.value.trim();if(!q)return;
    const localInput=document.querySelector('.ua-local-library input[type=search]');
    if(localInput){localInput.value=q;localInput.dispatchEvent(new Event('input',{bubbles:true}));localInput.focus();return}
    const url=new URL('ai.html',location.href);url.search=new URLSearchParams({mode:'search',game:'unionarena',q});location.assign(url.href);
   }else if(f.dataset.referenceOnly||outside(f.action)||outside(e.submitter?.getAttribute('formaction')))e.preventDefault();
 },true);
 scan(document.documentElement);
 const sheet=document.createElement('style');sheet.textContent='a[data-source-site]:not([href]){cursor:default!important;text-decoration:none!important;overflow-wrap:anywhere}a[data-source-site]:not([href]):not(:has(img)):not([role=button]){pointer-events:none}';
 (document.head||document.documentElement).append(sheet);
})();
