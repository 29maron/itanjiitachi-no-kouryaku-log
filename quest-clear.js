/**
 * クエストクリア管理
 * - 詳細ページ: 回答を入力してクリアボタンを押すとフラグ保存＆スタンプ表示
 * - トップページ: クリア済みのクエストカードにバッジを表示
 */

const CLEAR_PREFIX = 'quest_clear_';

function isCleared(questKey) {
    return !!localStorage.getItem(CLEAR_PREFIX + questKey);
}

function saveCleared(questKey, answer) {
    localStorage.setItem(CLEAR_PREFIX + questKey, JSON.stringify({
        clearedAt: new Date().toISOString(),
        answer: answer,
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

document.addEventListener('DOMContentLoaded', () => {

    // ── 詳細ページのクリア処理 ──────────────────────────
    const actionEl = document.querySelector('.quest-action[data-quest]');
    if (actionEl) {
        const questKey = actionEl.dataset.quest;

        // 既にクリア済みなら復元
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
            saveCleared(questKey, answer);
            showClearedState(actionEl, answer);
        });
    }

    // ── トップページのクリアバッジ表示 ──────────────────
    document.querySelectorAll('.quest-card[data-quest]').forEach(card => {
        if (isCleared(card.dataset.quest)) {
            card.classList.add('is-cleared');
            // バッジを挿入（重複防止）
            if (!card.querySelector('.clear-badge')) {
                const badge = document.createElement('div');
                badge.className = 'clear-badge';
                badge.textContent = '✓ CLEAR';
                card.appendChild(badge);
            }
        }
    });

});
