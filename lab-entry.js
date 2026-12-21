(()=>{
 const h=document.documentElement,group=h.dataset.pageGame||document.querySelector('#studioGame')?.value;
 const translate=()=>h.lang==='ja'?3:h.lang==='en'?2:/Hant|TW/i.test(h.lang)?1:0;
 const dest=document.querySelector('.ml-topic-grid')||document.querySelector('.home-hero-actions')||document.querySelector('.studio-actions')||document.querySelector('main');
 if(!dest)return;
 const category=dest.matches('.ml-topic-grid'),building=dest.matches('.studio-actions'),home=dest.matches('.home-hero-actions');
 const links=[];
 function add(duel){
  const a=document.createElement('a');
  if(category){
    a.className='ml-topic-card';
    a.innerHTML='<span class="ml-topic-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="'+(duel?'M3 21 18 6M15 3h6v6M3 3l6 6M15 15l6 6M3 15v6h6':'M17 10A7 7 0 1 1 3 10a7 7 0 1 1 14 0M15 15l6 6M10 6v8M6 10h8')+'"/></svg></span><span class="ml-topic-copy"><strong></strong><small></small></span>';
    dest.append(a)
  }else{
    if(home)a.className='home-action-secondary';
    a.style.cssText='display:inline-flex;align-items:center;justify-content:center;min-height:44px;border:1px solid #b34453;border-radius:7px;color:#ffe0e4;background:#431825;padding:9px 15px;text-decoration:none;font-weight:750;gap:.4em';
    if(home||building)dest.append(a);else dest.prepend(a)
  }
  links.push({a,duel})
 }
 if(!building)add(false);if(category||building)add(true);
 function write(){
  const i=translate(),lang=['zh-cn','zh','en','ja'][i];
  for(const {a,duel} of links){
   a.href='ai.html?mode='+(duel?'duel':'search')+'&game='+encodeURIComponent(group||'all')+'&lang='+lang;
   const label=duel?['模拟对战','模擬對戰','Simulate','対戦分析'][i]:['AI 搜索','AI 搜尋','AI search','AI 検索'][i];
   if(category){
    a.querySelector('strong').textContent=label;
    a.querySelector('small').textContent=(duel?['对比两套配置，查看模拟结果与改进建议。','比較兩套配置，查看模擬結果與建議。','Compare two builds and inspect simulated results.','2つの構成を比較し、試算と改善点を確認。']:['一句话查图鉴、赛事与构筑。','一句話查圖鑑、賽事與構築。','Search the catalog, events and builds.','図鑑・大会・構築を横断検索。'])[i]
   }else a.textContent=label;
  }
 }
 new MutationObserver(write).observe(h,{attributeFilter:['lang']});write()
})();
