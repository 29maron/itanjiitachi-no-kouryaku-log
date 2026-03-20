/**
 * タイムライン描画エンジン
 * timeline-data.js のデータを元にバーチャートを描画する
 */

const PX = 5;          // 1年あたりのピクセル数
const AXIS_W = 60;     // 年軸の幅
const COL_W = 34;      // バーの幅
const COL_GAP = 6;     // バー間のギャップ
const COL_FULL = COL_W + COL_GAP;
const PAD_TOP = 30;
// データから年範囲を自動算出（DOMContentLoaded後に使う）
let START = 1450;
let END   = 1970;
let TOTAL_H = (END - START) * PX + PAD_TOP + 30;

let reversed = localStorage.getItem('tl_reversed') === 'true';  // true = 新しい年代が上

function yearToY(y) {
    if (reversed) {
        return (END - y) * PX + PAD_TOP;
    }
    return (y - START) * PX + PAD_TOP;
}

/** 重なりを避けて各人物に列番号(col)を割り当てる */
function packColumns(persons) {
    const sorted = [...persons].sort((a, b) => a.born - b.born);
    const colEnds = []; // colEnds[i] = その列で最も遅い died 年
    return sorted.map(p => {
        let col = 0;
        while (colEnds[col] !== undefined && colEnds[col] > p.born - 8) col++;
        colEnds[col] = p.died;
        return { ...p, col };
    });
}

