'use strict';
self.onmessage=async({data})=>{
 try{
  importScripts('lab-card-engine.js?v=2027010101');
  const {game,a,b,options}=data,engine=self.CardLabEngine;
  await engine.prepare?.(game,a,b);
  if(options?.model==='advanced')importScripts('lab-duel-model.js?v=2027010101','lab-duel-rules.js?v=2027010101');
  else if(data.cloud===true&&engine.encode&&engine.verify){
   try{
    const payload=engine.encode(game,a,b,options);
    if(payload){
     importScripts('cc-compute.js?v=2026122501');
     const result=await self.ccCompute('cards',payload);
     if(engine.verify(result,payload)){
      self.postMessage({ok:true,cloud:true,result});
      return;
     }
    }
   }catch{/* Continue with the frozen offline model and the same settings. */}
  }
  self.postMessage({ok:true,cloud:false,result:engine.run(game,a,b,options)});
 }catch(e){self.postMessage({ok:false,error:String(e.message||e).slice(0,320)})}
};
