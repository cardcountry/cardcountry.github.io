(() => {
  'use strict';
  const allowed = ['zh-cn','zh','en','ja'];
  function language() {
    const active = document.querySelector('[data-tool-language],#uiLang,#homeLang');
    const param = new URL(location.href).searchParams.get('lang');
    let saved;
    try { saved = localStorage.getItem('metalab-section-language') || localStorage.getItem('metalab-home-language'); } catch {}
    return [active?.value,param,saved].find(key=>allowed.includes(key)) || 'zh-cn';
  }
  function update(link) {
    if (!link || !link.hasAttribute('href')) return;
    const url = new URL(link.href,location.href);
    const local = url.origin===location.origin && /(?:\/|\.html)$/.test(url.pathname) && !link.getAttribute('href').startsWith('#');
    if (!local && !['register.cardcountrymetalab.run.place','metalab-private-log-7ff5.sapphirepaste4.chatgpt.site'].includes(url.hostname)) return;
    if (url.searchParams.get('lang')===language()) return;
    url.searchParams.set('lang',language());
    link.href=url.href;
  }
  const refresh=()=>document.querySelectorAll('a[href]').forEach(update);
  for(const event of ['metalab:tool-language','metalab:section-language']) document.addEventListener(event,refresh);
  window.addEventListener('metalab:home-language',refresh);
  for (const event of ['focusin','pointerdown','click','contextmenu']) document.addEventListener(event,e=>update(e.target.closest?.('a[href]')),true);
  refresh();
  const redirect=document.querySelector('a[data-language-redirect]');
  if(redirect) location.replace(redirect.href);
})();
