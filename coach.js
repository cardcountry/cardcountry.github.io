(()=>{
'use strict';
if(!self.CCPlan){
 const status=document.getElementById('progress');
 if(status)status.textContent='Card Country · www.cardcountrymetalab.run.place';
 return;
}
const $=id=>document.getElementById(id),make=(tag,text,cls)=>{const n=document.createElement(tag);if(text!=null)n.textContent=text;if(cls)n.className=cls;return n};
const button=(s,fn,cl)=>{const b=make('button',s,cl);b.type='button';b.onclick=fn;return b};
const games={ptcg:'Pokémon TCG',opcg:'ONE PIECE',gcg:'GUNDAM',unionarena:'UNION ARENA',riftbound:'Riftbound',marvel:'MARVEL HERO RUSH'};
const words={
 fanGuide:['手牌可以扇形展开。尽量露出每张牌的左上角等级、费用和一部分插画。','手牌可扇形展開。盡量露出每張牌左上角的等級、費用及部分插畫。','Fan out the cards. Show the level, cost and part of the art on the left of each card.','手札を扇状に広げ、各カードの左上のレベル、コストと絵の一部を見せてください。'],
 fanScan:['正在逐张比对插画…','正在逐張比對插畫…','Matching card artwork…','イラストを照合中…'],
 fanTitle:['插画候选','插畫候選','Artwork matches','イラストの候補'],
 fanNote:['按照片编号核对，取消勾选不符的牌。漏掉的可框选卡名或搜索。','按照片編號核對，不符的牌請取消勾選。可框選卡名或搜尋補充。','Check each number. Untick wrong matches. Crop a name or search to add missing cards.','番号を照合し、異なる候補は外してください。不足分はカード名の範囲指定か検索で追加できます。'],
 fanAdd:['确认加入','確認加入','Confirm and add','確認して追加'],
 fanCheck:['请核对','請核對','Check','要確認'],
 fanDone:['已加入','已加入','Added','追加済み'],
 moves:['卡面基础伤害 · 点选后核对能量和最终伤害','卡面基礎傷害 · 點選後核對能量和最終傷害','Printed damage · Tap, then check Energy and modifiers','記載ダメージを選び、必要エネルギーと補正を確認'],
 heading:['拍照分析','拍照分析','Photo coach','写真で対戦分析'],
 lead:['分别拍下手牌和双方场面，确认卡牌后查看下一步。照片只在本机处理。','分別拍下手牌與雙方場面，確認卡牌後查看下一步。照片僅在本機處理。','Capture your hand and both boards, then confirm cards for a suggested move. Photos stay on this device.','手札と両者の場を撮影し、カードを確認して次の一手を検討。写真は端末内でのみ処理します。'],
 hand:['我的手牌','我的手牌','My hand','自分の手札'],mine:['我的场面','我的場面','My board','自分の場'],foe:['对方场面','對方場面','Opponent','相手の場'],
 guide:['卡名或卡号朝上，避免反光。拍照后点 ＋ 确认，识别不到可直接搜索。','卡名或卡號朝上，避免反光。拍照後按 ＋ 確認，也可直接搜尋。','Keep names upright and avoid glare. Tap + to confirm a match, or search manually.','カード名が上になるように撮影。候補の＋で確定、または手動検索。'],
 shoot:['拍照','拍照','Camera','撮影'],album:['选择照片','選擇照片','Choose photo','画像を選択'],print:['卡面语言','卡面語言','Card language','カード言語'],
 crop:['拖动框选卡号或卡名，可逐张辨认。','拖曳框選卡號或卡名，可逐張辨認。','Drag around a name or number to scan one card.','名前や番号をドラッグで囲むと個別に認識できます。'],
 read:['重新识别','重新辨識','Scan again','再認識'],whole:['整张照片','整張照片','Full image','全体'],remove:['移除照片','移除照片','Remove photo','画像を削除'],
 loading:['加载本机识别模型…','載入本機辨識模型…','Loading local recognition model…','認識モデルを読み込み中…'],
 finding:['正在匹配本站图鉴…','正在比對本站圖鑑…','Searching the local catalogue…','図鑑を照合中…'],
 scan:['正在识别…','辨識中…','Scanning…','認識中…'],
 fail:['无法读取，请重拍或输入卡号。','無法讀取，請重拍或輸入卡號。','Could not read this. Retake or enter the card ID.','読み込めません。再撮影または番号を入力してください。'],
 no:['未匹配到卡牌。请框选更清晰的卡名，或输入关键词。','未找到卡牌。請框選清楚的卡名，或輸入關鍵字。','No match. Crop a clearer name or type a keyword.','一致なし。名前を囲むかキーワードを入力。'],
 matches:['候选卡牌，确认卡号再加入','候選卡牌，確認卡號再加入','Check the card ID before adding','番号を確認して追加してください'],
 query:['搜索卡名或卡号','搜尋卡名或卡號','Search name or number','カード名・番号を検索'],
 check:['确认场面','確認場面','Review positions','場面を確認'],reset:['清空','清空','Clear all','リセット'],
 erase:['清空本次照片、卡牌和参数？','清空本次照片、卡牌和參數？','Clear photos, cards and settings?','写真、カードと設定を消去しますか？'],
 active:['双方先加入战斗宝可梦，再加入备战。','雙方先加入戰鬥寶可夢，再加入備戰。','Add the Active Pokémon first on both boards, then the Bench.','両者ともバトルポケモンを先に、続いてベンチを追加。'],
 order:['按实际数量增减。只使用公开场面。','按實際數量增減。只使用公開場面。','Adjust counts to match the visible board.','公開されている場に合わせて枚数を調整。'],
 turn:['本回合可用资源','本回合可用資源','Available this turn','このターンの状況'],
 compute:['分析下一步','分析下一步','Suggest next move','次の一手を分析'],
 limit:['仅供练习。按已确认卡牌和参数估算，未覆盖全部卡文、连锁与隐藏信息。','僅供練習。依確認資料估算，未涵蓋全部卡文、連鎖和隱藏資訊。','Practice aid based on confirmed cards and stats. Effects, timing and hidden cards are only partially modeled.','練習用。確認した情報で試算し、全効果・タイミング・非公開情報は再現できません。'],
 result:['建议顺序','建議順序','Suggested sequence','推奨手順'],
 empty:['请先确认自己的手牌或场上卡牌。','請先確認手牌或場上卡牌。','Confirm cards in your hand or on your board first.','手札か自分の場のカードを先に追加してください。'],
 add:['加入','加入','Add','追加'],home:['返回首页','回首頁','Home','ホーム'],duel:['模拟对战 →','模擬對戰 →','Simulate →','対戦分析 →']
};
const lang=()=>MetaLabToolsLocale.language,t=k=>words[k][{'zh-cn':0,zh:1,en:2,ja:3}[lang()]||0];
const zones=['hand','mine','foe'],list={hand:[],mine:[],foe:[]},shots={},state={};
const readings=new WeakMap();
let visual;
function drawFan(){
 const rows=readings.get(shots[zone]),pins=$('pins'),box=$('fan');
 box.replaceChildren();pins.replaceChildren();box.hidden=!rows?.length;
 if(box.hidden)return;
 const footer=button('',()=>{
  for(const r of rows)if(!r.added&&r.checked){
   change(zone,r.card,1);r.added=true;
  }
  drawFan();
 },'primary');
 function tally(){
  const n=rows.filter(r=>r.checked&&!r.added).length;
  footer.textContent=t('fanAdd')+' · '+n;footer.disabled=!n;
  footer.hidden=rows.every(r=>r.added);
 }
 const heading=make('div',null,'fan-head');
 heading.append(make('strong',t('fanTitle')+' · '+rows.length),make('small','GCG'));
 box.append(heading,make('p',t('fanNote'),'muted'));
 rows.forEach((r,i)=>{
  const pin=make('i',i+1,'pin');
  pin.style.left=(100*r.x)+'%';pin.style.top=(100*r.y)+'%';pins.append(pin);
  const label=make('label',null,'fan-card'),ck=make('input'),name=(lang()==='ja'?r.ja:lang()==='en'?null:r.zh)||r.card.name;
  const title=make('span',name),m=r.card.stats;
  title.append(make('small',r.code+' · Lv.'+m.level+' / Cost '+m.cost));
  if(!r.strong&&!r.added)title.append(make('small',t('fanCheck'),'review'));
  ck.type='checkbox';ck.checked=r.checked;ck.disabled=!!r.added;
  pin.classList.toggle('off',!ck.checked);
  ck.onchange=()=>{r.checked=ck.checked;pin.classList.toggle('off',!ck.checked);tally()};
  label.append(make('i',i+1,'pin'),title,r.added?make('small',t('fanDone'),'done'):ck);box.append(label);
 });
 box.append(footer);tally();
}
function preloadVision(){
 if(game==='gcg'&&!visual)visual=new Worker('coach-index.js?v=2026122208&fan=1');
}
function scanArtwork(source){
 preloadVision();
 const temp=document.createElement('canvas'),s=Math.min(1,1400/Math.max(source.width,source.height));
 temp.width=Math.max(1,Math.round(source.width*s));temp.height=Math.max(1,Math.round(source.height*s));
 const ctx=temp.getContext('2d');ctx.drawImage(source,0,0,temp.width,temp.height);
 const frame=ctx.getImageData(0,0,temp.width,temp.height);temp.width=1;
 return new Promise((ok,bad)=>{
  visual.onmessage=e=>e.data.error?bad():ok(e.data.hits);
  visual.onerror=bad;
  visual.postMessage({game:'gcg',frame},[frame.data.buffer]);
 });
}
let game=new URL(location.href).searchParams.get('game'),zone='hand',seq=0,session=0,engine,alphabet='',index,debounce,start,selection,busy=false;
if(!Object.hasOwn(games,game))game='ptcg';
for(const [id,label] of Object.entries(games))$('game').add(new Option(label,id));
$('game').value=game;$('print').value=lang()==='ja'?'jpn':'eng';
let calculation=0;
function hide(){calculation++;$('out').hidden=true}
function say(k){$('progress').textContent=k?t(k):''}
function count(z){return list[z].reduce((n,x)=>n+x.qty,0)}
function change(z,c,n){
 const previous=list[z].find(CCPlan.pokemon);
 const r=list[z].find(x=>x.id===c.id);
 if(!r&&n>0)list[z].push({...c,qty:1});else if(r){r.qty=Math.min(99,r.qty+n);if(!r.qty)list[z].splice(list[z].indexOf(r),1)}
 if(game==='ptcg'&&z!=='hand'&&previous!==list[z].find(CCPlan.pokemon)){
  const key=z==='mine'?'damage':'hp';
  state[key]=null;$('f-'+key).value='';state.attack=false;$('f-attack').checked=false;
 }
 hide();drawLists();
}
function drawLists(){
 $('confirmed').replaceChildren();$('zones').replaceChildren();
 for(const z of zones){
   const tab=button(t(z),()=>show(z));tab.append(make('i',count(z)));tab.setAttribute('aria-pressed',z===zone);tab.dataset.zone=z;$('zones').append(tab);
   const head=make('div',null,'zone-label'),go=button('+ '+t('add'),()=>{show(z);$('reader').scrollIntoView({block:'start'})});
   head.append(make('strong',t(z)+' · '+count(z)),go);$('confirmed').append(head);
   for(const c of list[z]){
    const row=make('div',null,'item'),copy=make('span',c.name),controls=make('div',null,'quantity');copy.append(make('small',c.code));
    for(const n of [-1,1]){const b=button(n>0?'+':'−',()=>change(z,c,n));b.setAttribute('aria-label',b.textContent+' '+c.name);controls.append(b);if(n<0)controls.append(make('b',c.qty))}
    row.append(copy,controls);$('confirmed').append(row);
    if(game==='ptcg'&&z==='mine'&&c===list.mine.find(CCPlan.pokemon)&&c.moves?.length){
     const group=make('div',null,'moves');group.append(make('small',t('moves')));
     for(const a of c.moves){
      const cost=Array.isArray(a.cost)?a.cost.join(' + '):'';
      group.append(button([a.name,cost,a.damage].filter(x=>x!=='').join(' · '),()=>{
       state.damage=a.damage;$('f-damage').value=a.damage;
       state.attack=false;$('f-attack').checked=false;hide();$('f-damage').scrollIntoView({block:'center'});
      }));
     }
     $('confirmed').append(group);
    }
   }
 }
}
function render(){
 window.ccConsent?.($('compute'),true,hide);
 for(const el of document.querySelectorAll('[data-i]'))el.textContent=t(el.dataset.i);
 if(game==='gcg')$('guide').textContent=t('fanGuide');
 document.title=t('heading')+' · Card Country';$('duel').href='ai.html?mode=duel&game='+game+'&lang='+lang();
 $('order').textContent=t(game==='ptcg'?'active':'order');$('query').placeholder=t('query');$('query').setAttribute('aria-label',t('query'));
 $('facts').replaceChildren();
 for(const f of CCPlan.fields(game,lang())){
  const l=make('label',f.label),x=make('input');x.type=f.type;x.id='f-'+f.key;
  if(f.type==='checkbox'){x.checked=!!state[f.key];l.className='flag';l.prepend(x)}
  else{x.min=0;x.max=f.max;x.inputMode='numeric';x.step=1;x.placeholder='—';x.value=state[f.key]??'';l.append(x)}
  x.oninput=()=>{state[f.key]=x.type==='checkbox'?x.checked:x.value===''?null:+x.value;hide()};$('facts').append(l)
 }
 hide();show(zone);
}
function clearMatches(){
 clearTimeout(debounce);seq++;$('query').value='';$('results').replaceChildren();say('');
}
function show(z){
 zone=z;session++;clearMatches();$('subject').textContent=t(zone);drawLists();start=null;selection=null;$('crop').hidden=true;
 const canvas=$('canvas'),shot=shots[z];$('photo').hidden=!shot;
 canvas.width=shot?.width||1;canvas.height=shot?.height||1;if(shot)canvas.getContext('2d').drawImage(shot,0,0);
 drawFan();
}
function lookup(q,auto){
 const ticket=++seq;$('results').replaceChildren();
 if(!q.trim()){say(auto?'no':'');return}
 say('finding');
 if(!index){
  index=new Worker('coach-index.js?v=2026122208');
  index.onerror=()=>{say('fail');index.terminate();index=null};
  index.onmessage=({data})=>{
    if(data.seq!==seq)return;
    if(data.error){say('fail');return}
    say(data.rows.length?'matches':'no');
    for(const c of data.rows){
     const line=make('div',null,'item'),left=make('span',c.name),add=button('+',()=>change(zone,c,1),'add');
     left.append(make('small',c.code));add.setAttribute('aria-label',t('add')+' '+c.name);line.append(left,add);$('results').append(line)
    }
  }
 }
 index.postMessage({q,seq:ticket,auto,game});
}
$('query').oninput=()=>{session++;clearTimeout(debounce);seq++;$('results').replaceChildren();debounce=setTimeout(()=>lookup($('query').value,false),135)};
$('clearQuery').onclick=()=>{session++;clearMatches();$('query').focus()};
function freeze(x){busy=x;for(const id of ['read','whole','shoot','album','print','game','reset'])$(id).disabled=x}
let failed;
function limit(work){
 let timer;
 return Promise.race([work,new Promise((_,reject)=>{failed=reject;timer=setTimeout(reject,45000)})]).finally(()=>{clearTimeout(timer);failed=null});
}
function stopOCR(){if(engine)engine.terminate();engine=null;alphabet=''}
async function scan(){
 if(busy||!shots[zone])return;
 clearMatches();const ticket=++session,source=$('canvas'),piece=document.createElement('canvas');
 const [x,y,w,h]=selection||[0,0,source.width,source.height],scale=Math.min(3,2000/Math.max(w,h));
 piece.width=Math.ceil(w*scale);piece.height=Math.ceil(h*scale);const ctx=piece.getContext('2d');ctx.drawImage(source,x,y,w,h,0,0,piece.width,piece.height);
 const desired=$('print').value;freeze(true);
 try{
  if(game==='gcg'&&!selection){
   say('fanScan');
   try{
    const shot=shots[zone];
    const hits=readings.get(shot)||await limit(scanArtwork(source));
    if(ticket!==session)return;
    if(hits?.length){
     if(!readings.has(shot))readings.set(shot,hits.map(r=>({...r,checked:r.strong})));
     say('');drawFan();return;
    }
   }catch{visual?.terminate();visual=null}
   if(ticket!==session)return;
  }
  if(!engine||alphabet!==desired){
   say('loading');stopOCR();const path=new URL('ocr/',location.href).href;
   const loading=Tesseract.createWorker(desired==='eng'?'eng':desired+'+eng',1,{workerPath:path+'worker.min.js',workerBlobURL:false,corePath:path+'tesseract-core-lstm.wasm.js',langPath:path.slice(0,-1),errorHandler:e=>failed?.(e)});
   try{engine=await limit(loading)}catch(e){loading.then(w=>w.terminate(),()=>{});throw e}
   alphabet=desired;
  }
  if(ticket!==session)return;say('scan');
  if(game==='opcg'&&w/h>.67&&w/h<.76){
   // The usual OP set number sits just left of the rarity stamp.
   const strip=document.createElement('canvas');strip.width=510;strip.height=122;
   const cx=strip.getContext('2d');cx.drawImage(source,x+w*.759,y+h*.939,w*.115,h*.019,0,0,510,122);
   const pixels=cx.getImageData(0,0,510,122),v=pixels.data;
   let light=0;
   for(let i=0;i<v.length;i+=4)light+=(v[i+1]+v[i+2])*.5;
   const invert=light/(510*122)<137;
   for(let i=0;i<v.length;i+=4){
    const dark=(v[i+1]+v[i+2])/2<135;
    v[i]=v[i+1]=v[i+2]=dark===invert?255:0;
   }
   cx.putImageData(pixels,0,0);
   await limit(engine.setParameters({tessedit_pageseg_mode:'7',tessedit_char_whitelist:'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-',user_defined_dpi:'250'}));
   const text=(await limit(engine.recognize(strip))).data.text;
   const cleaned=text.toUpperCase().replace(/\s/g,'').replace(/^(OP|ST|EB|PRB)(?:0O|O0)(?=\d-)/,(_,prefix)=>prefix+'0');
   const code=cleaned.match(/^(?:OP|ST|EB|PRB)[\dOIL]{2}-?[\dOIL]{3}$/)?.[0];
   if(ticket!==session)return;
   if(code){lookup(code.replace(/[\dOIL]{2}-?[\dOIL]{3}$/,m=>m.replaceAll('O','0').replace(/[IL]/g,'1')),true);return}
  }
  await limit(engine.setParameters({tessedit_pageseg_mode:selection&&w/h>3?'7':'11',tessedit_char_whitelist:'',user_defined_dpi:'250'}));
  const r=await limit(engine.recognize(piece));
  if(ticket===session)lookup(r.data.text.slice(0,8000),true);
 }catch{stopOCR();if(ticket===session)say('fail')}
 finally{piece.width=1;freeze(false)}
}
async function capture(e){
 const file=e.target.files[0];e.target.value='';if(!file)return;
 const url=URL.createObjectURL(file),ticket=++session;
 try{
  const img=new Image();img.src=url;await img.decode();if(ticket!==session)return;
  const scale=Math.min(1,2500/Math.max(img.naturalWidth,img.naturalHeight));
  const photo=document.createElement('canvas');photo.width=Math.round(img.naturalWidth*scale);photo.height=Math.round(img.naturalHeight*scale);
  photo.getContext('2d').drawImage(img,0,0,photo.width,photo.height);shots[zone]=photo;show(zone);await scan();
 }catch{say('fail')}finally{URL.revokeObjectURL(url)}
}
function choosePhoto(id){
 try{preloadVision()}catch{}
 $(id).click();
}
$('shoot').onclick=()=>choosePhoto('camera');$('album').onclick=()=>choosePhoto('file');
$('camera').onchange=$('file').onchange=capture;$('read').onclick=scan;
$('whole').onclick=()=>{show(zone);scan()};$('remove').onclick=()=>{delete shots[zone];show(zone)};
const cv=$('canvas'),pos=e=>{const rect=cv.getBoundingClientRect();return [Math.min(1,Math.max(0,(e.clientX-rect.left)/rect.width)),Math.min(1,Math.max(0,(e.clientY-rect.top)/rect.height))]};
cv.onpointerdown=e=>{if(busy)return;cv.setPointerCapture(e.pointerId);start=pos(e);selection=null;$('crop').hidden=true};
cv.onpointermove=e=>{
 if(!start)return;
 const [x,y]=pos(e),a=Math.min(start[0],x),b=Math.min(start[1],y),w=Math.abs(x-start[0]),h=Math.abs(y-start[1]);
 selection=[a*cv.width,b*cv.height,w*cv.width,h*cv.height];$('crop').hidden=false;
 Object.assign($('crop').style,{left:100*a+'%',top:100*b+'%',width:100*w+'%',height:100*h+'%'});
};
cv.onpointerup=()=>{if(!start)return;start=null;if(selection&&selection[2]>20&&selection[3]>8)scan();else{selection=null;$('crop').hidden=true}};
cv.onpointercancel=()=>{start=null;selection=null;$('crop').hidden=true};
function reset(next){
 if(zones.some(z=>list[z].length||shots[z])&&!confirm(t('erase')))return false;
 for(const z of zones){list[z]=[];delete shots[z]}
 for(const k of Object.keys(state))delete state[k];
 index?.terminate();index=null;visual?.terminate();visual=null;stopOCR();game=next;zone='hand';render();return true;
}
$('game').onchange=()=>{if(reset($('game').value)){const u=new URL(location.href);u.searchParams.set('game',game);history.replaceState(null,'',u)}$('game').value=game};
$('reset').onclick=()=>reset(game);
$('compute').onclick=async()=>{
 const ticket=++calculation;
 for(const n of document.querySelectorAll('#facts input'))if(!n.reportValidity())return;
 const out=$('out');out.replaceChildren(make('h2',t('result')));
 if(!list.mine.length&&!list.hand.length)out.append(make('p',t('empty')));
 else{
  let remote=null;
  if(window.ccCloudEnabled?.()){
   out.replaceChildren(make('p',t('compute')+'…'));out.hidden=false;
   try{remote=await window.ccPosition(game,lang(),list,state)}catch{}
   if(ticket!==calculation)return;
   out.replaceChildren(make('h2',t('result')));
  }
  const {steps,cautions}=remote||CCPlan.suggest({game,lang:lang(),...list,state});
  if(window.ccComputeLabel)out.append(make('small',window.ccComputeLabel(!!remote),'muted'));
  steps.forEach((s,i)=>out.append(make('h3',(i+1)+'　'+s.title),make('p',s.reason)));
  for(const text of cautions)out.append(make('p',text,'caution'));
 }
 out.hidden=false;out.focus({preventScroll:true});out.scrollIntoView({block:'start'});
};
document.addEventListener('metalab:tool-language',render);
window.addEventListener('pagehide',()=>{session++;failed?.();stopOCR();visual?.terminate();visual=null;index?.terminate();index=null;freeze(false)});
render();
})();
