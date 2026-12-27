(()=>{'use strict';
const M=window.METALAB_SECTIONS,html=document.documentElement,gameId=html.dataset.pageGame,view=html.dataset.pageView,G=M?.games[gameId];if(!G||!view)return;
const adminLabels={'zh-cn':'管理后台（仅本人）',zh:'管理後台（僅本人）',en:'Owner dashboard',ja:'管理ダッシュボード'};const adminFooter=document.querySelector('body>footer');if(adminFooter){const a=document.createElement('a');a.href='admin.html';a.dataset.adminLink='';a.className='section-updates-link';a.textContent=adminLabels[document.documentElement.lang]||adminLabels['zh-cn'];adminFooter.append(a);}
const updateLabels={'zh-cn':'维护日志（需登录）',zh:'維護日誌（需登入）',en:'Maintenance log (sign in)',ja:'メンテナンス履歴（要ログイン）'};const updateFooter=document.querySelector('body>footer');if(updateFooter&&!updateFooter.querySelector('[data-updates-link]')){const a=document.createElement('a');a.href='updates.html';a.dataset.updatesLink='';a.className='section-updates-link';a.textContent='维护日志（需登录）';updateFooter.append(a);}

const path=(topic='overview')=>topic==='overview'?`${gameId}.html`:`${gameId}-${topic}.html`;
const pick=()=>{const value=(document.getElementById('uiLang')||document.getElementById('homeLang'))?.value;return M.words[value]?value:html.lang.startsWith('en')?'en':html.lang.startsWith('ja')?'ja':html.lang==='zh-Hant'?'zh':'zh-cn';};
const copy=(topic,lang)=>gameId==='beyblade'&&topic==='decks'?[M.words[lang].beyMeta,M.words[lang].beyMetaShort,M.words[lang].beyMetaDesc]:M.topics[topic].labels[lang];
function topicForHash(hash){const key=hash.replace(/^#/,'');if(key==='usage-ranking')return'usage';if(['top','home','games',''].includes(key))return'overview';for(const [topic,ids]of Object.entries(G.roots))if(ids.includes(key))return topic;return null;}
function resolveLink(raw){if(!raw||raw.startsWith('http')||raw.startsWith('//'))return raw;const match=raw.match(/^(?:(ptcg|v22|gcg|opcg|unionarena|riftbound|marvel|beyblade)\.html)?(#[\w-]+)$/);if(!match)return raw;const targetGame=match[1]==='v22'?'ptcg':match[1]||gameId;const target=M.games[targetGame];const key=match[2].slice(1);let topic=key==='usage-ranking'?'usage':null;for(const [name,ids]of Object.entries(target.roots))if(ids.includes(key))topic=name;if(!topic&&['top','home'].includes(key))topic='overview';if(!topic)return raw;return topic==='overview'?`${targetGame}.html`:`${targetGame}-${topic}.html`;}
const oldTopic=topicForHash(location.hash);if(location.hash&&oldTopic&&oldTopic!==view){location.replace(path(oldTopic)+location.search);return;}
document.addEventListener('click',event=>{if(primaryNav?.classList.contains('open')&&(!header.contains(event.target)||event.target.closest('.ml-header-nav a[href]')))menuState(false);const a=event.target.closest('a[href]');if(!a||event.defaultPrevented||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;const raw=a.getAttribute('href'),next=resolveLink(raw);if(next!==raw){event.preventDefault();location.assign(next);}},true);
const select=document.querySelector('[data-section-select]');select?.addEventListener('change',()=>location.assign(select.value));
document.querySelector('[data-game-picker]')?.addEventListener('change',event=>location.assign(event.target.value));
const chromeWords={'zh-cn':['打开导航','关闭导航'],'zh':['開啟導覽','關閉導覽'],en:['Open navigation','Close navigation'],ja:['ナビゲーションを開く','ナビゲーションを閉じる']};
const header=document.querySelector('body>.ml-site-header'),primaryNav=header?.querySelector('.ml-header-nav'),menuButton=header?.querySelector('#menuBtn');
const personalRecordsCopy={'zh-cn':['我的战绩','战绩只存当前浏览器，可下载图片或JSON备份。'],zh:['我的戰績','戰績只存目前瀏覽器，可下載圖片或JSON備份。'],en:['My records','Records stay on this browser. Export images or a JSON backup.'],ja:['自分の戦績','このブラウザーだけに保存。画像やJSONで書き出せます。']};
const personalRecordsUrl='battle-records.html?game='+encodeURIComponent(gameId);
if(primaryNav){const personalNav=document.createElement('a');personalNav.href=personalRecordsUrl;personalNav.target='_top';personalNav.dataset.personalRecordsLabel='';primaryNav.append(personalNav);}
const personalGrid=view==='overview'?document.querySelector('.ml-topic-grid'):null;if(personalGrid){const a=document.createElement('a');a.className='ml-topic-card';a.href=personalRecordsUrl;a.target='_top';a.innerHTML='<span class="ml-topic-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 4H4v17h16V4h-3M8 2h8v5H8zM8 11h8M8 15h5"/></svg></span><span class="ml-topic-copy"><strong data-personal-records-label></strong><small data-personal-records-desc></small></span>';personalGrid.append(a);}

// The builder and the store rankings are external to the generated section map.
const toolCopy={
 'zh-cn':{
  builder:['制作卡表','搜卡、调整张数，下载自己的卡表图。'],
  rankings:['玩家排行榜','查看本季胜率、胜负平与历季名次。'],
  beyRankings:['玩家排行榜','查看陀螺得分榜和胜场榜。']
 },
 zh:{
  builder:['製作牌組','搜尋卡牌、調整張數，下載牌組圖片。'],
  rankings:['玩家排行榜','查看本季勝率、勝負和與歷季名次。'],
  beyRankings:['玩家排行榜','查看陀螺得分榜與勝場榜。']
 },
 en:{
  builder:['Deck builder','Find cards, adjust quantities and download your deck image.'],
  rankings:['Player rankings','See win rates, wins, losses, draws and past standings.'],
  beyRankings:['Player rankings','Compare players by total points or wins.']
 },
 ja:{
  builder:['デッキ作成','カードを検索し、枚数を調整してデッキ画像を保存。'],
  rankings:['プレイヤーランキング','今季の勝率・勝敗・引き分けと過去の順位を確認。'],
  beyRankings:['プレイヤーランキング','獲得ポイントと勝利数のランキングを確認。']
 }
};
if(personalGrid){
 const cards=[...personalGrid.querySelectorAll('a.ml-topic-card[href]')];
 const builder=cards.find(a=>a.pathname.endsWith('/deck-builder.html'));
 let rankings=cards.find(a=>a.hostname==='register.cardcountrymetalab.run.place'&&a.pathname==='/rankings');
 if(!rankings&&gameId==='beyblade'){
  rankings=document.createElement('a');
  rankings.className='ml-topic-card';
  rankings.href='https://register.cardcountrymetalab.run.place/rankings?game=beyblade';
  rankings.innerHTML='<span class="ml-topic-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 20V10h4v10M10 20V4h4v16M16 20v-7h4v7"/></svg></span><span class="ml-topic-copy"><strong></strong><small></small></span><span class="ml-arrow" aria-hidden="true">→</span>';
  const assembly=cards.find(a=>a.pathname.endsWith('/beyblade-builder.html'));
  if(assembly)assembly.after(rankings);else personalGrid.append(rankings);
 }
 const tools=[[builder,'builder'],[rankings,gameId==='beyblade'?'beyRankings':'rankings']];
 document.addEventListener('metalab:section-language',event=>{
  const lang=Object.hasOwn(toolCopy,event.detail?.language)?event.detail.language:pick();
  for(const [card,key] of tools){
   if(!card)continue;
   const [title,desc]=toolCopy[lang][key];
   card.querySelector('.ml-topic-copy strong').textContent=title;
   card.querySelector('.ml-topic-copy small').textContent=desc;
   const url=new URL(card.href);
   url.searchParams.set('lang',lang);
   card.href=url.href;
  }
 });
}
const registrationUrl='events.html?game='+encodeURIComponent(gameId);
const registrationCopy={'zh-cn':['活动报名','店家活动报名','查看活动详情并填写报名表。'],zh:['活動報名','店家活動報名','查看活動詳情並填寫報名表。'],ja:['イベント申込','店舗イベント参加申込','イベント詳細を確認して、参加フォームへ。'],en:['Event signup','Store event registration','View event details and open the registration form.']};
if(primaryNav&&!primaryNav.querySelector('[data-event-registration-nav]')){const a=document.createElement('a');a.href=registrationUrl;a.target='_top';a.dataset.eventRegistrationNav='';primaryNav.append(a);}
if(personalGrid&&!personalGrid.querySelector('[data-event-registration-card]')){const a=document.createElement('a');a.className='ml-topic-card';a.href=registrationUrl;a.target='_top';a.dataset.eventRegistrationCard='';a.innerHTML='<span class="ml-topic-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 5h16v16H4zM8 2v6M16 2v6M4 10h16M8 14h3M8 17h6"/></svg></span><span class="ml-topic-copy"><strong data-event-registration-title></strong><small data-event-registration-desc></small></span>';personalGrid.append(a);}

function menuState(open){if(!primaryNav||!menuButton)return;primaryNav.classList.toggle('open',open);menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',chromeWords[pick()][open?1:0]);if(menuButton.firstElementChild)menuButton.firstElementChild.textContent=open?'×':'☰';}
// Own this control before the retained legacy engines' click handlers run.
menuButton?.addEventListener('click',event=>{event.preventDefault();event.stopImmediatePropagation();menuState(!primaryNav.classList.contains('open'));},true);
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&primaryNav?.classList.contains('open')){menuState(false);menuButton.focus();}});
window.matchMedia?.('(min-width:1181px)').addEventListener?.('change',event=>{if(event.matches)menuState(false);});

const priceCard=personalGrid&&gameId!=='beyblade'?document.createElement('a'):null;
if(priceCard){
 priceCard.className='ml-topic-card';
 priceCard.innerHTML='<span class="ml-topic-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 4h9l9 9-8 8-10-10zM7 8h2v2H7z"/></svg></span><span class="ml-topic-copy"><strong></strong><small></small></span>';
 personalGrid.append(priceCard);
}
function update(){const lang=pick();
if(priceCard){
 const text={'zh-cn':['卡价','按卡名或卡号查询，收藏关注的卡牌。'],zh:['卡價','按卡名或卡號查詢，收藏關注的卡牌。'],en:['Card prices','Search by name or number and save cards.'],ja:['カード価格','カード名・番号で検索してお気に入りに保存。']}[lang];
 priceCard.href='prices.html?game='+gameId+'&lang='+lang;
 priceCard.querySelector('strong').textContent=text[0];
 priceCard.querySelector('small').textContent=text[1];
}
const W=M.words[lang],C=copy(view,lang);if(menuButton)menuButton.setAttribute('aria-label',chromeWords[lang][primaryNav.classList.contains('open')?1:0]);primaryNav?.setAttribute('aria-label',W.choose);select?.setAttribute?.('aria-label',W.choose);document.querySelector('[data-game-picker]')?.setAttribute?.('aria-label',W.switch);for(const node of document.querySelectorAll('[data-section-topic]')){const text=copy(node.dataset.sectionTopic,lang);node.textContent=text[Number(node.dataset.sectionCopy||0)];}for(const node of document.querySelectorAll('[data-section-word]'))node.textContent=W[node.dataset.sectionWord];for(const node of document.querySelectorAll('[data-game-home]'))node.textContent=G.code;const title=`${C[0]} · ${G.name} — META LAB`;if(document.title!==title)document.title=title;for(const element of document.querySelectorAll('[data-section-language]'))element.setAttribute('aria-label',W.language);if(view==='overview'){html.lang=lang==='zh'?'zh-Hant':lang==='zh-cn'?'zh-Hans':lang;try{localStorage.setItem('metalab-section-language',lang);}catch{}}for(const link of document.querySelectorAll('[data-admin-link]'))link.textContent=adminLabels[lang];for(const link of document.querySelectorAll('[data-updates-link]'))link.textContent=updateLabels[lang];for(const node of document.querySelectorAll('[data-personal-records-label]'))node.textContent=personalRecordsCopy[lang][0];for(const node of document.querySelectorAll('[data-personal-records-desc]'))node.textContent=personalRecordsCopy[lang][1];for(const node of document.querySelectorAll('[data-event-registration-nav]')){node.textContent=registrationCopy[lang][0];node.href=registrationUrl+'&lang='+encodeURIComponent(lang);}for(const node of document.querySelectorAll('[data-event-registration-title]'))node.textContent=registrationCopy[lang][1];for(const node of document.querySelectorAll('[data-event-registration-card]'))node.href=registrationUrl+'&lang='+encodeURIComponent(lang);for(const node of document.querySelectorAll('[data-event-registration-desc]'))node.textContent=registrationCopy[lang][2];document.dispatchEvent(new CustomEvent('metalab:section-language',{detail:{language:lang}}));}
const languageSelect=document.getElementById('uiLang')||document.getElementById('homeLang');
function initialLanguage(){
 const requested=new URLSearchParams(location.search).get('lang');
 if(Object.hasOwn(M.words,requested))return requested;
 try{return ['metalab-section-language','metalab-home-language'].map(key=>localStorage.getItem(key)).find(key=>Object.hasOwn(M.words,key));}catch{return null}
}
const saved=initialLanguage();
if(languageSelect&&saved&&languageSelect.value!==saved){
 languageSelect.value=saved;
 if(!['overview','news'].includes(view))languageSelect.dispatchEvent(new Event('change',{bubbles:true}));
}
if(personalGrid)languageSelect?.addEventListener('change',()=>{
 const url=new URL(location.href);
 if(url.searchParams.has('lang')){
  url.searchParams.set('lang',languageSelect.value);
  history.replaceState(history.state,'',url);
 }
});
if(['overview','news'].includes(view)&&languageSelect)html.lang=languageSelect.value==='zh'?'zh-Hant':languageSelect.value==='zh-cn'?'zh-Hans':languageSelect.value;
languageSelect?.addEventListener('change',()=>{try{localStorage.setItem('metalab-section-language',languageSelect.value);}catch{}if(['overview','news'].includes(view))html.lang=languageSelect.value==='zh'?'zh-Hant':languageSelect.value==='zh-cn'?'zh-Hans':languageSelect.value;queueMicrotask(update);});update();
new MutationObserver(()=>{const lang=pick(),title=`${copy(view,lang)[0]} · ${G.name} — META LAB`;if(document.title!==title)document.title=title;}).observe(document.querySelector('title'),{childList:true,subtree:true,characterData:true});
if(view==='overview'){const host=document.querySelector('[data-hub-updates]');if(host)fetch('activity-feed.json?v=2026110801',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error(r.status);return r.json();}).then(data=>{const recentDate=row=>[row.publishedOn,row.sourceUpdatedOn].filter(Boolean).sort().at(-1)||(row.eventOn&&row.eventOn<=data.builtOn?row.eventOn:'');const rows=data.items.filter(x=>x.game===gameId).sort((a,b)=>recentDate(b).localeCompare(recentDate(a))).slice(0,3);if(rows.length){const draw=()=>{host.innerHTML=rows.map(r=>window.MetaNews.row(r,pick(),'hub',recentDate(r))).join('')};return window.MetaNews.ready.then(()=>{draw();document.addEventListener('metalab:section-language',draw)})}host.replaceChildren();if(!rows.length){const a=document.createElement('a');a.href=path('news');a.textContent=M.words[pick()].empty;host.append(a);}}).catch(()=>{host.replaceChildren();const a=document.createElement('a');a.href=path('news');a.textContent=M.words[pick()].empty;host.append(a);});}
})();
/* Shared dialog keyboard support. UA's existing custom/native dialogs own their focus behavior. */
(()=>{
 'use strict';
 if(!document.documentElement.dataset.pageView)return;
 const dialogs=[...document.querySelectorAll('.modal[role="dialog"]')];if(!dialogs.length)return;
 const focusable='a[href],button,input,select,textarea,summary,iframe,[contenteditable="true"],[tabindex]:not([tabindex="-1"])';
 let stack=[],lastTrigger=null,lastFocused=document.activeElement;
 const open=modal=>modal.classList.contains('open');
 const available=node=>node?.isConnected&&!node.disabled&&!node.closest('[hidden],.hidden,[data-inactive-root]')&&node.getClientRects().length>0;
 const entries=modal=>[...modal.querySelectorAll(focusable)].filter(node=>node.tabIndex>=0&&available(node));
 const closeButton=modal=>modal.querySelector('.close,.modal-close,[data-close]');
 const focus=node=>{if(available(node))node.focus({preventScroll:true});};
 const initial=modal=>{const target=closeButton(modal)||entries(modal)[0];if(target)focus(target);else{modal.tabIndex=-1;modal.focus({preventScroll:true});}};
 const closeLabel=()=>document.documentElement.lang.startsWith('ja')?'閉じる':document.documentElement.lang.startsWith('en')?'Close dialog':document.documentElement.lang==='zh-Hant'?'關閉視窗':'关闭弹窗';
 const label=modal=>{const heading=modal.querySelector('h2[id]');if(heading&&!modal.hasAttribute('aria-labelledby')&&!modal.hasAttribute('aria-label'))modal.setAttribute('aria-labelledby',heading.id);const close=closeButton(modal);if(close)close.setAttribute('aria-label',closeLabel());};
 for(const modal of dialogs)label(modal);
 document.addEventListener('metalab:section-language',()=>dialogs.forEach(label));
 document.addEventListener('click',event=>{const target=event.target.closest?.(focusable);if(target)lastTrigger=target;},true);
 document.addEventListener('keydown',event=>{
  if(event.key==='Enter'||event.key===' ')lastTrigger=document.activeElement;
  const modal=stack.at(-1)?.modal;if(!modal)return;
  if(event.key==='Escape'){
   const close=closeButton(modal);if(!close)return;
   event.preventDefault();event.stopImmediatePropagation();close.click();return;
  }
  if(event.key!=='Tab')return;
  const nodes=entries(modal),first=nodes[0],last=nodes.at(-1),active=document.activeElement;
  if(!first){event.preventDefault();initial(modal);return;}
  if(!modal.contains(active)||(event.shiftKey&&active===first)||(!event.shiftKey&&active===last)){
   event.preventDefault();focus(event.shiftKey?last:first);
  }
 },true);
 document.addEventListener('focusin',event=>{const previous=lastFocused;lastFocused=event.target;const pending=observer.takeRecords();if(pending.length)reconcile(pending,previous);const modal=stack.at(-1)?.modal;if(modal&&!modal.contains(event.target))initial(modal);},true);
 function reconcile(records=[],previousFocus=null){
  const previousTop=stack.at(-1)?.modal,removed=stack.filter(item=>!open(item.modal));
  stack=stack.filter(item=>open(item.modal));
  for(const modal of [...records.map(record=>record.target),...dialogs]){
   if(!open(modal)||stack.some(item=>item.modal===modal))continue;
   const active=document.activeElement;
   const opener=active&&active!==document.body&&!modal.contains(active)?active:previousFocus&&!modal.contains(previousFocus)?previousFocus:lastTrigger;
   stack.push({modal,opener});label(modal);
  }
  const current=stack.at(-1)?.modal;
  if(current===previousTop)return;
  const restore=removed[0]?.opener;
  if(current){if(restore&&current.contains(restore)&&available(restore))focus(restore);else if(!current.contains(document.activeElement))initial(current);}
  else if(available(restore))focus(restore);
 }
 const observer=new MutationObserver(records=>reconcile(records));
 for(const modal of dialogs)observer.observe(modal,{attributes:true,attributeFilter:['class']});
 reconcile();
})();

/* Keep provenance available without placing the full source index above mobile results. */
(()=>{
 'use strict';
 const html=document.documentElement;
 if(html.dataset.pageGame!=='ptcg'||html.dataset.pageView!=='decks')return;
 const words={'zh-cn':'来源与搜索说明',zh:'來源與搜尋說明',en:'Sources and search help',ja:'情報源と検索のヒント'};
 const language=()=>html.lang.startsWith('en')?'en':html.lang.startsWith('ja')?'ja':html.lang==='zh-Hant'?'zh':'zh-cn';
 function install(){
  const host=document.querySelector('.deck-finder');if(!host||host.querySelector('[data-deck-source-details]'))return;
  const notes=[...host.querySelectorAll('.source-legend,.cross-search-hint')];if(!notes.length)return;
  const details=document.createElement('details');details.className='ml-search-details';details.dataset.deckSourceDetails='';
  const summary=document.createElement('summary');summary.textContent=words[language()];
  const content=document.createElement('div');content.className='ml-search-details-body';details.append(summary,content);
  for(const note of notes)content.append(note);host.append(details);
  const update=()=>{summary.textContent=words[language()];};
  document.addEventListener('metalab:section-language',update);
  document.getElementById('uiLang')?.addEventListener('change',()=>queueMicrotask(update));
 }
 if(document.readyState==='complete')install();else document.addEventListener('DOMContentLoaded',install,{once:true});
})();

// Keep the chosen interface language across site and registration links.
if (!document.querySelector("script[data-locale-links]")) { const script=document.createElement("script"); script.dataset.localeLinks=""; script.src="locale-links.js?v=2026120501"; document.head.append(script); }
