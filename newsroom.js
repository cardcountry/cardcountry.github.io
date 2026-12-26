/* Public data stays on Card Country. Attribution is text, never a navigation target. */
(() => {
'use strict';
const names={ptcg:'PTCG',gcg:'GCG',opcg:'OPCG',unionarena:'UNION ARENA',riftbound:'RIFTBOUND',marvel:'MARVEL',beyblade:'BEYBLADE X'};
const words={
  'zh-cn':['资讯','新品','规则','赛事','卡表','环境','查看详情','返回资讯','复制链接','已复制','相关资讯','来源','原题','发布日期','来源更新','活动日期','发售日期','生效日期','报名开始','报名截止','地区','赛制','核验日期','仅收录公告标题与以下资料，暂无更多已核实内容。','进入图鉴','查看卡表','查看规则','查看零件','这条资讯暂时找不到','资料截至','内容核验','查看使用率','仅收录索引','查看配置','官方构筑示例，不计入赛事使用率。','选中并复制下方链接'],
  zh:['資訊','新品','規則','賽事','牌組','環境','查看詳情','返回資訊','複製連結','已複製','相關資訊','來源','原題','發布日期','來源更新','活動日期','發售日期','生效日期','報名開始','報名截止','地區','賽制','核驗日期','僅收錄公告標題與以下資料，暫無更多已核實內容。','進入圖鑑','查看牌組','查看規則','查看零件','暫時找不到這則資訊','資料截至','內容核驗','查看使用率','僅收錄索引','查看配置','官方構築範例，不計入賽事使用率。','選取並複製下方連結'],
  ja:['ニュース','新商品','ルール','大会','デッキ','環境','詳細を読む','ニュースに戻る','リンクをコピー','コピー済み','関連ニュース','出典','原題','公開日','更新日','開催日','発売日','適用日','受付開始','受付終了','地域','形式','確認日','現在確認できているのは見出しと以下の情報のみです。','カード図鑑','デッキ一覧','ルールを見る','パーツ図鑑','記事が見つかりません','集計期間末日','内容確認日','使用率','見出しのみ','構成を見る','公式デッキ例です。大会使用率の対象外です。','下のリンクを選択してコピー'],
  en:['News','Products','Rules','Events','Decks','Meta','Read more','Back to news','Copy link','Copied','Related updates','Source','Original title','Published','Updated','Event date','Release date','Effective date','Registration opens','Registration closes','Region','Format','Verified','Only the headline and listed details are available so far.','Card library','Browse decks','View rules','Parts library','Update not found','Coverage through','Brief checked','Usage','Index only','View combos','Official deck example. Excluded from tournament usage.','Select and copy the link below']
};
const esc=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const tr=lang=>words[lang]||words['zh-cn'];
const kind=(r,w)=>r.sourceScope==='official-event-schedule'?w[3]:w[({news:0,product:1,rules:2,event:3,deck:4,meta:5})[r.type]??0];
const day=r=>[r.publishedOn,r.sourceUpdatedOn].filter(Boolean).sort().at(-1)||r.eventOn||'';
const clock=d=>/^\d{4}-\d\d-\d\d$/.test(d||'')?`<time datetime="${d}">${d}</time>`:'';
const href=(r,l)=>'news.html?item='+encodeURIComponent(r.id)+'&lang='+encodeURIComponent(l);
const get=url=>fetch(url,{cache:'no-cache'}).then(r=>r.ok?r.json():{}).catch(()=>({}));
let briefs={},art={};
const ready=Promise.all([get('news-briefs.json?v=2026122601'),get('home-assets/covers.json')]).then(([a,b])=>{briefs=a||{};art=b||{}});
const brief=r=>Object.hasOwn(briefs,r.id)&&briefs[r.id].url===r.sourceUrl?briefs[r.id]:null;
const title=(r,l)=>brief(r)?.[l]?.title||r.title;
const picture=r=>{
 const p=art[r.game]?.asset;
 return /^home-assets\/covers\/[\w.-]+\.(?:jpg|png|webp)$/i.test(p)?`<span class="cc-art" aria-hidden="true"><img src="${p}" alt="" loading="lazy" decoding="async"></span>`:'';
};
const chevron='<svg class="cc-chevron" width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m7 4 6 6-6 6" stroke="currentColor" stroke-width="2"/></svg>';
function row(r,l,mode='list',date=day(r)){
 const w=tr(l),headline=title(r,l),snippet=brief(r)?.[l]?.points?.[0]||r.summary||'';
 const lead=mode==='lead',home=lead||mode==='home';
 return `<a data-news-link class="cc-story cc-${mode}${home?' home-update':''}" href="${esc(href(r,l))}">${picture(r)}<span class="cc-story-content"><span class="cc-kicker"><b>${esc(names[r.game])}</b><span>${esc(kind(r,w))}</span>${clock(date)}</span><strong>${esc(headline)}</strong>${(lead||mode==='list')&&snippet&&snippet!==headline?`<span class="cc-excerpt">${esc(snippet)}</span>`:''}${lead?`<span class="cc-read">${esc(w[6])} ${chevron}</span>`:''}</span>${lead?'':chevron}</a>`;
}
function story(root,id,items,l){
 const r=items.find(t=>t.id===id),w=tr(l);
 const url=new URL(location.href);url.searchParams.set('lang',l);history.replaceState(history.state,'',url);
 document.body.classList.add('cc-reading');
 const back=`<a class="cc-back" data-news-back href="news.html?lang=${esc(l)}">← ${esc(w[7])}</a>`;
 if(!r||!Object.hasOwn(names,r.game)){
   root.innerHTML=`<article data-news-detail>${back}<h1>${esc(w[28])}</h1></article>`;return;
 }
 const b=brief(r),facts=b?.[l],heading=title(r,l),name=names[r.game];
 const info=[[13,r.publishedOn],[14,r.sourceUpdatedOn===r.publishedOn?'':r.sourceUpdatedOn],[15,r.eventOn&&[r.eventOn,r.eventEndsOn].filter(Boolean).join(' – ')],[16,r.availableOn],[17,r.effectiveOn],[18,r.registrationOpensOn],[19,r.registrationClosesOn],[20,r.region],[21,r.format],[29,r.coverageThrough]].filter(([,v])=>v&&v!=='unknown');
 const dates=info.map(([key,val])=>`<div><dt>${esc(w[key])}</dt><dd>${esc(val)}</dd></div>`).join('');
 const points=facts?.points?.length?facts.points:r.summary?[r.summary]:[];
 const parts=r.game==='beyblade',type=r.type;
 const [section,label]=type==='rules'&&!parts?['rules',26]:type==='deck'||type==='event'?(parts?['configs',33]:['decks',25]):type==='meta'?['usage',31]:parts?['parts',27]:['cards',24];
 const domain=value=>{try{return new URL(value).hostname.replace(/^www\./,'')}catch{return ''}};
 const sources=[...new Set([r.sourceName||domain(r.sourceUrl),...(r.alternateSources||[]).map(x=>domain(x.url)),domain(r.resultSourceUrl),domain(r.dateEvidenceUrl)].filter(Boolean))];
 const related=items.filter(x=>x.game===r.game&&x.id!==r.id&&x.title!==r.title).slice(0,3);
 const canonical=new URL(href(r,l),location.href).href;
 document.title=heading+' · '+name+' — CARD COUNTRY';
 root.innerHTML=`<article data-news-detail class="cc-reader">
 <div class="cc-reader-nav">${back}<button type="button" data-news-copy><svg width="16" height="16" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2" aria-hidden="true"><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M4 16H3V3h13v1"/></svg><span aria-live="polite">${esc(w[8])}</span></button></div>
 <div data-copy-manual hidden><label>${esc(w[35])}<input readonly value="${esc(canonical)}"></label></div>
 <header class="cc-mast"><div><div class="cc-kicker"><b>${esc(name)}</b><span>${esc(kind(r,w))}</span>${clock(day(r))}</div><h1>${esc(heading)}</h1></div>${picture(r)}</header>
 <div class="cc-copy">${points.map(x=>`<p>${esc(x)}</p>`).join('')}${r.competitive===false&&type==='deck'?`<p>${esc(w[34])}</p>`:''}
 <div class="cc-native-deck"></div>${points.length?'':`<p class="cc-limited">${esc(w[23])}</p>`}
 ${dates?`<dl class="cc-facts">${dates}</dl>`:''}
 <div class="news-source"><p><b>${esc(w[11])}</b> ${sources.map(esc).join(' · ')}</p>${(r.originalTitle||r.title)!==heading?`<p><b>${esc(w[12])}</b> ${esc(r.originalTitle||r.title)}</p>`:''}
 <p>${r.status==='verified'&&r.verifiedOn?esc(w[22])+' '+clock(r.verifiedOn):esc(w[32])}${b?.checkedOn?' · '+esc(w[30])+' '+clock(b.checkedOn):''}</p></div>
 <a class="cc-topic" href="${r.game}-${section}.html?lang=${esc(l)}">${esc(name)} · ${esc(w[label])} ${chevron}</a></div>
 ${related.length?`<section class="cc-related"><h2>${esc(w[10])}</h2>${related.map(x=>row(x,l,'related')).join('')}</section>`:''}
 </article>`;
 const copy=root.querySelector('[data-news-copy]');
 copy.onclick=async()=>{try{await navigator.clipboard.writeText(canonical);const s=copy.querySelector('span');s.textContent=w[9];setTimeout(()=>s.textContent=w[8],2000)}
 catch{const box=root.querySelector('[data-copy-manual]');box.hidden=false;box.querySelector('input').select()}};
 const previous=document.referrer&&new URL(document.referrer);
 if(previous&&previous.origin===location.origin&&/\/(?:[a-z0-9-]+\.html)?$/.test(previous.pathname)&&!previous.searchParams.has('item')){
   const prev=root.querySelector('[data-news-back]');previous.searchParams.set('lang',l);prev.href=previous.href;
   prev.addEventListener('click',e=>{if(history.length>1&&e.button===0&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&new URL(document.referrer).searchParams.get('lang')===l){e.preventDefault();history.back()}});
 }
 if(type==='deck'||type==='event'){
   const host=root.querySelector('.cc-native-deck');
   Promise.resolve(window.NewsDecks?.mount(host,r,l)).then(()=>{if(host.textContent.trim())host.nextElementSibling?.matches('.cc-limited')&&host.nextElementSibling.remove()}).catch(()=>{});
 }
}
window.MetaNews={ready,title,href,row,story};
})();
