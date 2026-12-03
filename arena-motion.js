/* Card Country motion: art-local CSS timelines, one-shot reveals and event-batched tilt. */
(function(){
  'use strict';
  if(window.MetaLabMotion)return;
  var root=document.documentElement,reduced=window.matchMedia('(prefers-reduced-motion: reduce)'),fine=window.matchMedia('(hover: hover) and (pointer: fine)');
  var enabled=false,running=false,started=false,destroyed=false,observer=null;
  var frame=0,active=null,lastPoint=null,candidates=[],surfaces=[],tiltCards=[],stages=[],owned=[],removers=[];
  function listen(target,type,fn,options){target.addEventListener(type,fn,options);removers.push(function(){target.removeEventListener(type,fn,options);});}
  function clearPointer(){
    if(frame){cancelAnimationFrame(frame);frame=0;}
    if(active){active.removeAttribute('data-arena-hover');['--arena-x','--arena-y','--arena-tilt-x','--arena-tilt-y'].forEach(function(name){active.style.removeProperty(name);});}
    active=null;lastPoint=null;
  }
  function updateState(){
    enabled=!reduced.matches;running=enabled&&!document.hidden;
    root.dataset.arenaMotion=enabled?'on':'off';root.dataset.arenaRunning=String(running);
    root.style.setProperty('--arena-play-state',running?'running':'paused');
    if(!running)clearPointer();
    if(started){if(enabled)startReveal();else{if(observer){observer.disconnect();observer=null;}candidates.forEach(function(el){el.classList.remove('arena-enter');});}}
  }
  function startReveal(){
    if(observer||!enabled||!('IntersectionObserver'in window))return;
    var pending=candidates.filter(function(el){return !el.hasAttribute('data-arena-revealed');});if(!pending.length)return;
    var remaining=pending.length,localObserver=new IntersectionObserver(function(entries){
      if(destroyed||!enabled||observer!==localObserver)return;
      entries.forEach(function(entry){if(!entry.isIntersecting)return;var el=entry.target;el.setAttribute('data-arena-revealed','');el.classList.add('arena-enter');localObserver.unobserve(el);remaining--;});
      if(!remaining){localObserver.disconnect();if(observer===localObserver)observer=null;}
    },{threshold:.08});observer=localObserver;pending.forEach(function(el){localObserver.observe(el);});
  }
  function pointer(event){
    if(!running||!fine.matches||event.pointerType==='touch')return;
    var surface=event.target.closest&&event.target.closest('.arena-pointer-surface');
    if(!surface){clearPointer();return;}if(active!==surface){clearPointer();active=surface;}
    lastPoint={x:event.clientX,y:event.clientY};
    // One pending frame per actual input batch. No self-scheduling animation loop.
    if(!frame)frame=requestAnimationFrame(function(){
      frame=0;if(!active||!lastPoint||!running)return;
      var rect=active.getBoundingClientRect(),x=Math.max(0,Math.min(rect.width,lastPoint.x-rect.left)),y=Math.max(0,Math.min(rect.height,lastPoint.y-rect.top));
      active.style.setProperty('--arena-x',Math.round(x)+'px');active.style.setProperty('--arena-y',Math.round(y)+'px');
      if(active.hasAttribute('data-arena-tilt')){active.style.setProperty('--arena-tilt-x',((.5-y/Math.max(rect.height,1))*8).toFixed(2)+'deg');active.style.setProperty('--arena-tilt-y',((x/Math.max(rect.width,1)-.5)*12).toFixed(2)+'deg');}
      active.setAttribute('data-arena-hover','');
    });
  }
  function makeLayer(className){var el=document.createElement('span');el.className=className;el.setAttribute('aria-hidden','true');return el;}
  function addStage(host,category){
    var stage=makeLayer('arena-stage'+(category?' arena-stage--category':''));stage.setAttribute('inert','');
    stage.innerHTML='<span class="arena-orbit"></span><span class="arena-orbit arena-orbit--two"></span><span class="arena-rail"></span><span class="arena-spark"></span><span class="arena-spark arena-spark--two"></span><span class="arena-spark arena-spark--three"></span>'+(category?'':'<span class="arena-spark arena-spark--four"></span><span class="arena-spark arena-spark--five"></span>');
    host.append(stage);stages.push(stage);owned.push(stage);
    if(category){host.classList.add('arena-art-hero');var glint=makeLayer('arena-stage arena-stage--category arena-category-glint');glint.setAttribute('inert','');host.append(glint);owned.push(glint);}
  }
  function init(){
    if(started||destroyed)return;started=true;
    document.querySelectorAll('.home-card-samples').forEach(function(host){addStage(host,false);});
    document.querySelectorAll('.ml-overview-hero').forEach(function(host){if(host.querySelector('.ml-overview-art'))addStage(host,true);});
    candidates=Array.from(document.querySelectorAll('.home-hero,.home-section-head,.home-game,.home-recent,.ml-overview-hero,.ml-topic-card,.ml-page-heading,.events-hero,.admin-hero')).slice(0,36);
    candidates.forEach(function(el,i){el.classList.add('arena-stagger-'+(i%5));});
    surfaces=Array.from(document.querySelectorAll('.home-game,.ml-topic-card')).slice(0,24);
    surfaces.forEach(function(el){el.classList.add('arena-hover-surface','arena-pointer-surface');['arena-hotspot','arena-surface-sheen'].forEach(function(name){var glow=makeLayer(name);el.append(glow);owned.push(glow);});});
    tiltCards=Array.from(document.querySelectorAll('.home-card-sample')).slice(0,3);
    tiltCards.forEach(function(el){el.classList.add('arena-pointer-surface');el.setAttribute('data-arena-tilt','');});
    listen(document,'visibilitychange',updateState);listen(reduced,'change',updateState);listen(fine,'change',clearPointer);
    listen(document,'pointermove',pointer,{passive:true});listen(document,'pointerleave',clearPointer);listen(document,'pointercancel',clearPointer);
    listen(document,'pointerout',function(e){if(active&&(!e.relatedTarget||!active.contains(e.relatedTarget)))clearPointer();});
    listen(window,'blur',clearPointer);listen(window,'scroll',clearPointer,{passive:true});listen(window,'resize',clearPointer,{passive:true});
    listen(document,'animationend',function(e){if(e.animationName==='arena-enter')e.target.classList.remove('arena-enter');});
    updateState();
  }
  updateState();
  window.MetaLabMotion=Object.freeze({
    getState:function(){return Object.freeze({enabled:enabled,running:running,hidden:!!document.hidden,preference:null,reduced:reduced.matches,reason:!enabled?'system-reduced':document.hidden?'hidden':'active',candidateCount:candidates.length,pointerFramePending:!!frame,observerActive:!!observer,stageCount:stages.length,tiltCardCount:tiltCards.length,surfaceCount:surfaces.length});},
    destroy:function(){
      destroyed=true;clearPointer();if(observer)observer.disconnect();
      removers.forEach(function(fn){fn();});owned.forEach(function(el){el.remove();});
      candidates.forEach(function(el){el.classList.remove('arena-enter');el.removeAttribute('data-arena-revealed');for(var i=0;i<5;i++)el.classList.remove('arena-stagger-'+i);});
      surfaces.concat(tiltCards).forEach(function(el){el.classList.remove('arena-hover-surface','arena-pointer-surface');el.removeAttribute('data-arena-tilt');});
      document.querySelectorAll('.arena-art-hero').forEach(function(el){el.classList.remove('arena-art-hero');});
      delete root.dataset.arenaMotion;delete root.dataset.arenaRunning;root.style.removeProperty('--arena-play-state');delete window.MetaLabMotion;
    }
  });
  if(document.readyState==='loading')listen(document,'DOMContentLoaded',init,{once:true});else init();
})();
