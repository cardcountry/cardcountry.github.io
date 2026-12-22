/* Verified community event decklists and battle videos. */
const josetongHobbiesSource={source:'Josetong Hobbies',name:'Josetong Hobbies Decklist Index',aliases:'Global Pokémon TCG decklists · Thailand community source',url:'https://www.facebook.com/share/1Efz8u1yvX/?mibextid=wwXIfr',meta:'GLOBAL PHYSICAL PTCG DECKLISTS · COMMUNITY RESULTS INDEX',badge:'FACEBOOK COMMUNITY SOURCE',format:'Standard'};
if(typeof externalDeckSources!=='undefined'&&!externalDeckSources.some(item=>item.source==='Josetong Hobbies'))externalDeckSources.push(josetongHobbiesSource);
const trustedDeckDataSources=[
  {source:'Play! Pokémon Official',name:'Play! Pokémon · 2026 NAIC Results',aliases:'Official International Championships standings and published TCG Masters decklists',url:'https://www.pokemon.com/us/play-pokemon/internationals/2026/north-america/event-results',meta:'OFFICIAL EVENT RESULTS · JUNIOR / SENIOR / MASTERS DECKLISTS',badge:'PRIMARY OFFICIAL SOURCE',format:'Standard',registry:true,noteZh:'Pokémon 官方国际赛成绩与公开 TCG 卡表。作为选手名次、组别与卡表的一级核对来源。',noteEn:'Official Pokémon International Championships standings and published TCG decklists. Used as a primary source for division, placement and list verification.',noteJa:'Pokémon公式の国際大会結果と公開TCGデッキリスト。部門・順位・リスト確認の一次資料として使用します。'},
  {source:'Trainer Hill',name:'Trainer Hill · PTCG Meta Analytics',aliases:"Dragapult Basic Box Dhelmise Slowking N's Zoroark Alakazam Dudunsparce Dragapult Blaziken Ogerpon Meganium Hydrapple",url:'https://www.trainerhill.com/meta',meta:'PTCG FILTER · 50+ PLAYER EVENTS · META / TOP 8 / MATCHUPS',badge:'VERIFIED ANALYTICS SOURCE',format:'Standard',registry:true,noteZh:'只采用 Trainer Hill 的 PTCG 筛选结果与 50 人以上赛事；Pocket 数据明确排除。用于环境占比、Top 8 与对局统计交叉核对。',noteEn:'Only the PTCG filter and events with 50+ players are used. Pocket is explicitly excluded. Used to cross-check meta share, Top 8 conversion and matchup data.',noteJa:'PTCGフィルターかつ50人以上の大会のみ採用し、Pocketは除外。使用率、Top 8、対戦統計の照合に使います。'},
  {source:'Pokekameshi',name:'Pokekameshi · City League Decklists',aliases:'Japan City League winners top cut deck recipes daily tournament digest',url:'https://pokekameshi.com/',meta:'JAPAN CITY LEAGUE · WINNER / TOP CUT DECKLISTS · DAILY DIGEST',badge:'CURATED JP EVENT SOURCE',format:'Standard',registry:true,noteZh:'收录日本 City League 冠军与上位卡表的日更整理。导入前会再与 Pokémon Card Players Club 的日期、店铺及名次交叉核对。',noteEn:'A curated daily digest of Japanese City League winner and top-cut decklists. Date, venue and placement are cross-checked with Pokémon Card Players Club before import.',noteJa:'日本シティリーグの優勝・上位デッキを日次整理。取り込み前にプレイヤーズクラブで日付・店舗・順位を照合します。'}
];
if(typeof externalDeckSources!=='undefined')trustedDeckDataSources.forEach(source=>{if(!externalDeckSources.some(item=>item.source===source.source))externalDeckSources.push(source)});
const communityDeckOliva = {"key":"oliva","name":"奥利瓦ex","jpName":"オリーヴァex","place":"冠军","player":"すぶた","points":"100 pt","deckCode":"NLnPL9-wNIEmL-ngLHPi","cards":[{"name":"ミニーブ","set":"MEM","no":"006/017","qty":2,"category":"ポケモン","image":"https://www.pokemon-card.com/assets/images/card_images/large/MEM/050457_P_MINIBU.jpg"},{"name":"オリーニョ","set":"MEM","no":"007/017","qty":2,"category":"ポケモン","image":"https://www.pokemon-card.com/assets/images/card_images/large/MEM/050458_P_ORINIXYO.jpg"},{"name":"オリーヴァex","set":"MC","no":"071/742","qty":2,"category":"ポケモン","image":"https://www.pokemon-card.com/assets/images/card_images/large/MC/048787_P_ORIVUAEX.jpg"},{"name":"オーガポン みどりのめんex","set":"MC","no":"082/742","qty":4,"category":"ポケモン","image":"https://www.pokemon-card.com/assets/images/card_images/large/MC/048798_P_OGAPONMIDORINOMENEX.jpg"},{"name":"チコリータ","set":"MC","no":"016/742","qty":2,"category":"ポケモン","image":"https://www.pokemon-card.com/assets/images/card_images/large/MC/048732_P_CHIKORITA.jpg"},{"name":"ベイリーフ","set":"M1S","no":"004/063","qty":2,"category":"ポケモン","image":"https://www.pokemon-card.com/assets/images/card_images/large/M1S/047800_P_BEIRIFU.jpg"},{"name":"メガニウム","set":"M1S","no":"005/063","qty":2,"category":"ポケモン","image":"https://www.pokemon-card.com/assets/images/card_images/large/M1S/047801_P_MNIUMU.jpg"},{"name":"スボミー","set":"M2a","no":"196/193","qty":2,"category":"ポケモン","image":"https://www.pokemon-card.com/assets/images/card_images/large/M2a/049956_P_SUBOMI.jpg"},{"name":"ニャースex","set":"M3","no":"061/080","qty":2,"category":"ポケモン","image":"https://www.pokemon-card.com/assets/images/card_images/large/M3/049694_P_NIXYASUEX.jpg"},{"name":"キチキギスex","set":"MC","no":"489/742","qty":1,"category":"ポケモン","image":"https://www.pokemon-card.com/assets/images/card_images/large/MC/049205_P_KICHIKIGISUEX.jpg"},{"name":"むしとりセット","set":"","no":"","qty":4,"category":"グッズ","image":"https://www.pokemon-card.com/assets/images/card_images/large/MC/049383_T_MUSHITORISETTO.jpg"},{"name":"ハイパーボール","set":"","no":"","qty":4,"category":"グッズ","image":"https://www.pokemon-card.com/assets/images/card_images/large/M2a/049976_T_HAIPABORU.jpg"},{"name":"ポケパッド","set":"","no":"","qty":1,"category":"グッズ","image":"https://www.pokemon-card.com/assets/images/card_images/large/M3/050070_T_POKEPADDO.jpg"},{"name":"ツールスクラッパー","set":"","no":"","qty":1,"category":"グッズ","image":"https://www.pokemon-card.com/assets/images/card_images/large/M4/050206_T_TSURUSUKURAPPA.jpg"},{"name":"アンフェアスタンプ(ACE SPEC)","set":"","no":"","qty":1,"category":"グッズ","image":"https://www.pokemon-card.com/assets/images/card_images/large/SV5a/045640_T_ANFUEASUTANPU.jpg"},{"name":"リーリエの決心","set":"","no":"","qty":4,"category":"サポート","image":"https://www.pokemon-card.com/assets/images/card_images/large/M1L/048443_T_RIRIENOKESSHIN.jpg"},{"name":"ヒカリ","set":"","no":"","qty":2,"category":"サポート","image":"https://www.pokemon-card.com/assets/images/card_images/large/M2/048512_T_HIKARI.jpg"},{"name":"ロケット団のラムダ","set":"","no":"","qty":1,"category":"サポート","image":"https://www.pokemon-card.com/assets/images/card_images/large/SV10/047526_T_ROKETTODANNORAMUDA.jpg"},{"name":"ジャッジマン","set":"","no":"","qty":1,"category":"サポート","image":"https://www.pokemon-card.com/assets/images/card_images/large/SV9a/047384_T_JIXYAJJIMAN.jpg"},{"name":"スイレンのお世話","set":"","no":"","qty":1,"category":"サポート","image":"https://www.pokemon-card.com/assets/images/card_images/large/SV5a/045683_T_SUIRENNOOSEWA.jpg"},{"name":"ブライア","set":"","no":"","qty":1,"category":"サポート","image":"https://www.pokemon-card.com/assets/images/card_images/large/SV7/046174_T_BURAIA.jpg"},{"name":"ボスの指令","set":"","no":"","qty":2,"category":"サポート","image":"https://www.pokemon-card.com/assets/images/card_images/large/MC/050028_T_BOSUNOSHIREI.jpg"},{"name":"活力の森","set":"","no":"","qty":4,"category":"スタジアム","image":"https://www.pokemon-card.com/assets/images/card_images/large/M3/050076_T_KATSURIXYOKUNOMORI.jpg"},{"name":"基本草エネルギー","set":"","no":"","qty":12,"category":"エネルギー","image":"https://www.pokemon-card.com/assets/images/card_images/large/SV2D/044959_E_KIHONKUSAENERUGI.jpg"}]};
const communityDeckZoroark = {"key":"zoroark","name":"N 的索罗亚克ex","jpName":"Nのゾロアークex","place":"亚军","player":"シンサンダー","points":"75 pt","deckCode":"5w1FVd-g1iZrK-bkk1Ff","cards":[{"name":"Nのゾロアークex","set":"MC","no":"470/742","qty":4,"category":"ポケモン","image":"https://www.pokemon-card.com/assets/images/card_images/large/MC/049186_P_NNOZOROAKUEX.jpg"},{"name":"Nのゾロア","set":"M2a","no":"111/193","qty":4,"category":"ポケモン","image":"https://www.pokemon-card.com/assets/images/card_images/large/M2a/049809_P_NNOZOROA.jpg"},{"name":"Nのゼクロム","set":"M2a","no":"129/193","qty":2,"category":"ポケモン","image":"https://www.pokemon-card.com/assets/images/card_images/large/M2a/048651_P_NNOZEKUROMU.jpg"},{"name":"モモワロウex","set":"SV6a","no":"082/064","qty":1,"category":"ポケモン","image":"https://www.pokemon-card.com/assets/images/card_images/large/SV6a/046059_P_MOMOWAROUEX.jpg"},{"name":"キチキギスex","set":"SV6a","no":"081/064","qty":1,"category":"ポケモン","image":"https://www.pokemon-card.com/assets/images/card_images/large/SV6a/046058_P_KICHIKIGISUEX.jpg"},{"name":"マシマシラ","set":"SV6","no":"107/101","qty":2,"category":"ポケモン","image":"https://www.pokemon-card.com/assets/images/card_images/large/SV6/045849_P_MASHIMASHIRA.jpg"},{"name":"イベルタル","set":"MC","no":"481/742","qty":1,"category":"ポケモン","image":"https://www.pokemon-card.com/assets/images/card_images/large/MC/049197_P_IBERUTARU.jpg"},{"name":"スボミー","set":"M2a","no":"196/193","qty":1,"category":"ポケモン","image":"https://www.pokemon-card.com/assets/images/card_images/large/M2a/049956_P_SUBOMI.jpg"},{"name":"なかよしポフィン","set":"","no":"","qty":4,"category":"グッズ","image":"https://www.pokemon-card.com/assets/images/card_images/large/M1S/048467_T_NAKAYOSHIPOFUIN.jpg"},{"name":"ポケパッド","set":"","no":"","qty":3,"category":"グッズ","image":"https://www.pokemon-card.com/assets/images/card_images/large/M3/049703_T_POKEPADDO.jpg"},{"name":"ハイパーボール","set":"","no":"","qty":3,"category":"グッズ","image":"https://www.pokemon-card.com/assets/images/card_images/large/MC/049367_T_HAIPABORU.jpg"},{"name":"夜のタンカ","set":"","no":"","qty":2,"category":"グッズ","image":"https://www.pokemon-card.com/assets/images/card_images/large/M1L/048440_T_YORUNOTANKA.jpg"},{"name":"Nのポイントアップ","set":"","no":"","qty":3,"category":"グッズ","image":"https://www.pokemon-card.com/assets/images/card_images/large/M2a/049974_T_NNOPOINTOAPPU.jpg"},{"name":"エネルギーつけかえ","set":"","no":"","qty":1,"category":"グッズ","image":"https://www.pokemon-card.com/assets/images/card_images/large/MC/049354_T_ENERUGITSUKEKAE.jpg"},{"name":"スペシャルレッドカード","set":"","no":"","qty":1,"category":"グッズ","image":"https://www.pokemon-card.com/assets/images/card_images/large/M4/050205_T_SUPESHIXYARUREDDOKADO.jpg"},{"name":"シークレットボックス(ACE SPEC)","set":"","no":"","qty":1,"category":"グッズ","image":"https://www.pokemon-card.com/assets/images/card_images/large/SV6/045783_T_SHIKURETTOBOKKUSU.jpg"},{"name":"パンクメット","set":"","no":"","qty":2,"category":"ポケモンのどうぐ","image":"https://www.pokemon-card.com/assets/images/card_images/large/M2/048510_T_PANKUMETTO.jpg"},{"name":"リーリエの決心","set":"","no":"","qty":4,"category":"サポート","image":"https://www.pokemon-card.com/assets/images/card_images/large/M-P/049609_T_RIRIENOKESSHIN.jpg"},{"name":"ボスの指令","set":"","no":"","qty":3,"category":"サポート","image":"https://www.pokemon-card.com/assets/images/card_images/large/MC/049440_T_BOSUNOSHIREI.jpg"},{"name":"シアノ","set":"","no":"","qty":2,"category":"サポート","image":"https://www.pokemon-card.com/assets/images/card_images/large/SV8/046650_T_SHIANO.jpg"},{"name":"タケシのスカウト","set":"","no":"","qty":1,"category":"サポート","image":"https://www.pokemon-card.com/assets/images/card_images/large/SV9/047104_T_TAKESHINOSUKAUTO.jpg"},{"name":"からておうの稽古","set":"","no":"","qty":2,"category":"サポート","image":"https://www.pokemon-card.com/assets/images/card_images/large/M2a/049980_T_KARATEOUNOKEIKO.jpg"},{"name":"ジャッジマン","set":"","no":"","qty":1,"category":"サポート","image":"https://www.pokemon-card.com/assets/images/card_images/large/SV9a/047384_T_JIXYAJJIMAN.jpg"},{"name":"Nの城","set":"","no":"","qty":2,"category":"スタジアム","image":"https://www.pokemon-card.com/assets/images/card_images/large/M2a/048703_T_NNOSHIRO.jpg"},{"name":"ロケット団の監視塔","set":"","no":"","qty":1,"category":"スタジアム","image":"https://www.pokemon-card.com/assets/images/card_images/large/M2a/048711_T_ROKETTODANNOKANSHITOU.jpg"},{"name":"基本悪エネルギー","set":"","no":"","qty":8,"category":"エネルギー","image":"https://www.pokemon-card.com/assets/images/card_images/large/MC/049465_E_KIHONAKUENERUGI.jpg"}]};
const communityDeckHonchkrow = {"key":"rocket_honchkrow","name":"火箭队的乌鸦头头","jpName":"ロケット団のドンカラス","place":"四强","player":"るうぴ","points":"50 pt","deckCode":"UMyEpp-0XPzXd-yEpyRp","cards":[{"name":"ロケット団のドンカラス","set":"M2a","no":"103/193","qty":3,"category":"ポケモン","image":"https://www.pokemon-card.com/assets/images/card_images/large/M2a/049920_P_ROKETTODANNODONKARASU.jpg"},{"name":"ロケット団のヤミカラス","set":"SV10","no":"106/098","qty":4,"category":"ポケモン","image":"https://www.pokemon-card.com/assets/images/card_images/large/SV10/047510_P_ROKETTODANNOYAMIKARASU.jpg"},{"name":"ロケット団のポリゴン","set":"SV10","no":"081/098","qty":2,"category":"ポケモン","image":"https://www.pokemon-card.com/assets/images/card_images/large/SV10/047474_P_ROKETTODANNOPORIGON.jpg"},{"name":"ロケット団のポリゴン2","set":"SV10","no":"082/098","qty":1,"category":"ポケモン","image":"https://www.pokemon-card.com/assets/images/card_images/large/SV10/047475_P_ROKETTODANNOPORIGON2.jpg"},{"name":"ロケット団のフリーザー","set":"M2a","no":"034/193","qty":2,"category":"ポケモン","image":"https://www.pokemon-card.com/assets/images/card_images/large/M2a/049864_P_ROKETTODANNOFURIZA.jpg"},{"name":"ポケパッド","set":"","no":"","qty":3,"category":"グッズ","image":"https://www.pokemon-card.com/assets/images/card_images/large/M-P/050171_T_POKEPADDO.jpg"},{"name":"夜のタンカ","set":"","no":"","qty":3,"category":"グッズ","image":"https://www.pokemon-card.com/assets/images/card_images/large/MC/049386_T_YORUNOTANKA.jpg"},{"name":"ロケット団のレシーバー","set":"","no":"","qty":4,"category":"グッズ","image":"https://www.pokemon-card.com/assets/images/card_images/large/MC/049391_T_ROKETTODANNORESHIBA.jpg"},{"name":"ロトりぼう","set":"","no":"","qty":4,"category":"グッズ","image":"https://www.pokemon-card.com/assets/images/card_images/large/SV-P/045799_T_ROTORIBOU.jpg"},{"name":"ミラクルインカム(ACE SPEC)","set":"","no":"","qty":1,"category":"グッズ","image":"https://www.pokemon-card.com/assets/images/card_images/large/SV8/046437_T_MIRAKURUINKAMU.jpg"},{"name":"ブレイブバングル","set":"","no":"","qty":1,"category":"ポケモンのどうぐ","image":"https://www.pokemon-card.com/assets/images/card_images/large/M-P/050039_T_BUREIBUBANGURU.jpg"},{"name":"ロケット団のランス","set":"","no":"","qty":4,"category":"サポート","image":"https://www.pokemon-card.com/assets/images/card_images/large/MC/049451_T_ROKETTODANNORANSU.jpg"},{"name":"ロケット団のラムダ","set":"","no":"","qty":4,"category":"サポート","image":"https://www.pokemon-card.com/assets/images/card_images/large/MC/049450_T_ROKETTODANNORAMUDA.jpg"},{"name":"ロケット団のサカキ","set":"","no":"","qty":4,"category":"サポート","image":"https://www.pokemon-card.com/assets/images/card_images/large/MC/049449_T_ROKETTODANNOSAKAKI.jpg"},{"name":"ロケット団のアポロ","set":"","no":"","qty":4,"category":"サポート","image":"https://www.pokemon-card.com/assets/images/card_images/large/MC/049448_T_ROKETTODANNOAPORO.jpg"},{"name":"ロケット団のアテナ","set":"","no":"","qty":4,"category":"サポート","image":"https://www.pokemon-card.com/assets/images/card_images/large/MC/049447_T_ROKETTODANNOATENA.jpg"},{"name":"トウコ","set":"","no":"","qty":1,"category":"サポート","image":"https://www.pokemon-card.com/assets/images/card_images/large/MC/049434_T_TOUKO.jpg"},{"name":"ロケット団のファクトリー","set":"","no":"","qty":3,"category":"スタジアム","image":"https://www.pokemon-card.com/assets/images/card_images/large/M2a/048712_T_ROKETTODANNOFUAKUTORI.jpg"},{"name":"ロケット団エネルギー","set":"","no":"","qty":4,"category":"エネルギー","image":"https://www.pokemon-card.com/assets/images/card_images/large/MC/049458_E_ROKETTODANENERUGI.jpg"},{"name":"イグニッションエネルギー","set":"","no":"","qty":4,"category":"エネルギー","image":"https://www.pokemon-card.com/assets/images/card_images/large/MC/049452_E_IGUNISSHIXYONENERUGI.jpg"}]};
const communityDeckBlazikenDragapult = {"key":"blaziken_dragapult","name":"火焰鸡多龙","jpName":"バシャーモex＋ドラパルトex","place":"四强","player":"ゾノック","points":"50 pt","deckCode":"gigLnH-7yp8QW-9QggnH","cards":[{"name":"バシャーモex","set":"SVM","no":"016/175","qty":2,"category":"ポケモン","image":"https://www.pokemon-card.com/assets/images/card_images/large/SVM/046470_P_BASHIXYAMOEX.jpg"},{"name":"アチャモ","set":"SV10","no":"018/098","qty":2,"category":"ポケモン","image":"https://www.pokemon-card.com/assets/images/card_images/large/SV10/047411_P_ACHIXYAMO.jpg"},{"name":"ドラパルトex","set":"SV6","no":"120/101","qty":2,"category":"ポケモン","image":"https://www.pokemon-card.com/assets/images/card_images/large/SV6/045862_P_DORAPARUTOEX.jpg"},{"name":"ドロンチ","set":"M2a","no":"212/193","qty":4,"category":"ポケモン","image":"https://www.pokemon-card.com/assets/images/card_images/large/M2a/049972_P_DORONCHI.jpg"},{"name":"ドラメシヤ","set":"M2a","no":"211/193","qty":4,"category":"ポケモン","image":"https://www.pokemon-card.com/assets/images/card_images/large/M2a/049971_P_DORAMESHIYA.jpg"},{"name":"マシマシラ","set":"SV6","no":"107/101","qty":2,"category":"ポケモン","image":"https://www.pokemon-card.com/assets/images/card_images/large/SV6/045849_P_MASHIMASHIRA.jpg"},{"name":"イーユイ","set":"SV5a","no":"018/066","qty":1,"category":"ポケモン","image":"https://www.pokemon-card.com/assets/images/card_images/large/SV5a/045594_P_IYUI.jpg"},{"name":"ニャースex","set":"M3","no":"100/080","qty":1,"category":"ポケモン","image":"https://www.pokemon-card.com/assets/images/card_images/large/M3/050067_P_NIXYASUEX.jpg"},{"name":"キチキギスex","set":"SV6a","no":"081/064","qty":1,"category":"ポケモン","image":"https://www.pokemon-card.com/assets/images/card_images/large/SV6a/046058_P_KICHIKIGISUEX.jpg"},{"name":"スボミー","set":"M2a","no":"196/193","qty":1,"category":"ポケモン","image":"https://www.pokemon-card.com/assets/images/card_images/large/M2a/049956_P_SUBOMI.jpg"},{"name":"シェイミ","set":"SV9a","no":"066/063","qty":1,"category":"ポケモン","image":"https://www.pokemon-card.com/assets/images/card_images/large/SV9a/047367_P_SHIEIMI.jpg"},{"name":"リーリエのピッピex","set":"SV9","no":"115/100","qty":1,"category":"ポケモン","image":"https://www.pokemon-card.com/assets/images/card_images/large/SV9/047235_P_RIRIENOPIPPIEX.jpg"},{"name":"アンフェアスタンプ(ACE SPEC)","set":"","no":"","qty":1,"category":"グッズ","image":"https://www.pokemon-card.com/assets/images/card_images/large/SV5a/045640_T_ANFUEASUTANPU.jpg"},{"name":"夜のタンカ","set":"","no":"","qty":2,"category":"グッズ","image":"https://www.pokemon-card.com/assets/images/card_images/large/M1L/048440_T_YORUNOTANKA.jpg"},{"name":"ふしぎなアメ","set":"","no":"","qty":3,"category":"グッズ","image":"https://www.pokemon-card.com/assets/images/card_images/large/M1S/048468_T_FUSHIGINAAME.jpg"},{"name":"なかよしポフィン","set":"","no":"","qty":4,"category":"グッズ","image":"https://www.pokemon-card.com/assets/images/card_images/large/MC/049364_T_NAKAYOSHIPOFUIN.jpg"},{"name":"ハイパーボール","set":"","no":"","qty":4,"category":"グッズ","image":"https://www.pokemon-card.com/assets/images/card_images/large/M2a/049976_T_HAIPABORU.jpg"},{"name":"ポケパッド","set":"","no":"","qty":3,"category":"グッズ","image":"https://www.pokemon-card.com/assets/images/card_images/large/M3/050070_T_POKEPADDO.jpg"},{"name":"スペシャルレッドカード","set":"","no":"","qty":1,"category":"グッズ","image":"https://www.pokemon-card.com/assets/images/card_images/large/M4/050205_T_SUPESHIXYARUREDDOKADO.jpg"},{"name":"ボスの指令","set":"","no":"","qty":3,"category":"サポート","image":"https://www.pokemon-card.com/assets/images/card_images/large/MBD/048303_T_BOSUNOSHIREI.jpg"},{"name":"リーリエの決心","set":"","no":"","qty":4,"category":"サポート","image":"https://www.pokemon-card.com/assets/images/card_images/large/M1L/048443_T_RIRIENOKESSHIN.jpg"},{"name":"アカマツ","set":"","no":"","qty":2,"category":"サポート","image":"https://www.pokemon-card.com/assets/images/card_images/large/MC/049412_T_AKAMATSU.jpg"},{"name":"ヒカリ","set":"","no":"","qty":1,"category":"サポート","image":"https://www.pokemon-card.com/assets/images/card_images/large/MEE/050428_T_HIKARI.jpg"},{"name":"ゼロの大空洞","set":"","no":"","qty":1,"category":"スタジアム","image":"https://www.pokemon-card.com/assets/images/card_images/large/M2a/048706_T_ZERONODAIKUUDOU.jpg"},{"name":"ロケット団の監視塔","set":"","no":"","qty":1,"category":"スタジアム","image":"https://www.pokemon-card.com/assets/images/card_images/large/M2a/048711_T_ROKETTODANNOKANSHITOU.jpg"},{"name":"基本炎エネルギー","set":"","no":"","qty":3,"category":"エネルギー","image":"https://www.pokemon-card.com/assets/images/card_images/large/M6a/050746_E_KIHONHONOOENERUGI.jpg"},{"name":"基本超エネルギー","set":"","no":"","qty":3,"category":"エネルギー","image":"https://www.pokemon-card.com/assets/images/card_images/large/M6a/050749_E_KIHONCHIXYOUENERUGI.jpg"},{"name":"基本悪エネルギー","set":"","no":"","qty":2,"category":"エネルギー","image":"https://www.pokemon-card.com/assets/images/card_images/large/M6a/050751_E_KIHONAKUENERUGI.jpg"}]};
const communityEvents = [{
  id: 'gs-city-osaka-20261028',
  source: 'GS ball Tank Team（金球戰車）',
  sourceUrl: 'https://www.facebook.com/profile.php?id=100064805917950',
  verificationUrl: 'https://players.pokemon-card.com/event/detail/1115393/result',
  name: 'City League 2027 Season 1 · 大阪',
  date: '2026.10.28',
  players: 64,
  venue: 'ドラゴンスター日本橋2号店',
  format: 'Standard',
  lists: [communityDeckOliva, communityDeckZoroark, communityDeckHonchkrow, communityDeckBlazikenDragapult]
}];

