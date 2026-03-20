/**
 * クエストクリア管理
 * - 詳細ページ: 回答を入力してクリアボタンを押すとフラグ保存＆スタンプ表示
 * - トップページ: クリア済みのクエストカードにバッジを表示
 * - クイズ/記述モード対応
 */

const CLEAR_PREFIX = 'quest_clear_';
const HISTORY_KEY = 'quest_view_history';

function getQuestMode() {
    return localStorage.getItem('quest_mode') || 'written';
}

function isCleared(questKey) {
    return !!localStorage.getItem(CLEAR_PREFIX + questKey);
}

function saveCleared(questKey, answer, mode) {
    localStorage.setItem(CLEAR_PREFIX + questKey, JSON.stringify({
        clearedAt: new Date().toISOString(),
        answer: answer,
        mode: mode || 'written',
    }));
}

function getSavedAnswer(questKey) {
    try {
        const data = JSON.parse(localStorage.getItem(CLEAR_PREFIX + questKey));
        return data?.answer ?? '';
    } catch { return ''; }
}

function showClearedState(actionEl, answer) {
    const textarea = actionEl.querySelector('.quest-answer-input');
    const btn      = actionEl.querySelector('.quest-clear-btn');
    const stamp    = actionEl.querySelector('.quest-clear-stamp');
    const msg      = actionEl.querySelector('.quest-cleared-msg');

    if (textarea) textarea.value = answer;
    if (btn)      btn.textContent = '✏️ 回答を更新する';
    if (stamp)    stamp.style.display = 'block';
    if (msg)      msg.style.display   = 'block';
    actionEl.classList.add('is-cleared');
}

function showExpStatsLink(actionEl) {
    if (!actionEl.querySelector('.exp-stats-link')) {
        const link = document.createElement('a');
        link.href = 'exp-stats.html';
        link.className = 'btn-primary exp-stats-link';
        link.textContent = '📊 獲得EXPを確認する';
        link.style.marginTop = '1rem';
        link.style.display = 'inline-block';
        actionEl.appendChild(link);
    }
}

/** 関連偉人データ（スキルベース） */
const HERO_SKILLS = {
    copernicus: { name: 'コペルニクス', skills: ['サイエンスの本質', '宇宙論'] },
    galileo:    { name: 'ガリレオ', skills: ['サイエンスの本質', '宇宙論', '古典力学'] },
    kepler:     { name: 'ケプラー', skills: ['サイエンスの本質', '宇宙論'] },
    newton:     { name: 'ニュートン', skills: ['サイエンスの本質', '古典力学', '宇宙論'] },
    faraday:    { name: 'ファラデー', skills: ['テクノロジーとの接続', '電磁気学'] },
    maxwell:    { name: 'マクスウェル', skills: ['電磁気学', 'テクノロジーとの接続'] },
    einstein:   { name: 'アインシュタイン', skills: ['量子力学', '宇宙論'] },
    curie:      { name: 'キュリー', skills: ['基礎化学', '有機化学'] },
    darwin:     { name: 'ダーウィン', skills: ['分子細胞生物学', '環境・生態学'] },
    mendel:     { name: 'メンデル', skills: ['分子細胞生物学'] },
    jobs:       { name: 'ジョブズ', skills: ['イノベーション論', '事業創造力'] },
    honda:      { name: '本田宗一郎', skills: ['事業創造力', 'リーダー・マインド'] },
    ford:       { name: 'フォード', skills: ['課題解決力', '事業創造力'] },
    disney:     { name: 'ディズニー', skills: ['イノベーション論', 'テクノロジーとの接続'] },
    chanel:     { name: 'シャネル', skills: ['リーダー・マインド', 'イノベーション論'] },
    edison:     { name: 'エジソン', skills: ['テクノロジーとの接続', '課題解決力'] },
    ando:       { name: '安藤百福', skills: ['課題解決力', 'リーダー・マインド'] },
    tesla:      { name: 'テスラ', skills: ['電磁気学', 'テクノロジーとの接続'] },
    kroc:       { name: 'レイ・クロック', skills: ['財務基礎', 'ビジネスの急所'] },
    ino:        { name: '伊能忠敬', skills: ['サイエンスの本質', '情報理論'] },
    wright:     { name: 'ライト兄弟', skills: ['テクノロジーとの接続', '事業創造力'] },
    watson:     { name: 'ワトソン', skills: ['分子細胞生物学', '事業創造力'] },
    turing:     { name: 'チューリング', skills: ['情報理論', '量子力学'] },
    son:        { name: '孫正義', skills: ['イノベーション論', '財務基礎'] },
    musk:       { name: 'マスク', skills: ['課題解決力', '事業創造力'] },
    morita:     { name: '盛田昭夫', skills: ['イノベーション論', '課題解決力'] },
    toyoda:     { name: '豊田佐吉', skills: ['課題解決力', '事業創造力'] },
    nadella:    { name: 'ナデラ', skills: ['リーダー・マインド', '情報理論'] },
    yanai:      { name: '柳井正', skills: ['事業創造力', '財務基礎'] },
    feynman:    { name: 'ファインマン', skills: ['サイエンスの本質', '量子力学'] }
};

