# メディアサイト「異端児たちの攻略ログ」— Claude向け設定

## プロジェクト概要

RPG風デザインのメディアサイト。歴史上の人物をクエスト形式で紹介する。

## ファイル構成

```
media_site/
├── index.html           # トップページ（Quest Board）
├── quest-detail.html    # クエスト詳細テンプレート（古い版）
├── quest-detail-mendel.html  # メンデル詳細
├── quest-detail-watson.html  # ワトソン詳細
├── styles.css           # 共通スタイル
├── script.js            # IntersectionObserver によるフェードイン制御
└── assets/              # 640x640px の PNG 画像（hero-bg, mendel_*, watson_*）
```

## CSS アーキテクチャの重要ポイント

### フェードイン機構（`.fade-in`）
- `paper-scroll` は `class="paper-scroll fade-in"` を持ち、**初期状態は `opacity: 0`**
- `script.js` の `IntersectionObserver` が要素をビューポートで検出すると `.visible` クラスを付与して表示
- **注意**: `threshold` が大きすぎる（0.15以上）と、背の高い要素では15%が画面に収まらず**永遠に表示されない**ことがある
- 現在の設定: `threshold: 0.05`, `rootMargin: "0px"` → ほぼ即座に発火

### クエスト詳細ページのレイアウト
```
.quest-content-area（暗い背景）
  └─ .container.container-narrow（max-width: 800px）
       └─ .paper-scroll.fade-in（羊皮紙カード、padding: 5rem 4rem）
            └─ .quest-section（×5セクション + resources）
                 └─ .quest-section-content（flex）
                      ├─ .quest-section-image（flex: 0 0 280px）← 画像
                      └─ .quest-section-text（flex: 1 ≈ 296px）← テキスト
                           └─ .quest-log-meta（grid）← WHEN セクションのみ
```

### `quest-log-meta` の幅計算
- `paper-scroll` 内幅: 800 - 64（container padding）- 128（scroll padding）= **608px**
- `quest-section-image`: 280px + gap 32px → `quest-section-text` は **296px**
- `quest-log-meta` は `quest-section-text` 内にある → 内幅は最大 **248px**
- **`1fr 1fr` にすると1列あたり約108px → 極端に狭くなる**
- 現在は `grid-template-columns: 1fr`（縦積み）に設定済み

## デバッグ手順

### コンテンツが表示されない（真っ暗）場合
まず `fade-in` が原因か確認する：
```css
/* styles.css の末尾に一時追加してリロード */
.fade-in { opacity: 1 !important; transform: none !important; }
```
→ コンテンツが見えたら `IntersectionObserver` の問題。`script.js` の `threshold` や `rootMargin` を調整する。

### レイアウト確認
スクリーンショットより **Chrome DevTools の Elements タブ** で直接確認する方が確実。

## git 操作の注意

- `git checkout styles.css` は **styles.css だけ** を戻す
- 「前のコミットに戻す」と言われたら `git status` で全変更ファイルを確認し、**すべてのファイルを明示的に戻す**
- `git checkout .` でワーキングディレクトリ全体を戻せる

## デザイントークン（主要カラー）

| 変数 | 値 | 用途 |
|---|---|---|
| `--clr-bg-parchment` | `#f4ecd8` | 本文背景（羊皮紙） |
| `--clr-bg-dark` | `#1a1815` | セクション背景（暗） |
| `--clr-primary` | `#8b2614` | 封蝋レッド（見出し） |
| `--clr-accent` | `#c49a45` | 真鍮ゴールド（装飾） |
| `--clr-text-light` | `#e4dccc` | ヒーロー上のテキスト |
