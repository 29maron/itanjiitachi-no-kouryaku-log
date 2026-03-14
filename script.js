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
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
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
});