const deckVideos = {
  dragapult: [
    {id:'0kshFbTxjYU',title:'Dragapult ex vs Festival Lead',label:'TABLETOP GAMEPLAY'},
    {id:'gEOWKRv7pSs',title:"CL2026 Final · Dragapult ex vs N's Zoroark ex",label:'OFFICIAL EVENT MATCH'},
    {id:'GIpYqYBgwRw',title:'Worlds 2026 冠军 Dragapult ex 卡组解析',label:'DECK PROFILE'},
    {id:'RFxGu-klmmA',title:'Mastering Dragapult ex · 操作与对局攻略',label:'HOW TO PLAY'},
    {id:'fAHW49Fcdpk',title:'Dragapult ex Post-Rotation 实战',label:'GUIDE & GAMEPLAY'}
  ],
  basic: [
    {id:'xKHBxroT7ck',title:'Japan Championships 2026 · Basic Box 解析',label:'DECK PROFILE'},
    {id:'uN4ortdDp5s',title:'Ogerpon Box 新手操作指南',label:'BEGINNER GUIDE'},
    {id:'GYxzd1DowoE',title:'Clefairy Ogerpon Box · 上位构筑实战',label:'GUIDE & GAMEPLAY'}
  ],
  slowking: [
    {id:'hNhF3huJjGM',title:'Dragapult ex / Blaziken ex vs Slowking',label:'TABLETOP GAMEPLAY'},
    {id:'39oi9dkEu-o',title:'Dhelmise vs Slowking',label:'PHYSICAL FORMAT MATCH'},
    {id:'7qeJB9_1dFw',title:'Slowking · Pitch Black 环境优化攻略',label:'DECK GUIDE'},
    {id:'DehF2zVtTbo',title:'冠军 Slowking / Metagross 卡组解析',label:'CITY LEAGUE PROFILE'},
    {id:'u6H3ztvhZB8',title:'Slowking 上位构筑与清场路线',label:'GUIDE & GAMEPLAY'}
  ],
  zoroark: [
    {id:'gEOWKRv7pSs',title:"CL2026 Final · Dragapult ex vs N's Zoroark ex",label:'OFFICIAL EVENT MATCH'},
    {id:'MX-Nq3on4rQ',title:"N's Zoroark ex vs Festival Lead",label:'CITY LEAGUE MATCH'},
    {id:'sPkZEnuQBK8',title:"How to Play N's Zoroark · 2026 环境攻略",label:'DECK GUIDE'},
    {id:'HpgqYMkTfq4',title:"N's Zoroark ex 完整操作解析",label:'TABLETOP GUIDE'},
    {id:'9tzZ02DOpG8',title:"Tord Reklev's N's Zoroark ex 构筑解析",label:'COMPETITIVE PROFILE'}
  ],
  alakazam: [
    {id:'pv-E_ZviLjs',title:'How To Play Alakazam · 单奖卡组攻略',label:'DECK GUIDE'},
    {id:'oQVGfaERGRM',title:'冠军 Alakazam Post-Rotation 构筑',label:'GUIDE & GAMEPLAY'},
    {id:'ufJ8ZKxRRLQ',title:'Alakazam 伤害指示物卡组解析',label:'CITY LEAGUE PROFILE'}
  ],
  festival: [
    {id:'0kshFbTxjYU',title:'Dragapult ex vs Festival Lead',label:'TABLETOP GAMEPLAY'},
    {id:'MX-Nq3on4rQ',title:"N's Zoroark ex vs Festival Lead",label:'CITY LEAGUE MATCH'},
    {id:'qC_zuRQxq08',title:'Festival Lead Dipplin · 强化构筑实战',label:'GUIDE & GAMEPLAY'},
    {id:'Y11uVENx3Ns',title:'Festival Lead 稳定性与对局路线',label:'DECK & BATTLES'},
    {id:'KjK9t3Tq4Mk',title:'Seaking Festival Lead · 双重攻击攻略',label:'DECK GUIDE'}
  ],
  dhelmise: [{id:'39oi9dkEu-o',title:'Dhelmise vs Slowking',label:'PHYSICAL FORMAT MATCH'}],
  oliva: [
    {id:'kcAOiqL-kWs',title:'CL2026 大阪 · 奥利瓦ex 对战',label:'OFFICIAL EVENT BROADCAST',start:21861},
    {id:'xBB_NjkWjlw',title:'CL2026 爱知 · 奥利瓦ex 对战',label:'OFFICIAL EVENT BROADCAST'}
  ],
  rocket_honchkrow: [{id:'xBB_NjkWjlw',title:'CL2026 爱知 · 呆王 vs 火箭队的乌鸦头头',label:'OFFICIAL EVENT BROADCAST',start:21834}],
  blaziken_dragapult: [{id:'hNhF3huJjGM',title:'火焰鸡ex＋多龙巴鲁托ex vs 呆王',label:'TABLETOP GAMEPLAY'}],
  lucario: [
    {id:'lw1Ul_s_p-A',title:'Mega Lucario ex · Post-Rotation 操作攻略',label:'DECK GUIDE'},
    {id:'3-yAIYgs8BA',title:'冠军 Mega Lucario ex 能量加速构筑',label:'CITY LEAGUE PROFILE'}
  ],
  sharpedo: [
    {id:'MsgCqPjcnVA',title:'Mega Sharpedo ex / Toxtricity · NAIC 实战',label:'TOURNAMENT GAMEPLAY'},
    {id:'ThwlIIBX2P0',title:'Mega Sharpedo ex 完整卡组指南',label:'DECK GUIDE'}
  ],
  excadrill: [
    {id:'Wh53itNHceI',title:'Mega Excadrill ex 构筑与实战',label:'GUIDE & GAMEPLAY'},
    {id:'qLuQzmtDu2o',title:'Mega Excadrill · Metang Box 操作攻略',label:'DECK GUIDE'}
  ],
  lopunny: [
    {id:'BbuhmOyp5cA',title:'Mega Lopunny ex / Dudunsparce 构筑解析',label:'DECK PROFILE'},
    {id:'JBS30DZb_Kg',title:'Mega Lopunny ex 上位卡组实战',label:'GUIDE & GAMEPLAY'}
  ],
  garchomp: [
    {id:'moyOjemCFks',title:"Cynthia's Garchomp ex 上位构筑实战",label:'GUIDE & GAMEPLAY'},
    {id:'G-_dtYWJauo',title:"Cynthia's Garchomp ex Post-Rotation 攻略",label:'DECK GUIDE'}
  ],
  crustle: [
    {id:'2E_lT_lpHN0',title:'冠军 Crustle Anti-Meta 卡组解析',label:'CITY LEAGUE PROFILE'},
    {id:'BqREmireUGc',title:'Crustle / Mega Kangaskhan 操作攻略',label:'DECK GUIDE'}
  ]
};
/* Pre-screened physical-PTCG candidates. The client re-validates YouTube thumbnails
   before merging them, so removed/private videos never create an empty player. */
