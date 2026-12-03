/* A single short logo film: quiet by default; original audio requires activation. */
(function(){
  'use strict';
  var host=document.querySelector('body[data-home-page="overview"] [data-brand-logo]');
  if(!host||window.CardCountryBrandLogo)return;
  var video=host.querySelector('[data-brand-video]'),source=video&&video.querySelector('source[data-brand-src]');
  var replay=host.querySelector('[data-brand-replay]'),sound=document.querySelector('[data-brand-sound]');
  if(!video||!source||!replay||!sound)return;
  var reduced=window.matchMedia('(prefers-reduced-motion: reduce)'),fine=window.matchMedia('(hover: hover) and (pointer: fine)');
  var words={
    'zh-cn':{replay:'静音重播 Card Country 动态标志',sound:'重播并播放音效',original:'打开 Card Country 原始动画',originalSound:'打开原始动画并播放音效'},
    zh:{replay:'靜音重播 Card Country 動態標誌',sound:'重播並播放音效',original:'開啟 Card Country 原始動畫',originalSound:'開啟原始動畫並播放音效'},
    ja:{replay:'Card Country のロゴを音声なしで再生',sound:'音声付きで再生',original:'Card Country の元の動画を開く',originalSound:'元の動画を音声付きで開く'},
    en:{replay:'Replay the Card Country logo without sound',sound:'Replay with sound',original:'Open the original Card Country animation',originalSound:'Open original animation with sound'}
  };
  var state='poster',mode=null,language='zh-cn',inView=false,printing=false,sourceLoaded=false;
  var automaticAttempted=false,resumePending=false,playPending=false,mediaError=false,playbackError=null,sequence=0;
  video.muted=true;
  video.defaultMuted=true;
  function setState(next){state=next;host.dataset.brandState=next;if(mode)host.dataset.brandMode=mode;else delete host.dataset.brandMode;}
  function localize(next){
    var value=next||document.documentElement.lang;
    language=value==='zh-Hant'?'zh':value==='zh-Hans'?'zh-cn':Object.hasOwn(words,value)?value:'zh-cn';
    var t=words[language],replayLabel=mediaError?t.original:t.replay,soundLabel=mediaError?t.originalSound:t.sound;
    replay.setAttribute('aria-label',replayLabel);replay.title=replayLabel;
    sound.setAttribute('aria-label',soundLabel);sound.title=soundLabel;
    var label=sound.querySelector('[data-brand-sound-label]');if(label)label.textContent=soundLabel;
  }
  function allowed(){return inView&&!document.hidden&&!printing;}
  function suspend(forcePoster){
    var active=playPending||!video.paused;
    var wasSound=mode==='sound';
    resumePending=(active||resumePending)&&!wasSound&&!forcePoster&&!video.ended;
    sequence++;playPending=false;video.pause();video.muted=true;
    if(wasSound||forcePoster){mode=null;setState('poster');}
    else if(active)setState('paused');
  }
  function failMedia(){
    mediaError=true;playbackError='MediaError';resumePending=false;sequence++;playPending=false;
    video.pause();video.muted=true;mode=null;setState('error');localize(language);
  }
  function startPlayback(withSound,reset,automatic){
    if(mediaError||!allowed())return false;
    automaticAttempted=true;resumePending=false;playbackError=null;
    var ownSequence=++sequence;
    mode=withSound?'sound':automatic?'auto':'silent';
    video.muted=!withSound;
    if(!sourceLoaded){source.src=source.dataset.brandSrc;sourceLoaded=true;video.load();}
    if(reset)try{video.currentTime=0;}catch(_error){}
    playPending=true;setState('loading');
    var promise;
    try{promise=video.play();}catch(error){promise=Promise.reject(error);}
    Promise.resolve(promise).then(function(){
      if(ownSequence!==sequence)return;
      playPending=false;
      if(!allowed()){suspend(false);return;}
      if(!video.paused)setState('playing');
    }).catch(function(error){
      if(ownSequence!==sequence)return;
      playPending=false;resumePending=false;video.pause();video.muted=true;mode=null;
      playbackError=error&&error.name||'PlaybackError';setState(mediaError?'error':'poster');
    });
    return true;
  }
  function updatePlayback(){
    if(!allowed()){suspend(false);return;}
    if(reduced.matches)return;
    if(resumePending){startPlayback(false,false,false);return;}
    if(!automaticAttempted)startPlayback(false,true,true);
  }
  function silentReplay(){
    if(reduced.matches||playPending||!video.paused||!allowed())return;
    startPlayback(false,true,false);
  }
  replay.addEventListener('click',function(event){
    if(mediaError)return;
    if(startPlayback(false,true,false))event.preventDefault();
  });
  replay.addEventListener('pointerenter',function(event){if(fine.matches&&event.pointerType==='mouse')silentReplay();});
  replay.addEventListener('focus',silentReplay);
  sound.addEventListener('click',function(event){
    if(mediaError)return;
    if(startPlayback(true,true,false))event.preventDefault();
  });
  video.addEventListener('playing',function(){if(!allowed()){suspend(false);return;}playPending=false;setState('playing');});
  video.addEventListener('ended',function(){sequence++;playPending=false;resumePending=false;video.muted=true;mode=null;setState('ended');});
  video.addEventListener('error',failMedia);source.addEventListener('error',failMedia);
  document.addEventListener('visibilitychange',updatePlayback);
  reduced.addEventListener('change',function(){if(reduced.matches)suspend(true);else updatePlayback();});
  window.addEventListener('beforeprint',function(){printing=true;suspend(true);});
  window.addEventListener('afterprint',function(){printing=false;updatePlayback();});
  window.addEventListener('metalab:home-language',function(event){localize(event.detail&&event.detail.language);});
  localize(document.getElementById('homeLang')?.value);
  if(!video.canPlayType('video/mp4'))failMedia();
  if('IntersectionObserver'in window){
    var observer=new IntersectionObserver(function(entries){entries.forEach(function(entry){inView=entry.isIntersecting&&entry.intersectionRatio>=.25;updatePlayback();});},{threshold:[0,.25]});
    observer.observe(host);
  }else{
    var checkView=function(){var rect=host.getBoundingClientRect();inView=rect.bottom>0&&rect.top<window.innerHeight&&rect.right>0&&rect.left<window.innerWidth;updatePlayback();};
    window.addEventListener('scroll',checkView,{passive:true});window.addEventListener('resize',checkView,{passive:true});checkView();
  }
  window.CardCountryBrandLogo=Object.freeze({getState:function(){return Object.freeze({state:state,mode:mode,language:language,inView:inView,hidden:!!document.hidden,reduced:reduced.matches,printing:printing,sourceLoaded:sourceLoaded,automaticAttempted:automaticAttempted,resumePending:resumePending,playPending:playPending,mediaError:mediaError,playbackError:playbackError,paused:video.paused,ended:video.ended,muted:video.muted,currentTime:video.currentTime,duration:Number.isFinite(video.duration)?video.duration:null});}});
})();
