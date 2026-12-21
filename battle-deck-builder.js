(() => {
'use strict';
const uiText = value => globalThis.MetaLabToolsLocale?.t(value) ?? value;
const $ = id => document.getElementById(id);
const element = (tag, text) => { const el = document.createElement(tag); if (text != null) el.textContent = text; return el; };
const hosts = new Set(['www.pokemon-card.com','asia.pokemon-card.com','assets.tcgdex.net','images.pokemontcg.io','limitlesstcg.nyc3.cdn.digitaloceanspaces.com','en.onepiece-cardgame.com','www.onepiece-cardgame.com','img.egmanevents.com','www.gundam-gcg.com','www.unionarena-tcg.com','cmsassets.rgpub.io','marvel-tcg.janime.cn']);
function clean(rows) {
  if (rows == null) return [];
  if (!Array.isArray(rows) || rows.length > 200) throw Error(uiText('卡表最多支持 200 种卡'));
  const ids = new Set();
  return rows.map(row => {
    if (!row || !['id','name','code','image'].every(k=>typeof row[k]==='string' && row[k].length>0 && row[k].length<=1500) || !Number.isInteger(row.qty) || row.qty<1 || row.qty>999 || ids.has(row.id)) throw Error(uiText('卡表条目无效'));
    const url = new URL(row.image, location.href);
    if (!(url.origin===location.origin && (/^\/(marvel-cards|opcg-card-images)\/[\w.-]+$/.test(url.pathname)||(/^\/ua-card-images\/jp\/[A-Z0-9]+_[A-Z0-9-]+(?:_p\d+)?\.png$/.test(url.pathname)&&url.pathname==='/ua-card-images/jp/'+row.id.replace('/','_')+'.png'))) && !(url.protocol==='https:' && hosts.has(url.hostname))) throw Error(uiText('无法识别卡图来源'));
    ids.add(row.id);
    return {id:row.id,name:row.name,code:row.code,image:row.image,qty:row.qty,type:String(row.type||'').slice(0,100),edition:String(row.edition||'').slice(0,100)};
  });
}
const total = rows => rows.reduce((n,c)=>n+c.qty,0);
function artSources(card, forExport) {
  const original = new URL(card.image, location.href);
  if (original.origin === location.origin || !hosts.has(original.hostname)) return [original.href];
  const thumbnail = new URL('https://wsrv.nl/');
  thumbnail.searchParams.set('url', original.href);
  thumbnail.searchParams.set('w', '420');
  thumbnail.searchParams.set('output', 'webp');
  const blockedEmbed = ['www.unionarena-tcg.com','en.onepiece-cardgame.com','www.onepiece-cardgame.com'].includes(original.hostname);
  const preferThumbnail = blockedEmbed || (forExport && original.hostname !== 'assets.tcgdex.net');
  return preferThumbnail ? [thumbnail.href,original.href] : [original.href,thumbnail.href];
}
let lookup;
function uaPreview(card){
 const url=new URL(card.image,location.href);
 if(url.hostname!=='www.unionarena-tcg.com')return null;
 if(!lookup)lookup=new Promise(resolve=>{
   const tag=document.createElement('script');
   tag.src='ua-zh/prints.js?v=2026121901';
   tag.onload=()=>resolve(self.UA_PRINT_PREVIEWS);
   tag.onerror=()=>{lookup=null;resolve(null)};
   document.head.append(tag);
 });
 return lookup.then(lib=>lib?.preview(card.id)||'');
}
function cardThumbnail(card) {
  const img = element('img');
  img.loading='lazy';img.referrerPolicy='no-referrer';img.alt=card.name;
  function render(preview){
   const sources=preview?[preview,card.image]:artSources(card,false);
   img.onerror=()=>{
    if(sources.length)img.src=sources.shift();
    else img.alt=card.name+uiText(' · 图片暂时未载入');
   };
   img.src=sources.shift();
  }
  const loading=uaPreview(card);
  if(loading)loading.then(render);else render('');
  return img;
}
async function exportArt(card) {
  const preview=await uaPreview(card);
  const urls=preview?[preview]:artSources(card,true);
  for(const url of urls){
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.referrerPolicy = 'no-referrer';
    const ready = await new Promise(resolve => {
      const finish = ok => { clearTimeout(timer); img.onload = img.onerror = null; resolve(ok); };
      const timer = setTimeout(() => finish(false), 18000);
      img.onload = () => finish(true);
      img.onerror = () => finish(false);
      img.src = url;
    });
    if (ready) return img;
  }
  throw Error(uiText('未能载入 ') + card.code + uiText(' 的卡图，请稍后重试'));
}
function tile(card) {
  const figure = element('figure');
  const img = cardThumbnail(card);
  figure.append(img,element('figcaption',card.name),element('small',card.code));
  if(card.edition){const badge=element('small',card.edition);badge.className='deck-print';figure.append(badge);}
  return figure;
}
function composition(rows) {
  const groups = new Map();
  for(const card of rows) {
    const type=card.type||uiText('未分类');
    groups.set(type,(groups.get(type)||0)+card.qty);
  }
  return [...groups].sort((a,b)=>b[1]-a[1] || a[0].localeCompare(b[0]));
}
function display(host, rows) {
  if (!rows?.length) return;
  const area=element('section'); area.className='built-deck';
  area.append(element('h3',uiText('本场卡表 · ')+total(rows)+uiText(' 张')));
  const counts=composition(rows);
  const caption=element('p',counts.length+uiText(' 类 · ')+counts.map(([type,n])=>type+' '+n+uiText(' 张')).join(' / '));
  caption.className='deck-composition';area.append(caption);
  const grid=element('div'); grid.className='deck-card-grid';
  for (const card of rows) {const f=tile(card); f.append(element('b','×'+card.qty)); grid.append(f);}
  area.append(grid); host.append(area);
}
let family='', needFacets=true;
let worker, workerGame, seq=0, limit=24, selected=[], commit, timer;
function button(label, action) {const b=element('button',label); b.type='button'; b.addEventListener('click',action); return b;}
function tally() {
  $('builtCount').textContent=selected.length+uiText(' 种 · ')+total(selected)+uiText(' 张');
  const list=$('builtSelection'); list.replaceChildren();
  for(const card of selected) {
    const row=element('div'); row.className='deck-quantity';
    const minus=button('−',()=>change(card,-1)); minus.ariaLabel=uiText('减少 ')+card.name;
    const plus=button('＋',()=>change(card,1)); plus.ariaLabel=uiText('增加 ')+card.name;
    row.append(element('span',card.name+' · '+card.code+(card.edition?' · '+card.edition:'')),minus,element('b',card.qty),plus);
    list.append(row);
  }
}
function change(card, by) {
  const found=selected.find(c=>c.id===card.id);
  if(found) {found.qty=Math.min(999,found.qty+by); if(!found.qty)selected=selected.filter(c=>c!==found);}
  else if(by>0 && selected.length<200) selected.push({...card,qty:1});
  tally();
}
function search() {
  clearTimeout(timer);
  const request=++seq;
  timer=setTimeout(()=>worker?.postMessage({seq:request,/* BP02 · Doomsday */game:workerGame,locale:document.documentElement.lang,query:$('builtSearch').value,limit,family,type:$('deckType').value,set:$('deckSet').value,art:$('deckArt').value,facets:needFacets}),90);
}
function open(game, rows, save) {
  selected=clean(rows); commit=save; resetFilters(); needFacets=true;
  if(workerGame!==game || !worker) {
    worker?.terminate(); workerGame=game;
    worker=new Worker('battle-deck-catalog.js?v=2026122101');
    worker.onmessage=({data})=>{
      if(data.seq!==seq)return;
      const results=$('builtResults');results.replaceChildren();
      $('builtMore').hidden=data.error || data.rows.length>=data.total;
      $('builtStatus').textContent=data.error?uiText('图鉴读取失败，请重新打开制作卡表。'):data.total?uiText('找到 ')+data.total+uiText(' 张卡'):uiText('没有匹配卡牌，可换卡名或卡号搜索。');
      if(data.error){worker.terminate();worker=null;return;}
      if(data.facets){
        $('deckArt').options[1].hidden=!data.facets.hasAlt;
        for(const [id,values] of [['deckType',data.facets.types],['deckSet',data.facets.sets]]) {
          const field=$(id),value=field.value;field.length=1;
          for(const v of values)field.add(new Option(v,v));
          field.value=value;
        }
        needFacets=false;
      }
      if(data.rows.some(x=>x.translation)&&document.documentElement.lang.startsWith('zh')){
        const by=element('a','路基亞 · rugiacreation.com');by.href='https://rugiacreation.com/ua/search?Name=HK';by.target='_blank';by.rel='noopener';
        $('builtStatus').append(' · ',by);
      }
      for(const {translation,...c} of data.rows){
        const locale=document.documentElement.lang;
        const translated=translation&&locale.startsWith('zh')?(locale==='zh-Hant'||locale==='zh'?translation[0]:translation[1]||translation[0]):null;
        const wrap=element('div');wrap.className='deck-pick';const b=button('',()=>change(c,1));b.ariaLabel=uiText('加入 ')+c.name+' '+c.code;b.append(tile(translated?{...c,name:translated}:c));if(translated)b.ariaLabel=uiText('加入 ')+translated+' '+c.code;wrap.append(b);
        if(c.versions>1&&!family){
          const variants=button(uiText('选版本 · ')+c.versions,()=>{resetFilters();family=c.family;$('deckFamily').hidden=false;search();});
          wrap.append(variants);
        }
        results.append(wrap);
      }
    };
    worker.onerror=()=>{$('builtStatus').textContent=uiText('图鉴读取失败，请重新打开制作卡表。');worker?.terminate();worker=null;};
  }
  $('builtResults').replaceChildren();$('builtStatus').textContent=uiText('正在读取图鉴…');$('builtMore').hidden=true;
  $('builtSearch').value=''; tally(); $('builtDialog').showModal();search();
}
function resetFilters(){
  limit=24;family='';$('deckFamily').hidden=true;
  for(const id of ['builtSearch','deckType','deckSet','deckArt'])$(id).value='';
}
for(const id of ['deckType','deckSet','deckArt'])$(id).onchange=()=>{limit=24;search();};
for(const id of ['deckFamily','deckReset'])$(id).onclick=()=>{resetFilters();search();};
$('builtSearch').oninput=()=>{limit=24;search();};
$('builtMore').onclick=()=>{limit+=24;search();};
$('builtCancel').onclick=()=>$('builtDialog').close();
$('builtApply').onclick=()=>{commit(clean(selected));$('builtDialog').close();};
async function restoreTypes(game,rows) {
  if(!game || !rows?.some(c=>!c.type)) return rows;
  const index=new Worker('battle-deck-catalog.js?v=2026122101');
  try{
    const metadata=await new Promise((resolve,reject)=>{
      const timeout=setTimeout(()=>reject(Error(uiText('图鉴读取超时，请重试'))),15000);
      index.onmessage=({data})=>{clearTimeout(timeout);data.metadata?resolve(data.metadata):reject(Error(uiText('图鉴读取失败，请重试')));};
      index.onerror=()=>{clearTimeout(timeout);reject(Error(uiText('图鉴读取失败，请重试')));};
      index.postMessage({game,ids:rows.filter(c=>!c.type).map(c=>c.id)});
    });
    const byId=new Map(metadata.map(c=>[c.id,c]));
    return rows.map(c=>c.type?c:{...c,...byId.get(c.id),type:byId.get(c.id)?.type||uiText('未分类')});
  }finally{index.terminate();}
}
async function appendPng(base,rows,game) {
  if(!rows?.length)return base;
  rows=await restoreTypes(game,rows);
  const counts=composition(rows), summaryRows=Math.ceil(counts.length/3);
  const width=base.width, col=5, step=(width-60)/col, height=Math.ceil(rows.length/col)*280+100+summaryRows*34;
  if(base.height+height>32000)throw Error(uiText('战报过长，请使用打印 / PDF'));
  const canvas=element('canvas');canvas.width=width;canvas.height=base.height+height;
  const ctx=canvas.getContext('2d');ctx.fillStyle='#12161d';ctx.fillRect(0,0,width,canvas.height);ctx.drawImage(base,0,0);
  ctx.fillStyle='white';ctx.font='bold 28px system-ui';ctx.fillText(uiText('卡表 · ')+total(rows)+uiText(' 张 · ')+counts.length+uiText(' 类'),30,base.height+44);
  ctx.font='22px system-ui';
  counts.forEach(([type,n],i)=>ctx.fillText(type+' · '+n+uiText(' 张'),30+i%3*340,base.height+80+Math.floor(i/3)*34,325));
  let next=0;
  async function draw(){while(next<rows.length){
    const i=next++,c=rows[i],x=30+(i%col)*step,y=base.height+66+summaryRows*34+Math.floor(i/col)*280;
    let img;
    try{img=await exportArt(c)}catch(error){
      if(game!=='unionarena')throw error;
      const label=({ja:'画像なし',en:'Text only','zh-Hant':'僅卡文'})[document.documentElement.lang]||'仅文字';
      ctx.save();ctx.fillStyle='#222831';ctx.fillRect(x,y,step-12,220);ctx.fillStyle='#d94355';ctx.fillRect(x,y,step-12,5);
      ctx.fillStyle='#ddd';ctx.font='bold 15px system-ui';ctx.fillText('UNION ARENA',x+8,y+30,step-28);
      ctx.fillStyle='white';ctx.font='bold 18px system-ui';ctx.fillText(c.name,x+8,y+95,step-28);ctx.font='14px system-ui';ctx.fillText(c.code,x+8,y+124,step-28);
      ctx.fillStyle='#ffbdc5';ctx.fillText(label,x+8,y+198,step-28);ctx.restore();canvas.dataset.textOnly=String(Number(canvas.dataset.textOnly||0)+1);
    }
    if(img){
    const scale = Math.min((step-12)/img.width,220/img.height);
    ctx.drawImage(img,x,y,img.width*scale,img.height*scale);}
    ctx.fillStyle='white';ctx.font='bold 17px system-ui';ctx.fillText(c.name,x,y+242,step-12);ctx.fillText(c.code+'  ×'+c.qty,x,y+264,step-12);
  }}
  await Promise.all(Array.from({length:Math.min(rows.length,8)},draw));return canvas;
}
window.BattleDeckBuilder={clean,total,display,open,appendPng,restoreTypes};
})();