const autoVideoCandidates={
  dragapult:[{id:'FvKtj7rs2IE',title:'THIS is how to play Dragapult ex',label:'AUTO VERIFIED · DECK GUIDE',auto:true}],
  basic:[{id:'XQhciWEJn2k',title:'Ogerpon Tera Box · Journey Together deck guide',label:'AUTO VERIFIED · DECK GUIDE',auto:true}],
  slowking:[{id:'ACq7lvHAhZA',title:'Turn 2 win? Slowking deck guide',label:'AUTO VERIFIED · GUIDE & GAMEPLAY',auto:true}],
  zoroark:[{id:'w7szseON50Y',title:"N's Zoroark ex · Ascended Heroes update",label:'AUTO VERIFIED · META GUIDE',auto:true}],
  alakazam:[{id:'Gl7VdYAWJZ4',title:'Which Alakazam deck is best? · 2026 guide',label:'AUTO VERIFIED · DECK GUIDE',auto:true}],
  festival:[{id:'3HqYo9TCIlY',title:'The best Festival Lead has ever been',label:'AUTO VERIFIED · DECK GUIDE',auto:true}],
  lucario:[{id:'6_CSNfIJkco',title:'Tournament-winning Mega Lucario ex',label:'AUTO VERIFIED · DECK PROFILE',auto:true}],
  sharpedo:[{id:'nESTefaqdTI',title:'Mega Sharpedo ex post-rotation guide',label:'AUTO VERIFIED · DECK GUIDE',auto:true}],
  excadrill:[{id:'yRU--ipV8lM',title:'1st Place Mega Excadrill ex deck profile',label:'AUTO VERIFIED · TOURNAMENT PROFILE',auto:true}],
  lopunny:[{id:'sGa38FHkAsM',title:'Mega Lopunny ex · Mew ex deck upgrade',label:'AUTO VERIFIED · DECK GUIDE',auto:true}],
  garchomp:[{id:'sVbtPwLRjE8',title:"Cynthia's Garchomp ex · full deck profile",label:'AUTO VERIFIED · DECK PROFILE',auto:true}],
  crustle:[{id:'5ROC0s1IdHM',title:'200-player tournament-winning Crustle deck',label:'AUTO VERIFIED · TOURNAMENT PROFILE',auto:true}]
};
const autoVerifiedVideos={},autoVideoChecks={};
const xDeckSources={
  dragapult:{deckName:'Dragapult',handle:'@poke_hive',url:'https://x.com/poke_hive/status/2115103504754721219',listIds:['29678','30006','29519'],players:['Andrew Hedrick','Yoshiyuki Yamaguchi','Brent Tonisson']},
  basic:{deckName:'Basic Box',handle:'@poke_hive',url:'https://x.com/poke_hive/status/2115103753112277441',listIds:['30798','30640','30817'],players:['Aaron Arturo Aguirre Osuna','Adrian Serrano','Gabriel Estevez']},
  slowking:{deckName:'Slowking',handle:'@poke_hive',url:'https://x.com/poke_hive/status/2115105851065123238',listIds:['30810','30822','30827'],players:['Jeancarlo De Jesus Sanchez Bolon','Luis Fernando Rojo Valdés','Julio Curiel']},
  zoroark:{deckName:"N's Zoroark",handle:'@poke_hive',url:'https://x.com/poke_hive/status/2115104011007471645',listIds:['30799','30800','30801'],players:['Jonatan Torres','Fernando Cifuentes','Jose Antonio Solis Casas']},
  alakazam:{deckName:'Alakazam',handle:'@poke_hive',url:'https://x.com/poke_hive/status/2115104927676797344',listIds:['30794','30808','30836'],players:['Nathan Ginsburg','Jose Avalos','Guillermo Villicaña Santillan']},
  festival:{deckName:'Festival Lead',handle:'@poke_hive',url:'https://x.com/poke_hive/status/2115106827495211367',listIds:['30813','30862','30902'],players:['Ciaran Farah','Salvador Alejandro Ruiz de Esparza Martínez','Bryan Guillen']}
};
const guide=(focus,setup,plan,caution,sources)=>({focus,setup,plan,caution,sources});
const deckGuides={
  dragapult:guide('以「幻影俯冲」200 伤害配合备战区 6 个伤害指示物，提前规划跨回合的多奖赏路线。','优先铺出复数 Dreepy；先让 Drakloak承担抽牌引擎，再依手牌决定使用神奇糖果或正常进化。','先处理低 HP 支援宝可梦，再把指示物分配到下一只攻击目标；Munkidori 可微调伤害并制造同回合多击倒。','不要过早把所有 Drakloak 进化掉而失去抽牌；附能次序必须预留火与超能量。','GoonSquadTCG · Games Network · TCGdex'),
  basic:guide('依对局选择最合适的基础宝可梦攻击，利用 Teal Mask Ogerpon ex 加速草能量并补牌。','先稳定 Ogerpon 与换位资源，再根据对手弱点铺 Clefairy、Iron Leaves、Wellspring Ogerpon 等对应攻击手。','每一局只展开真正需要的攻击手；用不同属性与效果逼迫对手无法用单一路线交换奖赏。','备战区很容易挤满。先确认两回合内的攻击顺序，再放置支援型基础宝可梦。','MachineWash · ZapdosTCG · Metafy'),
  slowking:guide('Slowking 的「Seek Inspiration」会丢弃牌库顶的无规则框宝可梦，并复制其招式。核心是控制牌库顶。','先建立 Slowpoke 与换位资源，把 Metagross、Kyurem 或其他高价值复制目标留在牌库，而不是全部抽上手。','在出牌结束前安排牌库顶，再用 Slowking 以低能量复制高伤害或清场招式；根据奖赏交换选择复制目标。','牌库顶错误会直接浪费攻击。使用检索或洗牌效果后必须重新确认顶牌计划。','AzulGG · Games Network · ZapdosTCG · TCGdex'),
  zoroark:guide("用 N's Zoroark ex 的 Trade 补牌，再以 Night Joker 复制备战区 N's Pokémon 的招式。",'尽快进化 Zoroark ex，并在备战区准备 N’s Zekrom、Reshiram 或其他对应对局的复制目标。','先用 Trade 丢弃可回收资源并找能量；每回合根据击倒线、能量成本及附加效果选择 Night Joker 的目标招式。','复制目标必须留在备战区；不要因换位或弃牌把唯一关键 N’s Pokémon 丢失。',"Celio's Network · Rahul Reddy · Deltia's Gaming · TCGdex"),
  alakazam:guide('Alakazam 进化时抽 3 张；「Powerful Hand」按手牌数量放置伤害指示物，手牌越多伤害越高。','用 Abra、Kadabra 建立稳定进化链，Dudunsparce 负责循环抽牌；尽量在攻击前扩大手牌。','保留高张数手牌完成关键击倒，必要时用进化触发 Psychic Draw；单奖 Alakazam 可主动进行有利奖赏交换。','无意义地打光手牌会直接降低伤害。也要防范对手重置或干扰手牌的卡。','Pokémon Trainer Nguyen · Games Network · ZapdosTCG · TCGdex'),
  festival:guide('Festival Grounds 在场时，Dipplin 的 Festival Lead 可连续攻击两次；Thwackey 提供稳定检索。','先铺 Applin、Grookey 与足够备战宝可梦，尽快找到 Festival Grounds 并进化 Dipplin、Thwackey。','以 Do the Wave 依备战数量提高伤害；第一次攻击击倒后可继续攻击新的战斗宝可梦，争取一次拿多张奖赏。','场地被换掉会失去双重攻击与引擎。手上应保留场地或检索手段。','OmniPoke · Simbozz · alyo · TCGdex'),
  oliva:guide('以 Ogerpon 提供草能量与抽牌，配合 Meganium 的能量倍化，为草系主攻手快速建立高能量场面。','先铺 Ogerpon 与 Chikorita 进化链；能量优先分散到不会立刻被击倒的宝可梦。','利用多次草能量附加放大攻击，同时保留下一只攻击手，避免主攻手倒下后节奏中断。','进化线与基础宝可梦会占用备战区，开局必须预留攻击与支援位置。','Pokémon Card Players Club · TCGdex card text'),
  rocket_honchkrow:guide('以火箭队专属支援与场地进行资源干扰，再由 Honchkrow 完成奖赏交换。','优先建立 Murkrow/Honchkrow，并用 Rocket’s Receiver 与多种火箭队支援保证连续行动。','根据对手手牌与场面选择干扰顺序；Ignition Energy 负责降低攻击启动压力。','支援者比例高，若检索链中断容易出现空回合；不要同时丢失攻击手与能量。','Pokémon Card Players Club · PokecaBook deck data'),
  blaziken_dragapult:guide('Blaziken ex 从弃牌区附加基础能量，支援 Dragapult ex 连续使用 Phantom Dive。','先把基础能量送入弃牌区并建立 Torchic/Blaziken，同时铺好 Dreepy 与 Drakloak。','由 Blaziken 补能后切换 Dragapult 输出；Blaziken 攻击后的禁攻回合可交给 Dragapult 接棒。','两条进化线会争夺神奇糖果和备战区，必须按当前对局决定主副轴。','Spoon Squad · TCGdex card text')
};
const sourceGuides={
  'Sharpedo Toxtricity':guide('让 Mega Sharpedo ex 带伤后以 Hungry Jaws 打出 270，Toxtricity、Pecharunt 与 Munkidori负责伤害及状态管理。','先铺 Carvanha 与暗系支援，准备能主动让 Sharpedo 带伤或调整伤害指示物的路线。','Greedy Fang 可在未成形时补牌；成形后以 Hungry Jaws 追求一次击倒，并用 Binding Mochi 放大输出。','带伤是输出条件，也会让 Sharpedo 更容易被反击；攻击前先计算对手回合的击倒线。','PokemonCard.io · TCGdex card text'),
  'Mega Excadrill':guide('Metang 负责金属能量加速；Mega Excadrill ex 多附加 2 个额外能量后，Maximum Drilling 可达 330。','先铺 Beldum/Metang 与 Drilbur，能量优先投入下一回合能攻击的 Excadrill。','未达到击倒线时可用 Undermine 压牌库；资源齐全后再用 330 伤害处理高 HP 目标。','能量集中后被击倒损失很大，必须准备第二只攻击手与 Energy Recycler。','PokemonCard.io · TCGdex card text'),
  'Dragapult Blaziken':deckGuides.blaziken_dragapult,
  'Alakazam Dudunsparce':deckGuides.alakazam,
  'Ogerpon Meganium Hydrapple':guide('Ogerpon 抽牌与附能、Meganium 倍化草能量、Hydrapple ex 继续附能回血，并让 Syrup Storm 随全场草能量成长。','优先 Ogerpon 与 Chikorita 进化线，能量分散到多个草系宝可梦以降低单点损失。','Meganium 生效后，每张基础草能量提供双倍价值；Hydrapple 可边加速边治疗并成为终盘主攻手。','能力依赖场上多只宝可梦，注意备战区空间与能力封锁。','PokemonCard.io · TCGdex card text'),
  'Alakazam Dusknoir':guide('Alakazam 依手牌量放置伤害指示物，Dusknoir 负责补足关键击倒数字与制造奖赏回合。','建立 Abra/Kadabra 与 Duskull 进化线，同时保存足够手牌提高 Powerful Hand 伤害。','先计算 Alakazam 的指示物，再决定是否让 Dusknoir 自我击倒补伤，争取同回合多目标击倒。','Dusknoir 会送出奖赏；若没有改变奖赏节奏，不要为了伤害而过早使用。','PokemonCard.io · TCGdex card text'),
  'Lucario Hariyama':guide('Mega Lucario ex 负责输出与弃牌区能量加速；Hariyama 进化时把对手备战宝可梦拉到战斗场。','先用 Fighting Gong 与检索建立 Riolu/Lucario，保留 Makuhita 让 Hariyama 在关键回合进化抓人。','Aura Jab 为下一只攻击手补 3 能量；抓出低 HP 或关键支援后，以 Mega Brave 或 Hariyama 完成击倒。','Mega Brave 下一回合不能再用，Wild Press 也会自伤；需要准备换位攻击手。','PokemonCard.io · TCGdex card text'),
  'Dragapult Dusknoir':guide('用 Phantom Dive 分配 6 个指示物，再由 Dusknoir 精确补伤，制造连续或同时击倒。','优先铺复数 Dreepy 与至少一条 Duskull 进化线，保留神奇糖果给当前最关键的二阶进化。','每次攻击前先画出两回合奖赏路线，把指示物放在下一回合可由 Dusknoir 收掉的目标。','Dusknoir 会送奖赏且两条进化线吃资源；不要在无法多拿奖赏时强行引爆。','PokemonCard.io · TCGdex card text'),
  'Crustle':guide('Crustle 可防止对手 Pokémon ex 招式伤害，是针对 ex 环境的防守轴；Mega Kangaskhan ex 负责泛用输出。','尽快进化 Crustle，并确认对手是否有非 ex、效果伤害或能无视特性的手段。','对 ex 牌组用 Crustle拖慢比赛；对非 ex 或绕过防护的对局改由 Kangaskhan 主攻。','能力只防招式伤害，不等于免疫伤害指示物、特殊效果或非 ex 攻击。','Games Network · Pokémon Trainer Nguyen · TCGdex'),
  'Mega Lucario':guide('Aura Jab 输出后从弃牌区为备战区加速 3 个斗能量，再以轮换攻击手持续施压。','先铺 Riolu、Lunatone 与 Solrock；主动把基础斗能量送进弃牌区，确保 Aura Jab 有目标。','前期用 Aura Jab 建立第二只 Lucario；关键回合用 Mega Brave 270，再换另一只攻击手接续。','Mega Brave 下一回合不能连续使用，能量与换位资源必须提前安排。','Games Network · Cinnabar Collectables · TCGdex'),
  'Lopunny Dudunsparce':guide('Mega Lopunny ex 从备战区移到战斗场的回合，Gale Thrust 可打 230；Dudunsparce 提供循环抽牌。','建立 Buneary/Lopunny 与 Dunsparce 线，准备 Air Balloon、Switch 或自然撤退让 Lopunny 每回合重新进场。','用 Dudunsparce 补齐换位组件；把 Lopunny 退回备战区后再次拉上来触发高伤害。','若 Lopunny 没有从备战区移动，Gale Thrust 只有 60；换位顺序不能做错。','Cinnabar Collectables · ZapdosTCG · TCGdex'),
  "Cynthia's Garchomp":guide('Cynthia’s Gabite 建立专属宝可梦场面；Garchomp ex 可用 Corkscrew Dive 补到 6 张手牌，或用 Draconic Buster 打 260。','优先铺 Gible/Gabite 与 Cynthia’s Roselia，利用专属检索稳定进化链。','资源不足时先用 100 伤害补牌；需要关键击倒时再用 260，并提前准备下一只攻击手的能量。','Draconic Buster 会丢弃全部能量，不能在没有接棒攻击手时反复使用。','ZapdosTCG · Cinnabar Collectables · TCGdex')
};
const sourceVideoKeys={
  'Sharpedo Toxtricity':'sharpedo','Mega Excadrill':'excadrill','Dragapult Blaziken':'blaziken_dragapult',
  'Alakazam Dudunsparce':'alakazam','Ogerpon Meganium Hydrapple':'basic','Alakazam Dusknoir':'alakazam',
  'Lucario Hariyama':'lucario','Dragapult Dusknoir':'dragapult','Crustle':'crustle','Mega Lucario':'lucario',
  'Lopunny Dudunsparce':'lopunny',"Cynthia's Garchomp":'garchomp'
};
const matchupEdge=(name,rating,why,plan,risk)=>({name,rating,why,plan,risk});
const matchupProfile=(summary,edges)=>({summary,edges});
const matchupProfiles={
  dragapult:matchupProfile('靠稳定进化、200 伤害与备战区指示物规划跨回合多奖赏；最怕无法处理的防守型战斗宝可梦。',[
    matchupEdge('Festival Lead','偏优势','对手多为低 HP 进化线，Phantom Dive 能同时压低战斗场与备战区。','优先把 6 个指示物放到 Grookey、Thwackey 或下一只 Dipplin，规划同回合多击倒。','不要只追战斗场；若场地与 Thwackey 引擎留住，对手仍可连续攻击。'),
    matchupEdge('Basic Box','均势','对手攻击手选择多，但宽备战区也会给你分配伤害指示物的目标。','先辨认本局真正的主攻手，Boss 与指示物集中处理能量引擎和低 HP 支援。','不要平均撒伤；对手可切换攻击手，分散过度会错失奖赏。'),
    matchupEdge('Crustle','偏劣势','Crustle 可阻止 Pokémon ex 的招式伤害，Dragapult 很难直接处理战斗场。','保留 Munkidori、Boss 与非 ex 路线，把指示物用于备战区并绕过正面交换。','确认防护只挡伤害而非所有效果；但若没有绕路资源，不要把能量全压在 Dragapult。')]),
  basic:matchupProfile('优势来自攻击手选择与属性覆盖；弱点是备战区拥挤、每局路线不同且容易被范围伤害惩罚。',[
    matchupEdge('Slowking','偏优势','可按对方复制目标选择克制攻击手，并用基础宝可梦保持更快的启动速度。','先确认对手牌库顶控制方式，再选择能破坏其能量或奖赏节奏的攻击手。','不要为了覆盖所有情况把备战区铺满。'),
    matchupEdge('Festival Lead','均势','双方都能用单奖赏路线交换，胜负取决于谁先建立稳定连续攻击。','限制 Festival Grounds 或优先处理 Thwackey，让对方无法稳定双重攻击。','若用双奖赏 ex 处理单奖赏目标，必须确保后续能连续拿奖赏。'),
    matchupEdge('Dragapult','偏劣势','Box 构筑通常需要较宽的备战区，容易被 Phantom Dive 同时压制多个支援点。','只铺两回合内必需的宝可梦，保护低 HP 引擎，并准备回收或单奖赏攻击手。','不要让多个关键基础宝可梦同时进入 60 指示物的击倒范围。')]),
  slowking:matchupProfile('依牌库顶复制高价值招式，以低能量换取高伤害；稳定度与牌库顶控制决定对局上限。',[
    matchupEdge('Mega Excadrill','偏优势','若成功复制高伤害招式，可用单奖赏 Slowking 与高能量双奖赏主攻手进行有利交换。','把能一次击倒 Mega Pokémon 的复制目标留在牌库，并优先破坏 Metang 能量链。','检索或洗牌后必须重新设置牌库顶。'),
    matchupEdge('Dragapult','均势','你有机会复制高伤害招式，但 Dragapult 会同时压低 Slowpoke 与支援宝可梦。','复数铺 Slowpoke，避免唯一进化点被指示物锁死；每回合先确定顶牌再出攻击。','不要把所有复制目标抽到手上。'),
    matchupEdge('Festival Lead','偏劣势','对手启动快、奖赏为 1，且连续攻击会让你的高价值复制回合回报下降。','优先清掉 Thwackey 或场地引擎，使用能同时处理多个低 HP 目标的招式。','与对方进行普通一换一通常会落后。')]),
  zoroark:matchupProfile('Trade 保证资源循环，Night Joker 让你按对局复制不同 N’s Pokémon 招式；备战区目标管理是关键。',[
    matchupEdge('Slowking','偏优势','稳定的 Trade 引擎通常比牌库顶复制更可靠，并可持续选择合适招式。','用干扰压缩对方设顶牌的窗口，再选能一次击倒 Slowking 的复制目标。','保留至少一个关键 N’s Pokémon 在备战区。'),
    matchupEdge('Basic Box','均势','双方都能按局面切换攻击手，胜负多由奖赏顺序和资源保存决定。','先判断对手本局核心攻击手，再决定 Night Joker 的复制目标。','不要在前期暴露所有功能型宝可梦。'),
    matchupEdge('Dragapult','偏劣势','Zorua 与功能型 N’s Pokémon 会成为 Phantom Dive 的备战区目标。','复数铺 Zorua、保存回收牌，并把无关对局的复制目标留在手牌或牌库。','单一 Zoroark 进化点被清掉后会同时失去抽牌与攻击。')]),
  alakazam:matchupProfile('以手牌数量转化为伤害指示物，并通过单奖赏交换拖长比赛；惧怕手牌干扰与备战区进化线被清除。',[
    matchupEdge('Mega Excadrill','偏优势','单奖赏 Alakazam 能逼迫双奖赏 Mega Pokémon 进行不对称交换。','保存手牌达到关键击倒线，并准备第二条 Abra 进化线连续攻击。','不要为了一次攻击耗尽所有手牌。'),
    matchupEdge('Basic Box','均势','对方有多种基础攻击手，但你可用指示物绕过部分抗性与弱点计算。','先处理抽牌或能量引擎，避免对手不断更换主攻手。','注意对手的手牌重置与单奖赏应对牌。'),
    matchupEdge('Dragapult','偏劣势','Phantom Dive 可同时压低 Abra、Kadabra 与 Dudunsparce，破坏进化及手牌引擎。','分散进化风险，先建立可攻击的 Alakazam，再考虑额外抽牌引擎。','不要同时留下多个 60 HP 左右的关键目标。')]),
  festival:matchupProfile('靠 Festival Grounds 双重攻击与单奖赏交换获胜；场地、Thwackey 与备战区数量缺一都会显著降速。',[
    matchupEdge('Mega Excadrill','偏优势','单奖赏双重攻击能持续压迫双奖赏、重能量攻击手。','先完成满备战区伤害，再连续击倒 Beldum、Metang 或受伤的主攻手。','必须保留场地替换，避免双重攻击突然中断。'),
    matchupEdge('Basic Box','均势','双方均能走单奖赏路线，关键在于谁的引擎先被处理。','优先攻击 Ogerpon 或功能型基础宝可梦，同时保护 Thwackey。','不要为了满备战区放入本局无用的宝可梦。'),
    matchupEdge('Dragapult','偏劣势','低 HP 进化线非常容易被 Phantom Dive 同时处理。','复数准备 Applin 与 Grookey，尽早建立攻击，并避免把伤害目标集中在同一回合。','若 Thwackey 与下一只 Dipplin 同时进入击倒线，通常会失去节奏。')]),
  lucario:matchupProfile('Aura Jab 一边输出一边为下一只攻击手加速，依靠轮换 Mega Lucario 保持压力。',[
    matchupEdge('Slowking','偏优势','稳定能量加速可在对手完成牌库顶控制前持续施压。','先用 Aura Jab 建立第二攻击手，再以高伤害回合处理 Slowking。','不要过早使用无法连续发动的 Mega Brave。'),
    matchupEdge('Basic Box','均势','对方攻击手多，但你的连续能量加速能维持正面交换。','先确认弱点与单奖赏应对牌，能量分散给两个可攻击目标。','防止关键斗能量全部集中在一只 Pokémon。'),
    matchupEdge('Crustle','偏劣势','Crustle 的防护会让 Mega Lucario 的正面伤害失效。','保留非 ex 攻击手、Boss 与效果伤害路线，尽量绕开战斗场。','没有解答前不要连续把能量投入 Mega Lucario。')]),
  sharpedo:matchupProfile('主动让 Mega Sharpedo 带伤后追求 270 以上击倒；输出高，但带伤状态也给对手更容易的反击线。',[
    matchupEdge('Mega Excadrill','偏优势','成形后的 Hungry Jaws 能高效处理投入大量能量的主攻手。','先计算道具加成与带伤条件，确保一次击倒后仍有第二只攻击手。','不要让唯一 Sharpedo 在攻击前进入对手可轻易收掉的范围。'),
    matchupEdge('Basic Box','均势','对方可切换单奖赏或属性攻击手，你则有高爆发与状态控制。','只在确认击倒线后让 Sharpedo 带伤，优先处理能量引擎。','避免被小伤害攻击手反向利用你的带伤条件。'),
    matchupEdge('Dragapult','偏劣势','Dragapult 可先用备战区指示物把 Sharpedo 调整到容易被击倒的血线。','减少无用备战目标，保存回收与换位，优先处理 Drakloak 引擎。','带伤后必须立刻取得奖赏，不能空过攻击回合。')]),
  excadrill:matchupProfile('Metang 加速后以 330 伤害处理高 HP 目标；强项是击倒线，弱点是启动时间与能量集中。',[
    matchupEdge('Dragapult','偏优势','Maximum Drilling 成形后可一次处理高 HP ex，迫使对手重新建立二阶进化。','保护 Metang，先完成第二只 Excadrill 的能量，再开始高伤害交换。','若只养一只主攻手，被 Boss 击倒会直接断线。'),
    matchupEdge('Basic Box','均势','你能处理高 HP 目标，但对方可用单奖赏或针对性攻击手改变交换。','不要对低价值目标浪费 330 伤害，先识别真正的能量引擎。','注意属性弱点与能量破坏。'),
    matchupEdge('Festival Lead','偏劣势','对手用单奖赏连续攻击，且能在你完成重能量配置前处理 Beldum、Metang。','优先击倒 Thwackey，并用低成本攻击保存能量。','不要让多个未进化 Beldum 同时暴露。')]),
  lopunny:matchupProfile('通过换位反复触发 Gale Thrust，高效率输出依赖移动顺序与 Dudunsparce 抽牌循环。',[
    matchupEdge('Slowking','偏优势','稳定的 230 压力通常快于对手设置牌库顶与复制目标。','每回合先准备下一次换位，再攻击；优先处理 Slowpoke 进化点。','移动顺序错误会把伤害降到 60。'),
    matchupEdge('Basic Box','均势','双方都重视换位与功能型备战宝可梦，资源管理决定后期。','保存至少两套换位方式，避免被控制在战斗场。','不要让 Dudunsparce 循环中断后失去手牌。'),
    matchupEdge('Dragapult','偏劣势','Buneary、Dunsparce 与抽牌进化线都是备战区指示物目标。','控制备战区数量并复数准备基础宝可梦，优先压制 Drakloak。','不要让换位组件与下一只攻击手同时被范围伤害锁死。')]),
  garchomp:matchupProfile('专属进化线提供稳定展开，在补牌攻击与 260 爆发间切换；爆发后必须安排接棒。',[
    matchupEdge('Slowking','偏优势','稳定进化与补牌通常比随机牌库顶复制更可控。','先用 Corkscrew Dive 修复手牌，关键回合再用 260 取得奖赏。','使用爆发攻击前确认下一只攻击手能接棒。'),
    matchupEdge('Basic Box','均势','对方覆盖面广，你则有稳定专属引擎与高伤害。','根据对方单奖赏或 ex 路线选择是否交出全部能量。','不要把所有能量压在同一只 Garchomp。'),
    matchupEdge('Dragapult','偏劣势','Gible、Gabite 与支援进化线会被备战区指示物持续压制。','复数铺 Gible 并尽快进化，避免多只低 HP 基础同时留场。','若进化链被截断，260 爆发也无法连续。')]),
  crustle:matchupProfile('以防止 Pokémon ex 招式伤害拖慢主流双奖赏卡组，再用备用攻击手完成奖赏交换。',[
    matchupEdge('Dragapult','偏优势','正面防护会显著降低 Dragapult 处理战斗场的能力。','维持 Crustle 在战斗场，并处理 Munkidori 或非 ex 绕路。','仍要防备伤害指示物、Boss 与效果攻击。'),
    matchupEdge('Basic Box','均势','对方可能找到非 ex 或效果型攻击手绕过防护。','先辨认对手的绕路牌，再决定 Crustle 或备用主攻手。','不要把防 Pokémon ex 误当成完全免疫。'),
    matchupEdge('Festival Lead','偏劣势','Festival Lead 主要使用非 ex 攻击手，Crustle 的核心防护价值大幅下降。','尽快切换泛用输出手，优先处理 Thwackey 与场地。','继续被动留在 Crustle 会输掉攻击节奏。')]),
  blaziken_dragapult:matchupProfile('Blaziken 从弃牌区补能，Dragapult 负责范围压力；两条进化线带来高上限，也提高展开成本。',[
    matchupEdge('Mega Excadrill','偏优势','Dragapult 范围伤害可处理 Metang，引擎断线后高伤害攻击难以连续。','先压 Beldum/Metang，再用补能后的 Dragapult 处理主攻手。','不要让两条进化线争夺同一张神奇糖果。'),
    matchupEdge('Basic Box','均势','你的范围伤害克制宽场，对手则可用针对性攻击手突破。','开局先决定本局以 Blaziken 还是 Dragapult 为主轴。','两边都铺满会导致资源和备战区不足。'),
    matchupEdge('Festival Lead','偏劣势','对手启动快且走单奖赏交换，你需要建立两条进化线。','简化为单一主轴，优先处理 Thwackey，避免追求完整双引擎。','慢一回合展开可能直接失去奖赏节奏。')]),
  oliva:matchupProfile('Ogerpon 与 Meganium 建立大量草能量，让主攻手在中后盘持续高输出。',[
    matchupEdge('Slowking','偏优势','稳定能量成长可持续攻击，不依赖牌库顶命中。','分散能量并先处理 Slowpoke，确保主攻手倒下后仍能接续。','不要把所有草能量放在同一只 Pokémon。'),
    matchupEdge('Basic Box','均势','双方都有草系引擎与多攻击手选择，先完成 Meganium 的一方更稳定。','保护 Chikorita 进化线，并控制备战区空间。','过度铺场会让支援位不足。'),
    matchupEdge('Dragapult','偏劣势','Chikorita、进化线与 Ogerpon 容易被范围伤害同时压低。','优先进化低 HP 基础，并把能量放到不容易被立即击倒的目标。','不要让多个关键基础同时进入 60 指示物范围。')]),
  rocket_honchkrow:matchupProfile('通过火箭队支援与场地干扰对方资源，再以 Honchkrow 在对手失速时拿奖赏。',[
    matchupEdge('Slowking','偏优势','对手需要安排牌库顶，手牌与牌库干扰会直接破坏攻击准备。','在对方设置完成前使用干扰，再连续攻击 Slowpoke 进化线。','支援者使用顺序错误会浪费干扰窗口。'),
    matchupEdge('Basic Box','均势','干扰能限制对方选择，但基础宝可梦构筑也较容易重新启动。','集中处理能量与抽牌引擎，不要平均攻击多个目标。','对方可能用低资源攻击手绕过控制。'),
    matchupEdge('Festival Lead','偏劣势','对手组件低费、单奖赏且能靠 Thwackey重新找牌，干扰回报较低。','优先击倒 Thwackey并更换 Festival Grounds。','只干扰手牌而没有同步拿奖赏会继续落后。')]),
  dhelmise:matchupProfile('利用耐久与草系资源进行正面交换，适合处理启动较慢的重能量主攻手。',[
    matchupEdge('Mega Excadrill','偏优势','对手需要集中大量能量，你可针对 Metang 与已投入资源的主攻手。','先破坏能量链，再处理高价值双奖赏目标。','不要在没有后续攻击手时进行正面换血。'),
    matchupEdge('Basic Box','均势','对方攻击手选择多，需按属性与效果及时改变路线。','减少无用备战目标并保存换位。','不要被针对性攻击手抓住弱点。'),
      matchupEdge('Festival Lead','偏劣势','快速单奖赏双重攻击会削弱耐久换血的价值。','先处理 Thwackey和场地，争取让对方中断连续攻击。','慢速一换一通常不够。')])
};
const matchupUi={
  'zh-cn':{title:'赛场对局分析',eyebrow:'对局实验室 · 标准赛制',intro:'选择卡组，查看已记录的对手交锋',intro2:'按地区、卡池、覆盖日期与样本量阅读；不足样本不判优劣',caveat:'倾向并非固定胜率；先后攻、卡表版本与操作会改变结果。',tendency:'对局倾向',why:'为什么',plan:'你的赢法',risk:'需要警戒',ratings:{favored:'偏优势',even:'均势',unfavored:'偏劣势'}},
  zh:{title:'賽場對局分析',eyebrow:'對局實驗室 · 標準賽制',intro:'選擇牌組，查看已記錄的對手交鋒',intro2:'依地區、卡池、涵蓋日期與樣本量閱讀；不足樣本不判優劣',caveat:'傾向並非固定勝率；先後攻、牌組版本與操作會改變結果。',tendency:'對局傾向',why:'為什麼',plan:'你的贏法',risk:'需要警戒',ratings:{favored:'偏優勢',even:'均勢',unfavored:'偏劣勢'}},
  en:{title:'Tournament Matchup Analysis',eyebrow:'MATCHUP LAB · STANDARD',intro:'Choose a deck to view recorded head-to-head results',intro2:'Check region, card pool, coverage dates and sample size; thin samples stay unclassified',caveat:'This is a matchup tendency, not a fixed win rate. Turn order, exact lists and play decisions matter.',tendency:'Matchup',why:'Why',plan:'Your win plan',risk:'Watch for',ratings:{favored:'Favored',even:'Even',unfavored:'Unfavored'}},
  ja:{title:'大会マッチアップ分析',eyebrow:'マッチアップラボ · スタンダード',intro:'デッキを選択して実際の対戦記録を確認',intro2:'地域・カードプール・期間・件数を確認。少数例では相性を断定しません。',caveat:'固定勝率ではありません。先攻・後攻、実際のリスト、プレイで結果は変わります。',tendency:'相性',why:'理由',plan:'勝ち筋',risk:'注意点',ratings:{favored:'やや有利',even:'互角',unfavored:'やや不利'}}
};
const mainMatchupLocales={
  en:{
    dragapult:{summary:'Win through consistent evolution, 200 damage and planned Bench counters. Defensive Active Pokémon that ex attackers cannot clear are the main problem.',edges:[
      {name:'Festival Lead',why:'Most of its engine has low HP, so Phantom Dive can pressure the Active and Bench at once.',plan:'Place the 6 counters on Grookey, Thwackey or the next Dipplin and plan a multi-Prize turn.',risk:'Do not focus only on the Active. If Festival Grounds and Thwackey survive, the deck can keep attacking.'},
      {name:'Basic Box',why:'It has many attacker choices, but its wide Bench gives you valuable counter targets.',plan:'Identify the real attacker for this game, then focus Boss and counters on the Energy engine and low-HP support.',risk:'Do not spread damage without a Prize map; the opponent can simply rotate attackers.'},
      {name:'Crustle',why:'Crustle can prevent attack damage from Pokémon ex, making the Active difficult to remove.',plan:'Preserve Munkidori, Boss and non-ex lines. Use counters on the Bench instead of forcing a direct exchange.',risk:'The protection does not stop every effect, but committing all Energy to Dragapult without an out is dangerous.'}]},
    basic:{summary:'The deck wins through flexible attackers and type coverage. Its weakness is a crowded Bench and a game plan that changes every round.',edges:[
      {name:'Slowking',why:'You can choose a counter attacker for its copied attack and usually set up faster with Basic Pokémon.',plan:'Identify how the opponent controls the top card, then use the attacker that disrupts Energy or Prize tempo.',risk:'Do not Bench every possible answer at once.'},
      {name:'Festival Lead',why:'Both decks can use single-Prize routes, so the first player to establish repeat attacks usually leads.',plan:'Remove Festival Grounds or target Thwackey to break the double-attack engine.',risk:'If you use a two-Prize ex into single-Prize targets, make sure you can keep taking Prizes.'},
      {name:'Dragapult',why:'Box decks often need a wide Bench, which gives Phantom Dive several support targets.',plan:'Bench only what the next two turns require, protect low-HP support, and preserve recovery or a single-Prize attacker.',risk:'Do not leave several key Basics inside the same 60-damage-counter knockout turn.'}]},
    slowking:{summary:'Copy high-value attacks from the top of the deck for little Energy. Top-deck control determines both consistency and ceiling.',edges:[
      {name:'Mega Excadrill',why:'A copied high-damage attack can trade a single-Prize Slowking into a heavily powered two-Prize attacker.',plan:'Keep the one-hit-knockout target in the deck and disrupt the Metang Energy chain first.',risk:'After any search or shuffle effect, rebuild the top-card setup.'},
      {name:'Dragapult',why:'You can copy powerful attacks, but Dragapult can pressure Slowpoke and support Pokémon together.',plan:'Bench multiple Slowpoke and confirm the top card before every attack.',risk:'Do not draw every copy target into your hand.'},
      {name:'Festival Lead',why:'It starts quickly and trades one Prize at a time, lowering the value of your big copied attacks.',plan:'Remove Thwackey or the Stadium engine and choose attacks that can clear several low-HP targets.',risk:'Normal one-for-one exchanges usually leave you behind.'}]},
    zoroark:{summary:'Trade keeps resources moving while Night Joker selects the right N’s Pokémon attack for each matchup. Bench management is essential.',edges:[
      {name:'Slowking',why:'Trade is generally more reliable than top-deck attack copying and gives you a consistent choice of attacks.',plan:'Use disruption to shorten the top-deck setup window, then copy an attack that knocks out Slowking.',risk:'Keep at least one key N’s Pokémon on the Bench.'},
      {name:'Basic Box',why:'Both decks can switch roles, so Prize order and resource preservation decide the late game.',plan:'Identify the opponent’s core attacker before choosing the Night Joker target.',risk:'Do not reveal every utility Pokémon during setup.'},
      {name:'Dragapult',why:'Zorua and utility N’s Pokémon are efficient Phantom Dive Bench targets.',plan:'Set up multiple Zorua, preserve recovery, and avoid Benching copy targets that do not matter in this game.',risk:'Losing the only Zoroark line removes both draw power and attacking options.'}]},
    alakazam:{summary:'Convert hand size into damage counters and force asymmetric trades with a single-Prize attacker. Hand disruption and Bench pressure are the key threats.',edges:[
      {name:'Mega Excadrill',why:'Single-Prize Alakazam forces an unfavorable Prize exchange against a two-Prize Mega attacker.',plan:'Keep enough cards for the required knockout and prepare a second Abra line.',risk:'Do not empty your hand just to complete one attack.'},
      {name:'Basic Box',why:'The opponent has many Basic attackers, but damage counters can bypass parts of normal Weakness and Resistance math.',plan:'Target draw or Energy engines before the opponent can rotate attackers.',risk:'Respect hand resets and single-Prize tech attackers.'},
      {name:'Dragapult',why:'Phantom Dive can pressure Abra, Kadabra and Dudunsparce at the same time.',plan:'Spread evolution risk and establish an attacking Alakazam before adding extra draw pieces.',risk:'Do not leave several low-HP engine Pokémon in the same knockout range.'}]},
    festival:{summary:'Festival Grounds enables double attacks and strong single-Prize exchanges. The Stadium, Thwackey and Bench count must all remain online.',edges:[
      {name:'Mega Excadrill',why:'Single-Prize double attacks can keep pressure on a slow, Energy-heavy two-Prize attacker.',plan:'Reach full Bench damage, then remove Beldum, Metang or a damaged main attacker.',risk:'Keep a replacement Stadium so the double attack does not suddenly stop.'},
      {name:'Basic Box',why:'Both decks can play a single-Prize game; the first engine removed usually decides the tempo.',plan:'Target Ogerpon or utility Basics while protecting Thwackey.',risk:'Do not fill the Bench with Pokémon that have no role in this matchup.'},
      {name:'Dragapult',why:'Low-HP evolution pieces are ideal Phantom Dive targets.',plan:'Set up multiple Applin and Grookey and start attacking before the counter map is complete.',risk:'If Thwackey and the next Dipplin enter knockout range together, the engine often collapses.'}]}
  },
  ja:{
    dragapult:{summary:'安定した進化、200ダメージ、ベンチへのダメカンで複数サイドを狙います。exのダメージを防ぐ壁役が最大の弱点です。',edges:[
      {name:'おまつりおんど',why:'低HPの進化ラインが多く、ファントムダイブでバトル場とベンチを同時に攻められます。',plan:'ダメカン6個をサルノリ、バチンキー、次のカミッチュに置き、複数きぜつを狙います。',risk:'バトル場だけを追わず、スタジアムとバチンキーのエンジンを残さないようにします。'},
      {name:'たねポケモンボックス',why:'相手のアタッカー選択は多い一方、広いベンチはダメカンの有効な置き先になります。',plan:'この対戦の主力を見極め、ボスとダメカンでエネルギー役や低HPの支援を狙います。',risk:'目的なくダメカンを分散すると、相手にアタッカーを入れ替えられます。'},
      {name:'イワパレス',why:'Pokémon exからのワザのダメージを防ぐため、バトル場を直接倒しにくい対面です。',plan:'マシマシラ、ボス、非exの攻撃手を残し、ベンチへのダメカンで迂回します。',risk:'突破手段がないままドラパルトだけにエネルギーを集中しないでください。'}]},
    basic:{summary:'多彩なアタッカーとタイプ対応が強みです。ベンチが埋まりやすく、対戦ごとに勝ち筋が変わります。',edges:[
      {name:'ヤドキング',why:'相手のコピー先に合わせて攻撃手を選べ、たね中心なので展開も速めです。',plan:'山札トップの作り方を確認し、エネルギーやサイドテンポを崩す攻撃手を選びます。',risk:'すべての回答を一度にベンチへ出さないでください。'},
      {name:'おまつりおんど',why:'双方が1枚サイドで戦えるため、連続攻撃を先に作った側が有利になります。',plan:'お祭り会場を割るか、バチンキーを倒して2回攻撃を止めます。',risk:'2枚サイドのexで1枚サイドを倒すなら、その後もサイドを取り続ける準備が必要です。'},
      {name:'ドラパルト',why:'広いベンチがファントムダイブの標的になります。',plan:'次の2ターンに必要なポケモンだけを出し、低HP支援と回収札を守ります。',risk:'複数の重要なたねを同じダメカン6個のきぜつ圏内に置かないでください。'}]},
    slowking:{summary:'少ないエネルギーで山札トップの強力なワザをコピーします。トップ操作の精度が安定性を決めます。',edges:[
      {name:'メガドリュウズ',why:'高火力ワザをコピーできれば、1枚サイドで重い2枚サイドを倒せます。',plan:'一撃できぜつさせるコピー先を山札に残し、先にメタングの加速を崩します。',risk:'サーチやシャッフルの後は必ずトップを作り直します。'},
      {name:'ドラパルト',why:'高火力をコピーできますが、ヤドンと支援を同時に攻められます。',plan:'ヤドンを複数並べ、攻撃前にトップを必ず確認します。',risk:'コピー先をすべて手札に引き込まないようにします。'},
      {name:'おまつりおんど',why:'展開が速く1枚サイドで戦うため、大技コピーの価値が下がります。',plan:'バチンキーかスタジアムを優先し、低HPを複数処理できるワザを選びます。',risk:'通常の1対1交換では遅れやすい対面です。'}]},
    zoroark:{summary:'とりひきで手札を回し、ナイトジョーカーで対面に合うNのポケモンのワザを選びます。ベンチ管理が重要です。',edges:[
      {name:'ヤドキング',why:'トップ依存よりもとりひきが安定し、必要なワザを継続して選べます。',plan:'妨害でトップ準備の時間を削り、ヤドキングを倒せるワザをコピーします。',risk:'重要なNのポケモンを最低1匹はベンチに残します。'},
      {name:'たねポケモンボックス',why:'双方が役割を切り替えられるため、サイド順と資源管理が終盤を決めます。',plan:'相手の主力を見極めてからナイトジョーカーのコピー先を決めます。',risk:'序盤から機能ポケモンを全部見せないでください。'},
      {name:'ドラパルト',why:'ゾロアと機能ポケモンがファントムダイブの標的になります。',plan:'ゾロアを複数置き、回収札を残し、不要なコピー先は出しません。',risk:'唯一のゾロアークを失うと、ドローと攻撃手段を同時に失います。'}]},
    alakazam:{summary:'手札枚数をダメカンに変え、1枚サイドで有利な交換を作ります。手札干渉とベンチ攻撃に注意します。',edges:[
      {name:'メガドリュウズ',why:'1枚サイドのフーディンが2枚サイドのメガポケモンに不利な交換を強います。',plan:'必要なきぜつラインまで手札を保ち、2本目のケーシィラインを準備します。',risk:'1回の攻撃のために手札を使い切らないでください。'},
      {name:'たねポケモンボックス',why:'相手は多彩ですが、ダメカンなら一部の弱点・抵抗力計算を回避できます。',plan:'相手が攻撃手を回す前にドロー役やエネルギー役を狙います。',risk:'手札リセットと1枚サイドの対策札に注意します。'},
      {name:'ドラパルト',why:'ケーシィ、ユンゲラー、ノココッチを同時に攻められます。',plan:'進化ラインを分散し、追加のドロー役より先に攻撃できるフーディンを作ります。',risk:'複数の低HPエンジンを同時にきぜつ圏へ置かないでください。'}]},
    festival:{summary:'お祭り会場で2回攻撃し、1枚サイド交換を押しつけます。スタジアム、バチンキー、ベンチ数が重要です。',edges:[
      {name:'メガドリュウズ',why:'1枚サイドの2回攻撃で、重い2枚サイドの攻撃手へ継続的に圧力をかけられます。',plan:'ベンチを整え、ダンバル、メタング、傷ついた主力を連続で狙います。',risk:'2回攻撃を止められないよう、次のスタジアムを手札に残します。'},
      {name:'たねポケモンボックス',why:'双方が1枚サイドで戦え、先にエンジンを倒した側がテンポを取ります。',plan:'バチンキーを守りながらオーガポンや機能ポケモンを狙います。',risk:'この対面で役割のないポケモンをベンチに出さないでください。'},
      {name:'ドラパルト',why:'低HPの進化パーツがファントムダイブの理想的な標的です。',plan:'カジッチュとサルノリを複数準備し、ダメカン計画が完成する前に攻撃します。',risk:'バチンキーと次のカミッチュが同時にきぜつ圏へ入ると、エンジンが止まります。'}]}
  }
};
/* META LAB application */
    const metaHistory=[
      {key:'dragapult',name:"Dragapult",fromRank:1,toRank:1,fromShare:34.60,toShare:33.13,color:'#e6ff32'},
      {key:'basic',name:"Basic Box",fromRank:2,toRank:2,fromShare:9.54,toShare:8.67,color:'#67a7ff'},
      {key:'hydrapple',name:"Hydrapple",fromRank:7,toRank:3,fromShare:4.09,toShare:8.05,color:'#55d6be'},
      {key:'zoroark',name:"N's Zoroark",fromRank:6,toRank:4,fromShare:7.08,toShare:7.74,color:'#b37dff'},
      {key:'slowking',name:"Slowking",fromRank:5,toRank:5,fromShare:7.36,toShare:6.81,color:'#ff8bd1'},
      {key:'alakazam',name:"Alakazam",fromRank:4,toRank:6,fromShare:7.63,toShare:5.88,color:'#ffb45b'},
      {key:'festival',name:"Festival Lead",fromRank:8,toRank:7,fromShare:3.00,toShare:5.57,color:'#ff5b45'},
      {key:'excadrill',name:"Mega Excadrill",fromRank:9,toRank:8,fromShare:2.18,toShare:4.64,color:'#a2c34e'},
      {key:'crustle',name:"Crustle",fromRank:17,toRank:9,fromShare:0.82,toShare:4.33,color:'#c57b45'},
      {key:'lopunny',name:"Mega Lopunny",fromRank:9,toRank:11,fromShare:2.18,toShare:2.48,color:'#e694ad'}
    ];
    const cards = [
      {id:'sv6-130',type:'Pokémon',name:{zh:'多龍巴魯托ex',ja:'ドラパルトex',en:'Dragapult ex'},image:'https://limitlesstcg.nyc3.cdn.digitaloceanspaces.com/tpci/TWM/TWM_130_R_EN_SM.png',meta:'龍屬性 · HP 320 · 2進化',effect:{zh:{title:'噴射頭擊 / 幻影俯衝',text:'噴射頭擊：造成 70 點傷害。幻影俯衝：造成 200 點傷害，並在對手的備戰寶可夢上任意放置 6 個傷害指示物。'},ja:{title:'ジェットヘッド / ファントムダイブ',text:'ジェットヘッド：70ダメージ。ファントムダイブ：200ダメージ。相手のベンチポケモンに、ダメカン6個を好きなようにのせる。'},en:{title:'Jet Head / Phantom Dive',text:"Jet Head does 70 damage. Phantom Dive does 200 damage, then put 6 damage counters on your opponent's Benched Pokémon in any way you like."}}},
      {id:'TWM-025',type:'Pokémon',name:{zh:'碧草面具 厄鬼椪ex',ja:'オーガポン みどりのめんex',en:'Teal Mask Ogerpon ex'},image:'https://limitlesstcg.nyc3.cdn.digitaloceanspaces.com/tpci/TWM/TWM_025_R_EN_SM.png',meta:'草屬性 · HP 210 · 基礎',effect:{zh:{title:'碧草舞 / 葉雨飄灑',text:'特性「碧草舞」：自己的回合時可使用1次。從手牌將1張基本草能量附於這隻寶可夢，之後抽1張牌。葉雨飄灑：依雙方戰鬥寶可夢附加的能量數量增加傷害。'},ja:{title:'みどりのまい / まんようしぐれ',text:'特性「みどりのまい」：自分の番に1回使える。手札から基本草エネルギーを1枚、このポケモンにつけ、その後、山札を1枚引く。'},en:{title:'Teal Dance / Myriad Leaf Shower',text:'Once during your turn, attach a Basic Grass Energy card from your hand to this Pokémon. If you attached Energy in this way, draw a card. Myriad Leaf Shower scales with Energy attached to both Active Pokémon.'}}},
      {id:'sv7-58',type:'Pokémon',name:{zh:'呆殼獸',ja:'ヤドキング',en:'Slowking'},image:'https://limitlesstcg.nyc3.cdn.digitaloceanspaces.com/tpci/SCR/SCR_058_R_EN_SM.png',meta:'超屬性 · HP 130 · 1進化',effect:{zh:{title:'尋求靈感 / 超強念力',text:'查看牌庫上方的牌；符合條件時，可使用該寶可夢的招式。超強念力造成 120 點傷害。賽事使用前請以卡面原文確認完整條件。'},ja:{title:'ひらめきをさがす / ちょうねんりき',text:'山札の上のカードを確認し、条件を満たす場合、そのポケモンが持つワザを使う。大会ではカード原文の条件を確認してください。'},en:{title:'Seek Inspiration / Super Psy Bolt',text:'Check the top card of your deck and, when its condition is met, use an attack from that Pokémon. Super Psy Bolt does 120 damage. Confirm the complete condition on the printed card before tournament play.'}}},
      {id:'sv9-98',type:'Pokémon',name:{zh:'N的索羅亞克ex',ja:'Nのゾロアークex',en:"N's Zoroark ex"},image:'https://limitlesstcg.nyc3.cdn.digitaloceanspaces.com/tpci/JTG/JTG_098_R_EN_SM.png',meta:'惡屬性 · HP 280 · 1進化',effect:{zh:{title:'交換 / 暗夜小丑',text:'特性「交換」：丟棄1張手牌後，抽2張牌。暗夜小丑：選擇自己備戰區中「N的寶可夢」擁有的1個招式，作為這個招式使用。'},ja:{title:'とりひき / ナイトジョーカー',text:'特性「とりひき」：手札を1枚トラッシュし、山札を2枚引く。ナイトジョーカー：ベンチの「Nのポケモン」が持つワザを1つ選び、このワザとして使う。'},en:{title:'Trade / Night Joker',text:"Trade discards a card from your hand to draw 2 cards. Night Joker copies an attack from one of your Benched N's Pokémon and uses it as this attack."}}},
      {id:'me1-56',type:'Pokémon',name:{zh:'胡地',ja:'フーディン',en:'Alakazam'},image:'https://limitlesstcg.nyc3.cdn.digitaloceanspaces.com/tpci/MEG/MEG_056_R_EN_SM.png',meta:'超屬性 · 進化',effect:{zh:{title:'卡牌文字預覽',text:'此條目已建立實體卡圖索引；正式賽事前請以所在地區的官方卡面文字與裁定為準。'},ja:{title:'カードテキストプレビュー',text:'この項目は物理カード画像を参照しています。大会では、地域の公式カードテキストと裁定を確認してください。'},en:{title:'Card text preview',text:'This entry references a physical TCG card image. Check the official card text and rulings for your region before tournament play.'}}},
      {id:'TWM-018',type:'Pokémon',name:{zh:'裹蜜蟲',ja:'カミッチュ',en:'Dipplin'},image:'https://limitlesstcg.nyc3.cdn.digitaloceanspaces.com/tpci/TWM/TWM_018_R_EN_SM.png',meta:'草屬性 · HP 80 · 1進化',effect:{zh:{title:'慶典引領 / 大家一起波動',text:'特性「慶典引領」：場上有慶典會場時，這隻寶可夢可連續使用2次招式。大家一起波動：自己的每隻備戰寶可夢造成20點傷害。'},ja:{title:'おまつりおんど / みんなでなみのり',text:'特性「おまつりおんど」：場に「お祭り会場」があるなら、このポケモンはワザを2回連続で使える。'},en:{title:'Festival Lead / Do the Wave',text:'If Festival Grounds is in play, this Pokémon may use an attack twice. Do the Wave does 20 damage for each of your Benched Pokémon.'}}}
    ];
    const i18n={
      zh:{navRules:'基礎規則',navMeta:'環境卡組',navCards:'卡牌檢索',navSources:'資料來源',heroEyebrow:'競技情報・卡店支援工具',heroCopy:'從第一次抽牌到第一次參賽。查規則、讀環境、找卡牌，一個為實體 Pokémon Trading Card Game 玩家打造的情報入口。',viewMeta:'查看目前環境',findCard:'檢索卡牌效果',snapshot:'環境快照',rulesTitle:'從零開始，快速上桌',rulesNote:'STANDARD FORMAT · 60 CARDS<br>WIN BY TAKING 6 PRIZE CARDS',r1t:'一局怎麼進行？',r1p:'開始前先擲硬幣，由勝方選擇先攻或後攻；接著洗牌、抽 7 張並放置基礎寶可夢。先拿完 6 張獎賞卡的一方獲勝。',r2t:'牌組構築',r2p:'牌組固定 60 張；同名卡最多 4 張，基本能量不受此限制。',r3t:'回合流程',r3p:'抽牌、使用卡牌、附加能量、撤退，最後以招式結束你的回合。',r4t:'勝利條件',r4p:'拿完獎賞卡、讓對手場上沒有寶可夢，或對手無牌可抽即可獲勝。',metaTitle:'目前主流卡組',metaNote:'實體 PTCG 賽事資料<br>占比會依賽區與期間變動<br>已收錄 11.20 LAIC 聖保羅（Masters 2,646 人）Top8 完整卡表：冠軍 N 的索羅亞克 ex、亞軍 Talonflame ex／Dusknoir；11.28-29 史汀加特區域賽（2,698 人）由 Slowking 登頂；12.04-06 拉斯維加斯區域賽 2,876 人、翌日 518 人繼續；12.04 上架 30th Celebration ex 鐵盒（Sylveon ex／Greninja ex）、12.11 為 Mega 甲賀忍蛙 ex 預組；下一擴充 Flowing Fists 體驗賽 2027.01.23、正式發售 2027.02.06',cardsTitle:'實體卡牌全圖鑑',cardsNote:'完整實體 TCG 資料庫<br>英文・日本語・繁體中文獨立檢索',sourceTitle:'資料來源',integrity:'正在統計歸檔賽事牌組與公開構築…',tutorialTitle:'官方實體 PTCG 對戰教學',tutorialCopy:'由「官方寶可夢集換式卡牌遊戲頻道」製作，實際示範實體卡牌的開局、場地配置、回合流程與勝利條件。',tutorialSteps:'<li>擲硬幣並選擇先後攻</li><li>洗牌、抽 7 張並放置基礎寶可夢</li><li>設置 6 張獎賞卡並開始回合</li><li>依序抽牌、出牌、附能與攻擊</li>',dexIntro:'<strong>全卡牌資料</strong><br>卡名、編號、系列、HP、屬性、特性、招式與效果。<br><br>各語言對應不同地區發行版本，因此請先選擇語言，再用該語言的卡名搜尋。',dexAuto:'每 10 分鐘檢查一次實體卡目錄。TCGdex 加入新系列或新單卡後會自動出現在圖鑑與搜尋結果。',dexIntegrity:'僅接受 TCGdex 實體卡牌端點與核准的實體卡圖資源路徑；Pocket 資料已排除。',disclaimer:'本網站為非官方資訊工具，與 The Pokémon Company 無關。卡牌圖片及名稱之權利歸原權利人所有。環境占比僅反映指定資料來源與擷取時間。'},
      'zh-cn':{navRules:'基础规则',navMeta:'环境卡组',navCards:'卡牌检索',navSources:'资料来源',heroEyebrow:'竞技情报・卡店支持工具',heroCopy:'从第一次抽牌到第一次参赛。查规则、读环境、找卡牌，一个为实体 Pokémon Trading Card Game 玩家打造的情报入口。',viewMeta:'查看当前环境',findCard:'检索卡牌效果',snapshot:'环境快照',rulesTitle:'从零开始，快速上桌',rulesNote:'STANDARD FORMAT · 60 CARDS<br>WIN BY TAKING 6 PRIZE CARDS',r1t:'一局如何进行？',r1p:'开始前先掷硬币，由胜方选择先攻或后攻；接着洗牌、抽 7 张并放置基础宝可梦。先拿完 6 张奖赏卡的一方获胜。',r2t:'牌组构筑',r2p:'牌组固定 60 张；同名卡最多 4 张，基本能量不受此限制。',r3t:'回合流程',r3p:'抽牌、使用卡牌、附加能量、撤退，最后用招式结束你的回合。',r4t:'胜利条件',r4p:'拿完奖赏卡、让对手场上没有宝可梦，或对手无牌可抽即可获胜。',metaTitle:'当前主流卡组',metaNote:'实体 PTCG 赛事资料<br>占比会随赛区与期间变化<br>已收录 11.20 LAIC 圣保罗（Masters 2,646 人）Top8 完整卡表：冠军 N 的索罗亚克 ex、亚军 Talonflame ex／Dusknoir；11.28-29 斯图加特区域赛（2,698 人）由 Slowking 登顶；12.04-06 拉斯维加斯区域赛 2,876 人、次日 518 人继续；12.04 上架 30th Celebration ex 铁盒（Sylveon ex／Greninja ex）、12.11 为 Mega 甲贺忍蛙 ex 预组；下一扩展 Flowing Fists 体验赛 2027.01.23、正式发售 2027.02.06',cardsTitle:'实体卡牌全图鉴',cardsNote:'完整实体 TCG 数据库<br>英文・日文・繁体中文独立检索',sourceTitle:'资料来源',integrity:'正在统计归档赛事卡表与公开构筑…',tutorialTitle:'官方实体 PTCG 对战教学',tutorialCopy:'由“官方宝可梦集换式卡牌游戏频道”制作，实际示范实体卡牌的开局、场地配置、回合流程与胜利条件。',tutorialSteps:'<li>掷硬币并选择先后攻</li><li>洗牌、抽 7 张并放置基础宝可梦</li><li>设置 6 张奖赏卡并开始回合</li><li>依次抽牌、出牌、附能与攻击</li>',dexIntro:'<strong>全卡牌资料</strong><br>卡名、编号、系列、HP、属性、特性、招式与效果。<br><br>各语言对应不同地区发行版本，因此请先选择语言，再用该语言的卡名搜索。',dexAuto:'每 10 分钟检查一次实体卡目录。TCGdex 加入新系列或新单卡后会自动出现在图鉴与搜索结果。',dexIntegrity:'仅接受 TCGdex 实体卡牌端点与核准的实体卡图资源路径；Pocket 资料已排除。',disclaimer:'本网站为非官方信息工具，与 The Pokémon Company 无关。卡牌图片及名称权利归原权利人所有。环境占比仅反映指定资料来源与抓取时间。'},
      ja:{navRules:'基本ルール',navMeta:'環境デッキ',navCards:'カード検索',navSources:'データ元',heroEyebrow:'競技情報・ショップサポート',heroCopy:'最初のドローから、最初の大会まで。ルール、環境、カードを調べられる、物理版 Pokémon Trading Card Game プレイヤー向けの情報拠点です。',viewMeta:'現在の環境を見る',findCard:'カード効果を検索',snapshot:'環境スナップショット',rulesTitle:'ゼロから、すぐ対戦へ',rulesNote:'スタンダード · 60枚<br>サイド6枚を先に取れば勝利',r1t:'対戦の流れ',r1p:'対戦前にコインを投げ、勝ったプレイヤーが先攻・後攻を選びます。その後、山札を切って7枚引き、たねポケモンを出します。サイド6枚を先に取れば勝利です。',r2t:'デッキ構築',r2p:'デッキは60枚。同名カードは4枚までで、基本エネルギーは制限されません。',r3t:'ターンの流れ',r3p:'ドロー、カードの使用、エネルギー、にげるを行い、最後にワザを使います。',r4t:'勝利条件',r4p:'サイドを取り切る、相手の場からポケモンをなくす、または相手が山札を引けなくなれば勝利です。',metaTitle:'現在の主要デッキ',metaNote:'物理版PTCG大会データ<br>比率は地域・期間で変動<br>11.20 LAICサンパウロ（Masters 2,646名）のTop8デッキリストを収録：優勝Nのゾロアークex、準優勝Talonflameex／Dusknoir。11.28-29シュツットガートの地域選手権（2,698名）はSlowkingが優勝、12.04-06ラスベガス（2,876名・2日目518名）。12.04に30th Celebration ex缶（Sylveon ex／Greninja ex）、12.11にメガゲッコウガexバトルデッキ。次拡張Flowing Fistsは2027.1.23プレリリース、2027.2.6発売',cardsTitle:'物理カード全図鑑',cardsNote:'物理TCGカードデータベース<br>英語・日本語・繁体字中国語で検索',sourceTitle:'データソース',integrity:'収録した大会リストと公開構築を集計中…',tutorialTitle:'公式・物理版PTCG 対戦ガイド',tutorialCopy:'公式の繁体字中国語チャンネルによる実物カードの解説動画です。対戦準備、場の配置、ターン進行、勝利条件を確認できます。',tutorialSteps:'<li>コインで先攻・後攻を決める</li><li>山札を切り、7枚引いてたねポケモンを出す</li><li>サイドを6枚置いて対戦開始</li><li>ドロー、カード、エネルギー、ワザの順で進める</li>',dexIntro:'<strong>カード全収録データ</strong><br>カード名、番号、セット、HP、タイプ、特性、ワザ、効果。<br><br>言語ごとに収録地域が異なるため、先に言語を選び、その言語のカード名で検索してください。',dexAuto:'10分ごとに物理カードカタログを確認します。TCGdex に新セットやカードが追加されると、図鑑と検索結果へ自動反映されます。',dexIntegrity:'TCGdex の物理カード用エンドポイントと承認済み画像パスのみを使用し、Pocket データは除外しています。',disclaimer:'非公式の情報ツールであり、The Pokémon Companyとは関係ありません。カード画像・名称の権利は各権利者に帰属します。'},
      en:{navRules:'Rules',navMeta:'Meta Decks',navCards:'Card Search',navSources:'Sources',heroEyebrow:'COMPETITIVE INTEL · SHOP SUPPORT',heroCopy:'From your first draw to your first tournament. Learn rules, read the meta and find cards in one support hub built for the physical Pokémon Trading Card Game.',viewMeta:'Explore the meta',findCard:'Search card effects',snapshot:'Meta snapshot',rulesTitle:'From zero to your first game',rulesNote:'STANDARD FORMAT · 60 CARDS<br>WIN BY TAKING 6 PRIZE CARDS',r1t:'How does a game work?',r1p:'Before setup, flip a coin; the winner chooses who goes first. Then shuffle, draw 7 cards and place a Basic Pokémon. Take all 6 Prize cards to win.',r2t:'Deck building',r2p:'A deck has exactly 60 cards. Up to 4 cards share the same name; Basic Energy is exempt.',r3t:'Turn sequence',r3p:'Draw, play cards, attach Energy, retreat if needed, then end your turn by attacking.',r4t:'Win conditions',r4p:"Take all Prizes, leave your opponent without a Pokémon in play, or win when they can't draw.",metaTitle:'Current leading decks',metaNote:'PHYSICAL PTCG EVENT DATA<br>SHARE VARIES BY REGION & PERIOD<br>LAIC SÃO PAULO (NOV 20 · 2,646 PLAYERS) TOP 8 LISTS INCLUDED — N’S ZOROARK EX WON, TALONFLAME EX / DUSKNOIR SECOND · STUTTGART REGIONAL (NOV 28-29 · 2,698) WON BY SLOWKING · LAS VEGAS REGIONAL (DEC 4-6 · 2,876 ENTRY, 518 IN DAY 2) · 30TH CELEBRATION EX TIN (SYLVEON / GRENINJA) DEC 4 AND MEGA GRENINJA EX LEAGUE BATTLE DECK DEC 11 · FLOWING FISTS PRERELEASE JAN 23, RETAIL FEB 6, 2027',cardsTitle:'Physical card encyclopedia',cardsNote:'FULL PHYSICAL TCG DATABASE<br>SEARCH EN · JA · ZH-TW CATALOGS',sourceTitle:'Data sources',integrity:'Counting archived event lists and public builds…',tutorialTitle:'Official physical PTCG tutorial',tutorialCopy:'An official Traditional Chinese tutorial demonstrating physical cards, setup, play-area layout, turn flow and win conditions.',tutorialSteps:'<li>Flip a coin and choose who goes first</li><li>Shuffle, draw 7 and place a Basic Pokémon</li><li>Set out 6 Prize cards and begin</li><li>Draw, play cards, attach Energy and attack</li>',dexIntro:'<strong>Complete card data</strong><br>Name, number, set, HP, type, abilities, attacks and effects.<br><br>Each language maps to a different regional catalog. Select a language first, then search using card names in that language.',dexAuto:'The physical card catalog is checked every 10 minutes. New sets and cards added by TCGdex appear automatically in the encyclopedia and search results.',dexIntegrity:'Only TCGdex physical-card endpoints and approved physical card-image paths are accepted. Pocket data is excluded.',disclaimer:'This is an unofficial information tool and is not affiliated with The Pokémon Company. Card images and names belong to their respective rights holders.'}
    };
    const pageLocales={
      'zh-cn':{searchTitle:'卡组搜索',searchPlaceholder:'搜索卡组、选手、单卡或版本，例如 Dragapult / Dusknoir…',communityTitle:'金球战车 · 最新上位卡表与战绩',communityMeta:'CITY LEAGUE 2027 S1 · 大阪 · 2026.10.28<br>64 PLAYERS · STANDARD · VERIFIED WITH PLAYERS CLUB',communityNote:'点击卡片可查看完整卡表、卡图效果与赛场对局分析；资料参考 GS ball Tank Team（金球战车），卡表与名次由 Pokémon Card Players Club 公开结果交叉核对。',communityTag:'卡表 · 卡图效果 · 赛场分析',rogueTitle:'非主流卡组库',trendTitle:'排名与使用率矩形比较',trendSource:'SOURCE · LIMITLESS TCG TOURNAMENT STATISTICS · 灰色矩形代表 Puebla，彩色矩形代表 Gdańsk；百分比为公开赛事卡组使用率。',choiceTitle:'选择 Standard 赛事卡表',choiceCopy:'只收录 Standard，同类型卡组一次呈现；Expanded 已排除。',back:'← 返回同类型所有卡表',fullList:'完整卡表',effectHint:'点击卡图查看效果',cardName:'卡名',cardImage:'卡图',sourceLists:'站内卡表内容',sourceHint:'卡图模式可点击查看效果',guideTitle:'卡组实战攻略',guideRead:'按回合阅读 · 攻略已内置',guideWin:'这套卡组如何赢',turn1:'第 1 回合',turn2:'第 2 回合后',mistake:'最常见失误',videoTitle:'对应卡组攻略与对战视频',embedded:'赛事资料已内置',onlyStandard:'仅显示 Standard 卡表',noCards:'请用所选语言输入卡名或卡号',retry:'请稍后重试',viewNames:'卡名',viewImages:'卡图',futureRules:'基础规则',futureMeta:'环境卡组',futureDecks:'赛事卡表',futureCards:'卡牌图鉴',returnPtcg:'返回 PTCG',places:{oliva:'冠军',zoroark:'亚军',rocket_honchkrow:'四强',blaziken_dragapult:'四强'},communityNames:{oliva:'奥利瓦ex',zoroark:'N 的索罗亚克ex',rocket_honchkrow:'火箭队的乌鸦头头',blaziken_dragapult:'火焰鸡ex／多龙巴鲁托ex'},eventName:'City League 2027 Season 1 · 大阪',venue:'ドラゴンスター日本橋2号店'},
      zh:{searchTitle:'牌組搜尋',searchPlaceholder:'搜尋牌組、選手、單卡或版本，例如 Dragapult / Dusknoir…',communityTitle:'金球戰車 · 最新上位牌組與戰績',communityMeta:'CITY LEAGUE 2027 S1 · 大阪 · 2026.10.28<br>64 PLAYERS · STANDARD · VERIFIED WITH PLAYERS CLUB',communityNote:'點擊卡片可查看完整牌組、卡圖效果與賽場對局分析；資料參考 GS ball Tank Team（金球戰車），牌組與名次由 Pokémon Card Players Club 公開結果交叉核對。',communityTag:'牌組 · 卡圖效果 · 賽場分析',rogueTitle:'非主流牌組庫',trendTitle:'排名與使用率矩形比較',trendSource:'SOURCE · LIMITLESS TCG TOURNAMENT STATISTICS · 灰色矩形代表 Puebla，彩色矩形代表 Gdańsk；百分比為公開賽事牌組使用率。',choiceTitle:'選擇 Standard 賽事牌組',choiceCopy:'只收錄 Standard，同類型牌組一次呈現；Expanded 已排除。',back:'← 返回同類型所有牌組',fullList:'完整牌組',effectHint:'點擊卡圖查看效果',cardName:'卡名',cardImage:'卡圖',sourceLists:'站內牌組內容',sourceHint:'卡圖模式可點擊查看效果',guideTitle:'牌組實戰攻略',guideRead:'按回合閱讀 · 攻略已內置',guideWin:'這套牌組如何贏',turn1:'第 1 回合',turn2:'第 2 回合後',mistake:'最常見失誤',videoTitle:'對應牌組攻略與對戰影片',embedded:'賽事資料已內置',onlyStandard:'僅顯示 Standard 牌組',noCards:'請用所選語言輸入卡名或卡號',retry:'請稍後重試',viewNames:'卡名',viewImages:'卡圖',futureRules:'基礎規則',futureMeta:'環境牌組',futureDecks:'賽事牌組',futureCards:'卡牌圖鑑',returnPtcg:'返回 PTCG',places:{oliva:'冠軍',zoroark:'亞軍',rocket_honchkrow:'四強',blaziken_dragapult:'四強'},communityNames:{oliva:'奧利瓦ex',zoroark:'N 的索羅亞克ex',rocket_honchkrow:'火箭隊的烏鴉頭頭',blaziken_dragapult:'火焰雞ex／多龍巴魯托ex'},eventName:'City League 2027 Season 1 · 大阪',venue:'ドラゴンスター日本橋2号店'},
      en:{searchTitle:'Deck search',searchPlaceholder:'Search decks, players, cards or variants, e.g. Dragapult / Dusknoir…',communityTitle:'GS Ball Tank Team · Latest Top Decklists & Results',communityMeta:'CITY LEAGUE 2027 S1 · OSAKA · 2026.10.28<br>64 PLAYERS · STANDARD · VERIFIED WITH PLAYERS CLUB',communityNote:'Select a deck to view the complete list, card effects and matchup analysis. Results are cross-checked against Pokémon Card Players Club.',communityTag:'DECKLIST · CARD EFFECTS · MATCHUP ANALYSIS',rogueTitle:'Off-meta deck library',trendTitle:'Ranking & Usage Comparison',trendSource:'SOURCE · LIMITLESS TCG TOURNAMENT STATISTICS · Gray bars show Puebla; colored bars show Gdańsk. Percentages are published event usage rates.',choiceTitle:'Choose a Standard event decklist',choiceCopy:'Standard only. All lists of the same archetype are shown together; Expanded is excluded.',back:'← Back to all lists for this archetype',fullList:'Complete decklist',effectHint:'Select a card image to view its effect',cardName:'Names',cardImage:'Images',sourceLists:'Imported decklists',sourceHint:'Select a card image to view its effect',guideTitle:'Deck strategy guide',guideRead:'TURN-BY-TURN · BUILT-IN GUIDE',guideWin:'How this deck wins',turn1:'TURN 1',turn2:'TURN 2 AND LATER',mistake:'COMMON MISTAKE',videoTitle:'Deck Guides & Match Videos',embedded:'Event data is available in-app',onlyStandard:'Standard decklists only',noCards:'Search with a card name or number in the selected language',retry:'Please try again later',viewNames:'Names',viewImages:'Images',futureRules:'Rules',futureMeta:'Meta decks',futureDecks:'Event decklists',futureCards:'Card catalog',returnPtcg:'Return to PTCG',places:{oliva:'WINNER',zoroark:'RUNNER-UP',rocket_honchkrow:'TOP 4',blaziken_dragapult:'TOP 4'},communityNames:{oliva:'Arboliva ex',zoroark:"N’s Zoroark ex",rocket_honchkrow:"Team Rocket’s Honchkrow",blaziken_dragapult:'Blaziken ex / Dragapult ex'},eventName:'City League 2027 Season 1 · Osaka',venue:'Dragon Star Nipponbashi 2'},
      ja:{searchTitle:'デッキ検索',searchPlaceholder:'デッキ、選手、カード、型を検索（例：Dragapult / Dusknoir）',communityTitle:'金球戦車 · 最新上位デッキと戦績',communityMeta:'シティリーグ 2027 S1 · 大阪 · 2026.10.28<br>64人 · スタンダード · プレイヤーズクラブ確認済み',communityNote:'デッキを選ぶと、60枚のリスト、カード効果、マッチアップ分析を確認できます。結果は Pokémon Card Players Club と照合済みです。',communityTag:'デッキリスト · カード効果 · 相性分析',rogueTitle:'オフメタデッキ一覧',trendTitle:'順位・使用率の比較',trendSource:'出典 · LIMITLESS TCG 大会統計。灰色は Puebla、色付きは Gdańsk。数値は公開大会での使用率です。',choiceTitle:'スタンダード大会デッキを選択',choiceCopy:'スタンダードのみ。同じデッキタイプをまとめて表示し、エクストラは除外しています。',back:'← 同タイプの全デッキへ戻る',fullList:'完全デッキリスト',effectHint:'カード画像を選ぶと効果を表示',cardName:'カード名',cardImage:'カード画像',sourceLists:'収録デッキリスト',sourceHint:'カード画像を選ぶと効果を表示',guideTitle:'実戦デッキガイド',guideRead:'ターン順 · サイト内ガイド',guideWin:'このデッキの勝ち筋',turn1:'1ターン目',turn2:'2ターン目以降',mistake:'よくあるミス',videoTitle:'デッキ解説・対戦動画',embedded:'大会データはサイト内に収録済み',onlyStandard:'スタンダードのみ表示',noCards:'選択中の言語でカード名または番号を入力してください',retry:'時間をおいて再試行してください',viewNames:'カード名',viewImages:'カード画像',futureRules:'基本ルール',futureMeta:'環境デッキ',futureDecks:'大会デッキ',futureCards:'カード図鑑',returnPtcg:'PTCGへ戻る',places:{oliva:'優勝',zoroark:'準優勝',rocket_honchkrow:'ベスト4',blaziken_dragapult:'ベスト4'},communityNames:{oliva:'オリーヴァex',zoroark:'Nのゾロアークex',rocket_honchkrow:'ロケット団のドンカラス',blaziken_dragapult:'バシャーモex／ドラパルトex'},eventName:'シティリーグ 2027 シーズン1 · 大阪',venue:'ドラゴンスター日本橋2号店'}
    };
    const pageText=()=>pageLocales[uiLang]||pageLocales.zh;
    const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
    function ptcgPageAllows(...views){const view=document.documentElement?.dataset?.pageView;return !view||views.includes(view)}
    const zhHansMap={體:'体',環:'环',境:'境',組:'组',賽:'赛',實:'实',資:'资',訊:'讯',則:'则',檢:'检',從:'从',參:'参',讀:'读',為:'为',寶:'宝',獎:'奖',進:'进',場:'场',擲:'掷',幣:'币',決:'决',後:'后',獲:'获',勝:'胜',構:'构',築:'筑',張:'张',數:'数',讓:'让',無:'无',變:'变',動:'动',圖:'图',鑑:'鉴',庫:'库',與:'与',關:'关',權:'权',歸:'归',僅:'仅',錄:'录',過:'过',稱:'称',擊:'击',傷:'伤',點:'点',這:'这',隻:'只',對:'对',戰:'战',選:'选',擇:'择',備:'备',區:'区',將:'将',葉:'叶',雙:'双',發:'发',連:'连',屬:'属',礎:'础',時:'时',會:'会',長:'长',開:'开',顯:'显',歡:'欢',據:'据',壓:'压',電:'电',夢:'梦',靈:'灵',尋:'寻',啟:'启',應:'应',網:'网',頁:'页',隨:'随',該:'该',處:'处',導:'导',個:'个',暫:'暂',還:'还',寫:'写',異:'异',碼:'码',擁:'拥',燈:'灯',龍:'龙',噴:'喷',龜:'龟',鳥:'鸟',馬:'马',風:'风',鋼:'钢',鐵:'铁',級:'级',惡:'恶',氣:'气',聯:'联',隊:'队',東:'东',亞:'亚',灣:'湾',頂:'顶',題:'题',來:'来',萬:'万',測:'测',試:'试',確:'确',認:'认',優:'优',預:'预',設:'设',載:'载',並:'并'};
    const toSimplified=value=>String(value??'').replace(/[\u3400-\u9fff]/g,char=>zhHansMap[char]||char);
    const toTraditional=value=>{const reverse=Object.fromEntries(Object.entries(zhHansMap).map(([traditional,simplified])=>[simplified,traditional]));return String(value??'').replace(/[\u3400-\u9fff]/g,char=>reverse[char]||char)};
    let currentCard=null, effectLang='zh', uiLang='zh', cardLanguageRequest=0, cardDetailRequest=0;
    const setText=(selector,value)=>{const el=$(selector);if(el&&value!==undefined)el.textContent=value};
    const setHtml=(selector,value)=>{const el=$(selector);if(el&&value!==undefined)el.innerHTML=value};
    // Coverage describes the complete local archive, independently of search/region results.
    function ptcgArchiveCoverage(decks=decklists,sources=externalDeckSources){
      const date=value=>{const text=String(value||'').replaceAll('.','-');return /^\d{4}-\d{2}-\d{2}$/.test(text)&&!Number.isNaN(Date.parse(text))?text:''},seen=new Set();
      const lists=decks.flatMap(deck=>deck.lists||[]).filter(list=>{
        if(String(list.format||'Standard').toLowerCase()!=='standard')return false;
        const cards=(list.categories||[]).flatMap(group=>group.cards||[]);
        if(!cards.length||cards.some(card=>!Number.isInteger(Number(card.qty))||Number(card.qty)<=0)||cards.reduce((sum,card)=>sum+Number(card.qty),0)!==60)return false;
        const key=list.listId||[list.listUrl||list.sourceUrl,list.date,list.player].join('|');if(seen.has(key))return false;seen.add(key);return true;
      });
      const publicBuilds=lists.filter(list=>list.competitive===false||list.evidenceType==='public-build'),events=lists.filter(list=>!publicBuilds.includes(list)),japan=events.filter(list=>list.region==='Japan');
      const range=rows=>{const dates=rows.map(list=>date(list.date)).filter(Boolean).sort();return {from:dates[0]||'',to:dates.at(-1)||'',undated:rows.length-dates.length}};
      const sourceGroups=Object.entries(sources.reduce((groups,item)=>{const key=item.source||'Unknown';groups[key]=(groups[key]||0)+1;return groups},{}));
      return {total:lists.length,events:events.length,publicBuilds:publicBuilds.length,japan:japan.length,eventDates:range(events),japanDates:range(japan),sourceEntries:sources.length,registryEntries:sources.filter(item=>item.registry===true).length,sourceGroups};
    }
    function ptcgCoverageLabels(coverage,lang='zh',snapshot='2026-10-31'){
      const words={
        'zh-cn':{archive:'完整归档卡表',snapshot:'Limitless全球快照',japan:'日本赛事覆盖',none:'无注明日期',index:'来源索引记录',registry:'已登记参考源',events:'赛事卡表',jp:'日本',public:'公开构筑',note:'均为60张；公开构筑不计入赛事使用率。来源索引不等于完整卡表。'},
        zh:{archive:'完整歸檔牌組',snapshot:'Limitless全球快照',japan:'日本賽事涵蓋',none:'未註明日期',index:'來源索引記錄',registry:'已登錄參考源',events:'賽事牌組',jp:'日本',public:'公開構築',note:'均為60張；公開構築不計入賽事使用率。來源索引不等於完整牌組。'},
        en:{archive:'complete archived lists',snapshot:'Limitless global snapshot',japan:'Japan event coverage',none:'date not stated',index:'source index entries',registry:'registered reference sources',events:'event lists',jp:'Japan',public:'public builds',note:'All contain 60 cards. Public builds are excluded from tournament usage; source index entries are not complete lists.'},
        ja:{archive:'完全な収録リスト',snapshot:'Limitless世界スナップショット',japan:'日本大会の収録期間',none:'日付未記載',index:'出典索引の項目',registry:'登録済み参考元',events:'大会リスト',jp:'日本',public:'公開構築',note:'すべて60枚。公開構築は大会使用率から除外。出典索引の項目は完全リストの件数ではありません。'}
      },w=words[lang]||words.en,range=coverage.japanDates,dates=range.from?(range.from===range.to?range.to:`${range.from}–${range.to}`):w.none;
      return {count:`${coverage.total} ${w.archive}`,sync:`${w.snapshot} · ${snapshot} · ${w.japan} · ${dates}`,sources:`${coverage.sourceEntries} ${w.index} · ${coverage.registryEntries} ${w.registry} · ${coverage.sourceGroups.map(([source,count])=>`${source} ${count}`).join(' · ')}`,integrity:`${coverage.total} ${w.archive}：${coverage.events} ${w.events} (${w.jp} ${coverage.japan}) + ${coverage.publicBuilds} ${w.public}。${w.note}`};
    }
    function refreshPtcgArchiveSummary(){
      const coverage=ptcgArchiveCoverage(),labels=ptcgCoverageLabels(coverage,uiLang,$('.meta-tools .sync')?.dataset.globalSnapshot||'2026-10-31');
      setText('.finder-label small',labels.count);setText('.meta-tools .sync',labels.sync);setText('.source-legend',labels.sources);setText('[data-i18n="integrity"]',labels.integrity);
    }
    window.MetaLabPtcgCoverage={collect:ptcgArchiveCoverage,labels:ptcgCoverageLabels,refresh:refreshPtcgArchiveSummary};
    function localizedCommunity(list){const t=pageText();return {...list,name:t.communityNames[list.key]||list.name,place:t.places[list.key]||list.place}}
    function localizedSourceName(item){if(item.source==='Josetong Hobbies'||item.registry)return item.name;return uiLang==='en'?(item.aliases||item.name):item.name}
    function localizedMeta(value){
      if(uiLang==='zh-cn')return value;if(uiLang==='zh')return toTraditional(value);if(uiLang==='ja')return String(value).replace('使用率','使用率').replace(/(\d+) 位玩家/,'$1人').replace('胜率','勝率').replace('7日变化','7日変化').replace('日本环境卡组配方','日本環境デッキレシピ').replace('实体 PTCG','物理版 PTCG');
      return String(value).replace('使用率','Usage').replace(/(\d+) 位玩家/,'$1 players').replace('胜率','Win rate').replace('7日变化','7-day change').replace('日本环境卡组配方','Japanese meta deck recipe').replace('实体 PTCG','Physical PTCG');
    }
    function cleanVideoTitle(video,deckName='Pokémon TCG'){
      const raw=String(video.title||'');if(uiLang==='zh-cn')return raw;if(uiLang==='zh')return toTraditional(raw);if(uiLang==='ja'&&!/[\u4e00-\u9fff]/.test(raw))return raw;if(uiLang==='en'&&!/[\u3040-\u30ff\u3400-\u9fff]/.test(raw))return raw;
      return uiLang==='ja'?`${deckName} · ${video.label||'物理版PTCG動画'}`:`${deckName} · ${video.label||'PHYSICAL PTCG VIDEO'}`;
    }
    function refreshStaticLanguage(){
      const t=pageText();
      refreshPtcgArchiveSummary();
      setText('.finder-label b',t.searchTitle);const search=$('#deckSearch');if(search)search.placeholder=t.searchPlaceholder;
      setText('.community-head h3',t.communityTitle);setHtml('.community-head p',t.communityMeta);setText('.community-source-note',t.communityNote);
      $$('.deck-open').forEach(el=>el.textContent=uiLang==='en'?'OPEN EVENT DECKLISTS →':uiLang==='ja'?'大会デッキを見る →':uiLang==='zh'?'查看賽事牌組 →':'查看赛事卡表 →');
      setText('.rogue-head h3',t.rogueTitle);setText('.trend-head h3',t.trendTitle);setText('.trend-source',t.trendSource);
      setText('#deckChoiceView .choice-head h3',t.choiceTitle);setText('#deckChoiceView .choice-head p',t.choiceCopy);setText('#backToChoices',t.back);
      setText('.decklist-head h3',t.fullList);setText('#deckDetailView .click-effect-hint',t.effectHint);
      setText('#deckViewToggle [data-view="name"]',t.viewNames);setText('#deckViewToggle [data-view="image"]',t.viewImages);
      setText('.imported-lists-head h3',t.sourceLists);setText('#sourceModal .click-effect-hint',t.sourceHint);
      setText('#sourceViewToggle [data-view="name"]',t.viewNames);setText('#sourceViewToggle [data-view="image"]',t.viewImages);
      const future=[t.futureRules,t.futureMeta,t.futureDecks,t.futureCards];$$('.future-module b').forEach((el,index)=>el.textContent=future[index]);setText('#returnPtcg',t.returnPtcg);
      const zhEffect=$('.effect-langs [data-lang="zh"]');if(zhEffect)zhEffect.textContent=uiLang==='en'?'Chinese':uiLang==='ja'?'中国語':'中文';
      setText('label[for="cardSearch"]',uiLang==='en'?'Search cards':uiLang==='ja'?'カード検索':uiLang==='zh'?'搜尋卡牌':'搜索卡牌');setText('#toast',uiLang==='en'?'Ready':uiLang==='ja'?'準備完了':uiLang==='zh'?'功能已就緒':'功能已就绪');
      $$('.ticker span').forEach(el=>{if(/CARD TEXT/.test(el.textContent))el.textContent=uiLang==='en'?'ZH · JA · EN CARD TEXT':uiLang==='ja'?'中 · 日 · 英 CARD TEXT':'中・日・EN CARD TEXT'});
      renderCommunityDecks();if(!$('#rogueDeckGrid').children.length)renderRogueDecks();renderMetaChart();
    }
    function renderMetaChart(){
      const svg=$('#rankSlopeChart'),max=40,scale=value=>value/max*430;
      svg.setAttribute('aria-label','卡组使用率矩形比较图');
      svg.innerHTML=`<text x="148" y="20" class="slope-title">0%</text><text x="363" y="20" text-anchor="middle" class="slope-title">20%</text><text x="578" y="20" text-anchor="end" class="slope-title">40%</text><rect x="600" y="9" width="14" height="7" rx="2" fill="#4e5966"/><text x="620" y="17" class="slope-title">PUEBLA 10.24</text><rect x="600" y="24" width="14" height="7" rx="2" fill="#e6ff32"/><text x="620" y="32" class="slope-title">GDAŃSK 10.31</text>`+metaHistory.map((d,index)=>{const row=52+index*43,delta=d.toShare-d.fromShare,move=d.fromRank-d.toRank;return `<g><text class="bar-name" x="138" y="${row+4}" text-anchor="end">${d.name}</text><rect class="bar-track" x="148" y="${row-13}" width="430" height="25" rx="4"/><rect class="bar-before" x="148" y="${row-9}" width="${scale(d.fromShare)}" height="7" rx="2"/><rect class="bar-after" x="148" y="${row+2}" width="${scale(d.toShare)}" height="8" rx="2" fill="${d.color}"/><text class="bar-value" x="${158+Math.max(scale(d.fromShare),scale(d.toShare))}" y="${row+4}">${d.toShare.toFixed(2)}% · ${delta>=0?'+':''}${delta.toFixed(2)}</text><text class="rank-move-svg" x="684" y="${row+4}" text-anchor="end">#${d.fromRank} → #${d.toRank}${move>0?' ↑':move<0?' ↓':''}</text><title>${d.name}: Puebla ${d.fromShare.toFixed(2)}%, Gdańsk ${d.toShare.toFixed(2)}%</title></g>`}).join('');
      const sorted=[...metaHistory].sort((a,b)=>(b.toShare-b.fromShare)-(a.toShare-a.fromShare));
      $('#usageTrendTable').innerHTML=`<div class="usage-table-head"><span></span><span>DECK</span><span>NOW</span><span>CHANGE</span><span>RANK</span></div>`+sorted.map(d=>{const delta=d.toShare-d.fromShare,move=d.fromRank-d.toRank;const art=(decklists.find(deck=>deck.name===d.name)||{}).image;return `<div class="usage-row"><span class="usage-art-slot">${art?`<img src="${art}" alt="${d.name}" loading="lazy">`:''}</span><b>${d.name}</b><span class="usage-value">${d.toShare.toFixed(2)}%</span><span class="usage-delta ${delta>=0?'up':'down'}">${delta>=0?'↗ +':'↘ '}${delta.toFixed(2)}</span><span class="rank-move">${move>0?'↑ '+move:move<0?'↓ '+Math.abs(move):'—'}</span></div>`}).join('');
    }
    function relatedImportedDecks(item){
      const aliases={
        'ドラパルトex':'dragapult','ハンマードラパルト':'dragapult','ドラパルトex＋バシャーモex':'dragapult',
        'Nのゾロアークex':'zoroark','おまつりおんど':'festival','ヤドキング':'slowking',
        'フーディン':'alakazam','ボムフーディン':'alakazam'
      };
      const text=`${item.name} ${item.aliases}`.toLowerCase(),forced=aliases[item.name];
      return decklists.filter(deck=>deck.key===forced||text.includes(deck.name.toLowerCase())||(deck.key==='zoroark'&&text.includes('zoroark'))||(deck.key==='festival'&&text.includes('festival')));
    }
    const isStandard=item=>(item?.format||'Standard').toLowerCase()==='standard';
    const standardDeckLists=deck=>(deck?.lists||[]).filter(isStandard).slice().sort((a,b)=>(Date.parse(String(b.date).replaceAll('.','-'))||0)-(Date.parse(String(a.date).replaceAll('.','-'))||0));
    const standardSourceRecipes=item=>(sourceDeckRecipes[item?.name]||[]).filter(isStandard);
    const isPhysicalTcgdexImage=url=>String(url||'').startsWith('https://assets.tcgdex.net/')&&!/\/tcgp\//i.test(String(url));
    let currentSourceIndex=null,currentSourceRecipeIndex=0,sourceViewMode='image';const recipeImageCache=new Map(),recipeImagePending=new Map();
    function tcgdexIdFromCode(code){
      const match=String(code||'').toUpperCase().match(/^([A-Z]+)(\d+)(PT5)?-(\d+)$/);if(!match)return'';
      let [,family,number,pointFive,localId]=match;if(family!=='SV'&&family!=='ME')return'';
      return `${family.toLowerCase()}${number.padStart(2,'0')}${pointFive?'.5':''}-${localId.padStart(3,'0')}`;
    }
    const normalizeCardPrintSet=value=>String(value||'').toUpperCase().replace(/PT5$/,'.5').replace(/^([A-Z]+)0+(\d)/,'$1$2');
    const namedImageSetCache=new Map();
    async function hydrateNamedImages(selector){
      for(const img of $$(selector)){
        if(img.isConnected===false)continue;
        const name=decodeURIComponent(img.dataset.cardName),code=decodeURIComponent(img.dataset.cardCode||''),expectedId=tcgdexIdFromCode(code),cacheKey=`${code}|${name}`,printMatch=code.match(/^(.+)-(\d+)$/);
        try{
          if(!printMatch)throw Error('EXACT PRINT NOT VERIFIED');
          let src=recipeImageCache.get(cacheKey),pending=recipeImagePending.get(cacheKey);
          if(!src){
            if(!pending){
              pending=(async()=>{
                const params=new URLSearchParams({name,'pagination:page':1,'pagination:itemsPerPage':100}),response=await fetch(`https://api.tcgdex.net/v2/en/cards?${params}`);
                if(!response.ok)throw Error('CARD INDEX UNAVAILABLE');
                const normalizeName=value=>String(value||'').normalize('NFKC').trim().toLowerCase(),localId=printMatch[2].replace(/^0+/,'');
                const found=(await response.json()).filter(card=>card?.id&&isPhysicalTcgdexImage(card.image)&&normalizeName(card.name)===normalizeName(name)&&String(card.localId).replace(/^0+/,'')===localId);
                let picked=found.find(card=>expectedId&&card.id.toLowerCase()===expectedId);
                if(!picked)for(const candidate of found){
                  const setId=candidate.id.slice(0,candidate.id.lastIndexOf('-'));
                  if(!namedImageSetCache.has(setId)){
                    const result=await fetch(`https://api.tcgdex.net/v2/en/sets/${encodeURIComponent(setId)}`);
                    if(!result.ok)continue;
                    namedImageSetCache.set(setId,await result.json());
                  }
                  const set=namedImageSetCache.get(setId);
                  if(set?.id!==setId||![set.id,set.tcgOnline,set.abbreviation?.official].some(value=>normalizeCardPrintSet(value)===normalizeCardPrintSet(printMatch[1])))continue;
                  picked=candidate;break;
                }
                return picked?.image?picked.image+'/low.webp':'';
              })();
              recipeImagePending.set(cacheKey,pending);
            }
            src=await pending;recipeImagePending.delete(cacheKey);if(src)recipeImageCache.set(cacheKey,src);
          }
          if(img.isConnected===false)continue;
          if(src)img.src=src;else img.classList.add('image-unavailable');
        }catch(error){recipeImagePending.delete(cacheKey);if(img.isConnected!==false)img.classList.add('image-unavailable')}
        await new Promise(resolve=>setTimeout(resolve,100));
      }
    }
    const hydrateRecipeImages=()=>hydrateNamedImages('#sourceDeckChoices img[data-card-name]');
    function openSourceDeck(index){
      const item=externalDeckSources[index],t=pageText();if(!item||!isStandard(item)){toast(t.onlyStandard);return}currentSourceIndex=index;sourceViewMode='image';
      const related=relatedImportedDecks(item),recipes=standardSourceRecipes(item),parts=localizedMeta(item.meta).split('·').map(x=>x.trim()).filter(Boolean);
      $('#sourceModalBadge').textContent=item.source==='Josetong Hobbies'?'MONITORED DECKLIST SOURCE · FACEBOOK · VERIFY BEFORE IMPORT':item.registry?`${item.badge} · STANDARD FILTERED`:`IMPORTED STANDARD SNAPSHOT · ${item.source.toUpperCase()} · EXPANDED EXCLUDED`;
      $('#sourceModalName').textContent=localizedSourceName(item);
      $('#sourceModalAlias').textContent=item.aliases||(uiLang==='en'?'Physical Pokémon TCG deck data':uiLang==='ja'?'物理版 Pokémon TCG デッキデータ':uiLang==='zh'?'實體 Pokémon TCG 牌組資料':'实体 Pokémon TCG 卡组资料');
      const labels=item.source==='PokemonCard.io'?(uiLang==='ja'?['順位','使用率','プレイヤー','勝率','7日変化']:uiLang==='en'?['RANK','USAGE','PLAYERS','WIN RATE','7-DAY CHANGE']:['排名','使用率','玩家','胜率','7日变化']):uiLang==='ja'?['内容','フォーマット','ソースID']:['CONTENT','FORMAT','SOURCE ID'];
      const values=item.source==='PokemonCard.io'?parts:[parts[0]||(uiLang==='en'?'Japanese meta deck recipe':uiLang==='ja'?'日本環境デッキレシピ':'日本环境卡组配方'),parts[1]||(uiLang==='en'?'Physical PTCG':uiLang==='ja'?'物理版 PTCG':'实体 PTCG'),item.url.split('/').filter(Boolean).pop()];
      $('#sourceStats').innerHTML=values.map((value,i)=>`<div class="import-stat"><span>${labels[i]||'DATA'}</span><b>${value}</b></div>`).join('');
      $('#sourceImportNote').textContent=item.registry?(uiLang==='en'?item.noteEn:uiLang==='ja'?item.noteJa:uiLang==='zh'?toTraditional(item.noteZh):item.noteZh):uiLang==='en'?(recipes.length?`${recipes.length} complete 60-card lists from different players or events are stored in-app. Switch between names and images without leaving the site.`:related.length?'Verified lists of the same archetype are stored and shown directly in-app.':'The verified source summary is stored in-app. No unverifiable 60-card list is invented from aggregate statistics.'):uiLang==='ja'?(recipes.length?`異なる選手・大会の完全な60枚リストを${recipes.length}件収録。カード名・画像を切り替えてサイト内で確認できます。`:related.length?'同タイプの検証済み60枚リストをサイト内に収録しています。':'検証可能な集計のみ収録し、統計ページから60枚の内容を推測・作成しません。'):recipes.length?`已由来源页收录 ${recipes.length} 份不同选手／赛事的完整 60 张清单，可选择卡名或卡图查看，全程不会跳转外站。`:related.length?'来源页面的环境资料已搬入站内；下方直接列出本站已导入、可核实的同类型 60 张赛事卡表，点击后不会跳转外站。':'来源页面的可核实环境摘要已搬入站内，原外部跳转已移除。该来源入口目前是类型统计／配方汇总页，并非单一可核实的 60 张赛事卡表，因此本站不会自动编造卡牌数量。';
      const lists=related.flatMap(deck=>standardDeckLists(deck).map(list=>({deck,list})));
      $('#sourceListCount').textContent=recipes.length?`${recipes.length} VERIFIED LISTS`:lists.length?`${lists.length} VERIFIED LISTS`:'SOURCE SUMMARY';
      $('#sourceViewToggle').classList.add('hidden');
      $('#sourceComposition').classList.add('hidden');
      $('#sourceDeckChoices').classList.toggle('hidden',!recipes.length&&!lists.length);
      $('#sourceDeckEmpty').classList.toggle('hidden',!!recipes.length||!!lists.length);
      $('#sourceDeckEmpty').innerHTML=item.registry?(uiLang==='en'?'This trusted source is now part of the data registry. A specific list appears only after its event result, Standard legality and full 60 cards are verified.':uiLang==='ja'?'信頼済みデータソースとして登録しました。大会結果、スタンダード適合、60枚の内容を確認したリストだけを表示します。':uiLang==='zh'?'此可靠資料源已加入登錄。只有完成賽事結果、Standard 合法性與完整 60 張核對的牌組才會顯示。':'此可靠资料源已加入登记。只有完成赛事结果、Standard 合法性与完整 60 张核对的卡表才会显示。'):uiLang==='en'?'No verified complete 60-card list is available for this archetype yet. Meta share, player count and win rate remain available; aggregate statistics are not treated as a decklist.':uiLang==='ja'?'このタイプには、検証済みの完全な60枚リストがまだありません。使用率・人数・勝率のみ表示し、集計ページをデッキリストとして扱いません。':uiLang==='zh'?'此類型暫時沒有已核實的完整 60 張清單。環境佔比、玩家數與勝率已保留；不會把統計頁誤當成單一牌組。':'此类型暂时没有已核实的完整 60 张清单。环境占比、玩家数与胜率已经保留在站内；待取得具体赛事卡表后再加入，避免把统计页误当成单一卡表。';
      $('#sourceDeckChoices').innerHTML=recipes.length?recipes.map((recipe,recipeIndex)=>`<button class="deck-choice source-recipe-choice" data-recipe="${recipeIndex}"><span class="choice-rank">#${recipeIndex+1}</span><span class="choice-main"><b>${recipe.title}</b><small>${recipe.summary}</small></span><span class="choice-meta"><b>60</b><small>CARDS →</small></span></button>`).join(''):lists.map(({deck,list})=>`<button class="deck-choice imported-choice" data-deck="${deck.key}" data-list="${list.listId}"><span class="choice-rank">${list.place}</span><span class="choice-main"><b>${deck.name} · ${list.player}</b><small>${list.event} · ${list.date}<br>${list.variant||deck.name}</small></span><span class="choice-meta"><b>${list.players}</b><small>PLAYERS →</small></span></button>`).join('');
      $$('#sourceDeckChoices .source-recipe-choice').forEach(button=>button.addEventListener('click',()=>showSourceRecipe(Number(button.dataset.recipe))));
      $$('#sourceDeckChoices .imported-choice').forEach(button=>button.addEventListener('click',()=>{closeSourceModal();openDeck(button.dataset.deck);showDeckList(button.dataset.deck,button.dataset.list)}));
      if(item.source==='Josetong Hobbies'||item.registry){$('#sourceGuide').classList.add('hidden');$('#sourceMatchup').classList.add('hidden');$('#sourceVideos').classList.add('hidden')}else{renderSourceGuide(item);renderSourceMatchups(item);renderSourceVideos(item.name)}
      $('#sourceModal').classList.add('open');document.body.style.overflow='hidden';
    }
    function showSourceRecipe(recipeIndex){currentSourceRecipeIndex=recipeIndex;sourceViewMode='image';renderSourceRecipe()}
    function renderSourceRecipe(){
      const item=externalDeckSources[currentSourceIndex],recipes=standardSourceRecipes(item),recipe=recipes[currentSourceRecipeIndex];if(!recipe)return;
      $('#sourceViewToggle').classList.remove('hidden');$$('#sourceViewToggle button').forEach(b=>b.classList.toggle('active',b.dataset.view===sourceViewMode));
      $('#sourceListCount').textContent=`${recipe.total} / 60 CARDS`;
      renderDeckComposition({categories:[{name:'',cards:recipe.cards}]},'sourceComposition');
      const back=`<button class="back-to-choices source-back">${uiLang==='en'?`← Back to ${recipes.length} lists`:uiLang==='ja'?`← 同タイプ${recipes.length}件へ戻る`:uiLang==='zh'?`← 返回 ${recipes.length} 份同類型牌組`:`← 返回 ${recipes.length} 份同类型卡表`}</button>`;
      const names=`<div class="recipe-grid">${recipe.cards.map(card=>`<div class="recipe-card"><b>${card.qty}</b><span>${card.name}<small>${card.code}</small></span></div>`).join('')}</div>`;
      const images=`<div class="deck-image-grid">${recipe.cards.map(card=>{const official=officialDeckImage(card);return `<div class="deck-image-card"><button type="button" class="deck-effect-trigger" data-effect-name="${encodeURIComponent(card.name)}" data-effect-code="${encodeURIComponent(card.code||'')}" aria-label="查看 ${card.name} 卡片效果"><img ${official?`src="${card.image}" class="official-card-image"`:`data-card-name="${encodeURIComponent(card.name)}" data-card-code="${encodeURIComponent(card.code||'')}"`} alt="${card.name} physical TCG card" loading="lazy"></button><b>${card.qty}</b><span>${card.name}</span><small>${card.code||''}</small></div>`}).join('')}</div>`;
      $('#sourceDeckChoices').innerHTML=back+(sourceViewMode==='image'?images:names);
      $('#sourceDeckChoices .source-back').addEventListener('click',()=>openSourceDeck(currentSourceIndex));
      if(sourceViewMode==='image'){hydrateRecipeImages();bindDeckEffectTriggers('#sourceDeckChoices')}
    }
    function closeSourceModal(){$('#sourceModal').classList.remove('open');document.body.style.overflow=''}
    function rogueRepresentative(item,recipes){
      const preferred={
        'Sharpedo Toxtricity':['Mega Sharpedo ex','Toxtricity'],
        'Mega Excadrill':['Mega Excadrill ex'],
        'Dragapult Blaziken':['Dragapult ex','Blaziken ex'],
        'Alakazam Dudunsparce':['Alakazam','Dudunsparce'],
        'Ogerpon Meganium Hydrapple':['Hydrapple ex','Teal Mask Ogerpon ex','Meganium'],
        'Alakazam Dusknoir':['Alakazam','Dusknoir'],
        'Lucario Hariyama':['Mega Lucario ex','Hariyama'],
        'Dragapult Dusknoir':['Dragapult ex','Dusknoir'],
        'Crustle':['Crustle'],
        'Mega Lucario':['Mega Lucario ex'],
        'Lopunny Dudunsparce':['Mega Lopunny ex','Dudunsparce'],
        "Cynthia's Garchomp":["Cynthia's Garchomp ex"]
      }[item.name]||[];
      const cards=recipes.flatMap(recipe=>recipe.cards||[]);return preferred.map(name=>cards.find(card=>card.name===name)).find(Boolean)||cards.find(card=>/\b(ex|vmax|vstar)\b/i.test(card.name))||cards[0];
    }
    const rogueRepresentativeImages={
      'Sharpedo Toxtricity':'https://assets.tcgdex.net/en/me/me02/061/low.webp','Mega Excadrill':'https://assets.tcgdex.net/en/me/me05/065/low.webp','Dragapult Blaziken':'https://assets.tcgdex.net/en/sv/sv06/130/low.webp','Alakazam Dudunsparce':'https://assets.tcgdex.net/en/me/me01/056/low.webp','Ogerpon Meganium Hydrapple':'https://assets.tcgdex.net/en/sv/sv07/014/low.webp','Alakazam Dusknoir':'https://assets.tcgdex.net/en/me/me01/056/low.webp','Lucario Hariyama':'https://assets.tcgdex.net/en/me/me01/077/low.webp','Dragapult Dusknoir':'https://assets.tcgdex.net/en/sv/sv06/130/low.webp','Crustle':'https://assets.tcgdex.net/en/sv/sv10/012/low.webp','Mega Lucario':'https://assets.tcgdex.net/en/me/me01/077/low.webp','Lopunny Dudunsparce':'https://assets.tcgdex.net/en/me/me02/084/low.webp',"Cynthia's Garchomp":'https://assets.tcgdex.net/en/sv/sv10/104/low.webp'
    };
    function renderRogueDecks(){
      const main=new Set(['Dragapult','Dhelmise','Basic Box','Other','Slowking',"N's Zoroark",'Festival Lead']);
      const rogue=externalDeckSources.filter(x=>x.source==='PokemonCard.io'&&isStandard(x)&&!main.has(x.name)).slice(0,12);
      $('#rogueDeckGrid').innerHTML=rogue.map(item=>{const index=externalDeckSources.indexOf(item),rank=item.meta.match(/#(\d+)/)?.[1]||'—',share=item.meta.match(/使用率 ([\d.]+%)/)?.[1]||'—',change=item.meta.match(/7日变化 ([+-][\d.]+)/)?.[1]||'0',recipes=standardSourceRecipes(item),representative=rogueRepresentative(item,recipes),image=rogueRepresentativeImages[item.name];return `<button class="rogue-card" data-source-index="${index}">${representative&&image?`<img class="rogue-art" src="${image}" alt="${representative.name} physical Pokémon TCG card" loading="lazy">`:''}<span class="rogue-rank">RANK #${rank} · STANDARD OFF-META</span><h4>${item.name}</h4><div class="rogue-data"><span>SHARE ${share}</span><b class="${change.startsWith('+')?'up':'down'}">${change.startsWith('+')?'↗':'↘'} ${change}</b></div></button>`}).join('');
      $$('#rogueDeckGrid [data-source-index]').forEach(el=>el.addEventListener('click',()=>openSourceDeck(Number(el.dataset.sourceIndex))));
    }
    const DECK_SEARCH_PAGE_SIZE=30;
    const deckSearchFields=new WeakMap();
    function listSearchFields(list){
      // Published lists are immutable. Attach aliases only to their own variant.
      let entry=deckSearchFields.get(list);
      if(!entry||entry.categories!==list.categories||entry.aliases!==list.searchAliases){
        const names=list.categories.flatMap(c=>c.cards.map(card=>card.name)).join(' ');
        const aliases=Array.isArray(list.searchAliases)?list.searchAliases.join(' '):'';
        entry={categories:list.categories,aliases:list.searchAliases,names:names.toLowerCase(),terms:aliases.toLowerCase()};
        deckSearchFields.set(list,entry);
      }
      return entry;
    }
    let deckSearchQuery='',deckSearchLimit=DECK_SEARCH_PAGE_SIZE;
    function deckSearchEventDate(value){
      const match=String(value||'').trim().match(/^(\d{4})[.\/-](\d{1,2})[.\/-](\d{1,2})$/);if(!match)return'';
      const date=match[1]+'-'+match[2].padStart(2,'0')+'-'+match[3].padStart(2,'0'),stamp=Date.parse(date+'T00:00:00Z');
      return Number.isFinite(stamp)&&new Date(stamp).toISOString().slice(0,10)===date?date:'';
    }
    function searchDecklists(query){
      query=String(query??'');const q=query.trim().toLowerCase(),results=[],external=[],community=[],xMatches=[];
      if(q!==deckSearchQuery){deckSearchQuery=q;deckSearchLimit=DECK_SEARCH_PAGE_SIZE;}
      if(!q){$('#deckSearchResults').innerHTML='';$('#deckSearchResults').classList.add('hidden');$('#metaDeckGrid').classList.remove('hidden');return}
      decklists.forEach(deck=>standardDeckLists(deck).forEach(list=>{
        const fields=listSearchFields(list);
        const hay=[deck.name,list.player,list.variant,list.event,list.region,list.language,fields.names].join(' ').toLowerCase();
        if(fields.terms.includes(q)||(window.MetaSearch?window.MetaSearch.matches(q,[hay]):hay.includes(q)))results.push({deck,list});
      }));
      externalDeckSources.filter(isStandard).forEach(item=>{if(window.MetaSearch?window.MetaSearch.matches(q,[item.name,item.aliases,item.meta]):`${item.name} ${item.aliases} ${item.meta}`.toLowerCase().includes(q))external.push(item)});
      communityEvents.forEach(event=>event.lists.forEach(list=>{const cardNames=list.cards.map(card=>card.name).join(' '),hay=`${list.name} ${list.jpName} ${list.player} ${list.place} ${event.name} ${cardNames}`.toLowerCase();if(window.MetaSearch?window.MetaSearch.matches(q,[hay]):hay.includes(q))community.push({event,list})}));
      Object.entries(xDeckSources).forEach(([key,source])=>{const hay=`${source.deckName} ${source.handle} ${source.players.join(' ')} regional puebla twitter x`.toLowerCase();if(window.MetaSearch?window.MetaSearch.matches(q,[hay]):hay.includes(q))xMatches.push({key,source})});
      $('#metaDeckGrid').classList.add('hidden');$('#deckSearchResults').classList.remove('hidden');
      const copy={
        'zh-cn':{standard:'标准赛制',found:'匹配',results:'条结果',showing:'已显示',decks:'完整卡表',x:'X参考',community:'公开卡表',sources:'来源索引',more:'显示更多'},
        zh:{standard:'標準賽制',found:'符合',results:'筆結果',showing:'已顯示',decks:'完整牌組',x:'X參考',community:'公開牌組',sources:'來源索引',more:'顯示更多'},
        en:{standard:'STANDARD',found:'FOUND',results:'RESULTS',showing:'SHOWING',decks:'FULL LISTS',x:'X REFERENCES',community:'PUBLIC LISTS',sources:'SOURCE ENTRIES',more:'Show more'},
        ja:{standard:'スタンダード',found:'検索結果',results:'件',showing:'表示中',decks:'完全デッキ',x:'X参考',community:'公開デッキ',sources:'出典索引',more:'もっと見る'}
      },t=copy[uiLang]||copy.en;
      const ordered=[...xMatches.map(row=>({kind:'x',...row})),...community.map(row=>({kind:'community',...row})),...results.map(row=>({kind:'deck',...row})),...external.map(item=>({kind:'source',item}))].map((row,index)=>({...row,index,eventDate:deckSearchEventDate(row.kind==='deck'?row.list.date:row.kind==='community'?row.event.date:'')})).sort((a,b)=>b.eventDate.localeCompare(a.eventDate)||a.index-b.index);
      const total=ordered.length,visible=ordered.slice(0,deckSearchLimit),shown=visible.length;
      const summary=`<div class="result-summary" data-deck-search-summary tabindex="-1" role="status" aria-live="polite">${t.standard} · ${t.found} ${total} ${t.results} · ${t.showing} ${shown} / ${total} · ${t.decks} ${results.length} · ${t.x} ${xMatches.length} · ${t.community} ${community.length} · ${t.sources} ${external.length}</div>`;
      const rows=visible.map(row=>{
        if(row.kind==='x'){const{key,source}=row;return `<button class="search-result-deck x-search-result" data-x-key="${key}"><span class="result-badge">X</span><span class="result-main"><b><i class="result-source x">X / ${source.handle.toUpperCase()}</i>${source.deckName} · PUEBLA TOP LISTS</b><small>STANDARD · ${source.players.join(' · ')}<br>LIMITLESS + X CROSS-CHECK · ${uiLang==='en'?'IN-APP DECKLIST':uiLang==='ja'?'サイト内デッキリスト':uiLang==='zh'?'站內牌組':'站内卡表'}</small></span><span class="result-arrow">→</span></button>`;}
        if(row.kind==='community'){const{event,list:raw}=row,list=localizedCommunity(raw);return `<button class="search-result-deck community-search-result" data-community-key="${list.key}"><span class="result-badge community-result-badge">${list.place}</span><span class="result-main"><b><i class="result-source pokeca">PUBLIC EVENT</i>${list.name} · ${list.player}</b><small>STANDARD · ${uiLang==='en'?list.name:raw.jpName} · ${pageText().eventName}<br>${event.date} · ${event.players} PLAYERS · ${list.points}</small></span><span class="result-arrow">▶</span></button>`;}
        if(row.kind==='deck'){const{deck,list}=row;return `<button class="search-result-deck" data-deck="${deck.key}" data-list="${list.listId}"><span class="result-badge">${list.place}</span><span class="result-main"><b><i class="result-source limitless">${list.competitive===false?'繁中公開構築':list.region==='Japan'?'JAPAN':'LIMITLESS'}</i>${deck.name} · ${list.player}</b><small>STANDARD · ${list.variant||deck.name} · ${list.event}<br>${list.date} · ${list.players} PLAYERS</small></span><span class="result-arrow">→</span></button>`;}
        const item=row.item;return `<button class="search-result-deck external-result" data-source-index="${externalDeckSources.indexOf(item)}"><span class="result-badge">${item.source==='PokecaBook'?'JP':'WEB'}</span><span class="result-main"><b><i class="result-source ${item.source==='PokecaBook'?'pokeca':'pcio'}">${item.source.toUpperCase()}</i>${localizedSourceName(item)}</b><small>STANDARD · ${localizedMeta(item.meta)}<br>${item.badge} · ${uiLang==='en'?'IN-APP CONTENT':uiLang==='ja'?'サイト内コンテンツ':uiLang==='zh'?'站內內容':'站内内容'}</small></span><span class="result-arrow">→</span></button>`;
      }).join('');
      const empty=uiLang==='en'?'No matching Standard decklist. Try an archetype, player, card, X handle or Japanese deck name.':uiLang==='ja'?'一致するスタンダードのデッキリストがありません。デッキ名、選手名、カード名、Xアカウント、日本語名で検索してください。':uiLang==='zh'?'找不到相關 Standard 牌組。請嘗試牌組名、選手名、單卡名稱、X 選手名或日文牌組名。':'找不到相关 Standard 卡表。请尝试卡组名、选手名、单卡名称、X 选手名或日文卡组名。';
      const more=shown<total?`<button type="button" id="deckSearchMore" class="deck-search-more" aria-controls="deckSearchResults" style="display:block;width:100%;min-height:44px;padding:12px 16px;margin:12px 0;border:1px solid #3b5b73;border-radius:9px;background:#112236;color:#d9f4ec;font:inherit;cursor:pointer">${t.more} (+${Math.min(DECK_SEARCH_PAGE_SIZE,total-shown)})</button>`:'';
      $('#deckSearchResults').innerHTML=total?summary+rows+more:`<div class="result-empty" role="status">${empty}</div>`;
      $$('#deckSearchResults .search-result-deck[data-deck]').forEach(el=>el.addEventListener('click',()=>{openDeck(el.dataset.deck);showDeckList(el.dataset.deck,el.dataset.list)}));
      $$('#deckSearchResults [data-source-index]').forEach(el=>el.addEventListener('click',()=>openSourceDeck(Number(el.dataset.sourceIndex))));
      $$('#deckSearchResults [data-community-key]').forEach(el=>el.addEventListener('click',()=>openCommunityDeck(el.dataset.communityKey)));
      $$('#deckSearchResults [data-x-key]').forEach(el=>el.addEventListener('click',()=>openDeck(el.dataset.xKey)));
      const activeQuery=deckSearchQuery;$('#deckSearchMore')?.addEventListener('click',()=>{if(activeQuery!==deckSearchQuery)return;deckSearchLimit+=DECK_SEARCH_PAGE_SIZE;searchDecklists(query);($('#deckSearchMore')||$('#deckSearchResults [data-deck-search-summary]'))?.focus?.();});
    }
    const AUTO_KEY='metalab-auto-update';
    function readAutoUpdate(){try{return localStorage.getItem(AUTO_KEY)!=='off'}catch(error){return true}}
    let autoUpdateEnabled=readAutoUpdate(),autoVideoSyncTimer=null;
    let dexLang='en',dexPage=1,dexQuery='',dexCards=[],dexRequest=0,dexSyncTimer=null,dexAbort=null,dexTimer=null,dexComposing=false,dexLoading=false,dexSyncRequest=0;
    async function syncDexCatalog(force=false){
      if(!ptcgPageAllows('cards'))return;
      const status=$('#dexSyncStatus'),request=++dexSyncRequest,requestLanguage=dexLang,active=()=>request===dexSyncRequest&&requestLanguage===dexLang&&(typeof autoUpdateEnabled==='undefined'||autoUpdateEnabled);
      try{const response=await fetch(`https://api.tcgdex.net/v2/${requestLanguage}/sets`);if(!response.ok)throw new Error(`HTTP ${response.status}`);const sets=await response.json();if(!active())return;const fingerprint=sets.map(s=>s.id).join('|'),key=`metalab-dex-${requestLanguage}-sets`,previous=localStorage.getItem(key);localStorage.setItem(key,fingerprint);if(force||previous&&previous!==fingerprint){if(!dexQuery)await searchDex('',true)}if(!active())return;const stamp=new Intl.DateTimeFormat('zh-TW',{hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date());status.textContent=`LIVE AUTO-SYNC · ${sets.length} SETS · ${stamp}`}
      catch(error){if(active())status.textContent='LIVE AUTO-SYNC · RETRYING'}
    }
    function startDexAutoSync(){
      clearInterval(dexSyncTimer);dexSyncTimer=null;
      if(!ptcgPageAllows('cards'))return;
      if(!autoUpdateEnabled){$('#dexSyncStatus').textContent='AUTO UPDATE OFF';return}
      syncDexCatalog(false);
      dexSyncTimer=setInterval(()=>{if(!document.hidden)syncDexCatalog(true)},10*60*1000)
    }
    const atlasDex={edition:()=>dexLang,refresh:()=>scheduleDexSearch({target:$('#cardSearch')})};
    if(document.documentElement?.dataset?.pageView==='cards')document.addEventListener('metalab:atlas',e=>e.detail?.bindCatalog?.(atlasDex));
    async function searchDex(query='',reset=true){
      // Only one append request may own the next page; commit that page after success.
      if(!reset&&dexLoading)return;
      clearTimeout(dexTimer);dexTimer=null;dexAbort?.abort();const controller=new AbortController();dexAbort=controller;const request=++dexRequest,requestLanguage=dexLang,requestPage=reset?1:dexPage+1;dexQuery=query.trim();dexLoading=true;$('#loadMoreCards').disabled=true;
      if(reset){dexPage=0;dexCards=[];$('#cardGrid').innerHTML='<div class="dex-loading">LOADING PHYSICAL TCG CATALOG</div>';$('#loadMoreCards').classList.add('hidden')}
      const params=new URLSearchParams({'pagination:page':requestPage,'pagination:itemsPerPage':24});
      atlasDex.params?.(params,requestLanguage);
      const apiQuery=dexLang==='zh-tw'&&uiLang==='zh-cn'?toTraditional(dexQuery):dexQuery;
      if(apiQuery){if(/^\d+$/.test(apiQuery))params.set('localId',apiQuery);else if(/^[a-z0-9]+-[a-z0-9]+$/i.test(apiQuery))params.set('id',apiQuery);else params.set('name',apiQuery)}
      try{const response=await fetch(`https://api.tcgdex.net/v2/${requestLanguage}/cards?${params}`,{signal:controller.signal});if(!response.ok)throw new Error(`HTTP ${response.status}`);const raw=await response.json(),incoming=raw.filter(c=>c?.id&&c?.localId&&/^[a-z0-9][a-z0-9.-]*-[a-z0-9]+$/i.test(c.id)&&isPhysicalTcgdexImage(c.image));if(request!==dexRequest)return;const known=new Set(dexCards.map(c=>c.id));dexCards=[...dexCards,...incoming.filter(c=>!known.has(c.id))];dexPage=requestPage;renderDexCards();$('#resultCount').textContent=`${dexCards.length}${raw.length===24?'+':''} CARDS`;$('#loadMoreCards').classList.toggle('hidden',raw.length<24)}catch(error){if(error.name==='AbortError'||request!==dexRequest)return;if(reset){$('#cardGrid').innerHTML=`<div class="empty">CARD DATABASE UNAVAILABLE<br><small>${error.message} · ${pageText().retry}</small></div>`;$('#resultCount').textContent='OFFLINE';}else{$('#resultCount').textContent=`${dexCards.length} CARDS · ${pageText().retry}`;}}finally{if(request===dexRequest){dexLoading=false;$('#loadMoreCards').disabled=false;}}
    }
    function renderDexCards(){
      $('#cardGrid').innerHTML=dexCards.length?dexCards.map(c=>{const name=uiLang==='zh-cn'&&dexLang==='zh-tw'?toSimplified(c.name):c.name;return `<button class="card-item remote-card" data-remote-id="${c.id}"><span class="card-art"><img src="${c.image}/low.webp" data-card-id="${c.id}" alt="${name} physical Pokémon TCG card" loading="lazy"><i>IMAGE UNAVAILABLE</i></span><div class="card-type">${dexLang.toUpperCase()} · PHYSICAL TCG${uiLang==='zh-cn'&&dexLang==='zh-tw'?' · 简体名称显示':''}</div><h3>${name}</h3><div class="card-code">${c.id.toUpperCase()} · #${c.localId}</div></button>`}).join(''):`<div class="empty">NO CARDS FOUND<br><small>${pageText().noCards}</small></div>`;
      $$('.remote-card img').forEach(img=>{const card=dexCards.find(item=>item.id===img.dataset.cardId),lang=dexLang;if(card)bindCardImageRecovery(img,card,lang,{active:()=>dexLang===lang&&dexCards.includes(card)})});
      $$('.remote-card').forEach(el=>el.addEventListener('click',()=>openRemoteCard(el.dataset.remoteId)));
    }
    function displayRemoteCard(card,lang=dexLang,overDeck=false,art=null){
      ++cardLanguageRequest;++cardDetailRequest;
      const imageDetail=art?.detail||card,imageLang=art?.lang||lang;
      currentCard={remote:true,lang,id:card.id,name:card.name,detail:card,imageDetail,imageLang,overDeck,dexIds:card.dexId||[]};effectLang=lang==='zh-tw'?'zh':lang;
      const simplify=uiLang==='zh-cn'&&lang==='zh-tw',shown=value=>simplify?toSimplified(value):value;
      $('#modalImage').src=art?.url||cardDetailImage(imageDetail);$('#modalImage').alt=`${imageDetail.name||shown(card.name)} · ${imageLang.toUpperCase()} physical Pokémon TCG card`;const imageLabel=uiLang==='en'?'IMAGE':uiLang==='ja'?'画像':'卡圖',textLabel=uiLang==='en'?'TEXT':uiLang==='ja'?'本文':'原文';$('#modalCode').textContent=`${(imageDetail.code||imageDetail.id).toUpperCase()} · ${imageLabel} ${imageLang.toUpperCase()} · ${textLabel} ${lang.toUpperCase()} (${(card.code||card.id).toUpperCase()})`;$('#modalCode').dataset.imageLang=imageLang;$('#modalCode').dataset.textLang=lang;$('#modalName').textContent=shown(card.name);$('#modalSub').textContent=[shown(card.category),card.hp?`HP ${card.hp}`:'',shown(card.stage),shown(card.rarity),card.regulationMark?`REG ${card.regulationMark}`:''].filter(Boolean).join(' · ');
      const displayedCard=currentCard;bindCardImageRecovery($('#modalImage'),imageDetail,imageLang,{fullDetail:true,active:()=>currentCard===displayedCard&&$('#cardModal').classList.contains('open')});
      const parts=[];(card.abilities||[]).forEach(a=>parts.push(`【${a.name}】\n${a.effect||''}`));(card.attacks||[]).forEach(a=>parts.push(`【${a.name}】${a.damage?'  '+a.damage:''}\n${a.effect||'—'}`));if(card.effect)parts.push(`【EFFECT】\n${card.effect}`);$('#effectTitle').textContent=uiLang==='en'?(card.category==='Pokemon'?'ABILITIES & ATTACKS':'CARD EFFECT'):uiLang==='ja'?(card.category==='Pokemon'?'特性・ワザ':'カード効果'):card.category==='Pokemon'?'特性・招式':'卡牌效果';const emptyText=uiLang==='en'?'No effect text is available for this print.':uiLang==='ja'?'この収録版の効果テキストは未収録です。':uiLang==='zh'?'此版本暫無效果文字記錄。':'此版本暂无效果文字记录。';$('#effectText').textContent=shown(parts.join('\n\n')||emptyText);$$('.effect-langs button').forEach(b=>b.classList.toggle('active',b.dataset.lang===effectLang));$('#cardModal').classList.toggle('card-over-deck',overDeck);$('#cardModal').classList.add('open');document.body.style.overflow='hidden';
      setCardLanguageStatus();
      const originalImage=officialCatalogImageRecord(imageDetail,imageLang,true);if(originalImage){const link=document.createElement('a');link.id='cardOriginalImageLink';link.href=originalImage.image;link.target='_blank';link.rel='noopener';link.textContent=uiLang==='en'?'Original image · exact print ↗':uiLang==='ja'?'同収録版の元画像 ↗':'原始卡图 · 同一印刷 ↗';$('#effectText').append('\n\n',link)}
      if(/^https:\/\//.test(card.sourceUrl||'')){const link=document.createElement('a');link.href=card.sourceUrl;link.target='_blank';link.rel='noopener';link.textContent=uiLang==='en'?'Card source ↗':uiLang==='ja'?'カード原文 ↗':'卡片原文 ↗';$('#effectText').append('\n\n',link)}
    }
    const effectToDexLang=lang=>lang==='zh'?'zh-tw':lang;
    const uiToEffectLang=lang=>lang==='zh'||lang==='zh-cn'?'zh':lang;
    function cardLanguageMessage(kind){const messages={loading:{en:'Loading verified original card text…',ja:'確認済みカード原文を読み込み中…',zh:'正在讀取已核驗的卡片原文…','zh-cn':'正在读取已核验的卡片原文…'},missing:{en:'No verified original text in this language yet. The current card is retained.',ja:'この言語の同一カード原文は未確認です。現在のカードを表示しています。',zh:'暫無已核驗的同卡目標語言原文，保留目前內容。','zh-cn':'暂无已核验的同卡目标语言原文，保留当前内容。'},ready:{en:'Verified same-card text reference. The original card image is retained; image and text languages are labelled above.',ja:'同一効果カードの確認済み原文です。元の画像を保持し、画像・本文の言語を上に表示しています。',zh:'已核驗同卡效果原文；保留原卡圖，卡圖及原文語言已分別標明。','zh-cn':'已核验同卡效果原文；保留原卡图，卡图及原文语言已分别标明。'}};return messages[kind][uiLang]||messages[kind].en}
    function setCardLanguageStatus(kind=''){
      let status=$('#cardLanguageStatus');if(!status){status=document.createElement('p');status.id='cardLanguageStatus';status.className='card-language-status';status.setAttribute('role','status');status.style.cssText='margin:.6rem 0 0;font-size:.8rem;line-height:1.5;color:var(--muted,#a9bbc1)';$('#modalSub')?.after(status)}
      status.textContent=kind?cardLanguageMessage(kind):'';
    }
    function officialDeckImage(card){
      if(/^https:\/\/(www\.pokemon-card\.com\/assets\/images\/card_images\/large\/|asia\.pokemon-card\.com\/tw\/card-img\/)/.test(String(card.image||'')))return true;
      if(!/^ptcg-card-images\/JP-\d+\.jpg$/.test(card.image||''))return false;
      const print=window.PTCG_OFFICIAL_DETAILS?.cards?.find(row=>row.image===card.image);
      return !!cachedOfficialImage(print)&&(!card.officialCardId||print.id==='JP-'+card.officialCardId);
    }
    function cachedOfficialImage(card){
      return card?.physicalOfficial&&/^JP-\d+$/.test(card.id)&&card.image===`ptcg-card-images/${card.id}.jpg`?card.image:'';
    }
    function cardDetailImage(card){if(cachedOfficialImage(card))return card.image;return isPhysicalTcgdexImage(card?.image)?card.image+'/high.webp':card?.physicalOfficial&&/^https:\/\/(www\.pokemon-card\.com\/assets\/images\/card_images\/large\/|asia\.pokemon-card\.com\/tw\/card-img\/)/.test(card.image)?card.image:card?.verifiedReference&&/^https:\/\/limitlesstcg\.nyc3\.cdn\.digitaloceanspaces\.com\/tpci\//.test(card.image)?card.image:''}
    function sameJapaneseCatalogNumber(detail,print){
      if(!isPhysicalTcgdexImage(detail?.image)||print?.language!=='ja')return false;
      const api=String(detail.id||'').match(/^([A-Z0-9.-]+)-(\d+)$/i),known=String(print.code||print.sourceCode||'').match(/^([A-Z0-9.-]+)-(\d+)$/i),number=value=>String(value).replace(/^0+/,'');
      if(!api||!known||api[1].toUpperCase()!==known[1].toUpperCase()||number(api[2])!==number(known[2])||number(detail.localId)!==number(api[2]))return false;
      if(detail.set?.id&&String(detail.set.id).toUpperCase()!==api[1].toUpperCase())return false;
      const image=String(detail.image).match(/^https:\/\/assets\.tcgdex\.net\/ja\/[^/]+\/([^/]+)\/(\d+)$/);
      if(!image||image[1].toUpperCase()!==api[1].toUpperCase()||number(image[2])!==number(api[2]))return false;
      const name=value=>String(value||'').normalize('NFKC').replace(/\s+/g,'').replace(/\(ACESPEC\)/gi,'');
      return name(detail.name)===name(print.name);
    }
    function sameEnglishCatalogPrint(detail,print){
      if(print?.language!=='en'||!print.verifiedReference||!detail.set?.id||detail.name!==print.name||detail.category!==print.category||detail.set.name!==print.set?.name)return false;
      const number=String(print.code||'').match(/-(\d+)$/)?.[1];
      return !!number&&/^\d+$/.test(detail.localId)&&Number(number)===Number(detail.localId)
        &&detail.id===detail.set.id+'-'+detail.localId&&isPhysicalTcgdexImage(detail.image)
        &&detail.image.startsWith('https://assets.tcgdex.net/en/')&&detail.image.endsWith('/'+detail.set.id+'/'+detail.localId);
    }
    function sameVerifiedCatalogPrint(detail,print,lang){
      if(lang!=='ja'||!detail.set?.id||!sameJapaneseCatalogNumber(detail,print)||detail.category!==print.category)return false;
      if(detail.category==='Pokemon'){const hp=Number(print.hp||String(print.effect||'').match(/HP\s*(\d+)/)?.[1]);if(!hp||Number(detail.hp)!==hp)return false}
      return true;
    }
    function officialCatalogImageRecord(card,lang,fullDetail=false){
      const rows=window.PTCG_OFFICIAL_DETAILS?.cards||[];
      if(card?.physicalOfficial)return rows.find(print=>print.id===card.id&&print.code===card.code&&print.image===card.image&&print.language===lang)||null;
      if(lang!=='ja')return null;
      return rows.find(print=>print.physicalOfficial&&/^https:\/\/www\.pokemon-card\.com\/assets\/images\/card_images\/large\//.test(print.image||'')&&(fullDetail?sameVerifiedCatalogPrint(card,print,lang):sameJapaneseCatalogNumber(card,print)))||null;
    }
    function bindCardImageRecovery(img,card,lang,{fullDetail=false,active=()=>true}={}){
      if(!img)return;const binding={},original=officialCatalogImageRecord(card,lang,fullDetail),attempts=[img.src];
      if(/\/low\.webp$/.test(img.src))attempts.push(img.src.replace(/\/low\.webp$/,'/high.webp'));
      if(original?.image){
        for(const path of [original.image,original.sourceImageUrl].filter(Boolean)){
          const url=new URL(path,document.baseURI).href;
          if(!attempts.includes(url))attempts.push(url);
        }
      }
      let index=0;img._metalabImageBinding=binding;delete img.dataset.retry;img.dataset.imageSource=img.src===original?.image?'official-exact':'original';img.dataset.imageState='loading';
      const current=()=>img._metalabImageBinding===binding&&img.isConnected!==false&&active()&&img.src===attempts[index],art=()=>img.closest?.('.card-art');
      img.onload=()=>{if(!current())return;img.dataset.imageState='ready';art()?.classList.remove('image-missing');if(img.style)img.style.opacity=''};
      img.onerror=()=>{if(!current())return;if(index+1<attempts.length){index++;const next=attempts[index];img.dataset.retry=next===original?.image?'official-exact':'high';img.dataset.imageSource=next===original?.image?'official-exact':'original';img.src=next;return}img.dataset.imageState='unavailable';art()?.classList.add('image-missing');if(img.style)img.style.opacity='.25'};
    }
    function verifiedCardLanguageRecord(source){
      const lang=source?.remote?source.lang:'en',detail=source?.detail||source;if(!detail)return null;
      const records=(window.PTCG_LANGUAGE_LINKS?.records||[]).filter(record=>record.verified===true&&record.sources?.length>=2);
      const direct=records.find(record=>(
        (record.prints?.[lang]||[]).some(print=>print.id===detail.id||print.image===detail.image||(lang==='en'&&sameEnglishCatalogPrint(detail,print))||sameVerifiedCatalogPrint(detail,print,lang))||
        (record.imageAliases?.[lang]||[]).includes(detail.image)
      ));
      if(direct)return direct;
      // Official reprints can use different artwork and collector numbers for the same card.
      const original=detail.physicalOfficial?detail:officialCatalogImageRecord(detail,lang,true);
      if(!original?.physicalOfficial||!original.effect||!original.name||!original.category)return null;
      const text=value=>String(value||'').normalize('NFC').replace(/\s+/gu,' ').trim();
      const identical=records.filter(record=>(record.prints?.[lang]||[]).some(print=>
        print.physicalOfficial&&print.name===original.name&&print.category===original.category&&text(print.effect)===text(original.effect)));
      return identical.length===1?identical[0]:null;
    }
    function hasCardEffectText(card){const attacks=card?.attacks||[],abilities=card?.abilities||[];return !!(String(card?.effect||'').trim()||(attacks.length+abilities.length>0&&attacks.every(a=>a.name&&(a.effect||a.damage!==undefined))&&abilities.every(a=>a.name&&a.effect)))}
    function verifiedCardLanguagePrint(source,target){if(source.imageLang===target&&typeof source.imageDetail?.name==='string'&&hasCardEffectText(source.imageDetail))return source.imageDetail;const record=verifiedCardLanguageRecord(source);return (source.imageLang===target&&(record?.prints?.[target]||[]).find(card=>card.id===source.imageDetail?.id))||record?.prints?.[target]?.[0]||null}
    async function switchRemoteCardLanguage(targetLang){
      const target=effectToDexLang(targetLang),source=currentCard,request=++cardLanguageRequest;if(!source?.remote)return;
      const active=()=>request===cardLanguageRequest&&currentCard===source&&$('#cardModal').classList.contains('open');
      if(source.lang===target){setCardLanguageStatus();return}
      setCardLanguageStatus('loading');
      try{const print=verifiedCardLanguagePrint(source,target);if(!print||!hasCardEffectText(print))throw Error('NO VERIFIED LANGUAGE TEXT');const art={detail:source.imageDetail||source.detail,lang:source.imageLang||source.lang,url:$('#modalImage').src};await Promise.resolve();if(!active())return;displayRemoteCard(print,target,source.overDeck,art);setCardLanguageStatus('ready')}
      catch(error){if(active()){setCardLanguageStatus('missing');toast(cardLanguageMessage('missing'))}}
    }
    async function openRemoteCard(id){
      const request=++cardDetailRequest,lang=dexLang;++cardLanguageRequest;
      toast('正在读取卡牌效果…');try{const response=await fetch(`https://api.tcgdex.net/v2/${lang}/cards/${encodeURIComponent(id)}`);if(!response.ok)throw new Error(`HTTP ${response.status}`);const detail=await response.json();if(request!==cardDetailRequest)return;if(detail.id!==id||!cardDetailImage(detail))throw Error('CARD IDENTITY MISMATCH');displayRemoteCard(detail,lang,false);if(uiLang==='en'&&lang!=='en')await switchRemoteCardLanguage('en');else setCardLanguageStatus()}catch(error){if(request===cardDetailRequest)toast(`无法读取卡牌：${error.message}`)}
    }
    const deckCardSetCache=new Map();
    function verifiedTaiwanDeckPrint(name,code,sourceImage=''){
      const parts=String(code||'').trim().match(/^([A-Z0-9.-]+)[ -]+([A-Z0-9]+)(?:\/([A-Z0-9.-]+))?$/i);if(!parts)return null;
      const token=value=>/^\d+$/.test(String(value))?String(Number(value)):String(value||'').toUpperCase(),label=value=>String(value||'').normalize('NFKC').replace(/\s/g,'').toLowerCase();
      const card=Object.values(window.PTCG_TW_PUBLIC?.cardsByCode||{}).find(value=>{const set=typeof value.set==='object'?value.set.name:value.set,no=String(value.no||'').split('/');return label(value.name)===label(name)&&token(set)===token(parts[1])&&token(no[0])===token(parts[2])&&(!parts[3]||token(no[1])===token(parts[3]))&&(!sourceImage||value.image===sourceImage)&&/^https:\/\/asia\.pokemon-card\.com\/tw\/card-img\/tw\d+\.png$/.test(String(value.image||''))&&value.sourceUrl===`https://asia.pokemon-card.com/tw/card-search/detail/${value.officialId}/`&&String(value.effect||'').trim()});
      return card?{...card,code:`${parts[1].toUpperCase()}-${String(card.no).split('/')[0]}`,sourceCode:`${parts[1].toUpperCase()}-${card.no}`,physicalOfficial:true,language:'zh-tw'}:null;
    }
    function deckListKind(list){return !list?'STANDARD DECKLIST':list.competitive===false||list.evidenceType==='public-build'?'STANDARD PUBLIC BUILD':'STANDARD TOURNAMENT DECKLIST'}
    async function openDeckCardEffect(name,code='',sourceImage=''){
      const request=++cardDetailRequest;++cardLanguageRequest;
      const taiwan=verifiedTaiwanDeckPrint(name,code,sourceImage);
      if(taiwan){displayRemoteCard(taiwan,'zh-tw',true);if(uiLang==='en'&&currentCard.lang!=='en')await switchRemoteCardLanguage('en');return}
      const normalize=v=>String(v||'').normalize('NFKC').replace(/\s/g,'').replace(/\(ACESPEC\)/gi,''),rows=window.PTCG_OFFICIAL_DETAILS?.cards||[],matches=rows.filter(c=>normalize(c.name)===normalize(name)),hasCode=code&&code!=='-',official=(sourceImage&&rows.find(c=>c.image===sourceImage))||(hasCode&&matches.find(c=>normalize(c.code)===normalize(code)||normalize(c.sourceCode)===normalize(code)));
      if(official){displayRemoteCard(official,official.language||'ja',true);if(uiLang==='en'&&currentCard.lang!=='en')await switchRemoteCardLanguage('en');return}
      const known=(window.PTCG_LANGUAGE_LINKS?.records||[]).filter(record=>record.verified).flatMap(record=>Object.entries(record.prints||{}).flatMap(([lang,prints])=>prints.map(card=>({card,lang,record})))) .find(({card,lang,record})=>sourceImage&&(card.image===sourceImage||(record.imageAliases?.[lang]||[]).includes(sourceImage)));
      if(known){const art={detail:{id:'DECK-'+known.lang+'-'+code,code:code||known.card.code,name,image:sourceImage},lang:known.lang,url:sourceImage};displayRemoteCard(known.card,known.lang,true,art);if(uiLang==='en'&&currentCard.lang!=='en')await switchRemoteCardLanguage('en');return}
      const lang=sourceImage.includes('asia.pokemon-card.com/tw/')?'zh-tw':/[\u3040-\u30ff\u3400-\u9fff]/.test(name)?'ja':'en',normalizedCode=String(code).replace(/\s+/g,'-'),setCode=normalizedCode.split('-')[0].toLowerCase(),number=(normalizedCode.match(/(?:^|[- ])0*(\d+)(?:\/\d+)?$/)||[])[1]||'';
      toast(`正在读取 ${name} 的卡片效果…`);
      try{
        if(!setCode||!number)throw Error('EXACT PRINT NOT VERIFIED');
        const params=new URLSearchParams({name,'pagination:page':1,'pagination:itemsPerPage':100}),response=await fetch(`https://api.tcgdex.net/v2/${lang}/cards?${params}`);if(!response.ok)throw Error(`HTTP ${response.status}`);
        const candidates=(await response.json()).filter(card=>card?.id&&isPhysicalTcgdexImage(card.image)&&normalize(card.name).toLowerCase()===normalize(name).toLowerCase()&&String(card.localId).replace(/^0+/,'')===number);
        let picked=null;
        for(const candidate of candidates.slice(0,8)){
          if(request!==cardDetailRequest)return;
          const setId=candidate.id.slice(0,candidate.id.lastIndexOf('-')),key=lang+':'+setId;
          if(!deckCardSetCache.has(key)){const result=await fetch(`https://api.tcgdex.net/v2/${lang}/sets/${encodeURIComponent(setId)}`);if(!result.ok)continue;deckCardSetCache.set(key,await result.json())}
          const set=deckCardSetCache.get(key);if(set?.id!==setId||![set.id,set.tcgOnline,set.abbreviation?.official].some(value=>value&&normalizeCardPrintSet(value)===normalizeCardPrintSet(setCode)))continue;
          picked=candidate;break;
        }
        if(!picked)throw Error('EXACT PRINT NOT VERIFIED');
        const responseDetail=await fetch(`https://api.tcgdex.net/v2/${lang}/cards/${encodeURIComponent(picked.id)}`);if(!responseDetail.ok)throw Error(`HTTP ${responseDetail.status}`);const detail=await responseDetail.json();if(request!==cardDetailRequest)return;if(detail.id!==picked.id||!cardDetailImage(detail))throw Error('CARD IDENTITY MISMATCH');displayRemoteCard(detail,lang,true);if(uiLang==='en'&&lang!=='en')await switchRemoteCardLanguage('en');
      }catch(error){if(request===cardDetailRequest)toast(`暂时无法读取 ${name} 的准确版本：${error.message}`)}
    }
    function setDexLanguage(lang){if(!ptcgPageAllows('cards'))return;if(dexLang!==lang){clearTimeout(dexTimer);dexTimer=null;dexComposing=false;dexAbort?.abort();++dexRequest;}const sameLanguage=dexLang===lang;dexLang=lang;$$('#dexLangs button').forEach(b=>b.classList.toggle('active',b.dataset.lang===lang));const hints={en:'Search English card name or number…',ja:'日本語のカード名・番号を検索…','zh-tw':uiLang==='zh-cn'?'输入简体中文卡名或编号…':'輸入繁體中文卡名或編號…'};$('#cardSearch').placeholder=hints[lang];if(sameLanguage&&(dexCards.length||$('#cardGrid .dex-loading'))){if(dexCards.length)renderDexCards();return}$('#cardSearch').value='';searchDex('',true);startDexAutoSync()}
    function openCard(id){++cardLanguageRequest;++cardDetailRequest;currentCard=cards.find(c=>c.id===id);if(!currentCard)return;effectLang='en';$('#modalImage').src=currentCard.image;$('#modalImage').alt=`${currentCard.name.en} physical Pokémon TCG card`;$('#modalCode').textContent=`${currentCard.id.toUpperCase()} · EN · PHYSICAL TCG`;$('#modalSub').textContent=uiLang==='zh-cn'?toSimplified(currentCard.meta):currentCard.meta;updateEffect();setCardLanguageStatus();$('#cardModal').classList.add('open');document.body.style.overflow='hidden';updateLocalCardLanguageImage(uiToEffectLang(uiLang))}
    function updateEffect(){const e=currentCard.effect[effectLang]||currentCard.effect.en,simplify=uiLang==='zh-cn'&&effectLang==='zh',name=currentCard.name[effectLang]||currentCard.name.en;$('#modalName').textContent=simplify?toSimplified(name):name;$('#effectTitle').textContent=simplify?toSimplified(e.title):e.title;$('#effectText').textContent=simplify?toSimplified(e.text):e.text;$$('.effect-langs button').forEach(b=>b.classList.toggle('active',b.dataset.lang===effectLang))}
    async function updateLocalCardLanguageImage(targetLang=effectLang){
      const card=currentCard,target=effectToDexLang(targetLang),request=++cardLanguageRequest;if(!card||card.remote)return;const active=()=>request===cardLanguageRequest&&currentCard===card&&$('#cardModal').classList.contains('open');
      if(target==='en'){effectLang='en';updateEffect();setCardLanguageStatus();return}
      setCardLanguageStatus('loading');
      try{const print=verifiedCardLanguagePrint(card,target);if(!print||!hasCardEffectText(print))throw Error('NO VERIFIED LANGUAGE TEXT');const art={detail:card,lang:'en',url:$('#modalImage').src};await Promise.resolve();if(!active())return;displayRemoteCard(print,target,false,art);setCardLanguageStatus('ready')}
      catch(error){if(active()){setCardLanguageStatus('missing');toast(cardLanguageMessage('missing'))}}
    }
    function closeModal(){++cardLanguageRequest;++cardDetailRequest;$('#cardModal').classList.remove('open','card-over-deck');document.body.style.overflow=$('#deckModal').classList.contains('open')||$('#sourceModal').classList.contains('open')?'hidden':''}
    let deckViewMode='name',currentDeckView=null;
    function physicalCardImage(card){const set=String(card.set||'').toUpperCase(),raw=String(card.no||'').toUpperCase(),no=/^\d+$/.test(raw)?raw.padStart(3,'0'):raw;return `https://limitlesstcg.nyc3.cdn.digitaloceanspaces.com/tpci/${set}/${set}_${no}_R_EN_SM.png`}
    function renderDeckComposition(list,target='deckComposition'){
      const entries=(list?.categories||[]).flatMap(group=>(group.cards||[]).map(card=>({...card,deckCategory:card.category||group.name,code:card.code||`${card.set||''}-${card.no||''}`})));
      window.PTCGComposition?.render(entries,target);
    }
    function renderDeckListCards(){
      if(!currentDeckView)return;const {list}=currentDeckView;
      const kind=$('.deck-modal-kicker');if(kind)kind.textContent=deckListKind(list)+' · 60 CARDS';
      $$('#deckViewToggle button').forEach(b=>b.classList.toggle('active',b.dataset.view===deckViewMode));
      if(deckViewMode==='image'){
        const cards=list.categories.flatMap(cat=>cat.cards.map(card=>({...card,category:cat.name})));
        $('#deckCategories').innerHTML=`<div class="deck-image-grid">${cards.map(card=>{const official=officialDeckImage(card),src=official?card.image:physicalCardImage(card),code=`${card.set||''}-${String(card.no||'').split('/')[0]}`;return `<div class="deck-image-card"><button type="button" class="deck-effect-trigger" data-effect-name="${encodeURIComponent(card.name)}" data-effect-code="${encodeURIComponent(code)}" aria-label="查看 ${card.name} 卡片效果"><img src="${src}" class="${official?'official-card-image':''}" alt="${card.name} physical Pokémon TCG card" loading="lazy"></button><b>${card.qty}</b><span>${card.name}</span><small>${card.set||''} ${card.no||''} · ${card.category}</small></div>`}).join('')}</div>`;
        $$('#deckCategories img').forEach(img=>img.addEventListener('error',()=>{img.style.opacity='.12'}));
        bindDeckEffectTriggers('#deckCategories');
      }else $('#deckCategories').innerHTML=list.categories.map(cat=>`<section class="deck-category"><div class="category-head"><span>${cat.name.toUpperCase()}</span><b>${cat.count}</b></div>${cat.cards.map(card=>`<div class="deck-line"><span class="card-qty">${card.qty}</span><span>${card.name}</span><span class="card-set">${card.set} ${card.no}</span></div>`).join('')}</section>`).join('');
    }
    function bindDeckEffectTriggers(scope){document.querySelectorAll(`${scope} .deck-effect-trigger`).forEach(button=>button.addEventListener('click',event=>{event.stopPropagation();openDeckCardEffect(decodeURIComponent(button.dataset.effectName),decodeURIComponent(button.dataset.effectCode||''),decodeURIComponent(button.dataset.effectImage||'')||button.querySelector('img')?.getAttribute('src')||'')}))}
    function localizedGuideData(data,key,name){
      if(uiLang==='zh-cn')return data;if(uiLang==='zh')return {...data,focus:toTraditional(data.focus),setup:toTraditional(data.setup),plan:toTraditional(data.plan),caution:toTraditional(data.caution)};
      const profile=mainMatchupLocales[uiLang]?.[key],deckName=name||decklists.find(deck=>deck.key===key)?.name||'This deck';
      if(uiLang==='ja')return {focus:profile?.summary||`${deckName}の実際の60枚を確認し、主力とサブプランを対戦前に決めます。`,setup:'最初にドロー・エネルギーのエンジンと、次のターンに攻撃できるポケモンを準備します。ベンチは必要な分だけ展開します。',plan:'サイドプランを先に決め、2匹目の攻撃手、いれかえ、回収札を残しながら相手のエンジンを狙います。',caution:'デッキ名だけで判断せず、選択した大会リストの枚数と採用カードを確認してください。',sources:data.sources};
      return {focus:profile?.summary||`${deckName} must follow the exact 60-card list: identify the primary attacker, engine and backup route before the game.`,setup:'Establish the draw or Energy engine and prepare an attacker for the next turn. Bench only pieces that affect the next two turns.',plan:'Choose a Prize map first. Preserve a second attacker, switching cards and recovery while targeting the opponent’s engine.',caution:'Do not rely on the archetype name alone. Confirm the selected event list and its exact card counts.',sources:data.sources};
    }
    function guideMarkup(data,title,key='',name=''){
      if(!data)return'';const t=pageText(),shown=localizedGuideData(data,key,name),heading=title||t.guideTitle,sourceLabel=uiLang==='en'?'STRATEGY & CARD-TEXT REFERENCES':uiLang==='ja'?'戦略・カード効果の参照元':uiLang==='zh'?'策略參考與卡面效果核對':'策略参考与卡面效果核对';return `<div class="guide-head"><div><span>HOW TO PILOT · CLEAR WIN ROUTE</span><h3>${heading}</h3></div><small>${t.guideRead}</small></div><div class="guide-win"><span>${t.guideWin}</span><strong>${shown.focus}</strong></div><div class="guide-timeline"><article><i>01</i><div><b>${t.turn1}</b><p>${shown.setup}</p></div></article><article><i>02</i><div><b>${t.turn2}</b><p>${shown.plan}</p></div></article><article><i>03</i><div><b>${t.mistake}</b><p>${shown.caution}</p></div></article></div><div class="guide-sources">${sourceLabel} · ${shown.sources}</div>`
    }
    function renderDeckGuide(key){const el=$('#deckGuide'),data=deckGuides[key],name=decklists.find(deck=>deck.key===key)?.name||currentDeckView?.deck?.name||key;el.classList.toggle('hidden',!data);el.innerHTML=data?guideMarkup(data,'',key,name):''}
    function fallbackSourceGuide(item){const recipe=standardSourceRecipes(item)[0],core=(recipe?.cards||[]).slice(0,4).map(card=>card.name);return guide(`此类型以 ${core.length?core.join('、'):item.name} 为主要展开组件；攻略会随所选 60 张版本同步参考。`,`先确认起手的基础宝可梦、检索卡与主要能量来源，再决定本局主攻路线；不要一次铺满备战区。`,`按当前卡表的数量配置保存第二只攻击手、换位与回收资源，并根据对手奖赏数调整出牌顺序。`,`同类型的不同赛事版本可能采用不同副轴。进入卡表后应以该选手的实际 60 张配置为准。`,`${item.source} · imported Standard decklists · card text verification`)}
    function renderSourceGuide(item){const el=$('#sourceGuide'),data=sourceGuides[item?.name]||fallbackSourceGuide(item),name=localizedSourceName(item),title=uiLang==='en'?`${name} · Deck Guide`:uiLang==='ja'?`${name} · デッキガイド`:uiLang==='zh'?`${name} · 牌組攻略`:`${name} · 卡组攻略`;el.classList.toggle('hidden',!data);el.innerHTML=data?guideMarkup(data,title,sourceVideoKeys[item?.name]||'',name):''}
    function fallbackMatchupProfile(item){return matchupProfile(`${item.name} 的不同赛事版本可能使用不同副轴；以下先用通用比赛检查表判断局势。`,[
      matchupEdge('慢速双奖赏卡组','偏优势','若能先完成核心引擎，通常可以针对投入大量资源的主攻手取得高价值奖赏。','按所选 60 张卡表确认一次击倒线，并准备第二攻击手。','不要在未确认对方解答牌前一次投入全部资源。'),
      matchupEdge('同速度卡组','均势','双方展开速度接近，先后攻、起手与关键卡数量会明显影响比赛。','优先破坏对方抽牌或能量引擎，再按奖赏路线出牌。','不要只看牌型名称，必须核对实际 60 张版本。'),
      matchupEdge('高速单奖赏卡组','偏劣势','对手用较少资源连续攻击时，你的高成本组件可能来不及回收价值。','简化展开、减少无用备战目标，并优先处理对方引擎。','避免用双奖赏主攻手只换到一张奖赏。')])}
    function matchupTone(rating){return rating==='favored'||rating==='even'||rating==='unfavored'?rating:String(rating).includes('优势')?'favored':String(rating).includes('劣势')?'unfavored':'even'}
    function genericLocalizedProfile(deckName,lang){if(lang==='en')return {summary:`${deckName} can vary by event list. Use this baseline checklist, then confirm the exact 60 cards.`,edges:[{name:'Slow two-Prize deck',tone:'favored',why:'A completed engine can usually target an attacker with a large resource investment.',plan:'Confirm the one-hit knockout line and prepare a second attacker.',risk:'Do not commit every resource before checking the opponent’s answers.'},{name:'Similar-speed deck',tone:'even',why:'Both decks develop at a similar pace, so turn order and key card counts matter more.',plan:'Attack the opposing draw or Energy engine before following your Prize map.',risk:'Check the actual list instead of relying only on the archetype name.'},{name:'Fast single-Prize deck',tone:'unfavored',why:'Low-resource repeat attacks can score before expensive pieces recover their value.',plan:'Simplify setup, keep the Bench lean and target the opponent’s engine.',risk:'Avoid trading a two-Prize attacker for only one Prize.'}]};if(lang==='ja')return {summary:`${deckName}は大会ごとに構築が変わります。実際の60枚を確認しながら、この基本チェックを使ってください。`,edges:[{name:'遅い2枚サイドデッキ',tone:'favored',why:'先にエンジンが完成すれば、資源を多く使った主力を狙えます。',plan:'一撃ラインを確認し、2匹目の攻撃手も準備します。',risk:'相手の回答を確認せず全資源を投入しないでください。'},{name:'同じ速度のデッキ',tone:'even',why:'展開速度が近く、先攻・後攻とキーカード枚数の影響が大きい対面です。',plan:'相手のドローかエネルギーエンジンを先に崩します。',risk:'デッキ名だけでなく実際の60枚を確認します。'},{name:'速い1枚サイドデッキ',tone:'unfavored',why:'低コストの連続攻撃で、高コストパーツの回収前にサイドを進められます。',plan:'展開を絞り、ベンチを減らして相手のエンジンを狙います。',risk:'2枚サイドで1枚しか取れない交換を避けます。'}]};return fallbackMatchupProfile({name:deckName,source:'Standard'})}
    function localizedMatchupProfile(key,deckName){
      const lang=uiLang==='zh-cn'?'zh-cn':uiLang,ui=matchupUi[lang]||matchupUi.zh,base=matchupProfiles[key]||fallbackMatchupProfile({name:deckName,source:'Standard'});
      if(lang==='zh-cn')return {...base,edges:base.edges.map(edge=>({...edge,tone:matchupTone(edge.rating),rating:ui.ratings[matchupTone(edge.rating)]}))};
      if(lang==='zh')return {summary:toTraditional(base.summary),edges:base.edges.map(edge=>{const tone=matchupTone(edge.rating);return {name:toTraditional(edge.name),tone,rating:ui.ratings[tone],why:toTraditional(edge.why),plan:toTraditional(edge.plan),risk:toTraditional(edge.risk)}})};
      const localized=mainMatchupLocales[lang]?.[key]||genericLocalizedProfile(deckName,lang);
      return {summary:localized.summary,edges:localized.edges.map((edge,index)=>{const tone=edge.tone||matchupTone(base.edges[index]?.rating);return {...edge,tone,rating:ui.ratings[tone]}})}
    }
    function matchupDetail(edge,ui){return `<div class="matchup-grade ${edge.tone}"><span>${ui.tendency}</span><strong>${edge.rating}</strong><small>VS ${edge.name}</small></div><div class="matchup-copy"><div><span>${ui.why}</span><p>${edge.why}</p></div><div><span>${ui.plan}</span><p>${edge.plan}</p></div><div><span>${ui.risk}</span><p>${edge.risk}</p></div></div>`}
    function renderMatchupPanel(el,key,deckName,contextOverride={}){if(el){el.dataset.matchupContext=JSON.stringify(contextOverride);const selected=el.id==='deckMatchup'?currentDeckView?.list:null;el.dataset.profileKey=key||'';el.dataset.deckName=deckName||'';el.classList.remove('hidden');el.innerHTML=window.MetaLabMatchups?.render?.('ptcg',{key,archetype:deckName,name:deckName,variant:selected?.variant||'',format:selected?.format||'Standard',region:selected?.region||'International',date:selected?.date||'',cards:selected?.categories?.flatMap(g=>g.cards)||[],...contextOverride})||'<p>正在核对当前版本对局样本；旧优劣判断已撤下。</p>';return}
      if(!el){return}const ui=matchupUi[uiLang]||matchupUi.zh,profile=localizedMatchupProfile(key,deckName);el.dataset.profileKey=key||'';el.dataset.deckName=deckName||'';el.classList.remove('hidden');el.innerHTML=`<div class="matchup-head"><div><span>${ui.eyebrow}</span><h3>${deckName} · ${ui.title}</h3></div><small>${ui.caveat}</small></div><p class="matchup-summary">${profile.summary}</p><div class="matchup-tabs">${profile.edges.map((edge,index)=>`<button data-matchup-index="${index}"><i class="${edge.tone}"></i>${edge.name}<small>${edge.rating}</small></button>`).join('')}</div><div class="matchup-detail"></div>`;const buttons=[...el.querySelectorAll('[data-matchup-index]')],detail=el.querySelector('.matchup-detail'),select=index=>{buttons.forEach((button,i)=>button.classList.toggle('active',i===index));detail.innerHTML=matchupDetail(profile.edges[index],ui)};buttons.forEach((button,index)=>button.addEventListener('click',()=>select(index)));select(0)
    }
    function renderDeckMatchups(key,deckName){renderMatchupPanel($('#deckMatchup'),key,deckName||decklists.find(deck=>deck.key===key)?.name||currentDeckView?.deck?.name||key)}
    function renderSourceMatchups(item){renderMatchupPanel($('#sourceMatchup'),sourceVideoKeys[item?.name]||'',localizedSourceName(item),{region:item?.source==='PokecaBook'?'Japan':item?.region||'International',format:item?.format||'Standard'})}
    function refreshMatchupLanguage(){const ui=matchupUi[uiLang]||matchupUi.zh,head=$('#arenaLab .arena-head');if(head){head.querySelector('h3').textContent=ui.title;head.querySelector('p').innerHTML=`${ui.intro}<br>${ui.intro2}`}[$('#arenaMatchup'),$('#deckMatchup'),$('#sourceMatchup')].forEach(el=>{if(el&&!el.classList.contains('hidden')&&el.dataset.deckName)renderMatchupPanel(el,el.dataset.profileKey,el.dataset.deckName,JSON.parse(el.dataset.matchupContext||'{}'))})}
    function renderArenaLab(){const keys=['dragapult','basic','slowking','zoroark','alakazam','festival'],tabs=$('#arenaDeckTabs'),panel=$('#arenaMatchup');if(!tabs||!panel)return;tabs.innerHTML=keys.map(key=>{const deck=decklists.find(item=>item.key===key);return `<button data-arena-key="${key}"><img src="${deck.image}" alt="${deck.name} physical TCG card"><span><b>${deck.name}</b><small>${deck.share} META</small></span></button>`}).join('');const select=key=>{const deck=decklists.find(item=>item.key===key);$$('#arenaDeckTabs [data-arena-key]').forEach(button=>button.classList.toggle('active',button.dataset.arenaKey===key));renderMatchupPanel(panel,key,deck.name)};$$('#arenaDeckTabs [data-arena-key]').forEach(button=>button.addEventListener('click',()=>select(button.dataset.arenaKey)));select(keys[0]);refreshMatchupLanguage()}
    function mergedDeckVideos(key){const seen=new Set();return [...(deckVideos[key]||[]),...(autoVerifiedVideos[key]||[])].filter(video=>/^[\w-]{11}$/.test(video.id)&&!/pocket|ptcgp/i.test(`${video.title} ${video.label}`)&&!seen.has(video.id)&&seen.add(video.id))}
    function videoMarkup(videos,title='',deckName='Pokémon TCG',related=''){
      const valid=videos.filter(video=>/^[\w-]{11}$/.test(video.id)&&!/pocket|ptcgp/i.test(`${video.title} ${video.label}`));if(!valid.length&&!related)return'';const automatic=valid.filter(video=>video.auto).length;
      const heading=title||pageText().videoTitle;return `<div class="video-head"><h3>${heading}</h3><span>${valid.length+(related.match(/data-video-id=/g)||[]).length} · PHYSICAL PTCG</span></div><div class="video-grid">${valid.map(video=>{const videoTitle=cleanVideoTitle(video,deckName);return `<article class="video-card${video.auto?' auto-video':''}"><div class="video-frame"><iframe sandbox="allow-scripts allow-same-origin allow-presentation" loading="lazy" src="https://www.youtube-nocookie.com/embed/${video.id}${video.start?`?start=${video.start}`:''}" title="${videoTitle}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div><div class="video-meta"><b>${videoTitle}</b><span>${video.label}</span></div></article>`}).join('')}${related}</div>`
    }
    function renderMatchVideos(key){const el=$('#matchVideos'),name=currentDeckView?.deck?.name||decklists.find(deck=>deck.key===key)?.name||key,html=videoMarkup(mergedDeckVideos(key),'',name,window.MetaLabMedia?.cards?.('ptcg',{key,name,archetype:name,cards:(currentDeckView?.list?.categories||[]).flatMap(g=>g.cards.flatMap(c=>[c.name,c.set+'-'+String(c.no||'').split('/')[0]])),format:currentDeckView?.list?.format||'Standard',region:currentDeckView?.list?.region||'International',date:currentDeckView?.list?.date||''})||'');el.dataset.videoKey=key;el.classList.toggle('hidden',!html);el.innerHTML=html}
    function renderSourceVideos(name){const el=$('#sourceVideos'),key=sourceVideoKeys[name],shownName=uiLang==='en'?(externalDeckSources.find(item=>item.name===name)?.aliases||name):name,title=uiLang==='en'?`${shownName} · Guides & Match Videos`:uiLang==='ja'?`${shownName} · 解説・対戦動画`:uiLang==='zh'?`${shownName} · 攻略與實戰影片`:`${shownName} · 攻略与实战视频`,html=videoMarkup(mergedDeckVideos(key),title,shownName,window.MetaLabMedia?.cards?.('ptcg',{key,name:shownName,archetype:shownName,cards:standardSourceRecipes(externalDeckSources.find(i=>i.name===name)||{})[currentSourceRecipeIndex]?.cards||[],format:'Standard',region:'International'})||'');el.dataset.videoKey=key||'';el.dataset.videoName=name;el.classList.toggle('hidden',!html);el.innerHTML=html}
    function refreshVisibleAutoVideos(){if($('#deckModal').classList.contains('open')&&!$('#matchVideos').classList.contains('hidden'))renderMatchVideos($('#matchVideos').dataset.videoKey);if($('#sourceModal').classList.contains('open')&&!$('#sourceVideos').classList.contains('hidden'))renderSourceVideos($('#sourceVideos').dataset.videoName)}
    function validateAutoVideo(key,video){return new Promise(resolve=>{if(autoVideoChecks[video.id]!==undefined)return resolve(autoVideoChecks[video.id]);const img=new Image(),finish=valid=>{autoVideoChecks[video.id]=valid;resolve(valid)};img.onload=()=>finish(img.naturalWidth>=320&&img.naturalHeight>=180);img.onerror=()=>finish(false);img.src=`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg?auto_check=${Math.floor(Date.now()/600000)}`})}
    async function syncAutoVideos(){let changed=false;await Promise.all(Object.entries(autoVideoCandidates).flatMap(([key,videos])=>videos.map(async video=>{const valid=await validateAutoVideo(key,video);if(!valid)return;const current=autoVerifiedVideos[key]||(autoVerifiedVideos[key]=[]);if(!current.some(item=>item.id===video.id)){current.push(video);changed=true}})));if(changed)refreshVisibleAutoVideos()}
    function startAutoVideoSync(){
      clearInterval(autoVideoSyncTimer);autoVideoSyncTimer=null;
      if(!ptcgPageAllows('decks'))return;
      if(!autoUpdateEnabled)return;
      syncAutoVideos();
      autoVideoSyncTimer=setInterval(()=>{if(document.hidden)return;Object.keys(autoVideoChecks).forEach(key=>delete autoVideoChecks[key]);syncAutoVideos()},10*60*1000)
    }
    function applyAutoUpdate(enabled,persist=true){
      autoUpdateEnabled=enabled;$('#ptcgAutoUpdate').checked=enabled;
      if(persist){try{localStorage.setItem(AUTO_KEY,enabled?'on':'off')}catch(error){}}
      clearInterval(dexSyncTimer);clearInterval(autoVideoSyncTimer);dexSyncTimer=null;autoVideoSyncTimer=null;
      if(enabled){startDexAutoSync();startAutoVideoSync()}else $('#dexSyncStatus').textContent='AUTO UPDATE OFF';
    }
    function communityRepresentative(list){const preferred={oliva:'オリーヴァex',zoroark:'Nのゾロアークex',rocket_honchkrow:'ロケット団のドンカラス',blaziken_dragapult:'バシャーモex'}[list.key],cards=list.cards||[];return cards.find(card=>card.name===preferred)||cards.find(card=>card.category==='ポケモン')}
    function renderCommunityDecks(){
      const grid=$('#communityDeckGrid');if(!grid)return;const event=communityEvents[0];if(!event)return;
      const t=pageText();grid.innerHTML=event.lists.map(raw=>{const list=localizedCommunity(raw),card=communityRepresentative(raw),subtitle=uiLang==='en'?list.name:raw.jpName;return `<button class="community-deck" data-community-key="${list.key}">${card?`<img class="community-card-art" src="${card.image}" alt="${list.name} physical Pokémon TCG card" loading="lazy">`:''}<span class="community-place">${list.place} · ${list.points}</span><h4>${list.name}</h4><span class="jp-name">${subtitle}</span><span class="community-analysis-tag">${t.communityTag}</span><div class="community-result"><span>${list.player}</span><b>OPEN →</b></div></button>`}).join('');
      $$('#communityDeckGrid [data-community-key]').forEach(button=>button.addEventListener('click',()=>openCommunityDeck(button.dataset.communityKey)));
    }
    function openCommunityDeck(key){
      const event=communityEvents.find(item=>item.lists.some(list=>list.key===key)),rawSource=event?.lists.find(list=>list.key===key);if(!event||!rawSource)return;const source=localizedCommunity(rawSource),t=pageText();
      const categoryOrder=['ポケモン','グッズ','ポケモンのどうぐ','サポート','スタジアム','エネルギー'];
      const categories=categoryOrder.map(name=>{const cards=rawSource.cards.filter(card=>card.category===name);return {name,count:cards.reduce((sum,card)=>sum+card.qty,0),cards}}).filter(category=>category.cards.length);
      const list={listId:`community-${key}`,player:source.player,event:t.eventName,date:event.date,players:String(event.players),place:source.place,variant:uiLang==='en'?source.name:source.jpName,categories};
      const deck={key,name:source.name,share:'VERIFIED RESULT',image:communityRepresentative(rawSource)?.image||''};
      currentDeckView={deck,list};deckViewMode='image';
      renderDeckComposition(list);
      $('#deckModalImage').src=deck.image;$('#deckModalImage').alt=`${source.name} physical Pokémon TCG card`;$('#deckModalName').textContent=source.name;$('#deckModalPlayer').textContent=`${source.player} · ${source.points} · ${uiLang==='en'?source.name:source.jpName}`;
      $('#deckModalDate').textContent=event.date;$('#deckModalPlayers').textContent=event.players;$('#deckModalPlace').textContent=source.place;$('.event-summary').classList.remove('hidden');$('#deckChoiceView').classList.add('hidden');$('#deckDetailView').classList.remove('hidden');$('#backToChoices').classList.add('hidden');
      $('#deckEventStrip').innerHTML=`<div class="event-name"><b>${t.eventName}</b><small>STANDARD · ${t.venue}</small></div><div class="event-chip"><span>DATE</span><b>${event.date}</b></div><div class="event-chip"><span>PLAYERS</span><b>${event.players}</b></div><div class="event-chip"><span>RESULT</span><b>${source.place} · ${source.points}</b></div><span class="source-link">${t.embedded}</span>`;
      $('.deck-total').textContent='STANDARD · 60 / 60';$('.deck-source-note').textContent=uiLang==='en'?'Decklist and result only · Reference: GS Ball Tank Team · Cross-checked with Pokémon Card Players Club.':uiLang==='ja'?'デッキリストと戦績のみ表示 · 金球戦車を参照 · Pokémon Card Players Club と照合済み。':uiLang==='zh'?'只顯示牌組與戰績 · 參考 GS ball Tank Team（金球戰車）· 結果及牌組由 Pokémon Card Players Club 核對。':'只显示卡表与战绩 · 参考 GS ball Tank Team（金球战车）· 结果及卡表由 Pokémon Card Players Club 核对。';
      $('#deckDetailView').dataset.deck='';renderDeckListCards();renderDeckGuide(key);renderDeckMatchups(key,source.name);renderMatchVideos(key);$('#deckModal').classList.add('open');document.body.style.overflow='hidden';
    }
    function openDeck(key){
      const deck=decklists.find(d=>d.key===key);if(!deck)return;const lists=standardDeckLists(deck);
      const kind=$('.deck-modal-kicker');if(kind)kind.textContent=deckListKind(null)+' · 60 CARDS';
      $('#deckModalImage').src=deck.image;$('#deckModalImage').alt=`${deck.name} physical Pokémon TCG card`;
      $('#deckModalName').textContent=deck.name;$('#deckModalPlayer').textContent=`${lists.length} COMPLETE DECKLISTS`;
      $('.event-summary').classList.add('hidden');$('#deckChoiceView').classList.remove('hidden');$('#deckDetailView').classList.add('hidden');$('#backToChoices').classList.remove('hidden');$('#matchVideos').classList.add('hidden');$('#deckGuide').classList.add('hidden');$('#deckMatchup').classList.add('hidden');
      $('#deckChoiceCount').textContent=`${lists.length} STANDARD DECKLISTS`;
      const xSource=xDeckSources[key];
      $('#deckChoiceList').innerHTML=lists.map(list=>{const xChecked=xSource?.listIds.includes(list.listId);return `<button class="deck-choice" data-list="${list.listId}"><span class="choice-rank">${list.place}</span><span class="choice-main"><b>${list.player}${xChecked?`<i class="choice-source-tag">X · ${xSource.handle}</i>`:''}</b><small>STANDARD · ${list.event} · ${list.date}<br>${list.variant||deck.name}${xChecked?' · X CROSS-CHECKED':''}</small></span><span class="choice-meta"><b>${list.players}</b><small>PLAYERS →</small></span></button>`}).join('');
      $$('#deckChoiceList .deck-choice').forEach(button=>button.addEventListener('click',()=>showDeckList(deck.key,button.dataset.list)));
      $('#deckModal').classList.add('open');$('#deckModal').scrollTop=0;document.body.style.overflow='hidden';
    }
    function showDeckList(key,listId){
      const deck=decklists.find(d=>d.key===key),list=standardDeckLists(deck).find(l=>l.listId===listId);if(!list)return;
      const xSource=xDeckSources[key],xChecked=xSource?.listIds.includes(listId);
      currentDeckView={deck,list};deckViewMode='image';
      renderDeckComposition(list);
      $('#deckChoiceView').classList.add('hidden');$('#deckDetailView').classList.remove('hidden');$('.event-summary').classList.remove('hidden');
      $('#deckModalPlayer').textContent=`${list.player}${list.region?' · '+list.region:''} · ${list.competitive===false?'VERIFIED PUBLIC BUILD':'VERIFIED EVENT LIST'}`;$('#deckModalDate').textContent=list.date;$('#deckModalPlayers').textContent=list.players;$('#deckModalPlace').textContent=list.place;
      const t=pageText();$('#deckEventStrip').innerHTML=`<div class="event-name"><b>${list.event}</b><small>STANDARD · ${list.variant||deck.name}</small></div><div class="event-chip"><span>DATE</span><b>${list.date}</b></div><div class="event-chip"><span>PLAYERS</span><b>${list.players}</b></div><div class="event-chip"><span>RESULT</span><b>${list.place} · ${list.player}</b></div><span class="source-link">${xChecked?'LIMITLESS + X CROSS-CHECKED':t.embedded}</span>`;
      renderDeckListCards();
      renderDeckGuide(key);
      renderDeckMatchups(key);
      renderMatchVideos(key);
      $('.deck-source-note').textContent=uiLang==='en'?(xChecked?`FORMAT · STANDARD ONLY · LIMITLESS + X / ${xSource.handle.toUpperCase()} CROSS-CHECK · Decklist and player result are stored in-app; Expanded is excluded.`:'FORMAT · STANDARD ONLY · SOURCE · LIMITLESS TCG · Expanded decklists are excluded.'):uiLang==='ja'?(xChecked?`スタンダードのみ · LIMITLESS + X / ${xSource.handle.toUpperCase()} 照合済み · デッキと戦績を収録、エクストラ除外。`:'スタンダードのみ · LIMITLESS TCG · エクストラのデッキは除外。'):uiLang==='zh'?(xChecked?`FORMAT · STANDARD ONLY · LIMITLESS + X / ${xSource.handle.toUpperCase()} 交叉核對 · 牌組與選手戰績已內置，Expanded 已排除。`:'FORMAT · STANDARD ONLY · SOURCE · LIMITLESS TCG · Expanded 牌組已排除。'):xChecked?`FORMAT · STANDARD ONLY · LIMITLESS + X / ${xSource.handle.toUpperCase()} CROSS-CHECK · 卡表与选手战绩已内置，Expanded 已排除。`:'FORMAT · STANDARD ONLY · SOURCE · LIMITLESS TCG · Expanded 卡表已排除。';
      if(list.sourceLabel)$('.deck-source-note').textContent=`FORMAT · STANDARD ONLY · SOURCE · ${list.sourceLabel} · VERIFIED COMPLETE 60-CARD DECKLIST${list.visualVerified?' · VISUAL / OFFICIAL RECIPE CHECKED':''}`;
      const sourceUrl=list.sourceUrl||list.listUrl;if(/^https:\/\//.test(sourceUrl||'')){const link=document.createElement('a');link.href=sourceUrl;link.target='_blank';link.rel='noopener';link.textContent=' · 原始卡表 ↗';$('.deck-source-note').append(link);}
      $('#deckDetailView').dataset.deck=key;
    }
    function closeDeckModal(){$('#deckModal').classList.remove('open');document.body.style.overflow=''}
    function toast(message){const el=$('#toast');el.textContent=message;el.classList.add('show');clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>el.classList.remove('show'),2200)}
    const gameCatalog={ptcg:{name:'PTCG'},opcg:{name:'ONE PIECE CARD GAME'},gcg:{name:'GUNDAM CARD GAME'},beyblade:{name:'BEYBLADE X'},union:{name:'UNION ARENA'},riftbound:{name:'RIFTBOUND'},marvelrush:{name:'MARVEL RUSH'}};
    let currentGame='ptcg';
    function gameDescription(name){if(uiLang==='en')return `${name} is ready as a future category. Rules, meta decks, event decklists and a complete card catalog can be added without rebuilding navigation.`;if(uiLang==='ja')return `${name} のカテゴリとデータ構造を準備済みです。今後、ルール、環境デッキ、大会リスト、カード図鑑を追加できます。`;if(uiLang==='zh')return `${name} 類別入口與資料結構已建立，日後可直接加入規則、環境牌組、賽事牌組與完整卡牌圖鑑。`;return `${name} 类别入口与资料结构已建立。日后可直接加入规则、环境卡组、赛事卡表与完整卡牌图鉴。`}
    function setGame(game){currentGame=game;const config=gameCatalog[game]||gameCatalog.ptcg,isPtcg=game==='ptcg';$$('#gameSwitcher button').forEach(b=>b.classList.toggle('active',b.dataset.game===game));$('#home').classList.toggle('hidden',!isPtcg);$('#futureGame').classList.toggle('hidden',isPtcg);$('footer').classList.toggle('hidden',!isPtcg);$('#nav').classList.toggle('hidden',!isPtcg);if(!isPtcg){$('#futureGameName').textContent=config.name;$('#futureGameText').textContent=gameDescription(config.name);document.title=`META LAB — ${config.name}`;window.scrollTo({top:0,behavior:'smooth'})}else document.title='META LAB — PTCG Support Desk'}
    function setLanguage(lang){uiLang=lang;document.documentElement.lang=lang==='zh'?'zh-Hant':lang==='zh-cn'?'zh-Hans':lang;$$('[data-i18n]').forEach(el=>{const value=i18n[lang][el.dataset.i18n];if(value!==undefined)el.innerHTML=value});refreshStaticLanguage();refreshMatchupLanguage();setGame(currentGame);const targetDex=lang==='zh'||lang==='zh-cn'?'zh-tw':lang;setDexLanguage(targetDex);if(currentSourceIndex!==null&&$('#sourceModal').classList.contains('open'))openSourceDeck(currentSourceIndex);if($('#deckModal').classList.contains('open')&&currentDeckView?.list){const id=currentDeckView.list.listId;if(String(id).startsWith('community-'))openCommunityDeck(String(id).replace('community-',''));else showDeckList(currentDeckView.deck.key,id)}if(currentCard&&$('#cardModal').classList.contains('open')){if(currentCard.remote)switchRemoteCardLanguage(targetDex);else updateLocalCardLanguageImage(uiToEffectLang(lang))}}
    function scheduleDexSearch(event){const query=event.target.value;dexQuery=query.trim();clearTimeout(dexTimer);dexTimer=null;dexAbort?.abort();++dexRequest;$('#loadMoreCards').classList.add('hidden');if(dexComposing||event.isComposing)return;if(!query.trim()){searchDex('',true);return;}dexTimer=setTimeout(()=>{dexTimer=null;searchDex(query,true)},150);}$('#cardSearch').addEventListener('input',scheduleDexSearch);$('#cardSearch').addEventListener('compositionstart',()=>{dexComposing=true;clearTimeout(dexTimer);dexTimer=null;dexAbort?.abort();++dexRequest;});$('#cardSearch').addEventListener('compositionend',event=>{dexComposing=false;scheduleDexSearch(event);});$('#loadMoreCards').addEventListener('click',()=>searchDex(dexQuery,false));$$('#dexLangs button').forEach(b=>b.addEventListener('click',()=>setDexLanguage(b.dataset.lang)));
    $('#uiLang').addEventListener('change',e=>{setLanguage(e.target.value);if($('#deckSearch').value.trim())searchDecklists($('#deckSearch').value);queueMicrotask(refreshPtcgArchiveSummary)});
    // Visual/JP/public-build adapters merge after app.js; read their final archive on ready.
    document.addEventListener('DOMContentLoaded',refreshPtcgArchiveSummary);
    $('#ptcgAutoUpdate').addEventListener('change',event=>applyAutoUpdate(event.target.checked));
    $$('.effect-langs button').forEach(b=>b.addEventListener('click',event=>{event.stopPropagation();if(currentCard?.remote)switchRemoteCardLanguage(b.dataset.lang);else updateLocalCardLanguageImage(b.dataset.lang)}));
    $('#closeModal').addEventListener('click',closeModal);$('#cardModal').addEventListener('click',e=>{if(e.target===e.currentTarget)closeModal()});
    document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeModal();closeDeckModal();closeSourceModal()}});
    $('#menuBtn').addEventListener('click',()=>$('#nav').classList.toggle('open'));$$('#nav a').forEach(a=>a.addEventListener('click',()=>$('#nav').classList.remove('open')));
    $('#playTutorial').addEventListener('click',()=>$('#tutorialVideo').scrollIntoView({behavior:'smooth',block:'center'}));
    $$('#metaDeckGrid .deck').forEach((el,index)=>{const deck=decklists.find(item=>item.key===el.dataset.deck)||decklists[index],lists=standardDeckLists(deck);el.dataset.deck=deck.key;el.setAttribute('aria-label',`查看 ${deck.name} 的 ${lists.length} 份 Standard 賽事卡表`);if(el.tagName!=='BUTTON'){el.setAttribute('role','button');el.setAttribute('tabindex','0')}});
    $('#metaDeckGrid').addEventListener('click',event=>{const card=event.target.closest('.deck[data-deck]');if(!card)return;event.preventDefault();openDeck(card.dataset.deck)});
    $('#metaDeckGrid').addEventListener('keydown',event=>{const card=event.target.closest('.deck[data-deck]');if(card&&card.tagName!=='BUTTON'&&(event.key==='Enter'||event.key===' ')){event.preventDefault();openDeck(card.dataset.deck)}});
    $('#closeDeckModal').addEventListener('click',closeDeckModal);$('#deckModal').addEventListener('click',e=>{if(e.target.id==='deckModal')closeDeckModal()});$('#backToChoices').addEventListener('click',()=>{openDeck($('#deckDetailView').dataset.deck);$('.deck-modal-body').scrollTop=0});
    $('#closeSourceModal').addEventListener('click',closeSourceModal);$('#sourceModal').addEventListener('click',e=>{if(e.target.id==='sourceModal')closeSourceModal()});
    $$('#deckViewToggle button').forEach(button=>button.addEventListener('click',()=>{deckViewMode=button.dataset.view;renderDeckListCards()}));
    $$('#sourceViewToggle button').forEach(button=>button.addEventListener('click',()=>{sourceViewMode=button.dataset.view;renderSourceRecipe()}));
    $$('#gameSwitcher button').forEach(button=>button.addEventListener('click',()=>{if(button.dataset.game==='gcg')window.location.href='gcg.html';else if(button.dataset.game==='beyblade')window.location.href='beyblade.html';else if(button.dataset.game==='opcg')window.location.href='opcg.html';else if(button.dataset.game==='riftbound')window.location.href='riftbound.html';else if(button.dataset.game==='marvelrush')window.location.href='marvel.html';else if(button.dataset.game==='union')window.location.href='unionarena.html';else setGame(button.dataset.game)}));$('#returnPtcg').addEventListener('click',()=>setGame('ptcg'));$('.brand').addEventListener('click',()=>setGame('ptcg'));
    $$('.meta-tools .pill').forEach(p=>p.addEventListener('click',()=>{$$('.meta-tools .pill').forEach(x=>x.classList.remove('active'));p.classList.add('active');const query=p.textContent.trim()==='JAPAN'?'Japan':p.textContent.trim()==='ONLINE'?'__NO_VERIFIED_ONLINE_EVENT__':'';$('#deckSearch').value=query;searchDecklists(query);}));
    $('#deckSearch').addEventListener('input',e=>searchDecklists(e.target.value));$('#clearDeckSearch').addEventListener('click',()=>{$('#deckSearch').value='';searchDecklists('');$('#deckSearch').focus()});$$('.finder-examples button').forEach(b=>b.addEventListener('click',()=>{$('#deckSearch').value=b.dataset.query;searchDecklists(b.dataset.query)}));
    $('#deskBtn').addEventListener('click',()=>toast('店員支援模組已預留，可串接 LINE / Discord'));
    if(ptcgPageAllows('decks'))renderArenaLab();
    setLanguage($('#uiLang').value);
    applyAutoUpdate(autoUpdateEnabled,false);
