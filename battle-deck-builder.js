(() => {
'use strict';
const $ = id => document.getElementById(id);
const element = (tag, text) => { const el = document.createElement(tag); if (text != null) el.textContent = text; return el; };
const hosts = new Set(['www.pokemon-card.com','asia.pokemon-card.com','assets.tcgdex.net','images.pokemontcg.io','limitlesstcg.nyc3.cdn.digitaloceanspaces.com','en.onepiece-cardgame.com','www.onepiece-cardgame.com','img.egmanevents.com','www.gundam-gcg.com','www.unionarena-tcg.com','cmsassets.rgpub.io','marvel-tcg.janime.cn']);
function clean(rows) {
  if (rows == null) return [];
  if (!Array.isArray(rows) || rows.length > 200) throw Error('卡表最多支持 200 种卡');
  const ids = new Set();
  return rows.map(row => {
    if (!row || !['id','name','code','image'].every(k=>typeof row[k]==='string' && row[k].length>0 && row[k].length<=1500) || !Number.isInteger(row.qty) || row.qty<1 || row.qty>999 || ids.has(row.id)) throw Error('卡表条目无效');
    const url = new URL(row.image, location.href);
    if (!(url.origin===location.origin && /^\/(marvel-cards|opcg-card-images)\/[\w.-]+$/.test(url.pathname)) && !(url.protocol==='https:' && hosts.has(url.hostname))) throw Error('无法识别卡图来源');
    ids.add(row.id);
    return {id:row.id,name:row.name,code:row.code,image:row.image,qty:row.qty};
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
function cardThumbnail(card) {
  const img = element('img');
  const sources = artSources(card, false);
  img.loading = 'lazy';
  img.referrerPolicy = 'no-referrer';
  img.alt = card.name;
  img.onerror = () => {
    if (sources.length) img.src = sources.shift();
    else img.alt = card.name + ' · 图片暂时未载入';
  };
  img.src = sources.shift();
  return img;
}
async function exportArt(card) {
  for (const url of artSources(card, true)) {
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
  throw Error('未能载入 ' + card.code + ' 的卡图，请稍后重试');
}
function tile(card) {
  const figure = element('figure');
  const img = cardThumbnail(card);
  figure.append(img,element('figcaption',card.name),element('small',card.code));
  return figure;
}
function display(host, rows) {
  if (!rows?.length) return;
  const area=element('section'); area.className='built-deck';
  area.append(element('h3','本场卡表 · '+total(rows)+' 张'));
  const grid=element('div'); grid.className='deck-card-grid';
  for (const card of rows) {const f=tile(card); f.append(element('b','×'+card.qty)); grid.append(f);}
  area.append(grid); host.append(area);
}
let worker, workerGame, seq=0, limit=24, selected=[], commit, timer;
function button(label, action) {const b=element('button',label); b.type='button'; b.addEventListener('click',action); return b;}
function tally() {
  $('builtCount').textContent=selected.length+' 种 · '+total(selected)+' 张';
  const list=$('builtSelection'); list.replaceChildren();
  for(const card of selected) {
    const row=element('div'); row.className='deck-quantity';
    const minus=button('−',()=>change(card,-1)); minus.ariaLabel='减少 '+card.name;
    const plus=button('＋',()=>change(card,1)); plus.ariaLabel='增加 '+card.name;
    row.append(element('span',card.name+' · '+card.code),minus,element('b',card.qty),plus);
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
  timer=setTimeout(()=>worker?.postMessage({seq:request,game:workerGame,query:$('builtSearch').value,limit}),90);
}
function open(game, rows, save) {
  selected=clean(rows); commit=save; limit=24;
  if(workerGame!==game || !worker) {
    worker?.terminate(); workerGame=game;
    worker=new Worker('battle-deck-catalog.js?v=2026120403');
    worker.onmessage=({data})=>{
      if(data.seq!==seq)return;
      const results=$('builtResults');results.replaceChildren();
      $('builtMore').hidden=data.error || data.rows.length>=data.total;
      $('builtStatus').textContent=data.error?'图鉴读取失败，请重新打开制作卡表。':data.total?'找到 '+data.total+' 张卡':'没有匹配卡牌，可换卡名或卡号搜索。';
      if(data.error){worker.terminate();worker=null;return;}
      for(const c of data.rows){const b=button('',()=>change(c,1));b.ariaLabel='加入 '+c.name+' '+c.code;b.append(tile(c));results.append(b);}
    };
    worker.onerror=()=>{$('builtStatus').textContent='图鉴读取失败，请重新打开制作卡表。';worker?.terminate();worker=null;};
  }
  $('builtResults').replaceChildren();$('builtStatus').textContent='正在读取图鉴…';$('builtMore').hidden=true;
  $('builtSearch').value=''; tally(); $('builtDialog').showModal();search();
}
$('builtSearch').oninput=()=>{limit=24;search();};
$('builtMore').onclick=()=>{limit+=24;search();};
$('builtCancel').onclick=()=>$('builtDialog').close();
$('builtApply').onclick=()=>{commit(clean(selected));$('builtDialog').close();};
async function appendPng(base,rows) {
  if(!rows?.length)return base;
  const width=base.width, col=5, step=(width-60)/col, height=Math.ceil(rows.length/col)*280+100;
  if(base.height+height>32000)throw Error('战报过长，请使用打印 / PDF');
  const canvas=element('canvas');canvas.width=width;canvas.height=base.height+height;
  const ctx=canvas.getContext('2d');ctx.fillStyle='#12161d';ctx.fillRect(0,0,width,canvas.height);ctx.drawImage(base,0,0);
  ctx.fillStyle='white';ctx.font='bold 28px system-ui';ctx.fillText('本场卡表 · '+total(rows)+' 张',30,base.height+44);
  let next=0;
  async function draw(){while(next<rows.length){
    const i=next++,c=rows[i],x=30+(i%col)*step,y=base.height+66+Math.floor(i/col)*280;
    const img = await exportArt(c);
    const scale = Math.min((step-12)/img.width,220/img.height);
    ctx.drawImage(img,x,y,img.width*scale,img.height*scale);
    ctx.fillStyle='white';ctx.font='bold 17px system-ui';ctx.fillText(c.name,x,y+242,step-12);ctx.fillText(c.code+'  ×'+c.qty,x,y+264,step-12);
  }}
  await Promise.all(Array.from({length:Math.min(rows.length,8)},draw));return canvas;
}
window.BattleDeckBuilder={clean,total,display,open,appendPng};
})();
