(() => {
  'use strict';
  const el=id=>document.getElementById(id);
  const games=window.METALAB_SECTIONS?.games||{};
  const gameSelect=el('eventsGame');
  const hasGame=value=>typeof value==='string'&&Object.hasOwn(games,value);
  const query=new URLSearchParams(location.search);
  let game=hasGame(query.get('game'))?query.get('game'):'';
  if(!query.has('game'))try{
    const saved=sessionStorage.getItem('metalab-event-game');
    if(hasGame(saved))game=saved;
  }catch{}
  const words={
    'zh-cn':{
      title:'店家活动报名',library:'资料库',back:'返回资料库',gameBack:'返回',calendar:'活动日历',
      myGame:'我的游戏',allGames:'选择游戏',tools:'备赛与战报',gameHelp:'切换游戏可查看对应卡表和本机战报，不影响上方活动。',prepare:'查看卡表',myRecords:'我的战报',
      loading:'正在读取活动…',eventPlaceholder:'店家活动',date:'日期',time:'时间（马来西亚）',venue:'地点',fee:'报名费',deadline:'报名截止',
      openForm:'前往报名',eventNote:'活动安排与报名状态以报名页为准。',unknown:'待公布',closed:'暂未开放报名',listed:'报名开放',preparing:'活动资料准备中',preparingText:'请留意店家后续公布的活动安排。',failed:'暂时无法读取活动资料，请直接前往报名页查看。',enter:'打开报名页',details:'查看活动详情',offline:'暂未同步'
    },
    zh:{
      title:'店家活動報名',library:'資料庫',back:'返回資料庫',gameBack:'返回',calendar:'活動日曆',
      myGame:'我的遊戲',allGames:'選擇遊戲',tools:'備賽與戰報',gameHelp:'切換遊戲可查看對應牌組和本機戰報，不影響上方活動。',prepare:'查看牌組',myRecords:'我的戰報',
      loading:'正在讀取活動…',eventPlaceholder:'店家活動',date:'日期',time:'時間（馬來西亞）',venue:'地點',fee:'報名費',deadline:'報名截止',
      openForm:'前往報名',eventNote:'活動安排與報名狀態以報名頁為準。',unknown:'待公布',closed:'暫未開放報名',listed:'報名開放',preparing:'活動資料準備中',preparingText:'請留意店家後續公布的活動安排。',failed:'暫時無法讀取活動資料，請直接前往報名頁查看。',enter:'開啟報名頁',details:'查看活動詳情',offline:'尚未同步'
    },
    ja:{
      title:'店舗イベント申込',library:'情報庫',back:'情報庫へ戻る',gameBack:'戻る',calendar:'イベントカレンダー',
      myGame:'ゲーム',allGames:'ゲームを選択',tools:'デッキと戦績',gameHelp:'ゲームを切り替えるとデッキとこの端末の戦績が変わります。上のイベントは変わりません。',prepare:'デッキを見る',myRecords:'自分の戦績',
      loading:'読み込み中…',eventPlaceholder:'店舗イベント',date:'日付',time:'開始時刻（MYT）',venue:'会場',fee:'参加費',deadline:'申込締切',
      openForm:'申込へ進む',eventNote:'日程と受付状況は申込ページでご確認ください。',unknown:'未発表',closed:'受付停止中',listed:'受付中',preparing:'イベント情報を準備中',preparingText:'店舗からの次の発表をお待ちください。',failed:'イベント情報を取得できません。申込ページでご確認ください。',enter:'申込ページへ',details:'詳細を見る',offline:'未取得'
    },
    en:{
      title:'Store registration',library:'Library',back:'Back to library',gameBack:'Back to',calendar:'Event calendar',
      myGame:'My game',allGames:'Choose a game',tools:'Decks & records',gameHelp:'Choose a game for decks and local records. This does not change the event above.',prepare:'View decks',myRecords:'My records',
      loading:'Loading…',eventPlaceholder:'Store event',date:'Date',time:'Start time (MYT)',venue:'Venue',fee:'Entry fee',deadline:'Signup deadline',
      openForm:'Register for event',eventNote:'Confirm the schedule and availability on the signup page.',unknown:'To be announced',closed:'Registration not open',listed:'Registration open',preparing:'Event details coming soon',preparingText:'Watch for the store’s next event announcement.',failed:'Event details are unavailable. Open the registration page for the latest information.',enter:'Open registration',details:'View event details',offline:'Not synced'
    }
  };
  let event=null, failed=false;
  for(const [id,G] of Object.entries(games)){
    gameSelect.append(new Option(G.code,id));
  }
  gameSelect.value=game;
  const lang=()=>Object.hasOwn(words,el('homeLang').value)?el('homeLang').value:'zh-cn';
  function url(file,includeGame=false){
    const u=new URL(file,location.href);
    u.searchParams.set('lang',lang());
    if(includeGame&&game)u.searchParams.set('game',game);
    return u.href;
  }

  function render(){
    const t=words[lang()];
    for(const node of document.querySelectorAll('[data-events-copy]')){
      node.textContent=t[node.dataset.eventsCopy];
    }
    document.title=t.title+' — META LAB';
    el('afterBattle').href=url('battle-records.html',true);
    el('eventDecks').href=url(game?game+'-decks.html':'index.html?connectionCheck=202611230219#games');
    el('eventBack').href=url(game?game+'.html':'index.html?connectionCheck=202611230219');
    el('eventBack').textContent=game?t.gameBack+' '+games[game].code:t.back;
    el('eventCalendar').href=url('calendar.html');
    const register=new URL(url('https://register.cardcountrymetalab.run.place/',true));
    const id=event?.id;
    if((typeof id==='string'&&id.trim())||Number.isSafeInteger(id))register.searchParams.set('event',String(id));
    el('eventRegister').href=register.href;

    const details=el('eventDetails');
    const button=el('eventRegister').querySelector('span');
    if(!event){
      details.dataset.state=failed?'failed':'loading';
      if(failed){
        el('eventStatus').textContent=t.offline;
        el('eventMessage').textContent=t.failed;
      }
      button.textContent=t.enter;
      return;
    }
    const preparing=!event.date&&!event.time&&!event.venue&&!event.open;
    details.dataset.state=preparing?'preparing':event.open?'listed':'closed';
    el('eventTitle').textContent=preparing?t.preparing:event.title||t.eventPlaceholder;
    el('eventSubtitle').textContent=preparing?'':event.subtitle;
    el('eventStatus').textContent=event.open?t.listed:t.closed;
    el('eventMessage').textContent=preparing?t.preparingText:'';
    button.textContent=event.open?t.openForm:t.details;
    for(const [field,id] of Object.entries({date:'eventDate',time:'eventTime',venue:'eventVenue',fee:'eventFee',deadline:'eventDeadline'})){
      const value=event[field].trim();
      // Only the date fields can contain ISO separators. Venue and price are verbatim.
      el(id).textContent=!value?t.unknown:
        field==='date'||field==='deadline'?value.replace(/^(\d{4})-(\d\d)-(\d\d)(?:T(?=\d\d:))?/,'$1.$2.$3 ').trim():value;
    }
  }

  gameSelect.addEventListener('change',()=>{
    game=hasGame(gameSelect.value)?gameSelect.value:'';
    try{sessionStorage.setItem('metalab-event-game',game);}catch{}
    const u=new URL(location.href);
    if(game)u.searchParams.set('game',game);
    else u.searchParams.delete('game');
    u.searchParams.set('lang',lang());
    history.replaceState(null,'',u);
    render();
  });
  window.addEventListener('metalab:home-language',render);
  render();

  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000);
  fetch('https://register.cardcountrymetalab.run.place/api/public-event',{credentials:'omit',mode:'cors',cache:'no-store',signal:controller.signal})
    .then(async response=>{
      if(!response.ok)throw Error('Public metadata unavailable');
      const {schemaVersion,event:data}=await response.json();
      if(schemaVersion!==1||!data||typeof data.open!=='boolean'||!['title','subtitle','date','time','venue','fee','deadline'].every(k=>typeof data[k]==='string'))throw Error('Invalid public metadata');
      event=data;
    })
    .catch(()=>{failed=true;})
    .finally(()=>{clearTimeout(timer);render();});
})();

// Keep the chosen interface language across site and registration links.
if (!document.querySelector("script[data-locale-links]")) { const script=document.createElement("script"); script.dataset.localeLinks=""; script.src="locale-links.js?v=2026120501"; document.head.append(script); }
