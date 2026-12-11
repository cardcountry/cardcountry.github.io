(()=>{'use strict';
 const current=new URL(location.href),target=new URL('https://register.cardcountrymetalab.run.place/calendar');
 const month=current.searchParams.get('month'),game=current.searchParams.get('game'),lang=current.searchParams.get('lang') || (()=>{try{return localStorage.getItem('metalab-section-language') || localStorage.getItem('metalab-home-language');}catch{return null;}})();
 if(month&&/^(?!0000)\d{4}-(0[1-9]|1[0-2])$/.test(month))target.searchParams.set('month',month);
 if(game&&['general','ptcg','gcg','opcg','unionarena','riftbound','marvel','beyblade'].includes(game))target.searchParams.set('game',game);
 if(lang&&['zh-cn','zh','ja','en'].includes(lang))target.searchParams.set('lang',lang);
 const link=document.querySelector('.home-action-primary');if(link)link.href=target.href;
 location.replace(target.href);
})();
