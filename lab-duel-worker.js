'use strict';
self.onmessage=async({data})=>{
 try{
  importScripts('lab-card-engine.js?v=2026122103');
  const {game,a,b,options}=data;
  await self.CardLabEngine.prepare?.(game,a,b);
  self.postMessage({ok:true,result:self.CardLabEngine.run(game,a,b,options)});
 }catch(e){self.postMessage({ok:false,error:String(e.message||e).slice(0,320)})}
};
