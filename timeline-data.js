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
  { id:'copernicus', nameJa:'コペルニクス',     name:'Nicolaus Copernicus',  born:1473, died:1543, category:'science',      country:'🇵🇱', pageUrl:'quest-detail-copernicus.html' },
  { id:'galileo',    nameJa:'ガリレオ',         name:'Galileo Galilei',      born:1564, died:1642, category:'science',      country:'🇮🇹', pageUrl:'quest-detail-galileo.html' },
  { id:'kepler',     nameJa:'ケプラー',         name:'Johannes Kepler',      born:1571, died:1630, category:'science',      country:'🇩🇪', pageUrl:'quest-detail-kepler.html' },
  { id:'newton',     nameJa:'ニュートン',       name:'Isaac Newton',         born:1643, died:1727, category:'physics',      country:'🇬🇧', pageUrl:'quest-detail-newton.html' },
  { id:'faraday',    nameJa:'ファラデー',       name:'Michael Faraday',      born:1791, died:1867, category:'physics',      country:'🇬🇧', pageUrl:'quest-detail-faraday.html' },
  { id:'maxwell',    nameJa:'マクスウェル',     name:'James Clerk Maxwell',  born:1831, died:1879, category:'physics',      country:'🇬🇧', pageUrl:'quest-detail-maxwell.html' },
  { id:'einstein',   nameJa:'アインシュタイン', name:'Albert Einstein',      born:1879, died:1955, category:'physics',      country:'🇩🇪', pageUrl:'quest-detail-einstein.html' },
  { id:'curie',      nameJa:'キュリー',         name:'Marie Curie',          born:1867, died:1934, category:'chem',         country:'🇵🇱', pageUrl:'quest-detail-curie.html' },
  { id:'darwin',     nameJa:'ダーウィン',       name:'Charles Darwin',       born:1809, died:1882, category:'bio',          country:'🇬🇧', pageUrl:'quest-detail-darwin.html' },
  { id:'mendel',     nameJa:'メンデル',         name:'Gregor Mendel',        born:1822, died:1884, category:'bio',          country:'🇦🇹', pageUrl:'quest-detail-mendel.html' },

  // ── カテゴリB: アントレプレナー（11-20） ──────────────
  { id:'jobs',       nameJa:'ジョブズ',         name:'Steve Jobs',           born:1955, died:2011, category:'entrepreneur', country:'🇺🇸', pageUrl:'quest-detail-jobs.html' },
  { id:'honda',      nameJa:'本田宗一郎',       name:'Soichiro Honda',       born:1906, died:1991, category:'entrepreneur', country:'🇯🇵', pageUrl:'quest-detail-honda.html' },
  { id:'ford',       nameJa:'フォード',         name:'Henry Ford',           born:1863, died:1947, category:'entrepreneur', country:'🇺🇸', pageUrl:'quest-detail-ford.html' },
  { id:'disney',     nameJa:'ディズニー',       name:'Walt Disney',          born:1901, died:1966, category:'entrepreneur', country:'🇺🇸', pageUrl:'quest-detail-disney.html' },
  { id:'chanel',     nameJa:'シャネル',         name:'Coco Chanel',          born:1883, died:1971, category:'entrepreneur', country:'🇫🇷', pageUrl:'quest-detail-chanel.html' },
  { id:'edison',     nameJa:'エジソン',         name:'Thomas Edison',        born:1847, died:1931, category:'entrepreneur', country:'🇺🇸', pageUrl:'quest-detail-edison.html' },
  { id:'ando',       nameJa:'安藤百福',         name:'Momofuku Ando',        born:1910, died:2007, category:'entrepreneur', country:'🇯🇵', pageUrl:'quest-detail-ando.html' },
  { id:'tesla',      nameJa:'テスラ',           name:'Nikola Tesla',         born:1856, died:1943, category:'entrepreneur', country:'🇷🇸', pageUrl:'quest-detail-tesla.html' },
  { id:'kroc',       nameJa:'クロック',         name:'Ray Kroc',             born:1902, died:1984, category:'entrepreneur', country:'🇺🇸', pageUrl:'quest-detail-kroc.html' },
  { id:'ino',        nameJa:'伊能忠敬',         name:'Tadataka Ino',         born:1745, died:1818, category:'entrepreneur', country:'🇯🇵', pageUrl:'quest-detail-ino.html' },

  // ── カテゴリC: ハイブリッド（21-30） ──────────────────
  { id:'wright',     nameJa:'ライト兄弟',       name:'Wright Brothers',      born:1867, died:1948, category:'hybrid',       country:'🇺🇸', pageUrl:'quest-detail-wright.html' },
  { id:'watson',     nameJa:'ワトソン',         name:'James Watson',         born:1928, died:2022, category:'hybrid',       country:'🇺🇸', pageUrl:'quest-detail-watson.html' },
  { id:'turing',     nameJa:'チューリング',     name:'Alan Turing',          born:1912, died:1954, category:'hybrid',       country:'🇬🇧', pageUrl:'quest-detail-turing.html' },
  { id:'son',        nameJa:'孫正義',           name:'Masayoshi Son',        born:1957, died:2026, category:'hybrid',       country:'🇯🇵', pageUrl:'quest-detail-son.html' },
  { id:'musk',       nameJa:'マスク',           name:'Elon Musk',            born:1971, died:2026, category:'hybrid',       country:'🇺🇸', pageUrl:'quest-detail-musk.html' },
  { id:'morita',     nameJa:'盛田昭夫',         name:'Akio Morita',          born:1921, died:1999, category:'hybrid',       country:'🇯🇵', pageUrl:'quest-detail-morita.html' },
  { id:'toyoda',     nameJa:'豊田佐吉',         name:'Sakichi Toyoda',       born:1867, died:1930, category:'hybrid',       country:'🇯🇵', pageUrl:'quest-detail-toyoda.html' },
  { id:'nadella',    nameJa:'ナデラ',           name:'Satya Nadella',        born:1967, died:2026, category:'hybrid',       country:'🇮🇳', pageUrl:'quest-detail-nadella.html' },
  { id:'yanai',      nameJa:'柳井正',           name:'Tadashi Yanai',        born:1949, died:2026, category:'hybrid',       country:'🇯🇵', pageUrl:'quest-detail-yanai.html' },
  { id:'feynman',    nameJa:'ファインマン',     name:'Richard Feynman',      born:1918, died:1988, category:'hybrid',       country:'🇺🇸', pageUrl:'quest-detail-feynman.html' },
];
