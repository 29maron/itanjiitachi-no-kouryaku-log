/**
 * タイムラインデータ（全30人）
 * pageUrl を設定した人物はクリックで詳細ページへ遷移します。
 */

const TIMELINE_CATEGORIES = {
  science:      { label: 'サイエンス',              color: '#4477bb' },
  physics:      { label: '物理',                    color: '#bb8800' },
  bio:          { label: '生物学',                  color: '#336644' },
  chem:         { label: '化学・放射線',            color: '#cc4433' },
  entrepreneur: { label: 'アントレプレナー',        color: '#8855aa' },
  hybrid:       { label: 'サイエンス×アントレプレナー', color: '#cc7733' },
};

const TIMELINE_PERSONS = [
  // ── カテゴリA: サイエンス（1-10） ──────────────────────
  { id:'copernicus', nameJa:'コペルニクス',     name:'Nicolaus Copernicus',  born:1473, died:1543, category:'science',      country:'🇵🇱', pageUrl:'quest-detail-copernicus.html', desc:'1400年間の天動説を覆し、地動説を提唱したパラダイムシフトの起点。' },
  { id:'galileo',    nameJa:'ガリレオ',         name:'Galileo Galilei',      born:1564, died:1642, category:'science',      country:'🇮🇹', pageUrl:'quest-detail-galileo.html', desc:'自作望遠鏡で木星の衛星を発見。宗教裁判でも「それでも地球は動く」と言い放った。' },
  { id:'kepler',     nameJa:'ケプラー',         name:'Johannes Kepler',      born:1571, died:1630, category:'science',      country:'🇩🇪', pageUrl:'quest-detail-kepler.html', desc:'70回以上の仮説を棄却し、惑星の楕円軌道の法則を導き出した執念の人。' },
  { id:'newton',     nameJa:'ニュートン',       name:'Isaac Newton',         born:1643, died:1727, category:'physics',      country:'🇬🇧', pageUrl:'quest-detail-newton.html', desc:'ペスト隔離中に万有引力・微積分・光学を着想。宇宙を支配する法則を発見。' },
  { id:'faraday',    nameJa:'ファラデー',       name:'Michael Faraday',      born:1791, died:1867, category:'physics',      country:'🇬🇧', pageUrl:'quest-detail-faraday.html', desc:'学歴ゼロの製本屋が16,000以上の実験で電磁誘導を発見し「場」の概念を生んだ。' },
  { id:'maxwell',    nameJa:'マクスウェル',     name:'James Clerk Maxwell',  born:1831, died:1879, category:'physics',      country:'🇬🇧', pageUrl:'quest-detail-maxwell.html', desc:'たった4本の方程式で電気・磁気・光を統一。現代通信技術すべての理論的基盤。' },
  { id:'einstein',   nameJa:'アインシュタイン', name:'Albert Einstein',      born:1879, died:1955, category:'physics',      country:'🇩🇪', pageUrl:'quest-detail-einstein.html', desc:'特許局の公務員が思考実験だけで相対性理論を導き、時空の法則を書き換えた。' },
  { id:'curie',      nameJa:'キュリー',         name:'Marie Curie',          born:1867, died:1934, category:'chem',         country:'🇵🇱', pageUrl:'quest-detail-curie.html', desc:'数トンの鉱石を素手で処理し放射性元素を発見。女性初のノーベル賞を2度受賞。' },
  { id:'darwin',     nameJa:'ダーウィン',       name:'Charles Darwin',       born:1809, died:1882, category:'bio',          country:'🇬🇧', pageUrl:'quest-detail-darwin.html', desc:'5年間の航海と20年の熟慮を経て進化論を発表。現場の一次情報がパラダイムを変えた。' },
  { id:'mendel',     nameJa:'メンデル',         name:'Gregor Mendel',        born:1822, died:1884, category:'bio',          country:'🇦🇹', pageUrl:'quest-detail-mendel.html', desc:'修道院で数万株の豆から3:1の法則を発見。死後「遺伝学の父」として再発見された。' },

  // ── カテゴリB: アントレプレナー（11-20） ──────────────
  { id:'jobs',       nameJa:'ジョブズ',         name:'Steve Jobs',           born:1955, died:2011, category:'entrepreneur', country:'🇺🇸', pageUrl:'quest-detail-jobs.html', desc:'技術を「人間のライフスタイルに翻訳」し、iPhoneで世界を変えた編集者。' },
  { id:'honda',      nameJa:'本田宗一郎',       name:'Soichiro Honda',       born:1906, died:1991, category:'entrepreneur', country:'🇯🇵', pageUrl:'quest-detail-honda.html', desc:'焼け野原から妻の自転車にエンジンを積み、プロトタイプファーストで二輪世界一へ。' },
  { id:'ford',       nameJa:'フォード',         name:'Henry Ford',           born:1863, died:1947, category:'entrepreneur', country:'🇺🇸', pageUrl:'quest-detail-ford.html', desc:'移動組立ラインで生産を分解・標準化し、自動車の価格を1/3に削減。' },
  { id:'disney',     nameJa:'ディズニー',       name:'Walt Disney',          born:1901, died:1966, category:'entrepreneur', country:'🇺🇸', pageUrl:'quest-detail-disney.html', desc:'ネズミの絵に音声同期という最新技術を掛け合わせ、エンタメ帝国を築いた。' },
  { id:'chanel',     nameJa:'シャネル',         name:'Coco Chanel',          born:1883, died:1971, category:'entrepreneur', country:'🇫🇷', pageUrl:'quest-detail-chanel.html', desc:'コルセットを廃止しジャージー素材で「動ける服」を創った常識破壊の革命家。' },
  { id:'edison',     nameJa:'エジソン',         name:'Thomas Edison',        born:1847, died:1931, category:'entrepreneur', country:'🇺🇸', pageUrl:'quest-detail-edison.html', desc:'6000種以上のフィラメントを試し、失敗を「データ収集」と再定義した発明王。' },
  { id:'ando',       nameJa:'安藤百福',         name:'Momofuku Ando',        born:1910, died:2007, category:'entrepreneur', country:'🇯🇵', pageUrl:'quest-detail-ando.html', desc:'48歳で無一文から、天ぷらの観察でインスタントラーメンを発明した遅咲きの執念。' },
  { id:'tesla',      nameJa:'テスラ',           name:'Nikola Tesla',         born:1856, died:1943, category:'entrepreneur', country:'🇷🇸', pageUrl:'quest-detail-tesla.html', desc:'交流送電の技術的優位性を実績で証明した孤高のシステム設計者。' },
  { id:'kroc',       nameJa:'クロック',         name:'Ray Kroc',             born:1902, died:1984, category:'entrepreneur', country:'🇺🇸', pageUrl:'quest-detail-kroc.html', desc:'52歳のセールスマンがマクドナルド兄弟のシステムを見抜き、世界帝国を創った。' },
  { id:'ino',        nameJa:'伊能忠敬',         name:'Tadataka Ino',         born:1745, died:1818, category:'entrepreneur', country:'🇯🇵', pageUrl:'quest-detail-ino.html', desc:'50歳から17年間・約4万kmを歩き、現代地図とほぼ一致する日本地図を完成させた。' },

  // ── カテゴリC: ハイブリッド（21-30） ──────────────────
  { id:'wright',     nameJa:'ライト兄弟',       name:'Wright Brothers',      born:1867, died:1948, category:'hybrid',       country:'🇺🇸', pageUrl:'quest-detail-wright.html', desc:'自転車屋の予算1000ドルで国家予算5万ドルのチームに勝ち、人類初の動力飛行に成功。' },
  { id:'watson',     nameJa:'ワトソン',         name:'James Watson',         born:1928, died:2022, category:'hybrid',       country:'🇺🇸', pageUrl:'quest-detail-watson.html', desc:'他人の最高のデータをかき集め、DNA二重らせん構造を発見した統合の天才。' },
  { id:'turing',     nameJa:'チューリング',     name:'Alan Turing',          born:1912, died:1954, category:'hybrid',       country:'🇬🇧', pageUrl:'quest-detail-turing.html', desc:'1590京通りの暗号をモデル化で解読。コンピュータサイエンスとAIの父。' },
  { id:'son',        nameJa:'孫正義',           name:'Masayoshi Son',        born:1957, died:2026, category:'hybrid',       country:'🇯🇵', pageUrl:'quest-detail-son.html', desc:'16歳で渡米、タイムマシン経営で常に「次の波」を先読みし続ける投資家。' },
  { id:'musk',       nameJa:'マスク',           name:'Elon Musk',            born:1971, died:2026, category:'hybrid',       country:'🇺🇸', pageUrl:'quest-detail-musk.html', desc:'ロケットの原材料費2%に着目し、3回爆発しても止めず打ち上げコストを1/10に。' },
  { id:'morita',     nameJa:'盛田昭夫',         name:'Akio Morita',          born:1921, died:1999, category:'hybrid',       country:'🇯🇵', pageUrl:'quest-detail-morita.html', desc:'技術革新ゼロのウォークマンで「歩きながら聴く音楽」という体験を創造した。' },
  { id:'toyoda',     nameJa:'豊田佐吉',         name:'Sakichi Toyoda',       born:1867, died:1930, category:'hybrid',       country:'🇯🇵', pageUrl:'quest-detail-toyoda.html', desc:'「なぜ？」を5回繰り返す因果分析と自働化の思想でトヨタの原点を築いた。' },
  { id:'nadella',    nameJa:'ナデラ',           name:'Satya Nadella',        born:1967, died:2026, category:'hybrid',       country:'🇮🇳', pageUrl:'quest-detail-nadella.html', desc:'Windows絶対主義を捨てAzure+OpenAIに全振りし、Microsoftの時価総額を10倍に。' },
  { id:'yanai',      nameJa:'柳井正',           name:'Tadashi Yanai',        born:1949, died:2026, category:'hybrid',       country:'🇯🇵', pageUrl:'quest-detail-yanai.html', desc:'地方の紳士服店から「服をインフラとして売る」発想で世界を制した。' },
  { id:'feynman',    nameJa:'ファインマン',     name:'Richard Feynman',      born:1918, died:1988, category:'hybrid',       country:'🇺🇸', pageUrl:'quest-detail-feynman.html', desc:'金庫破りもボンゴも愛するノーベル賞受賞者。「面白がる力」こそ創造性の源泉。' },
];
