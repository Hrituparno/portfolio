// Japanese (日本語). Only text lives here; links, numbers and tech names come from content.js.
// Lists must keep the same order and length as in content.js.

const ja = {
    profile: {
        role: 'AIエンジニア / Pythonバックエンド開発者',
        location: 'インド・プネー',
    },

    navLinks: [
        { label: 'ホーム' },
        { label: '専門分野' },
        { label: 'プロジェクト' },
        { label: '経歴' },
        { label: 'お問い合わせ' },
    ],

    hero: {
        badge: 'AIエンジニア | 機械学習 | Pythonバックエンド',
        headline: '本番環境で動くAIシステムとPythonバックエンドを開発しています。',
        sub: 'LLMアプリケーション、レコメンドシステム、REST APIを、自動テスト・CI/CD・モニタリングまで含めて一貫して開発・公開しています。そのうち5つは公開中で、下から実際にお試しいただけます。',
        facts: [
            { label: '希望職種', value: 'AIエンジニア、バックエンドエンジニア、ソフトウェアエンジニア' },
            { label: '所在地', value: 'インド・プネー（IST, UTC+5:30）' },
            { label: '勤務地', value: 'ヨーロッパ各国への転居、またはリモート勤務が可能' },
            { label: '入社可能時期', value: '1か月以内' },
        ],
        stats: [
            { label: '公開中のアプリ' },
            { label: '作成した自動テスト' },
            { label: 'コンピュータサイエンス工学' },
        ],
    },

    impact: {
        title: '数字で見る成果',
        items: [
            { title: 'ベースライン比の Recall@20', text: 'MovieLensでの、人気順ベースラインに対する映画レコメンダーの精度' },
            { title: 'p95 応答時間', text: 'キャッシュなしの場合。Redisキャッシュありでは1.3 ms' },
            { title: 'モデルのメモリ削減', text: 'IndiaTranslateで8ビット量子化・遅延ロード・LRUキャッシュを適用' },
        ],
    },

    stack: {
        title: '技術スタック',
        lede: 'AIサービスを最初のエンドポイントから本番運用まで届けるために使っているツールと設計手法です。',
        cards: [
            {
                title: 'バックエンドとマイクロサービス',
                text: 'FastAPI、Django REST Framework、FlaskによるREST API。バックグラウンドジョブ、キャッシュ、レート制限、障害時のフォールバックに対応。',
            },
            {
                title: 'システム連携とDevOps',
                text: 'DockerとDocker Compose、回帰テスト付きのGitHub Actions CI、Prometheusによるメトリクス、Vercel・Render・Neonへのデプロイ。',
            },
            {
                title: 'フルスタックWebアプリ',
                text: 'Next.jsとTypeScript、Tailwindによるフロントエンドと、PostgreSQL・Redisによるバックエンド。',
            },
        ],
        highlight: {
            title: '問題が起きても動き続ける設計',
            text: 'すべてのサービスは、本番に出す前にキャッシュ、レート制限、可観測性、テストを備えています。',
            points: [
                'キャッシュ、レート制限、段階的な機能縮退',
                '進捗をリアルタイムで表示し、途中でキャンセルできるバックグラウンドジョブ',
                'CIでのユニットテスト・統合テスト・回帰テスト',
            ],
            cta: { label: 'アーキテクチャを見る' },
        },
    },

    services: {
        title: 'チームに貢献できること',
        items: [
            {
                title: 'APIとバックエンド開発',
                text: 'ドキュメントの整ったREST APIとサービス。例：ScholarPulseを支える8エンドポイントのDjango RESTパイプライン。',
            },
            {
                title: 'AIとデータの統合',
                text: 'Ollama、Groq、GeminiによるLLM機能、セマンティック検索、マルチエージェントシステム、レコメンドモデル。',
            },
            {
                title: 'UI/UXとフロントエンド',
                text: 'Next.jsとTypeScriptで、AIの出力を使いやすく見せる、高速でアクセシブルな画面を作ります。',
            },
            {
                title: '技術スタックとコードベースの拡張',
                text: 'キャッシュ、Redis Streams、モデルの量子化により、小規模なサーバーでも高速に動くシステムを維持します。',
            },
            {
                title: '自動テストと品質保証',
                text: 'プロジェクト全体で950件以上の自動テスト（pytest・Vitest・ブラウザテスト）。CIでコードとモデル品質の回帰を検出します。',
            },
        ],
    },

    projects: {
        title: '実際に試せるプロジェクト',
        items: [
            {
                id: 'movie-recommendation',
                category: 'MLレコメンドサービス',
                name: '映画レコメンドサービス',
                summary:
                    'MovieLensの62,423作品を対象とした2段階のレコメンダーで、Recall@20は人気順ベースラインの2.3倍です。FastAPIでp95 4.6 ms（Redisキャッシュ時は1.3 ms）で結果を返し、検索・ジャンル絞り込み・全作品の予告編に対応。114件のテストで検証しています。',
                demoNote: 'アクセスがないとスリープするサーバーで公開しているため、最初の表示に1分ほどかかる場合があります。',
            },
            {
                id: 'scholarpulse',
                category: 'フルスタックAI',
                summary:
                    '研究テーマを入力すると、arXivの論文から引用付きの文献レビューを作成します。クラウドAIは使いません。4段階のパイプラインが8つのDjango RESTエンドポイントの裏でバックグラウンドジョブとして動き、ローカルのOllamaモデルとTF-IDFのフォールバックを使用。188件の自動テストで検証しています。',
            },
            {
                id: 'haq',
                category: 'フィンテックエージェント',
                summary:
                    'インドで、UPI送金の失敗や返金の遅れによって戻ってこないお金を取り戻すためのアプリです。安全策を組み込んだエージェントがメッセージ・PDF・写真を読み取り、本文で裏付けられない情報を除外したうえで公式ルールを適用し、申し立て文書を作成します。精度は初見のメッセージで評価しており、257件のテストで検証しています。',
                demoNote: 'アクセスがないとスリープするサーバーで公開しているため、最初の表示に1分ほどかかる場合があります。「See it with demo payments」を押すと、入力例付きで確認できます。',
            },
            {
                id: 'newsflash-x',
                category: 'AIニュースプラットフォーム',
                summary:
                    '同じニュースを複数のメディアから集めてまとめ、要約・論調・釣り見出し度・別の視点を1回のLLM呼び出しでAI分析します。GroqからGeminiへの自動切り替えと3層キャッシュにより、すべてのリクエストを8秒以内に収めています。',
            },
            {
                id: 'indiatranslate',
                category: '語学学習・自然言語処理',
                summary:
                    'インドの13言語をゲーム感覚の短いレッスンで学べ、NLLB-200とMarianMTを使ったFastAPI REST APIで言語間の翻訳もできます。8ビット量子化、遅延ロード、LRUキャッシュにより、モデルのメモリ使用量を約50%削減しました。',
                demoNote: 'アクセスがないとスリープする小規模なサーバーで公開しているため、最初の表示に1分ほどかかる場合があります。レッスンはすべて利用できますが、自由文の翻訳にはより大きなサーバーが必要です。',
            },
            {
                id: 'ai-coding-agent',
                category: 'マルチエージェントシステム',
                name: 'AIコーディングエージェント',
                summary:
                    'Gemini上で動く専門特化したCrewAIエージェントが、入力したプログラミング課題に対して設計・実装・デバッグ・レビューを行います。',
            },
        ],
    },

    experience: [
        {
            role: 'アカデミックメンター（コンピュータサイエンス）',
            place: 'インド・プネー',
            period: '2025年8月 – 現在',
            points: [
                'B.Tech（コンピュータサイエンス）の学生に、PythonとC++の基礎、問題解決を指導',
                'LLM・AIプロジェクトに取り組む学生チームを指導し、コードレビューを担当',
            ],
        },
        { role: 'M.Tech（修士）コンピュータサイエンス工学', place: 'インド・コルカタ', period: '2022年 – 2024年' },
        { role: 'B.Tech（学士）電気工学', place: 'インド・コルカタ', period: '2018年 – 2022年' },
    ],

    workEthic: {
        title: 'わかりやすく、信頼できるエンジニアリング',
        lede: '良いコードを書くのは仕事の半分です。残りの半分は、次の人が理解し、動かし、信頼できるようにすることだと考えています。',
        pillars: [
            { title: 'わかりやすい技術ドキュメントと整理されたGitワークフロー', text: 'README、APIドキュメント、レビュー済みの小さなプルリクエスト、意味のあるコミット履歴。' },
            { title: '迅速で確実なデバッグと本番デプロイ', text: '再現し、原因を切り分け、修正し、テストを追加してから、CIパイプラインでリリースします。' },
            { title: 'コードレビューとメンタリングによる継続的な改善', text: 'Kalviumで学生のコードをレビューすることが、自分の基準を高く保つことにつながっています。' },
        ],
        cta: 'お問い合わせ',
    },

    ui: {
        metaDescription:
            'AIエンジニア / Pythonバックエンド開発者。LLMアプリケーション、自然言語処理パイプライン、レコメンドシステム、REST APIを、テストとCI/CDを含めて一貫して開発・公開しています。',
        skipToContent: '本文へスキップ',
        backToTop: 'ページの先頭へ',
        contactMe: 'お問い合わせ',
        navPrimary: 'メインナビゲーション',
        navMobile: 'メニュー',
        openMenu: 'メニューを開く',
        closeMenu: 'メニューを閉じる',
        language: '言語',
        greeting: 'はじめまして、',
        greetingSuffix: 'です。',
        viewProjects: 'プロジェクトを見る',
        downloadCv: '履歴書をダウンロード',
        cvLanguageNote: '英語',
        focusLabel: '専門',
        focusValue: 'AI + Pythonバックエンド',
        openToWork: '求職中',
        keyFacts: '基本情報',
        portraitOf: 'ポートレート：',
        newTab: '（新しいタブで開きます）',
        kickers: { stack: '技術スタック', services: '専門分野', projects: '主なプロジェクト', howIWork: '仕事の進め方' },
        tools: 'ツール',
        viewDetails: '詳しく見る',
        allRepos: 'すべてのリポジトリ',
        live: '公開中',
        status: { checking: '公開中', waking: '起動中…', ready: 'オンライン', down: '応答なし' },
        liveDemo: 'デモを見る',
        githubRepo: 'GitHubリポジトリ',
        privateRepo: '非公開リポジトリ',
        screenshotOf: 'スクリーンショット：',
        techStack: '使用技術',
        timelineTitle: '職歴・学歴',
        basedIn: '拠点：',
        mailSubject: 'Hrituparnoさんへ',
        footerTagline: '信頼性の高いバックエンドと、AIを活用したWebアプリを開発しています。',
        navigate: 'メニュー',
        getInTouch: '連絡先',
        copyEmail: 'メールアドレスをコピー',
        emailCopied: 'メールアドレスをコピーしました',
        rights: 'All rights reserved.',
        privacy: 'Cookieやトラッキングは使用していません。Next.jsとTailwind CSSで構築。',
        caseStudy: {
            read: 'ケーススタディを読む',
            allProjects: 'すべてのプロジェクト',
            role: '担当',
            atAGlance: '概要',
            problem: '課題',
            how: '仕組み',
            decisions: '主な設計判断',
            why: '理由',
            tradeoff: 'トレードオフ',
            results: '成果',
            caveat: '補足',
            next: '今後の改善案',
            previous: '前のケーススタディ',
            nextStudy: '次のケーススタディ',
            source: '数値はプロジェクトのREADMEと評価結果によるものです。',
            readSource: 'READMEを読む',
        },
        notFound: {
            pageTitle: 'ページが見つかりません',
            title: 'このページは存在しません',
            text: 'リンクが古い可能性があります。現在はプロジェクト、経歴、連絡先をすべて1ページにまとめています。',
            cta: 'ポートフォリオへ戻る',
        },
    },
};

export default ja;
