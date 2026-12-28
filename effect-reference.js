// Existing, code-matched card text only. Character transcription is not a new rules translation.
(() => {
 'use strict';
 const pairs='規规則则擁拥國国擊击數数時时場场費费這这張张領领個个開开狀状態态對对廢废棄弃鬍胡賊贼團团動动馬马喬乔禦御將将為为換换啟启歐欧囉罗從从組组餘余順顺麼麽贏赢觸触發发號号並并許许沒没區区盤盘亞亚鬢鬓魯鲁諾诺線线戰战訶诃顏颜結结進进電电華华衛卫貝贝達达茲兹膠胶彈弹羅罗鎮镇軍军選选擇择變变樂乐薩萨獲获槍枪項项計计爾尔蘭兰庫库凱凯雙双馮冯飛飞頓顿櫻樱點点陽阳惡恶龍龙魚鱼東东藍蓝無无烏乌寶宝階阶稱称視视騙骗納纳種种爺爷夢梦賓宾麥麦倫伦強强圖图唄呗斬斩島岛學学傑杰話话辦办黃黄雲云瑪玛內内見见們们還还會会嗎吗兒儿屬属絲丝萬万現现輸输該该麗丽漢汉雛雏禮礼傢家給给遜逊謝谢獸兽節节騷骚傷伤類类頭头當当僕仆來来減减鱗鳞純纯鋤锄燒烧綠绿鳥鸟鮫鲛凍冻聽听淚泪聲声鬥斗鐮镰隱隐離离蓮莲調调繆缪義义繩绳鷹鹰亂乱龐庞紅红廳厅檻槛鶴鹤親亲萊莱託托雜杂圓圆殺杀兩两嵐岚讓让錦锦門门眾众鵝鹅傳传貓猫瀧泷氣气勞劳邁迈賈贾級级務务實实蟬蝉紡纺祿禄壽寿濟济鳴鸣紐纽蓋盖珮佩葉叶愛爱鯨鲸風风腳脚園园獄狱獅狮審审經经瓊琼銀银鋼钢劇剧勝胜遊游戲戏執执約约鮮鲜飯饭贊赞畢毕體体梟枭斷断樹树蘇苏崙仑餅饼熱热溫温鴨鸭隊队違违儀仪鐵铁築筑連连夠够賣卖禍祸業业捲卷壞坏湯汤鱷鳄週周聖圣誕诞蘿萝橫横綱纲砲炮吶呐奧奥轟轰劍剑護护歡欢擬拟頰颊幹干勁劲總总籠笼憂忧齧啮準准備备單单裝装湊凑縫缝鉤钩億亿買买潔洁槃盘長长蕭萧戀恋間间資资叢丛絕绝懷怀潰溃醫医維维過过觀观紗纱徹彻閃闪虜虏遲迟鈍钝賽赛塊块釋释腦脑聰聪療疗蔥葱須须著着鳳凤雞鸡樣样處处彌弥纖纤鯊鲨髮发鄉乡穌稣滾滚勢势衝冲煩烦惱恼喪丧製制壯壮簫箫別别紙纸頻频術术蓽荜帶带遠远蟲虫複复誅诛誠诚魷鱿賴赖貫贯車车鏡镜較较膚肤淺浅檔档聞闻與与裏里喲哟響响鐘钟說说諒谅隕陨廝厮頂顶殘残宮宫虛虚繪绘試试記记隻只螻蝼蟻蚁裡里幫帮蝕蚀輪轮迴回膽胆決决誰谁鮑鲍遺遗輩辈適适丟丢臉脸臍脐隨随拋抛鬧闹緣缘諸诸嗚呜毀毁滅灭難难剛刚恆恒權权憤愤請请畫画塵尘憑凭運运願愿潛潜騎骑險险喚唤預预搖摇籃篮續续壓压災灾鎧铠噴喷煙烟霧雾靈灵質质問问媽妈擺摆婦妇糰团鏑镝鉗钳鮪鲔羈羁絆绊鼴鼹麵面條条異异機机轉转躍跃終终復复敘叙擋挡創创師师確确認认導导蒼苍專专陸陆極极嶺岭敵敌襲袭聯联補补艦舰漁渔獨独報报優优農农捨舍簡简剎刹練练覺觉齒齿奮奋敗败軌轨跡迹盡尽黨党澤泽驗验獵猎統统齊齐揮挥偵侦輕轻禿秃鍛锻貳贰鍊链錫锡歷历詩诗識识誼谊脈脉討讨堅坚祕秘廣广應应幟帜橋桥員员幾几標标螢萤駕驾駛驶關关鍵键歸归壘垒錢钱監监貴贵舉举曉晓鷲鹫爭争僅仅驟骤淵渊韓韩賭赌牽牵織织懇恳奪夺陣阵殲歼薔蔷驕骄靜静紹绍寧宁懸悬興兴競竞飆飙鰹鲣滿满瘡疮圍围訓训鎖锁徑径擴扩婭娅載载闊阔賦赋馳驰騁骋'; // Windows LCMAP_SIMPLIFIED_CHINESE on glyphs in the two local source files.
 const lookup=new Map();
 for(let i=0;i<pairs.length;i+=2)lookup.set(pairs[i],pairs[i+1]);
 const simplify=value=>String(value||'').replace(/[\u4e00-\u9fff]/g,c=>lookup.get(c)||c).replaceAll('特徵','特征').replaceAll('於','于').replaceAll('麽','么');
 const labels={
  play:['登场时','登場時','On Play','登場時'],attack:['攻击时','攻擊時','When Attacking','アタック時'],
  main:['主要阶段发动','主要階段發動','Activate Main','起動メイン'],
  once:['每回合一次','每回合一次','Once per Turn','ターン1回'],
  blocker:['阻挡者','阻擋者','Blocker','ブロッカー'],rush:['速攻','速攻','Rush','速攻'],
  deploy:['配置时','配置時','Deploy','配備時'],burst:['爆发','爆發','Burst','バースト']
 };
 function tags(game,c){
  const text=c.effect||'';
  const patterns=game==='opcg'?{play:/\[On Play\]/i,attack:/\[When Attacking\]/i,main:/\[Activate: Main\]/i,once:/\[Once Per Turn\]/i,blocker:/\[Blocker\]/i,rush:/\[Rush\]/i}:
    game==='gcg'?{deploy:/【Deploy】/i,attack:/【Attack】/i,main:/【Activate[･·・]Main】/i,once:/【Once per Turn】/i,blocker:/<Blocker>/i}:{};
  const found=Object.keys(patterns).filter(k=>patterns[k].test(text));
  if(game==='gcg'&&c.burst&&c.burst!=='-')found.push('burst');
  return found;
 }
 const cache={};
 function source(game){
  const filename={opcg:'opcg-zh-tw-text',gcg:'gcg-official-text'}[game];
  if(!filename)return Promise.resolve({});
  return cache[game]??=fetch(filename+'.json?v=20261211',{signal:AbortSignal.timeout(4500)})
    .then(res=>{if(!res.ok)throw Error('Card text unavailable');return res.json()})
    .then(data=>data.cards||{}).catch(()=>{delete cache[game];return {}});
 }
 function texts(game,c,entries){
  const local=entries?.[c.code],rows=[];
  function add(lang,main,trigger){
   const content=[main,trigger].filter(v=>typeof v==='string'&&v.trim()&&!/^[-—]$/.test(v.trim())).join('\n');
   if(content)rows.push([lang,content]);
  }
  if(game==='opcg'||game==='gcg'){
   const zh=game==='opcg'?local:local?.zh;
   add('zh-Hans*',simplify(zh?.effect),simplify(zh?.trigger));
   add('zh-Hant',zh?.effect,zh?.trigger);
   add('en',c.effect,game==='opcg'?c.trigger:c.burst);
   add('ja',game==='opcg'?c.effect_ja:local?.ja?.effect,c.trigger_ja);
  }else if(game==='marvel'){
   add('zh-Hans',c.effects?.['zh-cn']);add('zh-Hant',c.effects?.zh);add('en',c.effects?.en);
  }else if(game==='riftbound'){
   add('zh-Hans',c.l?.['zh-cn']?.[3]);add('zh-Hant',c.l?.zh?.[3]);add('en',c.text);
  }else if(game==='ptcg'){
   add(({ja:'ja',en:'en','zh-tw':'zh-Hant'})[c.language]||'und',c.effect);
  }
  return rows;
 }
 const names={'zh-Hans*':'简体转写 · 以繁中原文为准','zh-Hans':'简体中文','zh-Hant':'繁體中文',en:'English',ja:'日本語',und:'Original'};
 self.MetaLabCardText={labels,tags,texts,source,simplify,names};
})();
