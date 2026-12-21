/* Tournament notes are scoped to the cited rulesets, never to the interface language. */
(() => {
  'use strict';
  const html = document.documentElement, game = html.dataset.pageGame;
  const host = document.querySelector('#rules .section-head');
  if (html.dataset.pageView !== 'rules' || !['ptcg','gcg','unionarena'].includes(game) ||
      !host || document.getElementById('regional-rules')) return;
  const words = {
    Date: ['核验','核驗','Checked','確認'],
    since: ['起适用','起適用','Effective','適用開始'],
    notice: ['公告','公告','Published','掲載日'],
    jp: ['日本官网','日本官網','Japan','日本公式'],
    tw: ['繁中官网','繁中官網','Traditional Chinese','繁体字公式'],
    en: ['英文官网','英文官網','English (US)','米国公式'],
    na: ['北美官网','北美官網','North America','北米公式'],
    ptcg: ['日本标准赛制','日本標準賽制','Standard in Japan','日本のスタンダード'],
    marks: ['卡面标记','卡面標記','Regulation marks','レギュレーションマーク'],
    old: ['查看卡片左下角。旧版卡只有列入官方可用清单时才可参赛，效果依最新卡文。其他赛区请核对当地规则。',
          '查看卡片左下角。舊版卡只有列入官方可用清單時才可參賽，效果依最新卡文。其他賽區請核對當地規則。',
          'Look at the lower left of the card. Older printings on the official exception list use the latest text. Check local rules outside Japan.',
          'カード左下を確認します。旧シリーズの対象カードは公式の一覧で確認し、最新の記述を適用してください。海外大会は現地の規定をご確認ください。'],
    gcg:['高达赛事禁限','鋼彈賽事禁限','Tournament restrictions','大会の禁止・制限'],
    scope:['日本、英文美国版与繁中版','日本、英文美國版與繁中版','Japan, US and Traditional Chinese','日本・米国・繁体字版'],
    zero:['禁用','禁用','Banned','禁止'],
    one:['限 1 张','限 1 張','Limit 1','1枚まで'],
    two:['限 2 张','限 2 張','Limit 2','2枚まで'],
    pairs:['每对不可同用','每對不可同用','Banned pairs','禁止ペア'],
    generic:['主牌与备牌合计计算限额。无效果的 Lv.2、费用 1、AP 2、HP 2 的 Unit 只能选一种，最多 4 张。',
             '主牌與備牌合計計算限額。無效果的 Lv.2、費用 1、AP 2、HP 2 的 Unit 只能選一種，最多 4 張。',
             'Count the deck and sideboard together. Among effectless Lv.2 units with cost 1, AP 2 and HP 2, choose only one type, up to 4 copies.',
             'デッキとサイドボードの合計で数えます。効果なしの Lv.2・コスト1・AP2・HP2 のユニットは1種類のみ、4枚までです。'],
    unionarena:['日本赛事限卡','日本賽事限卡','Restrictions in Japan','日本大会の使用制限'],
    plus:['新增限额','新增限額','New limits','追加分'],
    earlier:['此前已生效','此前已生效','Earlier limits still in force','継続分'],
    variants:['同编号异图合计张数。以下限额优先于通常的 4 张上限。北美比赛请查看北美官网。',
              '同編號異圖合計張數。以下限額優先於通常的 4 張上限。北美比賽請查看北美官網。',
              'These limits override the usual four copies. Count alternate artwork with the same number together. North American events have a separate list.',
              '同一番号の別イラストも合算し、通常の4枚上限よりも以下の制限を優先します。北米大会は北米公式をご確認ください。']
  };
  const links = {
    ptcg: [['jp','https://www.pokemon-card.com/rules/regulation/']],
    gcg: [['jp','jp'],['tw','zh-tw'],['en','en']].map(([label,path]) => [label,'https://www.gundam-gcg.com/'+path+'/news/01_279.html']),
    unionarena: [['jp','jp'],['na','na']].map(([label,path]) => [label,'https://www.unionarena-tcg.com/'+path+'/rules/limited.php'])
  };
  const el=(tag,value)=>{const node=document.createElement(tag);if(value)node.textContent=value;return node;};
  const panel=el('details'), head=el('summary'), body=el('div');
  panel.id='regional-rules';
  panel.append(head,body);
  let current=-1;
  function render(){
    const index=({'zh-Hant':1,en:2,ja:3})[html.lang]||0;
    if(index===current)return;
    current=index;
    const t=k=>words[k][index];
    const add=(label,...data)=>{
      const row=el('div');
      row.append(el('b',t(label)));
      for (const value of data) row.append(el('code',value));
      body.append(row);
    };
    const start=d=>index===2?t('since')+' '+d:d+' '+t('since');
    head.replaceChildren(el('strong',t(game)),el('span',game==='ptcg'?'H · I · J':game==='gcg'?t('notice')+' 2026-09-25':t('plus')+' 2026-10-01'));
    body.replaceChildren();
    if(game==='ptcg'){
      body.append(el('h3',start('2026-01-23')));
      add('marks','H','I','J');
      body.append(el('p',t('old')));
    }else if(game==='gcg'){
      body.append(el('h3',t('scope')));
      add('zero','GD01-020');
      add('two','ST02-016');
      add('pairs','ST01-010 × ST05-010','GD01-008 × GD05-015');
      body.append(el('p',t('generic')));
    }else{
      body.append(el('p',t('variants')),el('h3',start('2026-10-01')));
      add('one','IMS-3-040','MST-1-051');
      add('two','EVA-1-105');
      body.append(el('h3',t('earlier')));
      add('one','CGH-1-083','CGD-1-070','EVA-1-004','EVA-1-051','EVA-1-063');
      add('two','EVA-1-041');
    }
    const footer=el('div');
    footer.append(el('small',t('Date')+' 2026-12-20'));
    for(const [label,url] of links[game]){
      const a=el('a',t(label)+' ↗');a.href=url;a.target='_blank';a.rel='noopener noreferrer';footer.append(a);
    }
    body.append(footer);
  }
  render();host.after(panel);
  new MutationObserver(render).observe(html,{attributes:true,attributeFilter:['lang']});
})();