/** 関連偉人ポップアップを表示 */
function showRelatedHeroes(questKey) {
    const current = HERO_SKILLS[questKey];
    if (!current) return;

    // スキルの重複数でスコアリング
    const scored = [];
    for (const [key, hero] of Object.entries(HERO_SKILLS)) {
        if (key === questKey) continue;
        if (isCleared(key)) continue; // クリア済みは除外
        const overlap = hero.skills.filter(s => current.skills.includes(s)).length;
        if (overlap > 0) scored.push({ key, name: hero.name, overlap, skills: hero.skills });
    }
    scored.sort((a, b) => b.overlap - a.overlap);
    const top3 = scored.slice(0, 3);
    if (top3.length === 0) return;

    // ポップアップ作成
    const overlay = document.createElement('div');
    overlay.className = 'related-overlay';

    const popup = document.createElement('div');
    popup.className = 'related-popup';
    popup.innerHTML =
        '<h3 class="related-title">Next Quest</h3>' +
        '<p class="related-subtitle">' + current.name + 'と同じスキルを持つ偉人たち</p>' +
        '<div class="related-cards">' +
        top3.map(h =>
            '<a href="quest-detail-' + h.key + '.html" class="related-card">' +
            '<img src="assets/' + h.key + '_who.png" alt="' + h.name + '" class="related-img">' +
            '<span class="related-name">' + h.name + '</span>' +
            '<span class="related-skills">' + h.skills.join(' / ') + '</span>' +
            '</a>'
        ).join('') +
        '</div>' +
        '<div class="related-actions">' +
        '<button class="btn-primary related-close-btn">Close</button>' +
        '<a href="exp-stats.html" class="btn-primary exp-stats-link">EXP Stats</a>' +
        '</div>';

    overlay.appendChild(popup);
    document.body.appendChild(overlay);

    // 表示アニメーション
    requestAnimationFrame(() => overlay.classList.add('show'));

    // 閉じる
    overlay.querySelector('.related-close-btn').addEventListener('click', () => {
        overlay.classList.remove('show');
        setTimeout(() => overlay.remove(), 300);
    });
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            overlay.classList.remove('show');
            setTimeout(() => overlay.remove(), 300);
        }
    });
}

/** クイズUIを描画 */
function renderQuizUI(actionEl, questKey) {
    if (typeof QUIZ_DATA === 'undefined' || !QUIZ_DATA[questKey]) return false;

    const quizData = QUIZ_DATA[questKey];
    const textarea = actionEl.querySelector('.quest-answer-input');
    if (textarea) textarea.style.display = 'none';

    const quizContainer = document.createElement('div');
    quizContainer.className = 'quiz-container';

    quizData.questions.forEach((q, i) => {
        const qBlock = document.createElement('div');
        qBlock.className = 'quiz-question';
        qBlock.innerHTML =
            '<p class="quiz-q-text"><strong>Q' + (i + 1) + '.</strong> ' + q.q + '</p>' +
            '<div class="quiz-choices">' +
            q.choices.map((c, ci) =>
                '<label class="quiz-choice">' +
                '<input type="radio" name="quiz-' + questKey + '-' + i + '" value="' + ci + '">' +
                '<span>' + c + '</span>' +
                '</label>'
            ).join('') +
            '</div>' +
            '<p class="quiz-feedback" style="display:none;"></p>';
        quizContainer.appendChild(qBlock);
    });

    const btn = actionEl.querySelector('.quest-clear-btn');
    btn.parentNode.insertBefore(quizContainer, btn);

    return true;
}

