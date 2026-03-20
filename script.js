/**
 * アニメーションやDOM制御のロジック
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. スクロールによるナビゲーションバーのスタイル変更
    const header = document.querySelector('.glass-nav');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            // スクロールしたら少し暗く、影を強めにする
            header.style.background = 'rgba(26, 24, 21, 0.9)';
            header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.6)';
        } else {
            // トップではデフォルトのグラス指定
            header.style.background = 'rgba(26, 24, 21, 0.6)';
            header.style.boxShadow = 'none';
        }
    });

    // 2. スクロールに応じた要素のフェードイン（Intersection Observer）
    const fadeElements = document.querySelectorAll('.fade-in');

    const appearOptions = {
        threshold: 0.05,
        rootMargin: "0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, appearOptions);

    fadeElements.forEach(element => {
        appearOnScroll.observe(element);
    });

    // 2.5. 年表・プレイヤーの表示/非表示トグル（設定をlocalStorageで保持）
    const META_VISIBLE_KEY = 'quest_log_meta_visible';
    const isMetaVisible = localStorage.getItem(META_VISIBLE_KEY) !== 'false'; // デフォルト表示

    document.querySelectorAll('.quest-log-meta').forEach(meta => {
        const toggle = document.createElement('div');
        toggle.className = 'quest-log-meta-toggle';

        const btn = document.createElement('button');
        btn.className = 'quest-log-meta-toggle-btn';
        toggle.appendChild(btn);

        meta.parentNode.insertBefore(toggle, meta);

        // 初期状態を反映
        if (!isMetaVisible) {
            meta.classList.add('is-hidden');
            btn.textContent = '▶ 年表・同時代人を表示';
        } else {
            btn.classList.add('active');
            btn.textContent = '▼ 年表・同時代人を非表示';
        }

        btn.addEventListener('click', () => {
            const isHidden = meta.classList.toggle('is-hidden');
            btn.classList.toggle('active', !isHidden);
            btn.textContent = isHidden ? '▶ 年表・同時代人を表示' : '▼ 年表・同時代人を非表示';
            localStorage.setItem(META_VISIBLE_KEY, !isHidden);
        });
    });

    // 3. 関連コンテンツセクションの動的レンダリング＆フィルター
    const BADGE_LABELS = { manga: 'マンガ', book: '書籍', movie: '映画', anime: 'アニメ', video: '動画' };

    const resourcesEl = document.querySelector('.resources-section[data-person]');
    if (resourcesEl && typeof RESOURCES_DATA !== 'undefined') {
        const person = resourcesEl.dataset.person;
        const data = RESOURCES_DATA[person];

        if (data) {
            // 使われているタイプを収集（登場順・重複なし）
            const usedTypes = [...new Set(data.items.map(i => i.type))];

            // フィルターボタン生成
            const filtersHTML = [
                `<button class="filter-btn active" data-filter="all">すべて</button>`,
                ...usedTypes.map(t =>
                    `<button class="filter-btn" data-filter="${t}">${BADGE_LABELS[t] ?? t}</button>`
                )
            ].join('');

            // カード生成
            const cardsHTML = data.items.map(item => {
                const label = BADGE_LABELS[item.type] ?? item.type;
                const url = `https://www.google.com/search?q=${encodeURIComponent(item.searchQuery)}`;
                return `
                <div class="resource-card" data-type="${item.type}">
                    <span class="resource-badge badge-${item.type}">${label}</span>
                    <h4 class="resource-title">${item.title}</h4>
                    <p class="resource-desc">${item.desc}</p>
                    <a href="${url}" class="resource-link" target="_blank" rel="noopener">検索して探す →</a>
                </div>`;
            }).join('');

            resourcesEl.innerHTML = `
                <hr class="ornament-line">
                <h2 class="resources-heading">📚 RESOURCES <span>— このクエストをもっと深掘りする</span></h2>
                <p class="resources-lead">${data.lead}</p>
                <div class="resources-filters">${filtersHTML}</div>
                <div class="resources-grid">${cardsHTML}</div>
            `;

            // フィルター処理
            resourcesEl.querySelectorAll('.filter-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    resourcesEl.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                    const filter = btn.dataset.filter;
                    resourcesEl.querySelectorAll('.resource-card').forEach(card => {
                        card.classList.toggle('hidden', filter !== 'all' && card.dataset.type !== filter);
                    });
                });
            });
        }
    }

    // 4. クエストボードの素養フィルター & 検索 & プルダウン
    const skillTags = document.querySelectorAll('.skill-tag');
    const questCards = document.querySelectorAll('.quest-card');
    const searchInput = document.getElementById('quest-search');
    const heroSelect = document.getElementById('quest-hero-select');

    function filterQuests() {
        const activeTag = document.querySelector('.skill-tag.active');
        const selectedSkill = activeTag ? activeTag.dataset.skill : 'all';
        const searchText = searchInput ? searchInput.value.trim().toLowerCase() : '';
        const selectedHero = heroSelect ? heroSelect.value : 'all';

        questCards.forEach(card => {
            // スキルフィルター判定
            const skillsText = card.dataset.skills || '';
            const skills = skillsText.split(' ');
            const skillMatch = selectedSkill === 'all' || skills.includes(selectedSkill);

            // 検索テキスト判定
            const cardText = card.textContent.toLowerCase();
            const searchMatch = !searchText || cardText.includes(searchText);

            // プルダウン判定
            const heroMatch = selectedHero === 'all' || card.dataset.quest === selectedHero;

            if (skillMatch && searchMatch && heroMatch) {
                card.classList.remove('hide-card');
                card.style.display = 'block';
                card.classList.add('visible');
            } else {
                card.classList.add('hide-card');
                card.style.display = 'none';
            }
        });
    }

    if (skillTags.length > 0 && questCards.length > 0) {
        skillTags.forEach(tag => {
            tag.addEventListener('click', () => {
                skillTags.forEach(t => t.classList.remove('active'));
                tag.classList.add('active');
                filterQuests();
            });
        });
    }

    if (searchInput) {
        searchInput.addEventListener('input', () => {
            // テキスト入力時はプルダウンをリセット
            if (heroSelect) heroSelect.value = 'all';
            filterQuests();
        });
    }

    if (heroSelect) {
        heroSelect.addEventListener('change', () => {
            // プルダウン選択時はテキスト検索をクリア
            if (searchInput) searchInput.value = '';
            filterQuests();
        });
    }

    // 5. 顔画像ホバーツールチップ
    const HERO_TOOLTIPS = {
        copernicus: '1400年間の常識を覆し、地動説を提唱したパラダイムシフトの起点',
        galileo: '自作の望遠鏡と観測データだけで宗教権威に挑んだ実証主義の父',
        kepler: '70回以上の仮説を棄却し、美しい円より醜い楕円を選んだデータの鬼',
        newton: 'ペスト隔離の18ヶ月で万有引力・微積分・光学を一気に着想した天才',
        faraday: '学歴ゼロ・16,000回の実験で電磁誘導を発見し「場」の概念を創った',
        maxwell: 'ファラデーの直感をたった4本の方程式に翻訳し、電気・磁気・光を統一',
        einstein: '特許局の職員が思考実験だけで時空の法則を書き換えた',
        curie: '数トンの鉱石を素手で処理し、2度のノーベル賞を獲得した執念の科学者',
        darwin: '5年の航海と20年の熟慮を経て、進化論で「神の創造」を覆した',
        mendel: '修道院で28,000株のエンドウ豆から3:1の遺伝法則を発見',
        jobs: '技術を人間のライフスタイルに翻訳し、iPhoneで世界を変えた編集者',
        honda: '妻の自転車にエンジンを積むところから世界一の二輪メーカーを創った',
        ford: '移動組立ラインで自動車の価格を1/3に。大量生産革命の父',
        disney: 'ネズミの絵に音声同期を掛け合わせ、エンタメ帝国を築いた',
        chanel: 'コルセットを廃止し、ジャージー素材で女性の自由を服に込めた革命家',
        edison: '6,000種以上のフィラメントを試し、失敗を「データ収集」と再定義した男',
        ando: '48歳で無一文から、天ぷらの観察でインスタントラーメンを発明',
        tesla: 'エジソンとの電力戦争に勝ち、交流送電で現代の電力基盤を築いた',
        kroc: '52歳のセールスマンがマクドナルドのシステムを見抜きフランチャイズで世界展開',
        ino: '50歳過ぎから4万kmを歩き、歩幅で日本地図を完成させた',
        wright: '自転車屋が1,000ドルの予算で政府の5万ドルプロジェクトに勝ち、人類初の動力飛行',
        watson: '23歳で他者のデータを統合し、DNA二重らせん構造を発見',
        turing: 'エニグマ暗号を計算モデル化で解読し、コンピュータサイエンスの父に',
        son: '学生時代に特許をシャープに売り、タイムマシン経営で「次の波」を先読み',
        musk: 'ロケットの原材料費が市場価格の2%と見抜き、第一原理思考で宇宙産業を変革',
        morita: '録音機能を取り除く引き算で、ウォークマンという新カテゴリを創造',
        toyoda: '「なぜ？」を5回繰り返す手法で自動織機から世界企業トヨタの原点を築いた',
        nadella: 'Windows中心主義を捨てAzure+OpenAIに全振り、時価総額を10倍に',
        yanai: '服を「ファッション」から「LifeWear＝生活インフラ」に再定義して世界制覇',
        feynman: '金庫破りもボンゴも楽しむ天才物理学者。「面白がる力」が創造性の源泉'
    };

    const tooltip = document.createElement('div');
    tooltip.className = 'face-tooltip';
    document.body.appendChild(tooltip);

    document.querySelectorAll('.face-item').forEach(item => {
        item.addEventListener('mouseenter', (e) => {
            const key = item.dataset.quest;
            const text = HERO_TOOLTIPS[key];
            if (!text) return;
            tooltip.textContent = text;
            tooltip.classList.add('show');
        });

        item.addEventListener('mousemove', (e) => {
            const x = e.clientX;
            const y = e.clientY;
            tooltip.style.left = x + 12 + 'px';
            tooltip.style.top = y + 16 + 'px';
            // 画面右端からはみ出す場合は左に表示
            const rect = tooltip.getBoundingClientRect();
            if (rect.right > window.innerWidth - 8) {
                tooltip.style.left = (x - rect.width - 12) + 'px';
            }
        });

        item.addEventListener('mouseleave', () => {
            tooltip.classList.remove('show');
        });
    });

    // 6. EXPソート
    const sortBtns = document.querySelectorAll('.sort-btn');
    const questGrid = document.querySelector('.quest-grid');

    if (sortBtns.length > 0 && questGrid) {
        // 初期順序を保存
        const defaultOrder = Array.from(questGrid.children);

        sortBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                sortBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const mode = btn.dataset.sort;
                let cards = Array.from(questGrid.querySelectorAll('.quest-card'));

                if (mode === 'exp-desc') {
                    cards.sort((a, b) => parseInt(b.dataset.exp || 0) - parseInt(a.dataset.exp || 0));
                } else if (mode === 'exp-asc') {
                    cards.sort((a, b) => parseInt(a.dataset.exp || 0) - parseInt(b.dataset.exp || 0));
                } else {
                    cards = defaultOrder.slice();
                }

                cards.forEach(card => questGrid.appendChild(card));
            });
        });
    }
});
