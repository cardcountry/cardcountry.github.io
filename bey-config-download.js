(() => {
  const tools = document.querySelector('#builder .build-actions');
  if (!tools) return;
  const button = document.createElement('button');
  button.type='button'; button.textContent='下载配置图';
  tools.prepend(button);
  button.onclick=async()=>{
    const slots=[...document.querySelectorAll('#buildSlots .build-slot')].map(slot=>({
      title:slot.querySelector('.assembly-caption b').textContent,
      info:slot.querySelector('.assembly-caption small').textContent,
      parts:[...slot.querySelectorAll('select[data-field]')].filter(s=>s.value).map(s=>s.selectedOptions[0].textContent),
      images:[...slot.querySelectorAll('.assembly-stage img')].map(i=>({src:i.src,alt:i.alt}))
    }));
    const prev=button.textContent;button.disabled=true;
    try {
      const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=92+slots.length*410;
      const ctx=canvas.getContext('2d');ctx.fillStyle='#12161d';ctx.fillRect(0,0,canvas.width,canvas.height);
      ctx.fillStyle='#c5324c';ctx.fillRect(0,0,12,80);ctx.fillStyle='white';ctx.font='bold 26px system-ui';
      ctx.fillText('CARD COUNTRY · META LAB  /  BEYBLADE X',34,53,610);
      ctx.textAlign='right';ctx.fillStyle='#bcc5d4';ctx.font='500 21px system-ui';
      ctx.fillText('www.cardcountrymetalab.run.place',1046,53,378);ctx.textAlign='left';
      for(const [index,slot] of slots.entries()){
        const y=94+index*410;ctx.fillStyle='white';ctx.font='bold 32px system-ui';ctx.fillText((index+1)+'. '+slot.title,32,y+39,1010);
        for(const [i,part] of slot.images.entries()){
          const img=new Image();img.crossOrigin='anonymous';img.src=part.src;await img.decode();
          const step=1000/slot.images.length,scale=Math.min((step-12)/img.width,172/img.height);
          ctx.drawImage(img,36+i*step,y+68,img.width*scale,img.height*scale);
        }
        ctx.font='22px system-ui';ctx.fillStyle='#f0d7dc';
        for(let i=0;i<slot.parts.length;i+=3)ctx.fillText(slot.parts.slice(i,i+3).join('  /  '),32,y+271+Math.floor(i/3)*30,1010);
        ctx.fillStyle='#c4c9d0';ctx.fillText(slot.info,32,y+386,1010);
      }
      const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
      if(!blob)throw Error();
      const url=URL.createObjectURL(blob),link=document.createElement('a');
      link.href=url;link.download='Card Country - BEYBLADE X.png';document.body.append(link);link.click();link.remove();
      setTimeout(()=>URL.revokeObjectURL(url),60000);button.textContent=prev;
    }catch{button.textContent='图片读取失败，点击重试';}
    finally{button.disabled=false;}
  };
})();
