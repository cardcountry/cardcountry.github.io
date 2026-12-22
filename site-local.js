/* Keep imported research readable on Card Country. Resource URLs and
   provenance in the underlying data remain available to the import process. */
(()=>{
 'use strict';
 const services=new Set(['https://register.cardcountrymetalab.run.place','https://metalab-private-log-7ff5.sapphirepaste4.chatgpt.site','https://card-country-event-registration.sapphirepaste4.chatgpt.site','https://cardcountry-events.dynv6.net']);
 function outside(raw){
  if(!raw||/^(?:#|blob:|data:image\/)/i.test(raw))return null;
  try{
   const u=new URL(raw,document.baseURI);
   return u.origin===location.origin||services.has(u.origin)||u.href==='https://www.cardcountrymetalab.run.place/'?null:u;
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
 // Keep the site identity outside the player-generated content and dialogs.
 const official='https://www.cardcountrymetalab.run.place';
 const hosts=new Set([official,'https://cardcountrymetalab.run.place','https://cardcountry.github.io']);
 const dev=location.protocol==='file:'||['localhost','127.0.0.1','[::1]'].includes(location.hostname);
 const locales={'zh-cn':['zh-Hans','作品与分享','请在 Card Country 主站打开','请核对网址，再拍照或填写个人资料。','打开主站'],
  zh:['zh-Hant','作品與分享','請在 Card Country 主站開啟','請核對網址，再拍照或填寫個人資料。','開啟主站'],
  en:['en','Sharing and credits','Open Card Country directly','Check the address before taking a photo or entering personal information.','Open official site'],
  ja:['ja','共有とクレジット','Card Country の公式サイトをご利用ください','撮影や個人情報の入力の前にアドレスを確認してください。','公式サイトを開く']};
 function language(){
  const l=(document.documentElement.lang||'').toLowerCase();
  if(l.startsWith('en'))return 'en';
  if(l.startsWith('ja'))return 'ja';
  return ['zh-hant','zh-tw','zh-hk','zh'].includes(l)?'zh':'zh-cn';
 }
 function stamp(){
  const guide=document.getElementById('cc-guide');
  if(guide){
   const sel=guide.querySelector('select');
   function translate(key){
    if(!Object.hasOwn(locales,key))key='zh-cn';
    sel.value=key;document.documentElement.lang=locales[key][0];document.title=locales[key][1]+' · META LAB';
    for(const e of guide.querySelectorAll('article[data-lang]'))e.hidden=e.dataset.lang!==key;
   }
   translate(new URLSearchParams(location.search).get('lang'));
   sel.onchange=()=>{translate(sel.value);history.replaceState(null,'','?lang='+sel.value)};
  }
  let embedded=false;
  try{embedded=self!==top&&top.location.origin!==location.origin}catch{embedded=true}
  if(!dev&&(!hosts.has(location.origin)||embedded)){
   const label=locales[language()];
   const d=document.createElement('dialog');d.id='cc-origin-warning';
   d.setAttribute('aria-labelledby','cc-check-title');
   d.innerHTML='<strong>CARD COUNTRY · META LAB</strong><h2 id="cc-check-title"></h2><p></p><small>www.cardcountrymetalab.run.place</small><a rel="noopener noreferrer" target="_blank"></a>';
   d.querySelector('h2').textContent=label[2];d.querySelector('p').textContent=label[3];
   const jump=d.querySelector('a');jump.href=official+'/';jump.textContent=label[4];
   const style=document.createElement('style');
   style.textContent='#cc-origin-warning{position:fixed;inset:0;margin:auto;z-index:2147483647;width:min(410px,90vw);padding:24px;box-sizing:border-box;background:#141820;color:#f6f8ff;border:1px solid #50313d;border-top:3px solid #cf2948;border-radius:12px;overflow-wrap:anywhere;font:16px/1.55 system-ui;text-align:left}#cc-origin-warning::backdrop{background:#0b0d12fa}#cc-origin-warning strong{color:#ff9ca9;font-size:13px}#cc-origin-warning h2{font:700 21px/1.35 system-ui;color:white;margin:12px 0}#cc-origin-warning small{display:block;color:#bec8d5}#cc-origin-warning a{display:block;text-align:center;background:#ad2039;color:white;padding:12px;border-radius:7px;margin-top:17px}';
   document.head.append(style);document.body.append(d);
   d.oncancel=e=>e.preventDefault();
   if(d.showModal)d.showModal();else d.setAttribute('open','');
   return;
  }
  if(guide)return;
  const credit=document.createElement('div');credit.id='cc-origin';
  const a=document.createElement('a');credit.append(a);
  function update(){
   const key=language();a.href='rights.html?lang='+key;
   a.textContent='© 2026 CARD COUNTRY　·　'+locales[key][1];
  }
  sheet.textContent+=' #cc-origin{display:block;grid-column:1/-1;flex:0 0 auto;text-align:center;padding:8px 12px max(14px,env(safe-area-inset-bottom));line-height:1.4;background:#0c0e13;color:#abb3c0}#cc-origin a{display:inline-block;font:500 12px/1.5 system-ui;letter-spacing:.025em;padding:10px;color:inherit;text-decoration:none}#cc-origin a:is(:hover,:focus-visible){color:#ff9dac;text-decoration:underline}@media print{#cc-origin{display:none!important}}';
  update();document.body.append(credit);
  new MutationObserver(update).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',stamp,{once:true});else stamp();
})();
