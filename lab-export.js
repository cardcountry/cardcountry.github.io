/* Render only the completed run. No cards, remote images, seeds or storage reads. */
(() => {
  'use strict';
  const locale=lang=>(...words)=>words[({'zh-cn':0,zh:1,en:2,ja:3})[lang]??0];
  const red='#ff657b',teal='#58e1d2',white='#f6f8fc',muted='#bcc5d4';

  function poster({t,title,n,counts,sides,source,first,groups,notice}){
    const canvas=document.createElement('canvas');
    const W=canvas.width=1080;
    const H=canvas.height=818+groups.reduce((s,g)=>s+83+g.rows.length*83,0)+(notice?58:0);
    const c=canvas.getContext('2d',{alpha:false});
    function box(x,y,w,h,color){
      c.fillStyle=color;c.fillRect(x,y,w,h);
    }
    function metal(x,end,from,to){
      const g=c.createLinearGradient(x,0,end,0);
      g.addColorStop(0,from);g.addColorStop(1,to);return g;
    }
    function text(value,x,y,size,color=white,align='left',width=980,weight=700){
      c.font=weight+' '+size+'px "Segoe UI",system-ui,sans-serif';
      c.textAlign=align;c.textBaseline='middle';c.fillStyle=color;
      c.fillText(value,x,y,width);
    }
    // Two lines for long CX builds or custom deck names, never shrink to a single tiny line.
    function name(value,y){
      const chars=Array.from(String(value).replace(/\s+/g,' ').trim()).slice(0,150);
      c.font='700 38px "Segoe UI",system-ui,sans-serif';
      let split=chars.length;
      while(split>1&&c.measureText(chars.slice(0,split).join('')).width>830)split--;
      if(split===chars.length){text(chars.join(''),164,y+45,40,white,'left',830);return}
      let pivot=chars.lastIndexOf(' ',split);
      if(pivot<split*.65)pivot=split;
      text(chars.slice(0,pivot).join(''),164,y+27,34,white,'left',830);
      text(chars.slice(pivot).join('').trim(),164,y+66,34,white,'left',830);
    }
    box(0,0,W,H,'#101218');
    box(0,0,W,190,metal(0,W,'#171921','#4a1826'));
    box(0,0,W,9,metal(0,W,'#f54360','#81162d'));
    c.save();c.transform(1,0,-.4,1,0,0);
    for(let i=0;i<3;i++)box(68+i*17,37,11,29,red);
    for(let x=846;x<1200;x+=28)box(x,9,5,181,'#ff6c7c13');
    c.restore();
    text('CARD COUNTRY · META LAB',118,52,27,white,'left',405,850);
    text('www.cardcountrymetalab.run.place',879,52,20,muted,'right',330,550);
    text('AI LAB',1030,52,29,'#ffadb9','right',122);
    text(title,50,125,59,white,'left',620,850);
    text(n.toLocaleString('en-US')+' '+t('局模拟','局模擬','simulations','回の試算'),1030,126,35,white,'right',340);

    const labels=[t('A 胜','A 勝','A wins','A 勝利'),t('平局','平手','Draws','引き分け'),t('B 胜','B 勝','B wins','B 勝利')];
    let left=50;
    counts.forEach((count,i)=>{
      const x=[50,540,1030][i],align=['left','center','right'][i],color=[red,muted,teal][i];
      text(labels[i]+'  ·  '+count,x,239,32,color,align,290);
      text((100*count/n).toFixed(1)+'%',x,310,i===1?53:78,i===1?muted:white,align,326,850);
      const width=980*count/n;
      box(left,378,width,18,color);left+=width;
    });

    sides.forEach(({title,detail},i)=>{
      const y=432+i*146,accent=i?teal:red;
      box(50,y,980,132,metal(50,1030,i?'#163238':'#381f2a','#1b1e28'));
      box(50,y,7,132,accent);
      text(i?'B':'A',107,y+65,60,accent,'center',75,900);
      name(title,y);
      text(detail,164,y+104,29,muted,'left',830,550);
    });

    let y=724;
    for(const group of groups){
      text('A',50,y+40,35,red);
      text(group.title,540,y+40,34,white,'center',820);
      text('B',1030,y+40,35,teal,'right');
      box(50,y+77,980,2,'#3a404d');
      y+=83;
      for(const {label,a,b,unit='',cap} of group.rows){
        const max=cap||(unit==='%'?100:Math.max(1,a,b));
        const fmt=x=>x+(unit&&unit!=='%'?' ':'')+unit;
        text(fmt(a),50,y+33,33,red,'left',193);
        text(label,540,y+33,31,white,'center',576,600);
        text(fmt(b),1030,y+33,33,teal,'right',193);
        const width=x=>477*Math.min(1,Math.max(0,x/max));
        box(50,y+62,477,9,'#2e3441');box(553,y+62,477,9,'#2e3441');
        box(527-width(a),y+62,width(a),9,red);box(553,y+62,width(b),9,teal);
        y+=83;
      }
    }
    if(notice){text(notice,50,y+34,29,'#ffc781');y+=58}
    const modes={standard:t('标准','標準','Standard','標準'),local:t('本机变化','本機變化','Local variation','端末の傾向'),pool:t('社区变化','社群變化','Community variation','みんなの傾向')};
    box(0,y+14,W,80,'#1a1d25');
    text([modes[source],first].filter(Boolean).join('  ·  '),50,y+53,28,muted,'left',460,600);
    text(t('模拟估算，不代表实战胜率','模擬估算，不代表實戰勝率','Estimates only, no tournament data','試算値は実戦の勝率とは異なります'),1030,y+53,28,muted,'right',490,600);
    return canvas;
  }

  function attach(root,data){
    const button=document.createElement('button'),status=document.createElement('span');
    button.type='button';button.className='lab-export';
    button.style.cssText='display:flex;align-items:center;justify-content:center;gap:9px;width:100%;min-height:46px;color:white;background:linear-gradient(115deg,#82162c,#b7213c 54%,#8b162c);border-color:#db4359;font-weight:700;margin:10px 0 16px';
    button.innerHTML='<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12 M7 10l5 5 5-5 M4 15v5h16v-5"/></svg>';
    button.append(data.t('下载对战图表','下載對戰圖表','Download chart','対戦グラフを保存')+' · PNG');
    status.setAttribute('role','status');
    const anchor=root.querySelector('.bl-split,.cc-breakdown');
    if(anchor)anchor.after(button,status);else root.append(button,status);
    function fail(){
      button.disabled=false;
      status.textContent=data.t('图片生成失败，请重试。','圖片產生失敗，請重試。','Could not create image. Please retry.','画像を生成できませんでした。再試行してください。');
    }
    button.addEventListener('click',()=>{
      status.textContent='';button.disabled=true;
      try{
        poster(data).toBlob(blob=>{
          if(!blob)return fail();
          try{
            const link=document.createElement('a');
            link.download='CardCountry-'+data.game+'-'+data.n+'-simulation.png';
            const url=link.href=URL.createObjectURL(blob);
            setTimeout(()=>URL.revokeObjectURL(url),60000);
            document.body.append(link);link.click();link.remove();
            button.disabled=false;
          }catch{fail()}
        },'image/png');
      }catch{fail()}
    });
  }

  function cards(root,{lang,game,title,result:r,parts,meta,first,source}){
    const t=locale(lang);
    const sides=parts.map((list,i)=>{
      const total=list.reduce((n,row)=>n+Number(row.qty),0);
      const title=meta[i]?.name||list[0].name||list[0].code||t('自组卡组','自組牌組','Custom deck','自作デッキ');
      const event=meta[i]?.tournament;
      const summary=total+t(' 张',' 張',' cards',' 枚')+'  ·  '+list.length+t(' 种卡牌',' 種卡牌',' entries',' 種類');
      const detail=event?[event.player||event.event,event.place,summary].filter(Boolean).join('  ·  '):summary;
      return {title,detail};
    });
    const notice=r.warnings.length?t('卡组有模拟限制，请查看原报告提示','牌組有模擬限制，請查看原報告提示','Deck warnings apply. See the full report.','構築に関する注意点は元のレポートをご確認ください。'):
      r.trials<100?t('局数较少，结果容易波动。','局數較少，結果容易波動。','Small sample. Results may vary.','試行回数が少なく変動が大きくなります。'):null;
    attach(root,{t,game,title,first,source,sides,n:r.trials,counts:[r.winsA,r.draws,r.winsB],notice,
      groups:[{title:t('卡组对比','牌組比較','Deck comparison','デッキ比較'),rows:r.metrics}]});
  }
  function bey(root,{lang,n,a,b,stats,t,source}){
    const tr=locale(lang);
    const sides=[a,b].map(x=>({
      title:x.name,
      detail:(x.approx?'≈ ':'')+x.weight.toFixed(2)+' g  ·  '+tr('力度','力度','Power','強度')+' '+Math.round(x.launch*100)+'%  ·  '+tr('倾角','傾角','Tilt','傾き')+' '+Math.round(x.tilt*30)+'°'
    }));
    const wins=['ring','break','spin'].map(k=>({label:t(k),a:stats[k][0],b:stats[k][1],cap:n}));
    const ratings=['attack','defense','stamina','burst','control'].map((k,i)=>({label:t(k),a:a.scores[i],b:b.scores[i],cap:100}));
    attach(root,{t:tr,game:'beyblade',title:'BEYBLADE X',source,n,sides,counts:[stats.a,stats.draw,stats.b],notice:n<30?t('small'):null,
      groups:[{title:t('finishes'),rows:wins},{title:t('profile'),rows:ratings}]});
  }
  window.LabExport={cards,bey};
})();