function render(activeCategories) {
    const canvas = document.getElementById('tl-canvas');
    const persons = TIMELINE_PERSONS.filter(p => activeCategories.has(p.category));
    const packed = packColumns(persons);
    const numCols = packed.reduce((m, p) => Math.max(m, p.col + 1), 1);
    const canvasW = AXIS_W + numCols * COL_FULL + 20;

    canvas.style.width = canvasW + 'px';
    canvas.style.height = TOTAL_H + 'px';
    canvas.innerHTML = '';

    // ── 年軸 + グリッド線 ──────────────────────────────
    for (let y = START; y <= END; y += 10) {
        const isMajor = y % 50 === 0;

        // ラベル（50年ごと）
        if (isMajor) {
            const label = document.createElement('div');
            label.className = 'tl-year-label';
            label.textContent = y;
            label.style.top = yearToY(y) + 'px';
            canvas.appendChild(label);
        }

        // グリッド線
        const line = document.createElement('div');
        line.className = isMajor ? 'tl-grid-line tl-grid-major' : 'tl-grid-line';
        line.style.top = yearToY(y) + 'px';
        line.style.left = AXIS_W + 'px';
        line.style.width = (numCols * COL_FULL + 10) + 'px';
        canvas.appendChild(line);
    }

    // ── 人物バー ────────────────────────────────────────
    const tooltip = document.getElementById('tl-tooltip');

    packed.forEach(p => {
        const barH = Math.max((p.died - p.born) * PX, 22);
        const color = TIMELINE_CATEGORIES[p.category].color;
        const hasPage = p.pageUrl && p.pageUrl !== '#';

        const bar = document.createElement('div');
        bar.className = 'tl-bar' + (hasPage ? ' tl-bar-link' : '');
        bar.style.left   = (AXIS_W + p.col * COL_FULL) + 'px';
        // 逆順のときはdiedを基準にtopを計算し、バーが下に伸びるようにする
        bar.style.top    = (reversed ? yearToY(p.died) : yearToY(p.born)) + 'px';
        bar.style.height = barH + 'px';
        bar.style.width  = COL_W + 'px';
        bar.style.background = color;

        // 国旗
        const flag = document.createElement('span');
        flag.className = 'tl-flag';
        flag.textContent = p.country;
        bar.appendChild(flag);

        // 名前（縦書き）
        const name = document.createElement('span');
        name.className = 'tl-name';
        name.textContent = p.nameJa;
        bar.appendChild(name);

        // ツールチップ
        bar.addEventListener('mouseenter', () => {
            tooltip.querySelector('.tl-tt-name').textContent = p.nameJa;
            tooltip.querySelector('.tl-tt-en').textContent = p.name;
            tooltip.querySelector('.tl-tt-years').textContent = p.born + ' – ' + p.died;
            tooltip.querySelector('.tl-tt-cat').textContent = TIMELINE_CATEGORIES[p.category].label;
            tooltip.querySelector('.tl-tt-desc').textContent = p.desc || '';
            tooltip.querySelector('.tl-tt-hint').textContent = hasPage ? '→ クリックで詳細へ' : '';
            tooltip.style.display = 'block';
        });
        bar.addEventListener('mousemove', (e) => {
            tooltip.style.left = (e.clientX + 16) + 'px';
            tooltip.style.top  = (e.clientY - 10) + 'px';
        });
        bar.addEventListener('mouseleave', () => {
            tooltip.style.display = 'none';
        });

        // 詳細ページへ遷移
        if (hasPage) {
            bar.addEventListener('click', () => { window.location.href = p.pageUrl; });
        }

        canvas.appendChild(bar);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    // ── カテゴリフィルター生成 ────────────────────────
    const legend = document.getElementById('tl-legend');
    const activeCategories = new Set(Object.keys(TIMELINE_CATEGORIES));

    Object.entries(TIMELINE_CATEGORIES).forEach(([key, cat]) => {
        const btn = document.createElement('button');
        btn.className = 'tl-cat-btn active';
        btn.dataset.cat = key;
        btn.style.setProperty('--cat-color', cat.color);
        btn.innerHTML = '<span class="tl-cat-dot"></span>' + cat.label;

        btn.addEventListener('click', () => {
            btn.classList.toggle('active');
            if (activeCategories.has(key)) activeCategories.delete(key);
            else activeCategories.add(key);
            render(activeCategories);
        });
        legend.appendChild(btn);
    });

    // ── 年代順トグルボタン ────────────────────────────
    const orderBtn = document.createElement('button');
    orderBtn.className = 'tl-order-btn' + (reversed ? ' reversed' : '');
    orderBtn.textContent = reversed ? '↑ 新しい順' : '↓ 古い順';
    orderBtn.addEventListener('click', () => {
        reversed = !reversed;
        localStorage.setItem('tl_reversed', reversed);
        orderBtn.textContent = reversed ? '↑ 新しい順' : '↓ 古い順';
        orderBtn.classList.toggle('reversed', reversed);
        render(activeCategories);
    });
    legend.appendChild(orderBtn);

    // データから年範囲を自動計算
    const allBorn = TIMELINE_PERSONS.map(p => p.born);
    const allDied = TIMELINE_PERSONS.map(p => p.died);
    START = Math.floor(Math.min(...allBorn) / 50) * 50;       // 50年刻みで切り下げ
    END   = Math.ceil(Math.max(...allDied) / 50) * 50 + 20;   // 50年刻みで切り上げ+余白
    TOTAL_H = (END - START) * PX + PAD_TOP + 30;

    // ── 年代5分割ナビ ────────────────────────────────
    const eraNav = document.getElementById('tl-era-nav');
    const outer  = document.getElementById('tl-outer');
    const ERA_COUNT = 5;
    const span = END - START;
    const step = Math.ceil(span / ERA_COUNT);

    for (let i = 0; i < ERA_COUNT; i++) {
        const eraStart = START + step * i;
        const eraEnd   = Math.min(START + step * (i + 1), END);
        const btn = document.createElement('button');
        btn.className = 'tl-era-btn';
        btn.textContent = eraStart + ' – ' + eraEnd;
        btn.addEventListener('click', () => {
            // canvas内の対象年の位置を算出し、ページ全体をスクロール
            const canvas = document.getElementById('tl-canvas');
            const targetY = yearToY(reversed ? eraEnd : eraStart);
            const canvasRect = canvas.getBoundingClientRect();
            const scrollTarget = window.scrollY + canvasRect.top + targetY - 20;
            window.scrollTo({ top: scrollTarget, behavior: 'smooth' });
        });
        eraNav.appendChild(btn);
    }

    render(activeCategories);
});
