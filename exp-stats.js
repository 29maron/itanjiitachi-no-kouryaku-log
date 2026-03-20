/**
 * 獲得EXP集計・棒グラフ表示
 * クリア済みクエストのEXPをスキル別に集計してバーチャートで描画する
 */
document.addEventListener('DOMContentLoaded', () => {
    const chartEl = document.getElementById('exp-chart');
    const totalEl = document.getElementById('exp-total-value');
    if (!chartEl || !totalEl) return;

    // クエストカードからEXPデータを収集
    const questCards = document.querySelectorAll('.quest-card[data-quest]');
    const expBySkill = {};
    let totalExp = 0;

    questCards.forEach(card => {
        const questKey = card.dataset.quest;
        if (!isCleared(questKey)) return;

        const rewardEl = card.querySelector('.reward');
        if (!rewardEl) return;

        // "EXP: サイエンスの本質 +500" のようなテキストをパース
        const text = rewardEl.textContent.trim();
        const match = text.match(/EXP:\s*(.+?)\s*\+(\d+)/);
        if (!match) return;

        const skill = match[1];
        const exp = parseInt(match[2], 10);

        expBySkill[skill] = (expBySkill[skill] || 0) + exp;
        totalExp += exp;
    });

    // 合計EXP表示
    totalEl.textContent = totalExp.toLocaleString();

    // クリア済み偉人のキーを収集
    const clearedHeroes = [];
    questCards.forEach(card => {
        if (isCleared(card.dataset.quest)) clearedHeroes.push(card.dataset.quest);
    });

    // データがない場合
    if (totalExp === 0) return;

    // 棒グラフを描画
    const maxExp = Math.max(...Object.values(expBySkill));
    const entries = Object.entries(expBySkill).sort((a, b) => b[1] - a[1]);

    // スキルごとの色マップ
    const colors = [
        '#c49a45', '#8b2614', '#6b8e23', '#4682b4', '#9370db',
        '#cd853f', '#2e8b57', '#b8860b', '#708090', '#d2691e',
        '#556b2f', '#8fbc8f', '#bc8f8f', '#5f9ea0', '#daa520',
        '#a0522d', '#7b68ee', '#3cb371'
    ];

    let html = '';
    entries.forEach(([skill, exp], i) => {
        const pct = (exp / maxExp) * 100;
        const color = colors[i % colors.length];
        html += `
            <div class="exp-bar-row">
                <span class="exp-bar-label">${skill}</span>
                <div class="exp-bar-track">
                    <div class="exp-bar-fill" style="width:${pct}%;background:${color};" data-exp="${exp}">
                        <span class="exp-bar-value">+${exp.toLocaleString()}</span>
                    </div>
                </div>
            </div>`;
    });

    chartEl.innerHTML = html;

    // アニメーション: バーを0%から伸ばす
    requestAnimationFrame(() => {
        chartEl.querySelectorAll('.exp-bar-fill').forEach(bar => {
            const target = bar.style.width;
            bar.style.width = '0%';
            bar.style.transition = 'width 0.8s ease-out';
            requestAnimationFrame(() => {
                bar.style.width = target;
            });
        });
    });

    // ── スキル解説の生成 ──
    const analysisEl = document.getElementById('skill-analysis');
    if (!analysisEl || entries.length === 0) return;

    // スキルごとの仕事への落とし込み説明（偉人の特徴ベース）
    const SKILL_WORK_DESC = {
        'サイエンスの本質': {
            title: '本質を見抜く観察眼',
            desc: 'コペルニクスが1400年の常識を疑い、ケプラーが70回以上の仮説を棄却したように、あなたは「当たり前」を鵜呑みにせず、データと事実から真実を見出す力を身につけつつあります。仕事では、表面的なKPIに惑わされず「本当に重要な指標は何か」を問い続ける姿勢として活きます。',
            heroes: ['copernicus', 'kepler', 'feynman', 'galileo', 'ino']
        },
        'テクノロジーとの接続': {
            title: '技術を価値に翻訳する力',
            desc: 'ファラデーが実験から電磁誘導を発見し、エジソンが6000種の素材を試して実用化したように、あなたは「技術そのもの」ではなく「技術が人の役に立つ形」を設計する力を磨いています。新しいツールやAIを導入する際に、技術スペックではなくユーザー体験で語れるようになります。',
            heroes: ['faraday', 'edison', 'maxwell', 'disney', 'wright']
        },
        '古典力学': {
            title: 'システムの構造を設計する力',
            desc: 'ニュートンがリンゴの落下と月の軌道を同じ法則で統一したように、あなたはバラバラに見える事象の裏にある共通構造を見抜く力を得ています。業務設計やプロセス改善で「なぜこの仕組みはこう動くのか」を原理から理解し、根本的な改善提案ができるようになります。',
            heroes: ['newton', 'galileo']
        },
        '波動論': {
            title: '見えない力の伝播を読む力',
            desc: '波が障害物を回り込み、共鳴で増幅するように、あなたは目に見えない影響の広がり方を読む感覚を鍛えています。組織内の情報の伝わり方、市場トレンドの波及パターンなど「見えない流れ」を察知する力として仕事に活きます。',
            heroes: []
        },
        '電磁気学': {
            title: 'インフラを根本から設計する力',
            desc: 'テスラが「交流送電こそがシステム全体の最適解」と見抜き、ファラデーが目に見えない「場」の概念を生んだように、あなたは部分最適ではなくインフラレベルで物事を設計する視点を持ち始めています。チームの仕組み、ワークフロー全体を俯瞰して本当のボトルネックを解消できます。',
            heroes: ['tesla', 'faraday', 'maxwell']
        },
        '量子力学': {
            title: '不確実性の中で判断する力',
            desc: 'アインシュタインが思考実験だけで時空の法則を書き換え、ファインマンが「わからないことを面白がる」姿勢で創造性を発揮したように、あなたは正解がない状況でも仮説を立てて前に進む力を鍛えています。不確実なビジネス環境での意思決定の質が上がります。',
            heroes: ['einstein', 'feynman', 'turing']
        },
        '宇宙論': {
            title: '最大スケールで俯瞰する力',
            desc: 'コペルニクスが地球中心の世界観を捨て、アインシュタインが時空そのものを再定義したように、あなたは「自分の立っている前提」を疑い、より大きなスケールで物事を見直す力を身につけています。事業の全体像を俯瞰し、局所的な争いに巻き込まれない判断ができるようになります。',
            heroes: ['copernicus', 'einstein', 'newton', 'kepler', 'galileo']
        },
        '基礎化学': {
            title: '物質レベルで本質を掴む力',
            desc: 'キュリーが数トンの鉱石から目に見えない放射性元素を精製したように、あなたは膨大な情報の中から本質的な要素を抽出する粘り強さを身につけています。大量のデータや複雑な状況から「本当に重要な変数」を見つけ出す分析力として発揮されます。',
            heroes: ['curie']
        },
        '有機化学': {
            title: '複雑な構造を組み立てる力',
            desc: '有機分子が特定の組み合わせで全く新しい性質を生むように、あなたは既存の要素を組み合わせて新しい価値を設計する力を磨いています。チームメンバーの強みの組み合わせ、事業要素の再構成など、組み合わせの妙で成果を出せるようになります。',
            heroes: ['curie']
        },
        '分子細胞生物学': {
            title: '生命のアルゴリズムを読む力',
            desc: 'メンデルが28,000株の豆から3:1の法則を発見し、ワトソンが他者のデータを統合してDNA構造を解明したように、あなたは膨大なデータの中に隠れたパターンを見つけ出す力を得ています。顧客行動データ、市場トレンドの中から再現可能な法則を抽出し、戦略に活かせます。',
            heroes: ['mendel', 'watson', 'darwin']
        },
        '環境・生態学': {
            title: '適応と進化の法則を活かす力',
            desc: 'ダーウィンが5年の航海と20年の熟慮から「環境に適応したものが生き残る」と見出したように、あなたは変化する環境の中で何が生き残り、何が淘汰されるかを見極める力を鍛えています。市場の変化を読み、自社のポジションを柔軟に進化させる判断力として仕事に活きます。',
            heroes: ['darwin']
        },
        '情報理論': {
            title: '問題をモデル化して仕組みで解く力',
            desc: 'チューリングが1590京通りの暗号をモデル化で解読し、伊能忠敬が歩幅という単純な計測で日本地図を完成させたように、あなたは複雑な問題を正しく抽象化し、再現可能な仕組みに変換する力を身につけています。属人的な業務を自動化し、スケーラブルなシステムを設計できるようになります。',
            heroes: ['turing', 'ino', 'nadella']
        },
        'イノベーション論': {
            title: '異分野を掛け合わせて新しい価値を創る力',
            desc: 'ジョブズが技術をライフスタイルに翻訳し、ディズニーが音声同期をアニメに掛け合わせ、盛田昭夫が録音機能を「引く」ことでウォークマンを創ったように、あなたは既存の要素の新しい組み合わせで価値を生む力を磨いています。自分の専門外の技術やアイデアを自分のフィールドに持ち込む発想力が武器になります。',
            heroes: ['jobs', 'disney', 'morita', 'son', 'chanel']
        },
        '課題解決力': {
            title: '問題を原理から分解して突破する力',
            desc: 'フォードが職人技を工程に分解して組立ラインを発明し、マスクがロケットの原材料費を2%と見抜いて宇宙産業を変革したように、あなたは「なぜ高いのか」「なぜ遅いのか」を原理レベルまで分解して解く力を得ています。豊田佐吉の5 Whysのように、表面でなく根本原因を突き止めて本質的な改善ができます。',
            heroes: ['ford', 'musk', 'toyoda', 'edison', 'ando']
        },
        '事業創造力': {
            title: 'ゼロからビジネスを設計しスケールさせる力',
            desc: '本田宗一郎が妻の自転車にエンジンを積むところから世界企業を創り、柳井正が地方の紳士服店から「LifeWear」で世界を制したように、あなたは小さな実験から始めてスケールさせるプロセスを理解しています。完璧を待たず、まずMVPを作って市場に問い、高速で改善を回す実行力が身につきます。',
            heroes: ['honda', 'yanai', 'musk', 'wright', 'watson', 'ford']
        },
        '財務基礎': {
            title: '数字でレバレッジを効かせる力',
            desc: '孫正義が学生時代に特許を売って資金を作り、レイ・クロックが他人のシステムをフランチャイズで世界展開したように、あなたは自分の労働力ではなく仕組みと数字で価値を増幅させる思考を身につけています。投資対効果を数字で語り、最小のリソースで最大の成果を出すレバレッジ思考が武器になります。',
            heroes: ['son', 'kroc', 'yanai']
        },
        'ビジネスの急所': {
            title: '市場の構造的な勝ち筋を見抜く力',
            desc: 'レイ・クロックがマクドナルド兄弟の「システム」を一目で見抜いたように、あなたは市場の中で最もレバレッジが効くポイント——構造的な急所——を見つける力を鍛えています。競合と同じ土俵で戦うのではなく、ゲームのルールそのものを変える視点で戦略を立てられるようになります。',
            heroes: ['kroc']
        },
        'リーダー・マインド': {
            title: '常識を壊し、仲間を巻き込んで前に進む力',
            desc: 'シャネルがコルセットという「業界の常識」を廃止し、ナデラがWindows中心主義を捨ててMicrosoftの時価総額を10倍にしたように、あなたは「過去の成功体験」に縛られず、新しい前提でチームを導く力を身につけています。安藤百福が48歳から再出発したように、年齢や環境を言い訳にしない覚悟が最大の武器です。',
            heroes: ['chanel', 'nadella', 'ando', 'honda']
        }
    };

    // クリアした偉人に基づいてスキル説明をパーソナライズ
    const HERO_NAMES = {
        copernicus: 'コペルニクス', galileo: 'ガリレオ', kepler: 'ケプラー',
        newton: 'ニュートン', faraday: 'ファラデー', maxwell: 'マクスウェル',
        einstein: 'アインシュタイン', curie: 'キュリー', darwin: 'ダーウィン',
        mendel: 'メンデル', jobs: 'ジョブズ', honda: '本田宗一郎',
        ford: 'フォード', disney: 'ディズニー', chanel: 'シャネル',
        edison: 'エジソン', ando: '安藤百福', tesla: 'テスラ',
        kroc: 'レイ・クロック', ino: '伊能忠敬', wright: 'ライト兄弟',
        watson: 'ワトソン', turing: 'チューリング', son: '孫正義',
        musk: 'マスク', morita: '盛田昭夫', toyoda: '豊田佐吉',
        nadella: 'ナデラ', yanai: '柳井正', feynman: 'ファインマン'
    };

    let analysisHtml = '<h3 class="analysis-heading">Your Skill Profile</h3>';
    analysisHtml += '<p class="analysis-lead">クリアしたクエストから、あなたが今身につけている力</p>';

    entries.forEach(([skill]) => {
        const data = SKILL_WORK_DESC[skill];
        if (!data) return;

        // このスキルに関連するクリア済み偉人を抽出
        const relatedCleared = data.heroes.filter(h => clearedHeroes.includes(h));
        const heroNames = relatedCleared.map(h => HERO_NAMES[h]).join('、');

        analysisHtml += '<div class="analysis-card">';
        analysisHtml += '<h4 class="analysis-skill-title">' + data.title + '<span class="analysis-skill-name">' + skill + '</span></h4>';
        if (heroNames) {
            analysisHtml += '<p class="analysis-heroes">師匠: ' + heroNames + '</p>';
        }
        analysisHtml += '<p class="analysis-desc">' + data.desc + '</p>';
        analysisHtml += '</div>';
    });

    analysisEl.innerHTML = analysisHtml;
    analysisEl.style.display = 'block';

    // ── ビジョン vs 現状 アドバイス ──
    const adviceEl = document.getElementById('vision-advice');
    if (!adviceEl) return;

    let savedVision;
    try {
        savedVision = JSON.parse(localStorage.getItem('my_vision'));
    } catch {}

    if (!savedVision || !savedVision.vision || !savedVision.skills || savedVision.skills.length === 0) {
        // ビジョン未設定の場合
        adviceEl.innerHTML =
            '<div class="advice-cta">' +
            '<h3 class="advice-heading">Vision Not Set</h3>' +
            '<p class="advice-cta-text">マイページでビジョンを設定すると、目標スキルと現状のギャップ分析・アドバイスが表示されます。</p>' +
            '<a href="mypage.html" class="btn-primary">マイページでビジョンを設定する</a>' +
            '</div>';
        adviceEl.style.display = 'block';
        return;
    }

    const targetSkills = savedVision.skills;
    const acquiredSkills = entries.map(([s]) => s);

    // スキルごとのアドバイスデータ
    const SKILL_ADVICE = {
        'サイエンスの本質': { quest: 'コペルニクス、ガリレオ、ケプラー、ファインマン、伊能忠敬のクエスト', action: '日常で「これは本当か？」と問う習慣をつけ、3つの仮説を立ててからデータを見る訓練をしましょう' },
        'テクノロジーとの接続': { quest: 'ファラデー、マクスウェル、エジソン、ディズニー、ライト兄弟のクエスト', action: '新しい技術を知ったら「これを自分の仕事に翻訳するとどうなるか」を必ず1つ書き出しましょう' },
        '古典力学': { quest: 'ニュートン、ガリレオのクエスト', action: '複雑な問題に出会ったら「これを支配する法則は何か」と1段階抽象化して考える癖をつけましょう' },
        '波動論': { quest: '波動論に関連するクエスト', action: '影響の広がり方や市場トレンドの波及を観察し、パターンをメモする習慣をつけましょう' },
        '電磁気学': { quest: 'テスラ、ファラデー、マクスウェルのクエスト', action: '部分最適に飛びつかず「システム全体を見たとき何が最適か」を問う習慣をつけましょう' },
        '量子力学': { quest: 'アインシュタイン、ファインマン、チューリングのクエスト', action: '正解がない状況で「まず仮説を立てて小さく検証する」習慣を身につけましょう' },
        '宇宙論': { quest: 'コペルニクス、アインシュタイン、ニュートン、ケプラーのクエスト', action: '自分の前提を定期的に疑い「もし自分が間違っているとしたら何が見えるか」を考えましょう' },
        '基礎化学': { quest: 'キュリーのクエスト', action: '大量の情報から本質を抽出する練習として、毎日1つの事象を「最も重要な変数1つ」に絞る訓練をしましょう' },
        '有機化学': { quest: 'キュリーのクエスト', action: '既存の要素の組み合わせで新しい価値を作る視点で、異なる分野の手法を自分の領域に取り込みましょう' },
        '分子細胞生物学': { quest: 'メンデル、ワトソン、ダーウィンのクエスト', action: '定量データから繰り返し現れるパターンを探す習慣をつけ、100件以上のサンプルで分析する練習をしましょう' },
        '環境・生態学': { quest: 'ダーウィンのクエスト', action: '市場環境の変化を定期的にモニタリングし「何が淘汰され、何が生き残るか」を予測する習慣をつけましょう' },
        '情報理論': { quest: 'チューリング、伊能忠敬、ナデラのクエスト', action: '手作業で繰り返している業務を1つ選び「ルールを抽出して自動化できないか」を考えましょう' },
        'イノベーション論': { quest: 'ジョブズ、ディズニー、盛田昭夫、孫正義、シャネルのクエスト', action: '月に1回は自分の専門外の業界の事例を調べ「これを自分の仕事に掛け合わせたら？」と書き出しましょう' },
        '課題解決力': { quest: 'フォード、マスク、豊田佐吉、エジソン、安藤百福のクエスト', action: '問題に直面したら「なぜ？」を5回繰り返す豊田式を実践し、表面でなく根本原因を特定しましょう' },
        '事業創造力': { quest: '本田宗一郎、柳井正、マスク、ライト兄弟、ワトソンのクエスト', action: 'アイデアを1週間以内にMVPに落とし込む実験を月1回やりましょう。完璧を捨ててまず形にすることが大事です' },
        '財務基礎': { quest: '孫正義、レイ・クロック、柳井正のクエスト', action: '自分のプロジェクトのROIを数字で説明する練習をし「このリソースで最大のリターンは何か」を常に考えましょう' },
        'ビジネスの急所': { quest: 'レイ・クロックのクエスト', action: '競合分析をする際に「同じ土俵で勝つ方法」ではなく「ゲームのルール自体を変える方法」を考えましょう' },
        'リーダー・マインド': { quest: 'シャネル、ナデラ、安藤百福、本田宗一郎のクエスト', action: '過去にうまくいった方法を1つ意図的に手放し、新しい前提でやり方を再設計してみましょう' }
    };

    let adviceHtml = '<h3 class="advice-heading">Vision vs Status</h3>';
    adviceHtml += '<div class="advice-vision-box">';
    adviceHtml += '<p class="advice-vision-label">Your Vision</p>';
    adviceHtml += '<p class="advice-vision-text">' + savedVision.vision + '</p>';
    adviceHtml += '<div class="advice-target-skills">';
    targetSkills.forEach(s => {
        adviceHtml += '<span class="advice-target-tag">' + s + '</span>';
    });
    adviceHtml += '</div></div>';

    // 各目標スキルの状態を判定
    adviceHtml += '<div class="advice-items">';
    targetSkills.forEach(skill => {
        const currentExp = expBySkill[skill] || 0;
        const isAcquired = currentExp > 0;
        const adviceData = SKILL_ADVICE[skill] || {};
        const skillWork = SKILL_WORK_DESC[skill] || {};

        if (isAcquired) {
            // 習得済み
            adviceHtml += '<div class="advice-item advice-acquired">';
            adviceHtml += '<div class="advice-status-badge acquired">Acquired</div>';
            adviceHtml += '<h4 class="advice-skill-name">' + skill + ' <span class="advice-exp">+' + currentExp + ' EXP</span></h4>';
            adviceHtml += '<p class="advice-text">' + (skillWork.title || '') + 'を獲得済みです。この力をさらに深めるために、関連クエストにも挑戦しましょう。</p>';
            if (adviceData.action) {
                adviceHtml += '<p class="advice-next"><strong>Next Action:</strong> ' + adviceData.action + '</p>';
            }
            adviceHtml += '</div>';
        } else {
            // 未習得
            adviceHtml += '<div class="advice-item advice-missing">';
            adviceHtml += '<div class="advice-status-badge missing">Not Yet</div>';
            adviceHtml += '<h4 class="advice-skill-name">' + skill + ' <span class="advice-exp">0 EXP</span></h4>';
            adviceHtml += '<p class="advice-text">ビジョン達成に必要なスキルですが、まだ獲得していません。まずは以下のクエストに挑戦しましょう。</p>';
            if (adviceData.quest) {
                adviceHtml += '<p class="advice-quest"><strong>Recommended Quest:</strong> ' + adviceData.quest + '</p>';
            }
            if (adviceData.action) {
                adviceHtml += '<p class="advice-next"><strong>Today\'s Action:</strong> ' + adviceData.action + '</p>';
            }
            adviceHtml += '</div>';
        }
    });
    adviceHtml += '</div>';

    // 総合アドバイス
    const acquiredCount = targetSkills.filter(s => expBySkill[s] > 0).length;
    const total = targetSkills.length;
    adviceHtml += '<div class="advice-summary">';
    if (acquiredCount === total) {
        adviceHtml += '<p class="advice-summary-text">目標スキル <strong>' + total + '/' + total + '</strong> を全て獲得済みです。ビジョン達成に向けて順調に進んでいます。さらに深掘りして、各スキルのEXPを積み上げていきましょう。</p>';
    } else if (acquiredCount > 0) {
        adviceHtml += '<p class="advice-summary-text">目標スキル <strong>' + acquiredCount + '/' + total + '</strong> を獲得済み。あと <strong>' + (total - acquiredCount) + 'つ</strong> のスキルを獲得すれば、ビジョンに必要な武器が揃います。未習得のクエストから優先的に攻略しましょう。</p>';
    } else {
        adviceHtml += '<p class="advice-summary-text">目標スキルはまだ獲得できていません。まずは1つ目のクエストをクリアして、ビジョンへの第一歩を踏み出しましょう。</p>';
    }
    adviceHtml += '<a href="quest-board.html" class="btn-primary">Quest Board へ</a>';
    adviceHtml += '</div>';

    adviceEl.innerHTML = adviceHtml;
    adviceEl.style.display = 'block';
});
