/**
 * 偉人ページ用 関連コンテンツデータ
 *
 * 使い方:
 *   各HTMLの paper-scroll 内に以下を置くだけで自動レンダリングされます。
 *   <div class="resources-section" data-person="mendel"></div>
 *
 * 新しい偉人を追加するには、このファイルに key を増やすだけ。
 */

const RESOURCES_DATA = {

  mendel: {
    lead: "メンデルの世界観をさらに広げる、厳選コンテンツ。",
    items: [
      {
        type: "manga",
        title: "まんが人物伝 メンデル",
        desc: "修道院での孤独な実験と「3:1」発見の物語を、わかりやすいマンガで追体験。小中学生から大人まで入口として最適。",
        searchQuery: "まんが人物伝 メンデル 遺伝",
      },
      {
        type: "book",
        title: "メンデル ― 遺伝の謎を解いた修道士",
        desc: "2万8000株の豆に向き合った男の真実。農家出身の修道士がいかに「生命のアルゴリズム」を発見したかを丁寧に描いた伝記。",
        searchQuery: "メンデル 遺伝の謎 修道士 伝記",
      },
      {
        type: "book",
        title: "利己的な遺伝子（リチャード・ドーキンス）",
        desc: "メンデルの「粒子遺伝」がいかに現代進化論の礎となったか。「遺伝子の目線」で生命を見る視点が根底から変わる一冊。",
        searchQuery: "利己的な遺伝子 ドーキンス",
      },
      {
        type: "movie",
        title: "ガタカ（1997）",
        desc: "遺伝子で人生が決まる近未来を描くSFの金字塔。メンデルが発見した「遺伝子という法則」の行き着く先のディストピアを問いかける。",
        searchQuery: "映画 ガタカ 1997",
      },
      {
        type: "anime",
        title: "ねこねこ日本史（メンデル回）",
        desc: "歴史上の偉人を猫として描く人気シリーズ。メンデルの執念の豆数えがコミカルかつ愛らしく描かれ、子どもと一緒に楽しめる。",
        searchQuery: "ねこねこ日本史 メンデル",
      },
      {
        type: "video",
        title: "TED-Ed: Gregor Mendel's Garden",
        desc: "「3:1の比率」をいかにして見出したか、5分のアニメーションで視覚的に理解できる。英語学習も兼ねるなら最強のコンテンツ。",
        searchQuery: "TED-Ed Gregor Mendel garden",
      },
      {
        type: "manga",
        title: "もやしもん（石川雅之）",
        desc: "菌や微生物を主役にした農大マンガ。遺伝や交配の仕組みが物語の中に自然に登場し、メンデルの発見の現代的意味を実感できる。",
        searchQuery: "もやしもん 石川雅之 マンガ",
      },
      {
        type: "book",
        title: "生命の暗号（村上和雄）",
        desc: "遺伝子研究の第一人者が語る「命の不思議」。メンデルが解読した遺伝の法則が現代のバイオテクノロジーに直結していることを実感できる。",
        searchQuery: "生命の暗号 村上和雄",
      },
    ],
  },

  // ── 新しい偉人はここから追加 ──────────────────────────────

  watson: {
    lead: "ワトソン＆クリックの「二重らせん」発見をさらに深掘りする、厳選コンテンツ。",
    items: [
      {
        type: "book",
        title: "二重らせん（ジェームズ・ワトソン）",
        desc: "ワトソン本人が書いた発見の回顧録。ロザリンド・フランクリンへの扱いなど議論を呼ぶ記述も含め、科学者の「人間くさい競争」がリアルに描かれる。",
        searchQuery: "二重らせん ワトソン 本",
      },
      {
        type: "book",
        title: "ロザリンド・フランクリンとDNA（アン・セイア）",
        desc: "「Photo 51」を撮影しながら功績を奪われた女性科学者の伝記。ワトソンの発見の裏側に隠れた、もう一つの真実。",
        searchQuery: "ロザリンド フランクリン DNA 伝記",
      },
      {
        type: "movie",
        title: "ロザリンド・フランクリン（映画/ドキュメンタリー）",
        desc: "DNAの構造解明を陰で支えた女性科学者の生涯。「データを持つ者が必ずしも評価されるわけではない」という現実を突きつける作品。",
        searchQuery: "ロザリンド フランクリン 映画 ドキュメンタリー",
      },
      {
        type: "book",
        title: "遺伝子（シッダールタ・ムカジー）",
        desc: "メンデルの豆からDNA解読まで、遺伝の歴史を一気に俯瞰できる大著。ワトソンの発見がいかに現代医療・倫理問題に繋がるかを壮大に描く。",
        searchQuery: "遺伝子 シッダールタ ムカジー 書籍",
      },
      {
        type: "movie",
        title: "ガタカ（1997）",
        desc: "遺伝子で人生が決まる近未来SF。ワトソンが解読した二重らせんの先に何が待つのか、ディストピアとして問いかける金字塔。",
        searchQuery: "映画 ガタカ 1997",
      },
      {
        type: "video",
        title: "TED-Ed: How Watson & Crick discovered DNA",
        desc: "二重らせん発見の経緯を5分のアニメで解説。「Photo 51」がいかに鍵となったかが視覚的によく分かる。",
        searchQuery: "TED-Ed Watson Crick DNA double helix",
      },
      {
        type: "anime",
        title: "はたらく細胞",
        desc: "DNA複製や細胞の仕組みを擬人化したアニメ。ワトソンが解き明かした塩基対の仕組みが体の中でどう動いているかを楽しく追体験できる。",
        searchQuery: "はたらく細胞 アニメ",
      },
      {
        type: "manga",
        title: "まんが偉人伝 ワトソン＆クリック",
        desc: "DNAの発見物語をマンガで追体験。若い二人が議論と試行錯誤を重ねてらせん構造に辿り着くプロセスが分かりやすく描かれる。",
        searchQuery: "まんが ワトソン クリック DNA 二重らせん",
      },
    ],
  },


  copernicus: {
    lead: "コペルニクスの地動説革命をさらに深掘りする、厳選コンテンツ。",
    items: [
      {
        type: "book",
        title: "コペルニクス革命（トーマス・クーン）",
        desc: "パラダイムシフトの概念を生んだ科学史の名著。",
        searchQuery: "コペルニクス革命 クーン",
      },
      {
        type: "movie",
        title: "アレクサンドリア（2009）",
        desc: "古代の女性天文学者ヒュパティアの物語。天文学への情熱と迫害。",
        searchQuery: "映画 アレクサンドリア 2009 天文学",
      },
      {
        type: "video",
        title: "Kurzgesagt: The Solar System",
        desc: "太陽系の仕組みを美しいアニメで解説。",
        searchQuery: "Kurzgesagt Solar System",
      },
    ],
  },

  galileo: {
    lead: "ガリレオの反骨精神と観測革命をさらに深掘りする、厳選コンテンツ。",
    items: [
      {
        type: "book",
        title: "星界の報告（ガリレオ・ガリレイ）",
        desc: "ガリレオ自身が書いた望遠鏡観測の記録。",
        searchQuery: "星界の報告 ガリレオ",
      },
      {
        type: "movie",
        title: "ガリレオ（1975）",
        desc: "宗教裁判に立ち向かうガリレオの苦悩を描いた映画。",
        searchQuery: "映画 ガリレオ 1975",
      },
      {
        type: "book",
        title: "それでも地球は動く（アニー・ルーヴル）",
        desc: "ガリレオの生涯と科学革命。",
        searchQuery: "それでも地球は動く ガリレオ 伝記",
      },
      {
        type: "video",
        title: "TED-Ed: Galileo's telescope",
        desc: "ガリレオの望遠鏡が世界を変えた経緯。",
        searchQuery: "TED-Ed Galileo telescope",
      },
    ],
  },

  kepler: {
    lead: "ケプラーのデータ執念と法則発見をさらに深掘りする、厳選コンテンツ。",
    items: [
      {
        type: "book",
        title: "ケプラーの夢（ジョン・バンヴィル）",
        desc: "ケプラーの人生を小説として描いた名作。",
        searchQuery: "ケプラーの夢 バンヴィル",
      },
      {
        type: "book",
        title: "宇宙の調和（ケプラー）",
        desc: "ケプラー自身の著作。惑星軌道と音楽の調和を探求。",
        searchQuery: "宇宙の調和 ケプラー",
      },
      {
        type: "video",
        title: "3Blue1Brown: Orbits",
        desc: "楕円軌道の数学的美しさを視覚的に解説。",
        searchQuery: "3Blue1Brown orbits Kepler",
      },
    ],
  },

  newton: {
    lead: "ニュートンの万有引力と科学革命をさらに深掘りする、厳選コンテンツ。",
    items: [
      {
        type: "book",
        title: "プリンキピア（ニュートン）",
        desc: "科学史上最も重要な書物。万有引力の法則を数学で記述。",
        searchQuery: "プリンキピア ニュートン 日本語",
      },
      {
        type: "book",
        title: "ニュートンの海（ジェイムズ・グリック）",
        desc: "ニュートンの人間像を描いた名伝記。",
        searchQuery: "ニュートンの海 グリック",
      },
      {
        type: "movie",
        title: "ニュートンの林檎",
        desc: "ニュートンの生涯をドラマチックに描く。",
        searchQuery: "ニュートン 映画 伝記",
      },
      {
        type: "video",
        title: "Veritasium: Newton's Gravity",
        desc: "万有引力の直感的理解。",
        searchQuery: "Veritasium Newton gravity",
      },
    ],
  },

  faraday: {
    lead: "ファラデーの実験精神と電磁気学をさらに深掘りする、厳選コンテンツ。",
    items: [
      {
        type: "book",
        title: "ロウソクの科学（ファラデー）",
        desc: "ファラデー自身のクリスマス講演録。科学の面白さを子供に語る名著。",
        searchQuery: "ロウソクの科学 ファラデー",
      },
      {
        type: "book",
        title: "ファラデーの伝記（トインドール）",
        desc: "製本屋から世界的科学者への道を描いた名伝記。",
        searchQuery: "ファラデー 伝記 電磁気",
      },
      {
        type: "video",
        title: "Royal Institution: Faraday Lectures",
        desc: "ファラデーのクリスマス講演の現代版再現。",
        searchQuery: "Royal Institution Faraday Christmas Lectures",
      },
    ],
  },

  maxwell: {
    lead: "マクスウェルの方程式と電磁波予言をさらに深掘りする、厳選コンテンツ。",
    items: [
      {
        type: "book",
        title: "マクスウェルの方程式（ダニエル・フライシュ）",
        desc: "4本の方程式の意味を直感的に理解できる入門書。",
        searchQuery: "マクスウェルの方程式 ガイド",
      },
      {
        type: "book",
        title: "電磁気学の歴史（オリヴィエ・ダリゴル）",
        desc: "ファラデーからマクスウェルへの知の連鎖を描く。",
        searchQuery: "電磁気学 歴史 マクスウェル",
      },
      {
        type: "video",
        title: "3Blue1Brown: Maxwell's equations",
        desc: "マクスウェル方程式の可視化。",
        searchQuery: "3Blue1Brown Maxwell equations",
      },
    ],
  },

  einstein: {
    lead: "アインシュタインの思考実験と相対性理論をさらに深掘りする、厳選コンテンツ。",
    items: [
      {
        type: "book",
        title: "相対性理論（アインシュタイン）",
        desc: "アインシュタイン自身による一般向け解説。",
        searchQuery: "相対性理論 アインシュタイン 入門",
      },
      {
        type: "movie",
        title: "ジーニアス: アインシュタイン（ドラマ）",
        desc: "ナショジオのドラマシリーズ。",
        searchQuery: "ジーニアス アインシュタイン ドラマ",
      },
      {
        type: "book",
        title: "アインシュタイン その生涯と宇宙（ウォルター・アイザックソン）",
        desc: "決定版伝記。",
        searchQuery: "アインシュタイン アイザックソン 伝記",
      },
      {
        type: "video",
        title: "Veritasium: How Einstein Changed the World",
        desc: "相対性理論の影響を解説。",
        searchQuery: "Veritasium Einstein relativity",
      },
    ],
  },

  curie: {
    lead: "マリ・キュリーの執念と放射線発見をさらに深掘りする、厳選コンテンツ。",
    items: [
      {
        type: "book",
        title: "キュリー夫人伝（エーヴ・キュリー）",
        desc: "娘エーヴが書いた感動的な伝記。",
        searchQuery: "キュリー夫人伝 エーヴ",
      },
      {
        type: "movie",
        title: "RADIOACTIVE（2019）",
        desc: "マリ・キュリーの生涯を描いた映画。",
        searchQuery: "映画 RADIOACTIVE キュリー 2019",
      },
      {
        type: "manga",
        title: "まんが人物伝 マリ・キュリー",
        desc: "子供から大人まで楽しめるマンガ伝記。",
        searchQuery: "まんが人物伝 マリ キュリー",
      },
      {
        type: "video",
        title: "TED-Ed: Marie Curie",
        desc: "キュリーの発見と犠牲を5分で解説。",
        searchQuery: "TED-Ed Marie Curie radioactivity",
      },
    ],
  },

  darwin: {
    lead: "ダーウィンの進化論とフィールドワークをさらに深掘りする、厳選コンテンツ。",
    items: [
      {
        type: "book",
        title: "種の起源（ダーウィン）",
        desc: "科学史を変えた原著。",
        searchQuery: "種の起源 ダーウィン",
      },
      {
        type: "book",
        title: "ビーグル号航海記（ダーウィン）",
        desc: "5年間の冒険の記録。",
        searchQuery: "ビーグル号航海記 ダーウィン",
      },
      {
        type: "movie",
        title: "Creation（2009）",
        desc: "ダーウィンの葛藤と家族を描いた映画。",
        searchQuery: "映画 Creation ダーウィン 2009",
      },
      {
        type: "video",
        title: "Kurzgesagt: Evolution",
        desc: "自然選択の仕組みをアニメで解説。",
        searchQuery: "Kurzgesagt evolution natural selection",
      },
    ],
  },

  jobs: {
    lead: "スティーブ・ジョブズの編集力とビジョンをさらに深掘りする、厳選コンテンツ。",
    items: [
      {
        type: "book",
        title: "スティーブ・ジョブズ（ウォルター・アイザックソン）",
        desc: "公認伝記の決定版。",
        searchQuery: "スティーブ ジョブズ アイザックソン 伝記",
      },
      {
        type: "movie",
        title: "スティーブ・ジョブズ（2015）",
        desc: "アーロン・ソーキン脚本の映画。",
        searchQuery: "映画 スティーブ ジョブズ 2015",
      },
      {
        type: "video",
        title: "Stanford Commencement Speech 2005",
        desc: "伝説の卒業スピーチ。",
        searchQuery: "Steve Jobs Stanford speech 2005 日本語字幕",
      },
      {
        type: "book",
        title: "インサイド・アップル（アダム・ラシンスキー）",
        desc: "Apple内部の意思決定を解剖。",
        searchQuery: "インサイド アップル ラシンスキー",
      },
    ],
  },

  honda: {
    lead: "本田宗一郎のプロトタイプ精神をさらに深掘りする、厳選コンテンツ。",
    items: [
      {
        type: "book",
        title: "本田宗一郎 夢を力に（本田宗一郎）",
        desc: "本人の言葉で語る自伝的著作。",
        searchQuery: "本田宗一郎 夢を力に",
      },
      {
        type: "book",
        title: "藤沢武夫の残したもの",
        desc: "パートナー藤沢との関係を描く。",
        searchQuery: "藤沢武夫 本田宗一郎 パートナー",
      },
      {
        type: "movie",
        title: "TAKUMI 匠",
        desc: "ホンダのものづくり精神を描くドキュメンタリー。",
        searchQuery: "ホンダ ドキュメンタリー ものづくり",
      },
    ],
  },

  ford: {
    lead: "ヘンリー・フォードのシステム思考をさらに深掘りする、厳選コンテンツ。",
    items: [
      {
        type: "book",
        title: "藁のハンドル（ヘンリー・フォード）",
        desc: "フォード自身の自伝。",
        searchQuery: "藁のハンドル フォード 自伝",
      },
      {
        type: "movie",
        title: "自動車王フォード",
        desc: "フォードの生涯を描くドキュメンタリー。",
        searchQuery: "ヘンリー フォード ドキュメンタリー",
      },
      {
        type: "video",
        title: "How the Assembly Line Changed the World",
        desc: "組立ライン革命の解説。",
        searchQuery: "Ford assembly line history documentary",
      },
    ],
  },

  disney: {
    lead: "ウォルト・ディズニーの創造力と技術統合をさらに深掘りする、厳選コンテンツ。",
    items: [
      {
        type: "book",
        title: "ウォルト・ディズニー 創造と冒険の生涯（ボブ・トマス）",
        desc: "決定版伝記。",
        searchQuery: "ウォルト ディズニー 伝記 ボブ トマス",
      },
      {
        type: "movie",
        title: "ウォルト・ディズニーの約束（2013）",
        desc: "メリー・ポピンズ映画化の裏側。",
        searchQuery: "映画 ウォルト ディズニーの約束 2013",
      },
      {
        type: "video",
        title: "The Story of Disney Animation",
        desc: "ディズニーアニメーション技術の進化。",
        searchQuery: "Disney animation history technology",
      },
    ],
  },

  chanel: {
    lead: "ココ・シャネルの常識破壊をさらに深掘りする、厳選コンテンツ。",
    items: [
      {
        type: "book",
        title: "ココ・シャネルの秘密（ハル・ヴォーン）",
        desc: "シャネルの光と影。",
        searchQuery: "ココ シャネル 伝記",
      },
      {
        type: "movie",
        title: "ココ・アヴァン・シャネル（2009）",
        desc: "若きシャネルの闘いを描いた映画。",
        searchQuery: "映画 ココ アヴァン シャネル 2009",
      },
      {
        type: "book",
        title: "シャネル&ストラヴィンスキー",
        desc: "シャネルと芸術家の交流。",
        searchQuery: "シャネル ストラヴィンスキー",
      },
    ],
  },

  edison: {
    lead: "エジソンの試行回数思考と発明工場をさらに深掘りする、厳選コンテンツ。",
    items: [
      {
        type: "book",
        title: "エジソン その発明と生涯（マシュー・ジョセフソン）",
        desc: "定番伝記。",
        searchQuery: "エジソン 発明 生涯 伝記",
      },
      {
        type: "movie",
        title: "エジソンズ・ゲーム（2017）",
        desc: "エジソンvsテスラの電流戦争を描いた映画。",
        searchQuery: "映画 エジソンズ ゲーム 電流戦争",
      },
      {
        type: "video",
        title: "TED-Ed: Edison's light bulb",
        desc: "電球発明の試行錯誤を解説。",
        searchQuery: "TED-Ed Edison light bulb",
      },
    ],
  },

  ando: {
    lead: "安藤百福のインスタントラーメン発明をさらに深掘りする、厳選コンテンツ。",
    items: [
      {
        type: "book",
        title: "転んでもただでは起きるな!（安藤百福）",
        desc: "本人の自伝。",
        searchQuery: "転んでもただでは起きるな 安藤百福",
      },
      {
        type: "anime",
        title: "まんぷく（NHK朝ドラ）",
        desc: "安藤百福夫妻をモデルにしたドラマ。",
        searchQuery: "まんぷく NHK 朝ドラ 安藤百福",
      },
      {
        type: "video",
        title: "カップヌードルミュージアム",
        desc: "発明の歴史を体験できる施設の紹介。",
        searchQuery: "カップヌードルミュージアム 安藤百福 歴史",
      },
    ],
  },

  tesla: {
    lead: "ニコラ・テスラの天才と孤独をさらに深掘りする、厳選コンテンツ。",
    items: [
      {
        type: "book",
        title: "テスラ 発明の真実（W・バーナード・カールソン）",
        desc: "テスラの生涯と発明の全容。",
        searchQuery: "テスラ 発明 真実 伝記",
      },
      {
        type: "movie",
        title: "エジソンズ・ゲーム（2017）",
        desc: "電流戦争でのテスラの立場を描く映画。",
        searchQuery: "映画 エジソンズ ゲーム テスラ",
      },
      {
        type: "movie",
        title: "プレステージ（2006）",
        desc: "テスラが登場するクリストファー・ノーランの映画。",
        searchQuery: "映画 プレステージ テスラ ノーラン",
      },
      {
        type: "video",
        title: "The Oatmeal: Nikola Tesla",
        desc: "テスラの偉大さを楽しく解説した人気コンテンツ。",
        searchQuery: "The Oatmeal Nikola Tesla",
      },
    ],
  },

  kroc: {
    lead: "レイ・クロックのシステム展開力をさらに深掘りする、厳選コンテンツ。",
    items: [
      {
        type: "book",
        title: "成功はゴミ箱の中に（レイ・クロック）",
        desc: "クロック本人の自伝。",
        searchQuery: "成功はゴミ箱の中に レイ クロック",
      },
      {
        type: "movie",
        title: "ファウンダー ハンバーガー帝国のヒミツ（2016）",
        desc: "クロックの物語を描いた映画。",
        searchQuery: "映画 ファウンダー マクドナルド 2016",
      },
      {
        type: "video",
        title: "McDonald's System Explained",
        desc: "フランチャイズモデルの仕組み解説。",
        searchQuery: "McDonald franchise system explained",
      },
    ],
  },

  ino: {
    lead: "伊能忠敬のアナログデータ狂気をさらに深掘りする、厳選コンテンツ。",
    items: [
      {
        type: "book",
        title: "伊能忠敬の歩いた日本（渡辺一郎）",
        desc: "測量の全容を描いた決定版。",
        searchQuery: "伊能忠敬 歩いた日本 渡辺一郎",
      },
      {
        type: "manga",
        title: "大河への道",
        desc: "伊能忠敬と日本地図完成の物語。",
        searchQuery: "大河への道 伊能忠敬 マンガ",
      },
      {
        type: "movie",
        title: "大河への道（2022）",
        desc: "映画化作品。",
        searchQuery: "映画 大河への道 2022 伊能忠敬",
      },
    ],
  },

  wright: {
    lead: "ライト兄弟の挑戦と飛行の夢をさらに深掘りする、厳選コンテンツ。",
    items: [
      {
        type: "book",
        title: "ライト兄弟（デヴィッド・マカルー）",
        desc: "ベストセラー伝記。",
        searchQuery: "ライト兄弟 マカルー 伝記",
      },
      {
        type: "book",
        title: "飛行の世紀",
        desc: "航空技術の歴史を俯瞰。",
        searchQuery: "飛行の世紀 航空 歴史",
      },
      {
        type: "video",
        title: "Smithsonian: Wright Brothers",
        desc: "スミソニアン協会の公式解説。",
        searchQuery: "Smithsonian Wright Brothers first flight",
      },
    ],
  },

  turing: {
    lead: "アラン・チューリングの暗号解読とAI思想をさらに深掘りする、厳選コンテンツ。",
    items: [
      {
        type: "book",
        title: "エニグマ アラン・チューリング伝（アンドリュー・ホッジス）",
        desc: "決定版伝記。",
        searchQuery: "エニグマ チューリング ホッジス 伝記",
      },
      {
        type: "movie",
        title: "イミテーション・ゲーム（2014）",
        desc: "チューリングの生涯を描いたアカデミー賞受賞作。",
        searchQuery: "映画 イミテーション ゲーム 2014",
      },
      {
        type: "video",
        title: "Computerphile: Turing Machine",
        desc: "チューリングマシンの概念を分かりやすく解説。",
        searchQuery: "Computerphile Turing Machine explained",
      },
    ],
  },

  son: {
    lead: "孫正義のレバレッジ思考と先読み力をさらに深掘りする、厳選コンテンツ。",
    items: [
      {
        type: "book",
        title: "志高く 孫正義正伝（井上篤夫）",
        desc: "孫正義の人生を描いた決定版伝記。",
        searchQuery: "志高く 孫正義 正伝",
      },
      {
        type: "book",
        title: "孫正義 300年王国への野望",
        desc: "ビジョンファンドとAI投資戦略。",
        searchQuery: "孫正義 300年王国 野望",
      },
      {
        type: "video",
        title: "孫正義 プレゼンテーション",
        desc: "孫正義のビジョンスピーチ集。",
        searchQuery: "孫正義 プレゼンテーション ビジョン 動画",
      },
    ],
  },

  musk: {
    lead: "イーロン・マスクの第一原理思考をさらに深掘りする、厳選コンテンツ。",
    items: [
      {
        type: "book",
        title: "イーロン・マスク（ウォルター・アイザックソン）",
        desc: "公認伝記。",
        searchQuery: "イーロン マスク アイザックソン 伝記",
      },
      {
        type: "book",
        title: "下町ロケット（池井戸潤）",
        desc: "ロケット開発の泥沼を描く日本小説。",
        searchQuery: "下町ロケット 池井戸潤",
      },
      {
        type: "video",
        title: "SpaceX Falcon landing",
        desc: "ロケット再利用の歴史的瞬間。",
        searchQuery: "SpaceX Falcon 9 landing video",
      },
      {
        type: "movie",
        title: "マーズ（ナショジオ）",
        desc: "火星移住の夢を描くドキュメンタリードラマ。",
        searchQuery: "National Geographic Mars documentary",
      },
    ],
  },

  morita: {
    lead: "盛田昭夫のライフスタイル創造をさらに深掘りする、厳選コンテンツ。",
    items: [
      {
        type: "book",
        title: "MADE IN JAPAN（盛田昭夫）",
        desc: "本人の自伝。ソニーの海外戦略。",
        searchQuery: "MADE IN JAPAN 盛田昭夫",
      },
      {
        type: "book",
        title: "ソニー 最後の異端（立石泰則）",
        desc: "ソニーの革新と衰退の歴史。",
        searchQuery: "ソニー 最後の異端",
      },
      {
        type: "video",
        title: "ウォークマンの歴史",
        desc: "ウォークマン誕生の経緯を解説。",
        searchQuery: "ウォークマン 歴史 誕生 ソニー",
      },
    ],
  },

  toyoda: {
    lead: "豊田佐吉の因果分析と自働化をさらに深掘りする、厳選コンテンツ。",
    items: [
      {
        type: "book",
        title: "トヨタ生産方式（大野耐一）",
        desc: "TPSの原典。佐吉の思想の発展形。",
        searchQuery: "トヨタ生産方式 大野耐一",
      },
      {
        type: "book",
        title: "豊田佐吉伝",
        desc: "佐吉の生涯と発明の歴史。",
        searchQuery: "豊田佐吉 伝記",
      },
      {
        type: "video",
        title: "トヨタ 5 Whys",
        desc: "5つのなぜの実践方法を解説。",
        searchQuery: "Toyota 5 Whys method explained",
      },
    ],
  },

  nadella: {
    lead: "サティヤ・ナデラのアンラーニングをさらに深掘りする、厳選コンテンツ。",
    items: [
      {
        type: "book",
        title: "Hit Refresh（サティヤ・ナデラ）",
        desc: "ナデラ自身が語るMicrosoft改革。",
        searchQuery: "Hit Refresh サティヤ ナデラ",
      },
      {
        type: "book",
        title: "アンラーン（バリー・オライリー）",
        desc: "学び捨ての技法。",
        searchQuery: "アンラーン バリー オライリー",
      },
      {
        type: "video",
        title: "Satya Nadella: Growth Mindset",
        desc: "ナデラのリーダーシップ哲学。",
        searchQuery: "Satya Nadella growth mindset talk",
      },
    ],
  },

  yanai: {
    lead: "柳井正のビジネスモデル転換をさらに深掘りする、厳選コンテンツ。",
    items: [
      {
        type: "book",
        title: "一勝九敗（柳井正）",
        desc: "失敗から学ぶ経営哲学。",
        searchQuery: "一勝九敗 柳井正",
      },
      {
        type: "book",
        title: "ユニクロ帝国の光と影",
        desc: "ユニクロの成長と課題。",
        searchQuery: "ユニクロ帝国 光と影",
      },
      {
        type: "video",
        title: "柳井正 経営哲学",
        desc: "柳井のスピーチ・インタビュー集。",
        searchQuery: "柳井正 経営哲学 インタビュー 動画",
      },
    ],
  },

  feynman: {
    lead: "ファインマンの知的好奇心とハッカー精神をさらに深掘りする、厳選コンテンツ。",
    items: [
      {
        type: "book",
        title: "ご冗談でしょう、ファインマンさん",
        desc: "本人のエッセイ集。金庫破りからノーベル賞まで。",
        searchQuery: "ご冗談でしょう ファインマンさん",
      },
      {
        type: "book",
        title: "ファインマン物理学（レクチャー）",
        desc: "伝説の講義録。物理学の楽しさの原点。",
        searchQuery: "ファインマン物理学 レクチャー",
      },
      {
        type: "movie",
        title: "チャレンジャー号の真実（2013）",
        desc: "Oリング実験のドキュメンタリー映画。",
        searchQuery: "映画 チャレンジャー ファインマン Oリング",
      },
      {
        type: "video",
        title: "Feynman: The Character of Physical Law",
        desc: "ファインマンのBBC講演。",
        searchQuery: "Feynman Character Physical Law BBC",
      },
    ],
  },

};
