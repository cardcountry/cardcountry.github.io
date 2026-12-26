/* Same-origin, read-only lists. A source URL is an identity key, never a destination. */
(()=>{
  'use strict';
  const strings={
    'zh-cn':['完整卡表','张','赛事卡表','份','官方构筑示例 · 不计入赛事使用率','领袖','正在读取卡表…','暂时无法读取卡表','重试','选手','成绩'],
    zh:['完整牌組','張','賽事牌組','份','官方構築範例 · 不計入賽事使用率','領袖','正在讀取牌組…','暫時無法讀取牌組','重試','選手','成績'],
    en:['Full deck','cards','Tournament decks','lists','Official example · excluded from tournament usage','Leader','Loading decks…','Decks unavailable','Retry','Player','Result'],
    ja:['デッキリスト','枚','大会デッキ','件','公式構築例 · 大会使用率の集計対象外','リーダー','デッキを読込中…','デッキを読み込めません','再試行','選手','成績']
  };
  const catalog=new Map(), mounted=new WeakMap();
  function get(file){
    if(!catalog.has(file)){
      const promise=fetch(new URL('/'+file,location.origin),{mode:'same-origin',redirect:'error',credentials:'omit',cache:'no-cache'}).then(async response=>{
        if(!response.ok)throw Error('file');
        if(file.endsWith('.json'))return response.json();
        // Legacy feeds hold JSON literals. Do not run game code on the story page.
        const raw=await response.text();
        return [...raw.matchAll(/const events=(\[.*?\]);/g)].flatMap(m=>JSON.parse(m[1]));
      }).catch(e=>{catalog.delete(file);throw e});
      catalog.set(file,promise);
    }
    return catalog.get(file);
  }
  function route(i){
    if(i.type==='event'&&i.game==='gcg'&&i.eventOn&&Number.isInteger(i.listCount)&&i.listCount>0)return 'gcg-events';
    if(i.type!=='deck')return '';
    const key=i.semanticKey||'';
    if(i.game==='ptcg'&&key.startsWith('ptcg-official60|'))return 'ptcg-decks';
    if(i.game==='opcg'&&key.startsWith('opcg-auto-'))return 'opcg-decks';
    if(i.game==='unionarena'&&key.startsWith('ua-official|'))return 'ua-official-decks';
    return '';
  }
  function canonical(value){
    const u=new URL(value);u.searchParams.sort();return u.href;
  }
  function valid(cards,total){
    return cards.length&&cards.every(([code,n])=>typeof code==='string'&&code.trim()&&Number.isInteger(n)&&n>0)&&cards.reduce((n,c)=>n+c[1],0)===total;
  }
  async function collect(i,source){
    const data=await get('auto-data/'+source+'.json');
    if(source==='gcg-events'){
      const same=e=>e.sourceUrl===i.sourceUrl&&e.date===i.eventOn;
      const events=data.events.filter(same);
      if(events.length>1)return [];
      let rows=events[0]?.results||[];
      if(rows.length<i.listCount){
        const supplements=await Promise.all(['gcg-event-increment.js','gcg-jp-recent.js'].map(get));
        const extra=supplements.flat().filter(same);
        if(extra.length!==1||events[0]&&events[0].id!==extra[0].id)return [];
        rows=rows.concat(extra[0].results);
      }
      if(rows.length!==i.listCount||new Set(rows.map(d=>d.id)).size!==rows.length||rows.some(d=>!d.id||!valid(d.main,50)||d.side?.length))return [];
      const names=await get('gcg-official-text.json').catch(()=>null);
      return rows.slice().sort((a,b)=>a.place-b.place).map(d=>({player:d.player,result:d.placementLabel,cards:d.main,total:50,names:names?.cards}));
    }
    const ptcg=i.game==='ptcg',ua=i.game==='unionarena';
    const rows=data.decks.filter(d=>ptcg?i.semanticKey==='ptcg-official60|'+d.id&&d.url===i.sourceUrl&&d.eventOn===i.eventOn:
      ua?i.semanticKey==='ua-official|'+d.deckCode&&d.recipe===i.sourceUrl&&d.kind==='official-recommended'&&d.competitive===false:
      i.semanticKey===d.id&&d.date===i.eventOn&&canonical(d.sourceUrl)===canonical(i.sourceUrl)&&!!d.leader);
    if(rows.length!==1)return [];
    const d=rows[0],total=ptcg?60:50;
    const cards=d.cards.map(c=>[ptcg?[c.set,c.no].filter(Boolean).join(' '):ua?c.officialPrintNumber||c.number:c.code,c.copies??c.qty,c.name]);
    if(!valid(cards,total))return [];
    return [{total,cards,ua,player:d.player,result:d.rank||d.placement,venue:d.venue||[d.event,d.host].filter(Boolean).join(' · '),leader:d.leader}];
  }
  function node(tag,cl,text){
    const e=document.createElement(tag);
    if(cl)e.className=cl;
    if(text!=null)e.textContent=text;
    return e;
  }
  function draw(rows,t,lang){
    const multi=rows.length>1,box=node('section','cc-news-decks');
    const count=(n,unit)=>String(n)+(lang==='en'?' ':'')+unit;
    if(multi)box.append(node('h2','nd-heading',t[2]+' · '+count(rows.length,t[3])));
    for(const deck of rows){
      const details=node('details','nd-list'),summary=node('summary','nd-toggle');
      const key=[deck.result,deck.player].filter(Boolean).join(' · ');
      summary.append(node('strong','',multi?key:t[0]),node('span','nd-size',count(deck.total,t[1])));
      details.append(summary);
      if(!multi)details.open=true;
      const desc=[deck.ua?t[4]:'',!multi&&key,deck.venue,deck.leader?t[5]+' '+deck.leader:''].filter(Boolean).join(' · ');
      if(desc)details.append(node('p','nd-desc',desc));
      const list=node('ul','nd-cards');
      for(const [code,qty,name] of deck.cards){
        const card=node('li','nd-row'),label=node('span','nd-label');
        const translated=deck.names?.[code]?.[lang==='zh-cn'?'zh':lang]?.name;
        if(name||translated)label.append(node('span','nd-name',name||translated));
        label.append(node('small','nd-code',code));
        card.append(label,node('b','nd-qty','×'+qty));
        list.append(card);
      }
      details.append(list);box.append(details);
    }
    return box;
  }
  async function mount(host,item,lang){
    const token={};mounted.set(host,token);host.replaceChildren();
    const source=route(item);if(!source)return;
    const t=Object.hasOwn(strings,lang)?strings[lang]:strings['zh-cn'];
    const status=node('p','nd-status',t[6]);status.setAttribute('role','status');host.append(status);
    try{
      const rows=await collect(item,source);
      if(mounted.get(host)!==token)return;
      if(rows.length)host.replaceChildren(draw(rows,t,lang));else host.replaceChildren();
    }catch{
      if(mounted.get(host)!==token)return;
      status.textContent=t[7]+' ';
      const button=node('button','nd-retry',t[8]);button.type='button';
      button.addEventListener('click',()=>mount(host,item,lang));status.append(button);
    }
  }
  window.NewsDecks={mount};
})();
