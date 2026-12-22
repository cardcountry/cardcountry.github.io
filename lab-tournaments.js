// Tournament deck picker. Keep the loaded game in one worker for both sides.
(()=>{
'use strict';
const games={ptcg:'Pokémon TCG',opcg:'ONE PIECE',gcg:'GUNDAM',unionarena:'UNION ARENA',riftbound:'Riftbound',marvel:'Marvel Hero Rush'};
const make=(tag,cls,value)=>{
  const el=document.createElement(tag);
  if(cls)el.className=cls;
  if(value!=null)el.textContent=value;
  return el;
};
const control=(tag,id,label)=>{
  const el=make(tag);
  el.id=id;
  if(label)el.setAttribute('aria-label',label);
  return el;
};
const button=(label,id)=>{
  const el=control('button',id||'');
  el.type='button';el.textContent=label;
  return el;
};
const norm=value=>window.MetaSearch?.normalize(value)??String(value).normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
function testFor(raw){
  const text=raw.trim();
  if(!text)return ()=>true;
  const variants=v=>window.MetaSearch?.queryVariants(v)??[norm(v)];
  const whole=variants(text),words=text.split(/\s+/);
  const terms=words.length>1?words.map(variants).filter(group=>group.length):[];
  return item=>whole.some(q=>item.search.includes(q))||
    (terms.length>1&&terms.every(group=>group.some(q=>item.search.includes(q))));
}
let catalog=null,view=null;
function release(){
  catalog?.worker.terminate();
  catalog=null;
}
function request(game){
  if(catalog?.game!==game)release();
  if(catalog){
    if(catalog.items)view.render(catalog.items);
    return;
  }
  try{
    const worker=new Worker('lab-tournament-worker.js?v=2026122204');
    const current=catalog={worker,game,items:null};
    const fail=()=>{
      if(current!==catalog)return;
      release();view?.fail();
    };
    worker.onerror=worker.onmessageerror=fail;
    worker.onmessage=({data})=>{
      if(current!==catalog)return;
      if(Array.isArray(data?.items)){
        current.items=data.items;
        view?.render(current.items);
      }else if(data?.selected)view?.accept(data.selected);
      else fail();
    };
    worker.postMessage({game});
  }catch{release();view?.fail()}
}
function close(){view?.dismiss();release()}
function open({game,lang,side,onSelect}){
  view?.dismiss();
  const t=(...texts)=>texts[({'zh-cn':0,zh:1,en:2,ja:3})[lang]??0];
  const trigger=document.activeElement;
  const dialog=control('dialog','labTournaments'),heading=make('header','lt-heading');
  dialog.setAttribute('aria-labelledby','ltTitle');
  dialog.dataset.side=side;
  const title=control('h2','ltTitle');
  title.textContent=t('赛事卡表','賽事牌組','Tournament decks','大会デッキ');
  const names=make('div','lt-titles');
  names.append(make('span','lt-game',games[game]),title);
  const quit=button('×','ltClose');quit.setAttribute('aria-label',t('关闭','關閉','Close','閉じる'));quit.autofocus=true;
  heading.append(make('b','lt-side',side),names,quit);
  const filters=make('div','lt-filters');
  const query=control('input','ltQuery',t('搜索赛事卡表','搜尋賽事牌組','Search tournament decks','大会デッキを検索'));
  query.type='search';query.maxLength=100;query.autocomplete='off';query.spellcheck=false;
  query.placeholder=t('卡组、选手、赛事或卡号','牌組、選手、賽事或卡號','Deck, player, event or card ID','デッキ・選手・大会・カード番号');
  const area=t('全部地区','全部地區','All regions','全地域'),style=t('全部赛制','全部賽制','All formats','全形式');
  const region=control('select','ltRegion',area),format=control('select','ltFormat',style);
  const reset=button(t('重置','重設','Reset','リセット'),'ltReset');
  filters.append(query,region,format,reset);
  const count=control('div','ltCount');count.setAttribute('role','status');
  const note={
    unionarena:t('日期为卡表公开日','日期為牌組公開日','Dates show deck publication','日付はデッキ公開日'),
    riftbound:t('仅主牌 40 张，含英雄','僅主牌 40 張，含英雄','40 main cards incl. champion','チャンピオンを含むメイン40枚のみ'),
    gcg:t('仅主牌 50 张','僅主牌 50 張','50 main cards only','メイン50枚のみ'),
    opcg:t('主牌 50 张 + 1 领袖','主牌 50 張 + 1 領袖','50 main cards + 1 leader','メイン50枚 ＋ リーダー1枚')
  }[game];
  const body=make('div','lt-body'),list=make('ul','lt-list');
  const hint=make('p','lt-hint'),more=button(t('显示更多','顯示更多','Show more','もっと見る'),'ltMore');
  const retry=button(t('重新载入','重新載入','Try again','再読み込み'),'ltRetry');
  body.append(list,hint,more,retry);dialog.append(heading,filters,count,body);
  let all=[],filtered=[],shown=0,pending=null,timer;
  function dismiss(){
    if(view!==session)return;
    if(pending!==null)release();
    clearTimeout(timer);
    view=null;
    if(dialog.open)dialog.close();
    dialog.remove();
    const next=trigger?.id&&document.getElementById(trigger.id);
    if(next&&next!==trigger)next.focus({preventScroll:true});
  }
  function fail(){
    pending=null;clearTimeout(timer);
    query.disabled=region.disabled=format.disabled=reset.disabled=true;
    more.hidden=hint.hidden=true;retry.hidden=false;
    body.scrollTop=0;list.replaceChildren();count.textContent=t('卡表读取失败，请重试。','牌組讀取失敗，請重試。','Could not load decks. Try again.','読み込めませんでした。再試行してください。');
  }
  function load(){
    query.disabled=region.disabled=format.disabled=reset.disabled=true;
    more.hidden=retry.hidden=hint.hidden=true;
    count.textContent=t('正在读取赛事卡表…','正在讀取賽事牌組…','Loading tournament decks…','大会デッキを読み込み中…');
    request(game);
  }
  function choose(item){
    if(!catalog||pending!==null)return;
    pending=item.key;
    try{catalog.worker.postMessage({key:pending})}catch{release();fail()}
  }
  function accept(selected){
    if(pending===null||selected.key!==pending)return;
    pending=null;
    try{if(onSelect(selected))dismiss()}
    catch{release();fail()}
  }
  function row(item){
    const card=make('li','lt-row'),art=make('div','lt-art');
    art.setAttribute('aria-hidden','true');
    if(item.image){
      const staging=make('div');
      BattleDeckBuilder.display(staging,[{id:item.coverId,code:item.coverId,name:item.name,image:item.image,qty:1}]);
      const img=staging.querySelector('img');
      if(img){
        img.alt='';img.decoding='async';
        img.addEventListener('error',()=>setTimeout(()=>{if(img.complete&&!img.naturalWidth)img.remove()},400));
        art.append(img);
      }
    }
    const info=make('div','lt-info');
    const header=make('div','lt-player');
    if(item.place)header.append(make('b','',item.place));
    if(item.player)header.append(make('span','',item.player));
    info.append(make('strong','lt-name',item.name));
    if(header.childElementCount)info.append(header);
    if(item.event)info.append(make('span','lt-event',item.event));
    const lines=make('div','lt-meta');
    const size=item.count+t(' 张',' 張',' cards',' 枚');
    lines.append(make('span','',[item.date,item.region,item.format,size].filter(Boolean).join(' · ')));
    if(/^https:\/\//i.test(item.source)){
      const source=make('a','lt-source',t('原表 ↗','原表 ↗','Source ↗','出典 ↗'));
      source.href=item.source;source.rel='noopener noreferrer';source.target='_blank';
      lines.append(source);
    }
    const use=button(t('选用','選用','Use','選択')+' '+side);
    use.className='lt-use';use.onclick=()=>choose(item);
    use.setAttribute('aria-label',[use.textContent,item.name,item.player,item.event,item.date].filter(Boolean).join(' · '));
    card.append(art,info,lines,use);
    return card;
  }
  function page(){
    const chunk=filtered.slice(shown,shown+20);
    const move=document.activeElement===more;
    list.append(...chunk.map(row));
    if(move&&chunk.length)list.children[shown].querySelector('.lt-use').focus();
    shown+=chunk.length;
    more.hidden=shown>=filtered.length;
  }
  function filter(){
    clearTimeout(timer);
    const test=testFor(query.value);
    filtered=all.filter(d=>(!region.value||d.region===region.value)&&(!format.value||d.format===format.value)&&test(d));
    count.textContent=t('卡表','牌組','Decks','デッキ')+' '+filtered.length+' / '+all.length;
    if(note)count.append(make('span','',note));
    hint.hidden=filtered.length>0;
    hint.textContent=all.length?t('没有符合条件的卡表。试试其他关键词或重置筛选。','沒有符合條件的牌組。試試其他關鍵字或重設篩選。','No matches. Try another term or reset the filters.','該当するデッキがありません。条件を変更してください。'):t('暂无可模拟的完整赛事卡表。','暫無可模擬的完整賽事牌組。','No complete tournament decks available yet.','使用可能な大会デッキはまだありません。');
    shown=0;list.replaceChildren();body.scrollTop=0;page();
  }
  function render(items){
    all=items;
    for(const [menu,field,label] of [[region,'region',area],[format,'format',style]]){
      const choices=[...new Set(items.map(d=>d[field]).filter(Boolean))].sort();
      menu.replaceChildren(new Option(label,''),...choices.map(v=>new Option(v,v)));
      menu.disabled=!choices.length;
    }
    query.disabled=reset.disabled=false;filter();
  }
  const session=view={render,fail,dismiss,accept};
  query.oninput=evt=>{clearTimeout(timer);if(!evt.isComposing)timer=setTimeout(filter,95)};
  query.onsearch=query.oncompositionend=region.onchange=format.onchange=filter;
  reset.onclick=()=>{query.value=region.value=format.value='';filter()};
  quit.onclick=dismiss;retry.onclick=load;more.onclick=page;
  dialog.oncancel=e=>{e.preventDefault();dismiss()};
  dialog.onclose=dismiss;
  document.body.append(dialog);dialog.showModal();load();
}
window.LabTournaments={open,close};
})();
