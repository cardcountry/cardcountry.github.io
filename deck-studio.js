(() => {
'use strict';
const uiText = value => globalThis.MetaLabToolsLocale?.t(value) ?? value;
const games = {ptcg:'Pokémon TCG',opcg:'ONE PIECE CARD GAME',gcg:'GUNDAM CARD GAME',unionarena:'UNION ARENA',riftbound:'Riftbound',marvel:'MARVEL HERO RUSH'};
const $ = id => document.getElementById(id);
const game = new URLSearchParams(location.search).get('game');
const select = $('studioGame');
for (const [id,name] of Object.entries(games)) select.add(new Option(name,id));
select.value = Object.hasOwn(games,game) ? game : 'ptcg';
const current = select.value;
const key = 'cardcountry-deck-studio-v1-' + current;
const name = $('studioName'), edit = $('studioEdit'), download = $('studioDownload'), status = $('studioStatus');
const builder = window.BattleDeckBuilder;
let rows = [];
function storeDraft() {
  try { localStorage.setItem(key,JSON.stringify({name:name.value,rows})); }
  catch { status.textContent=uiText('本机无法保存草稿，仍可下载卡表。'); }
}
function render() {
  const preview = $('studioPreview'); preview.replaceChildren();
  builder.display(preview, rows);
  window.CardCountryNeeds?.render(current,rows);
  download.disabled = !rows.length;
  edit.textContent = rows.length ? uiText('调整卡表') : uiText('选择卡牌');
  $('studioCount').textContent = rows.length+uiText(' 种 · ')+builder.total(rows)+uiText(' 张');
}
try {
  const draft=JSON.parse(localStorage.getItem(key) || 'null');
  if (draft) {rows=builder.clean(draft.rows);name.value=String(draft.name || '').slice(0,80);}
} catch {status.textContent=uiText('无法读取本机草稿，可重新选择卡牌。');}
$('studioBack').href=current+'.html';
$('studioBack').textContent=uiText('返回 ')+games[current];
select.onchange=()=>location.assign('deck-builder.html?game='+select.value+'&lang='+window.MetaLabToolsLocale.language);
edit.onclick=()=>builder.open(current,rows,selection=>{rows=selection;status.textContent='';storeDraft();render();});
name.oninput=storeDraft;
download.onclick=async()=>{
  const cards=builder.clean(rows), title=name.value.trim() || games[current]+uiText(' 卡表');
  download.disabled=true; edit.disabled=true; status.textContent=uiText('正在生成卡表图片…');
  try {
    const header=document.createElement('canvas');header.width=1080;header.height=134;
    const ctx=header.getContext('2d');ctx.fillStyle='#15191f';ctx.fillRect(0,0,1080,134);
    ctx.fillStyle='#c5324c';ctx.fillRect(0,0,12,134);ctx.fillStyle='#d6bfc3';ctx.font='bold 21px system-ui';
    ctx.fillText('CARD COUNTRY · META LAB   /   '+games[current],32,40,612);
    ctx.textAlign='right';ctx.fillStyle='#bcc5d4';ctx.font='500 21px system-ui';
    ctx.fillText('www.cardcountrymetalab.run.place',1048,40,380);ctx.textAlign='left';
    ctx.fillStyle='white';ctx.font='bold 40px system-ui';ctx.fillText(title,32,102,1016);
    const canvas=await builder.appendPng(header,cards,current);
    const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
    if (!blob) throw Error(uiText('图片生成失败，请重试。'));
    const url=URL.createObjectURL(blob),link=document.createElement('a');
    link.href=url;link.download=(title.replace(/[\\/:*?"<>|]/g,'-') || current)+'.png';
    document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
    status.textContent=uiText('卡表 PNG 已生成。')+(canvas.dataset.textOnly?' · '+canvas.dataset.textOnly+' '+(({en:'cards shown as text because artwork was unavailable',ja:'件は画像を取得できず文字で表示','zh-Hant':'種卡圖無法匯出，已保留名稱及卡號'})[document.documentElement.lang]||'种卡图无法导出，已保留名称及卡号'):'');
  } catch(error) {status.textContent=error.message;}
  finally {download.disabled=!rows.length;edit.disabled=false;}
};
document.addEventListener("metalab:tool-language",()=>{render(); $("studioBack").textContent=uiText("返回 ")+games[current];status.textContent="";});
render();
const loaded=rows;
if(loaded.some(card=>!card.type)) builder.restoreTypes(current,loaded).then(updated=>{
  if(rows!==loaded)return;
  rows=updated;storeDraft();render();
}).catch(()=>{status.textContent=uiText('暂时无法补全旧卡表的类别，可稍后重试。');});
})();
