// Keep bookmarked links useful without forwarding search input or arbitrary URLs.
(() => {
 const params = new URLSearchParams(location.search)
 const game = params.get('game')
 const lang = params.get('lang')
 const page = ['ptcg','opcg','gcg','marvel','unionarena','riftbound'].includes(game) ? game : 'index'
 const query = ['zh-cn','zh','en','ja'].includes(lang) ? '?lang=' + lang : ''
 location.replace(page + '.html' + query)
})()
