(() => {
  'use strict';
  const select = document.querySelector('[data-tool-language]');
  if (!select) return;
  const allowed = ['zh-cn', 'zh', 'en', 'ja'];
  const index = { zh: 0, en: 1, ja: 2 };
  const dictionary = window.MetaLabToolCopy;
  let saved;
  try { saved = localStorage.getItem('metalab-section-language') || localStorage.getItem('metalab-home-language'); } catch {}
  const param = new URL(location.href).searchParams.get('lang');
  let language = [param, saved].find(value => allowed.includes(value)) || 'zh-cn';
  const t = key => language === 'zh-cn' || !Object.hasOwn(dictionary, key) ? key : dictionary[key][index[language]];
  window.MetaLabToolsLocale = {t, get language() { return language; }};
  const nodes = [], attributes = [];
  const walker = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.parentElement?.closest('script,style,textarea,[data-tool-language]')) continue;
    const source = node.data, key = source.trim();
    if (Object.hasOwn(dictionary, key)) nodes.push([node, key, source]);
  }
  for (const attribute of ['placeholder','aria-label','title','alt']) {
    for (const el of document.querySelectorAll('['+attribute+']')) {
      const key = el.getAttribute(attribute);
      if (Object.hasOwn(dictionary, key)) attributes.push([el, attribute, key]);
    }
  }
  function update(persist) {
    select.value = language;
    document.documentElement.lang = {'zh-cn':'zh-Hans',zh:'zh-Hant'}[language] || language;
    for (const [node, key, source] of nodes) if (node.isConnected) node.data = source.replace(key, () => t(key));
    for (const [el, attribute, key] of attributes) if (el.isConnected) el.setAttribute(attribute, t(key));
    if (persist) {
      try { for (const name of ['metalab-section-language','metalab-home-language']) localStorage.setItem(name,language); } catch {}
      const url = new URL(location.href); url.searchParams.set('lang', language);
      history.replaceState(history.state, '', url);
    }
    document.dispatchEvent(new CustomEvent('metalab:tool-language',{detail:{language}}));
  }
  update(Boolean(param && allowed.includes(param)));
  select.addEventListener('change',() => {language=select.value;update(true);});
})();
