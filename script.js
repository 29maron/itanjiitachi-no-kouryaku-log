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

    // 4. クエストボードの素養フィルター
    const skillTags = document.querySelectorAll('.skill-tag');
    const questCards = document.querySelectorAll('.quest-card');

    if (skillTags.length > 0 && questCards.length > 0) {
        skillTags.forEach(tag => {
            tag.addEventListener('click', () => {
                // アクティブ状態の切り替え
                skillTags.forEach(t => t.classList.remove('active'));
                tag.classList.add('active');

                const selectedSkill = tag.dataset.skill;

                questCards.forEach(card => {
                    const skillsText = card.dataset.skills || "";
                    const skills = skillsText.split(' ');
                    
                    if (selectedSkill === 'all' || skills.includes(selectedSkill)) {
                        card.classList.remove('hide-card');
                        // レイアウトのために少し遅延させて表示状態を安定させる（任意）
                        setTimeout(() => {
                            card.style.display = 'block';
                            card.classList.add('visible');
                        }, 10);
                    } else {
                        card.classList.add('hide-card');
                        card.style.display = 'none';
                    }
                });
            });
        });
    }
});
