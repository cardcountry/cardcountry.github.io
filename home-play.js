/* Shortcuts for the main and lightweight home pages. */
(() => {
  'use strict';
  const rail = document.querySelector('[data-home-playbar]');
  if (!rail) return;
  const labels = {
    'zh-cn': ['对战工具', '模拟对战', '选用赛事卡表', '拍照分析', '看下一步建议', 'AI 搜索', '制作卡表'],
    zh: ['對戰工具', '模擬對戰', '選用賽事牌組', '拍照分析', '看下一步建議', 'AI 搜尋', '製作牌組'],
    en: ['Play tools', 'Simulate', 'Tournament decks', 'Photo coach', 'Next move tips', 'AI search', 'Build a deck'],
    ja: ['対戦ツール', '対戦分析', '大会デッキで試算', '写真で分析', '次の一手を確認', 'AI 検索', 'デッキ作成']
  };
  function refresh() {
    const requested = document.querySelector('#homeLang, [data-tool-language]')?.value;
    const lang = Object.hasOwn(labels, requested) ? requested : 'zh-cn';
    const words = labels[lang];
    rail.setAttribute('aria-label', words[0]);
    for (const el of rail.querySelectorAll('[data-play-label]')) el.textContent = words[el.dataset.playLabel];
    for (const link of rail.querySelectorAll('[data-home-play]')) {
      const url = new URL(link.href);
      url.searchParams.set('lang', lang);
      if (url.href !== link.href) link.href = url.href;
    }
  }
  window.addEventListener('metalab:home-language', refresh);
  document.addEventListener('metalab:tool-language', refresh);
  refresh();
})();