/** クイズの正誤を判定 */
function validateQuiz(actionEl, questKey) {
    const quizData = QUIZ_DATA[questKey];
    let allCorrect = true;
    let allAnswered = true;

    quizData.questions.forEach((q, i) => {
        const selected = actionEl.querySelector('input[name="quiz-' + questKey + '-' + i + '"]:checked');
        const choices = actionEl.querySelectorAll('input[name="quiz-' + questKey + '-' + i + '"]');
        const feedback = actionEl.querySelectorAll('.quiz-feedback')[i];

        // リセット
        choices.forEach(c => {
            c.closest('.quiz-choice').classList.remove('is-correct', 'is-wrong');
        });

        if (!selected) {
            allAnswered = false;
            if (feedback) {
                feedback.style.display = 'block';
                feedback.textContent = '回答を選択してください';
                feedback.style.color = '#c49a45';
            }
            return;
        }

        const selectedVal = parseInt(selected.value, 10);
        if (selectedVal === q.answer) {
            selected.closest('.quiz-choice').classList.add('is-correct');
            if (feedback) {
                feedback.style.display = 'block';
                feedback.textContent = '正解！';
                feedback.style.color = '#2a7a2a';
            }
        } else {
            allCorrect = false;
            selected.closest('.quiz-choice').classList.add('is-wrong');
            // 正解も表示
            choices[q.answer].closest('.quiz-choice').classList.add('is-correct');
            if (feedback) {
                feedback.style.display = 'block';
                feedback.textContent = '不正解… 正解は「' + q.choices[q.answer] + '」';
                feedback.style.color = '#8b2614';
            }
        }
    });

    return { allCorrect, allAnswered };
}

/** クイズクリア済み状態の復元 */
function showQuizClearedState(actionEl, questKey) {
    const stamp = actionEl.querySelector('.quest-clear-stamp');
    const msg   = actionEl.querySelector('.quest-cleared-msg');
    const btn   = actionEl.querySelector('.quest-clear-btn');

    if (stamp) stamp.style.display = 'block';
    if (msg)   msg.style.display   = 'block';
    if (btn)   btn.textContent = '✏️ もう一度挑戦する';
    actionEl.classList.add('is-cleared');
}

/** 閲覧履歴を記録 */
function recordView(questKey) {
    let history = [];
    try {
        history = JSON.parse(localStorage.getItem(HISTORY_KEY)) || [];
    } catch {}
    // 同じクエストの古い履歴を除去して先頭に追加
    history = history.filter(h => h.key !== questKey);
    history.unshift({ key: questKey, viewedAt: new Date().toISOString() });
    // 最大100件に制限
    if (history.length > 100) history = history.slice(0, 100);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
}

document.addEventListener('DOMContentLoaded', () => {

    // ── クイズデータを動的ロード ──────────────────────────
    function loadQuizData() {
        return new Promise((resolve) => {
            if (typeof QUIZ_DATA !== 'undefined') { resolve(); return; }
            const s = document.createElement('script');
            s.src = 'quiz-data.js';
            s.onload = resolve;
            s.onerror = resolve;
            document.head.appendChild(s);
        });
    }

    // ── 詳細ページのクリア処理 ──────────────────────────
    const actionEl = document.querySelector('.quest-action[data-quest]');
    if (actionEl) {
        const questKey = actionEl.dataset.quest;

        // 閲覧履歴を記録
        recordView(questKey);
        const mode = getQuestMode();

        if (mode === 'quiz') {
            loadQuizData().then(() => {
                const quizRendered = renderQuizUI(actionEl, questKey);

                if (quizRendered) {
                    // クイズモード
                    if (isCleared(questKey)) {
                        showQuizClearedState(actionEl, questKey);
                    }

                    const btn = actionEl.querySelector('.quest-clear-btn');
                    btn?.addEventListener('click', () => {
                        const result = validateQuiz(actionEl, questKey);
                        if (!result.allAnswered) return;
                        if (result.allCorrect) {
                            saveCleared(questKey, 'quiz-clear', 'quiz');
                            showQuizClearedState(actionEl, questKey);
                            showExpStatsLink(actionEl);
                            showRelatedHeroes(questKey);
                        }
                    });
                } else {
                    // クイズデータがない場合は記述モードにフォールバック
                    initWrittenMode(actionEl, questKey);
                }
            });
        } else {
            // 記述モード
            initWrittenMode(actionEl, questKey);
        }
    }

    function initWrittenMode(actionEl, questKey) {
        if (isCleared(questKey)) {
            showClearedState(actionEl, getSavedAnswer(questKey));
        }

        const btn = actionEl.querySelector('.quest-clear-btn');
        btn?.addEventListener('click', () => {
            const textarea = actionEl.querySelector('.quest-answer-input');
            const answer = textarea?.value.trim() ?? '';
            if (!answer) {
                textarea?.focus();
                textarea?.classList.add('input-error');
                setTimeout(() => textarea?.classList.remove('input-error'), 800);
                return;
            }
            const wasAlreadyCleared = isCleared(questKey);
            saveCleared(questKey, answer, 'written');
            showClearedState(actionEl, answer);
            showExpStatsLink(actionEl);
            if (!wasAlreadyCleared) {
                showRelatedHeroes(questKey);
            }
        });
    }

    // ── トップページのクリアバッジ表示 ──────────────────
    document.querySelectorAll('[data-quest]').forEach(el => {
        if (el.closest('.quest-action')) return;
        if (isCleared(el.dataset.quest)) {
            el.classList.add('is-cleared');
        }
    });

});
