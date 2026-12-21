/* One bounded retry for failed local artwork. Never alter user text or persist URLs. */
(()=>{
 const seen=new WeakSet(),paths=new Set();
 document.addEventListener('error',e=>{
  const img=e.target;if(!(img instanceof HTMLImageElement)||!img.src||img.srcset||seen.has(img)||paths.size>=12)return;
  const u=new URL(img.src);if(u.origin!==location.origin||u.search||!/\.(?:webp|png|jpe?g|avif)$/i.test(u.pathname)||paths.has(u.pathname))return;
  const original=img.src;seen.add(img);paths.add(u.pathname);
  setTimeout(async()=>{
   if(!img.isConnected||img.src!==original||img.naturalWidth)return;
   try{
    const reply=await fetch(original,{cache:'reload',credentials:'omit',signal:AbortSignal.timeout(6500)});
    if(!reply.ok||!reply.headers.get('content-type')?.startsWith('image/'))return;
    await reply.blob();
    if(img.isConnected&&img.src===original&&!img.naturalWidth){
     img.addEventListener('load',()=>{if(img.src===original){img.style.removeProperty('opacity');img.style.removeProperty('visibility')}},{once:true});
     img.src=original;
    }
   }catch{}
  },1100)
 },true);
})();
