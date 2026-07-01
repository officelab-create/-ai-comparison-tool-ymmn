// -------------------------------------------------------------
// 伝統と革新の融合：インタラクティブロジック (app.js)
// -------------------------------------------------------------

document.addEventListener('DOMContentLoaded', () => {
    // 1. Lucide Icons の初期化
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // 2. スクロールに応じたふわっと表示演出 (Intersection Observer)
    const revealElements = document.querySelectorAll('.scroll-reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // 一度表示されたら監視を終了
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // 3. ROIシミュレーターのロジック
    const timeInput = document.getElementById('current-time-input');
    const timeDisplay = document.getElementById('current-time-display');
    const beforeTime = document.getElementById('sim-before-time');
    const afterTime = document.getElementById('sim-after-time');
    const cutPercent = document.getElementById('sim-cut-percent');
    const savedDisplay = document.getElementById('saved-time-display');

    function updateSimulation() {
        const currentVal = parseInt(timeInput.value, 10);
        
        // 表示の更新
        timeDisplay.textContent = `${currentVal}分`;
        beforeTime.textContent = `${currentVal}分`;
        
        // AI活用後の時間 (約83%削減、180分→30分の比率を維持: 1/6にする)
        const computedAfterVal = Math.round(currentVal / 6);
        afterTime.textContent = `${computedAfterVal}分`;
        
        // 浮いた時間
        const savedVal = currentVal - computedAfterVal;
        let savedText = '';
        if (savedVal >= 60) {
            const hours = (savedVal / 60).toFixed(1);
            savedText = `「毎回 約${savedVal}分（${hours}時間）」`;
        } else {
            savedText = `「毎回 約${savedVal}分」`;
        }
        
        // 削減割合の表示 (常に約83%)
        const percent = Math.round((savedVal / currentVal) * 100);
        cutPercent.textContent = `${percent}% 削減`;
        
        savedDisplay.textContent = savedText;
    }

    if (timeInput) {
        timeInput.addEventListener('input', updateSimulation);
        // 初期実行
        updateSimulation();
    }

    // 4. 1タップ簡易AI診断のデータと制御
    const diagnosticData = {
        question: "Q. 今日の仕事で「一番解決したい、または効率化したいこと」はどれですか？",
        options: [
            {
                text: "📝 提案書や企画書の台本・構成を練りたい、メールの文章をチェックしたい",
                result: "chatgpt"
            },
            {
                text: "🔍 新しい商品（事例や競合他社）を調べたい、手元のマニュアルや資料からスライドを爆速で作りたい",
                result: "gemini"
            },
            {
                text: "🎨 見栄えがよくデザイン性の高いスライドを作りたい、フォルダ自動整理などの業務効率化ツール（アプリ）を作りたい",
                result: "claude"
            }
        ],
        results: {
            chatgpt: {
                aiName: "ChatGPT",
                className: "bg-chatgpt",
                reason: "あなたにぴったりの相棒は【ChatGPT】です！\n非常に自然で丁寧な日本語を作る能力に優れており、提案の『ストーリー作り』や『文章チェック』で右に出るものはいません。取引先へのメールの敬語が正しいか不安な時も、一瞬でチェックしてくれます。",
                prompt: `あなたは創業1850年の老舗畳店（畳表・花ござ全国卸、畳工事）の優秀な営業担当です。
新規のお客様（地元の老舗旅館のオーナー様）に向けて、「最高級の天然国産畳表への入れ替え」を提案するための、心に刺さる5分間の営業トーク台本（シナリオ）を作成してください。

【提案のポイント】
- 旅館のお客様が「また来たい」と思えるい草の香り、美しさと耐久性
- 創業1850年の歴史に裏打ちされた、確かな技術と安心の自社施工
- 畳の表替えがもたらす、宿泊客の満足度向上（クチコミ効果）

上記の情報をもとに、聞き手がワクワクするような、導入・中盤・結びの構成で台本を出力してください。`
            },
            gemini: {
                aiName: "Gemini",
                className: "bg-gemini",
                reason: "あなたにぴったりの相棒は【Gemini】です！\nGoogleの最新情報と直結しているため、競合調査や事例リサーチのスピードが抜群です。さらに、無料の連携ツール「NotebookLM」に社内マニュアルを読み込ませれば、ハルシネーション（AIの嘘）ゼロで完璧な『手順書』や『爆速スライド案』を自動作成してくれます。",
                prompt: `あなたは畳業界の市場調査を行う専門リサーチアシスタントです。
近年の「和モダンインテリア」における畳（琉球畳、カラー畳、モダン花ござ）のトレンドや、エンドユーザーが畳に求めている最新のニーズ（消臭効果、ロボット掃除機対応、アレルギー対策など）について教えてください。

特に、創業1850年の老舗卸売店が「旅館・ホテルのモダン和室向け」に新しい畳表や花ござを提案するにあたって、アピールすべき具体的な切り口や他社事例のアイデアを3つ挙げてください。`
            },
            claude: {
                aiName: "Claude",
                className: "bg-claude",
                reason: "あなたにぴったりの相棒は【Claude】です！\n知性が極めて高く、複雑なロジックの整理や『アプリ開発・プログラミング』で驚異的な能力を発揮します。パソコンのフォルダ内の画像ファイルを自動整理するツールなども、プログラムの知識ゼロのあなたに代わって一瞬で作ってくれます。スライドのデザイン骨子を論理的に組み立てるのも大得意です。",
                prompt: `Windowsのパソコンで、デスクトップにある「畳施工写真」というフォルダの中にバラバラに入っている写真ファイル（例：施工前_山田邸.jpg、施工後_佐藤邸.jpg など）を、ファイル名に含まれる「〇〇邸」という名前ごとに自動で新しいフォルダを作成し、その中にファイルを自動で仕分け・整理してくれる簡単なスクリプト（PythonまたはPowerShell）を作成してください。

また、プログラミング初心者でもこれを実行できるように、具体的な準備と実行手順を「世界一わかりやすく」ステップバイステップで説明してください。`
            }
        }
    };

    const qTitle = document.getElementById('diag-q-title');
    const optionsContainer = document.getElementById('diag-options-container');
    const qContainer = document.getElementById('diag-question-container');
    const rContainer = document.getElementById('diag-result-container');
    
    const resultAi = document.getElementById('diag-result-ai');
    const resultReason = document.getElementById('diag-result-reason');
    const resultPrompt = document.getElementById('diag-result-prompt');
    const btnCopy = document.getElementById('btn-copy-prompt');
    const btnReset = document.getElementById('btn-diag-reset');

    // 診断画面のレンダリング
    function initDiagnostic() {
        if (!optionsContainer) return;
        
        qTitle.textContent = diagnosticData.question;
        optionsContainer.innerHTML = '';
        
        diagnosticData.options.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'btn-diag-option';
            btn.textContent = opt.text;
            btn.addEventListener('click', () => showResult(opt.result));
            optionsContainer.appendChild(btn);
        });

        qContainer.classList.remove('hidden');
        rContainer.classList.add('hidden');
    }

    // 結果表示
    function showResult(aiKey) {
        const res = diagnosticData.results[aiKey];
        if (!res) return;

        // クラスのリセットと設定
        resultAi.className = 'result-ai-name';
        resultAi.classList.add(res.className);
        resultAi.textContent = res.aiName;
        
        resultReason.innerHTML = res.reason.replace(/\n/g, '<br>');
        resultPrompt.textContent = res.prompt;

        qContainer.classList.add('hidden');
        rContainer.classList.remove('hidden');

        // コピーボタンのテキストを元に戻す
        if (btnCopy) {
            btnCopy.innerHTML = '<i data-lucide="copy"></i><span>この指示文（プロンプト）をコピー</span>';
            if (typeof lucide !== 'undefined') {
                lucide.createIcons();
            }
        }

        // 結果表示箇所にスムーズにスクロール
        rContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    // クリップボードコピー
    if (btnCopy) {
        btnCopy.addEventListener('click', () => {
            const promptText = resultPrompt.textContent;
            navigator.clipboard.writeText(promptText).then(() => {
                btnCopy.innerHTML = '<i data-lucide="check"></i><span>コピー完了しました！</span>';
                if (typeof lucide !== 'undefined') {
                    lucide.createIcons();
                }
            }).catch(err => {
                console.error('コピーに失敗しました: ', err);
                alert('コピーに失敗しました。お手数ですが手動で選択してコピーしてください。');
            });
        });
    }

    // リセット
    if (btnReset) {
        btnReset.addEventListener('click', initDiagnostic);
    }

    // 診断の初期化
    initDiagnostic();
});
