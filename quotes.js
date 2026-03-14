/**
 * 名言アーカイブ: 検索・フィルター・お気に入り保存
 */

const STORAGE_KEY = 'quotes_favorites';

function getFavorites() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
    catch { return []; }
}

function toggleFavorite(id) {
    const favs = getFavorites();
    const idx = favs.indexOf(id);
    if (idx === -1) favs.push(id);
    else favs.splice(idx, 1);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favs));
    return idx === -1; // true = 追加
}

function render(filtered) {
    const grid = document.getElementById('quotes-grid');
    const empty = document.getElementById('quotes-empty');
    const count = document.getElementById('quotes-count');
    const favs = getFavorites();

    count.textContent = `${filtered.length} 件`;

    if (filtered.length === 0) {
        grid.innerHTML = '';
        empty.style.display = 'block';
        return;
    }
    empty.style.display = 'none';

    grid.innerHTML = filtered.map(q => {
        const isFav = favs.includes(q.id);
        const hasPage = q.pageUrl && q.pageUrl !== '#';
        return `
        <div class="quote-card" data-id="${q.id}">
            <blockquote class="quote-text">${q.quote}</blockquote>
            <p class="quote-context">${q.context}</p>
            <div class="quote-footer">
                ${hasPage
                    ? `<a href="${q.pageUrl}" class="quote-person-link">${q.person}</a>`
                    : `<span class="quote-person-name">${q.person}</span>`
                }
                <button class="quote-fav-btn ${isFav ? 'is-fav' : ''}" data-id="${q.id}" title="お気に入り">
                    ${isFav ? '⭐' : '☆'}
                </button>
            </div>
        </div>`;
    }).join('');

    // お気に入りボタンのイベント
    grid.querySelectorAll('.quote-fav-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.dataset.id;
            const added = toggleFavorite(id);
            btn.textContent = added ? '⭐' : '☆';
            btn.classList.toggle('is-fav', added);
            // お気に入りのみ表示中なら再描画
            if (document.getElementById('fav-only').checked) update();
        });
    });
}

function update() {
    const keyword = document.getElementById('quotes-search').value.trim().toLowerCase();
    const activePerson = document.querySelector('.quotes-person-btn.active')?.dataset.person ?? 'all';
    const favOnly = document.getElementById('fav-only').checked;
    const favs = getFavorites();

    let result = QUOTES_DATA.filter(q => {
        if (activePerson !== 'all' && q.personKey !== activePerson) return false;
        if (favOnly && !favs.includes(q.id)) return false;
        if (keyword) {
            const haystack = (q.quote + q.person + q.context).toLowerCase();
            if (!haystack.includes(keyword)) return false;
        }
        return true;
    });

    render(result);
}

document.addEventListener('DOMContentLoaded', () => {
    // 人物フィルターボタンを生成
    const persons = [{ key: 'all', label: 'すべて' },
        ...[ ...new Map(QUOTES_DATA.map(q => [q.personKey, q.person])) ]
            .map(([key, label]) => ({ key, label }))
    ];

    const filterWrap = document.getElementById('quotes-person-filters');
    filterWrap.innerHTML = persons.map(p =>
        `<button class="quotes-person-btn ${p.key === 'all' ? 'active' : ''}" data-person="${p.key}">${p.label}</button>`
    ).join('');

    filterWrap.querySelectorAll('.quotes-person-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            filterWrap.querySelectorAll('.quotes-person-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            update();
        });
    });

    document.getElementById('quotes-search').addEventListener('input', update);
    document.getElementById('fav-only').addEventListener('change', update);

    update();
});
