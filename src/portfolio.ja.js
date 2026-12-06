/* Japanese Portfolio */

export const settings = {
  isSplash: false,
};

export const seo = {
  title: "ヴー・チュン・キエン | ポートフォリオ",
  description:
    "約4年の実務経験を持つソフトウェアエンジニア。スケーラブルなバックエンドシステムやマイクロサービスの設計・構築・デプロイを得意としています。将来的にはブリッジSE（BrSE）やプロジェクトマネージャー（PM）を目指しています。",
  og: {
    title: "Vu Trung Kien Portfolio",
    type: "website",
    url: "https://kv19-portfolio.vercel.app/",
  },
};

export const greeting = {
  title: "ヴー・チュン・キエン",
  logo_name: "Vu Trung Kien",
  nickname: "キエン",
  subTitle:
    "約4年の実務経験を持つソフトウェアエンジニアです。スケーラブルなバックエンドシステムやマイクロサービスの設計・構築・デプロイを得意としています（Node.js, NestJS, AWS 等）。将来的には、技術力とコミュニケーション能力を活かし、ブリッジSE（BrSE）やプロジェクトマネージャー（PM）として活躍することを目指しています。",
  resumeLink: "/履歴書_職務経歴書_VuTrungKien.pdf",
};

export const socialMediaLinks = [
  {
    name: "Github",
    link: "https://github.com/KieenVux?tab=repositories",
    fontAwesomeIcon: "fa-github",
    backgroundColor: "#181717",
  },
  {
    name: "Gmail",
    link: "mailto:trungkienks8@gmail.com",
    fontAwesomeIcon: "fa-google",
    backgroundColor: "#D14836",
  },
];

export const skills = {
  data: [
    {
      title: "フルスタック開発",
      fileName: "FullStackImg",
      skills: [
        "⚡ SQL、MySQL、PostgreSQL、MongoDB、Redis の実践的な経験",
        "⚡ Web API の経験 (RESTful、GraphQL、マイクロサービス)",
        "⚡ GitHub、GitLab、Docker、サーバーへのデプロイ、Github Actions による CI/CD、AWS",
        "⚡ フロントエンド: ReactJs、Svelte、HTML、Angular",
        "⚡ バックエンド: NestJS、ExpressJS、PHP(Laravel)、Go(Echo)、.Net",
      ],
      softwareSkills: [
        {
          skillName: "TypeScript",
          fontAwesomeClassname: "simple-icons:typescript",
          style: { color: "#3178C6" },
        },
        {
          skillName: "JavaScript",
          fontAwesomeClassname: "simple-icons:javascript",
          style: { backgroundColor: "#000000", color: "#F7DF1E" },
        },
        {
          skillName: "ReactJS",
          fontAwesomeClassname: "simple-icons:react",
          style: { color: "#61DAFB" },
        },
        {
          skillName: "NestJS",
          fontAwesomeClassname: "simple-icons:nestjs",
          style: { color: "#E0234E" },
        },
        {
          skillName: "Go",
          fontAwesomeClassname: "simple-icons:go",
          style: { color: "#00ADD8" },
        },
        {
          skillName: "Docker",
          fontAwesomeClassname: "simple-icons:docker",
          style: { color: "#1488C6" },
        },
        {
          skillName: "AWS",
          fontAwesomeClassname: "simple-icons:amazonaws",
          style: { color: "#FF9900" },
        },
        {
          skillName: "PostgreSQL",
          fontAwesomeClassname: "simple-icons:postgresql",
          style: { color: "#336791" },
        },
      ],
    },
  ],
};

export const competitiveSites = {
  competitiveSites: [],
};

export const degrees = {
  degrees: [
    {
      title: "FPT大学",
      subtitle: "ソフトウェアエンジニアリング 学士",
      logo_path: "fpt_logo.svg",
      alt_name: "FPT",
      duration: "10/2018 - 10/2022",
      descriptions: [
        "⚡ 2022年10月にFPT大学を卒業し、ソフトウェアエンジニアリングの学士号を取得しました。ソフトウェア開発の基礎、アルゴリズム、データ構造、システム設計、Web開発について学びました。",
        "⚡ 在学中は「ビデオゲームソサエティ」や「学生ITヘルプデスク」のメンバーとして積極的に活動し、チームワークや問題解決能力を培いました。",
        "⚡ 学業以外ではスポーツにも力を入れ、FPT大学サッカートーナメントでチームを優勝（チャンピオン）に導きました。",
      ],
    },
  ],
};

export const certifications = {
  certifications: [],
};

export const experience = {
  title: "職務経歴",
  subtitle: "職務経歴",
  description:
    "フルスタック・バックエンド開発を中心に、複雑な要件定義・DB設計・高パフォーマンスなアプリケーション構築まで幅広い実績を持つソフトウェアエンジニアです。",
  header_image_path: "experience.svg",
  companies: [
    {
      name: "株式会社 Hamanoya（浜の家）",
      role: "フルスタックエンジニア",
      duration: "2025年9月 - 現在",
      color: "#0879bf",
      logo_path: "hamanoya_logo.jpg",
      projects: [
        {
          id: "luana-oluolu",
          name: "Luana'olu'olu — ECサイト",
          duration: "2025年9月 - 現在",
          description:
            "デザート・冷凍食品のショップのECサイトと管理画面を、1人でゼロから開発。以前使っていたECサービスから新しいシステムに移行し、データも移しました。約300名のお客様が注文に使っています。",
          projectLinks: {
            website: "https://luana-olu-olu.vercel.app/",
            userManual: "/LuanaOluOlu-introduction.pdf",
          },
          techStack: [
            "TypeScript",
            "SvelteKit",
            "NestJS",
            "MySQL (MariaDB)",
            "TypeORM",
            "LINE Login",
            "LINE Messaging API",
            "Jest",
            "PM2",
            "Xserver",
          ],
          responsibilities: [
            "フロントエンド（SvelteKit）とバックエンド（NestJS）を1人でゼロから開発（要件定義からリリース・運用まで）",
            "ショップ：LINEログイン、商品一覧（種類・在庫）、お気に入り、再入荷リクエスト、カート、注文（代引き・PayPay）、注文履歴・キャンセル申請",
            "管理画面：商品・カテゴリ管理、会員の承認、注文ステータス・配達日の管理",
            "配達が終わった注文でスタンプがたまり、クーポンになるスタンプカード機能",
            "お客様と管理者へのLINE通知（承認・新しい注文・配達・キャンセル）",
            "以前のショップのお客様・商品・注文履歴を、CSVインポートで新しいシステムに移行",
            "Xserver・PM2（Apache経由）での本番運用、Jestでの単体・結合・E2Eテスト",
          ],
          extendedDetails: {
            features: [
              "LINEだけでログイン：初めてのときはプロフィールを登録し、管理者が承認してから注文できる",
              "カテゴリ・検索・おすすめ商品。商品ごとに種類（バリエーション）があり、それぞれに価格と在庫を持つ",
              "お気に入りと再入荷リクエストで、売り切れ商品の人気がわかる",
              "注文時に配達希望日を選べる（休みの日は選べない）。支払いは配達時に現金かPayPay",
              "スタンプカード：配達が終わった注文でスタンプがたまり、いっぱいになると割引クーポンになる",
              "お客様と管理者へのLINE通知。ショップと管理画面はPWAとしても使える",
            ],
            userRoles: [
              {
                role: "お客様",
                details: [
                  "LINEでログインし、プロフィールを登録して承認を待つ",
                  "商品を見る、お気に入りに追加する、再入荷をリクエストする",
                  "配達希望日を選んで注文し、配達時に支払う",
                  "注文履歴の確認、キャンセル申請、スタンプの確認",
                ],
              },
              {
                role: "管理者（ショップのスタッフ）",
                details: [
                  "商品・種類・在庫・カテゴリの管理",
                  "新しいお客様の承認と配達コースの設定",
                  "注文ステータスの変更（WAITING → DONE）、配達日の変更、キャンセル申請への対応",
                  "売り切れ商品の再入荷リクエストの確認",
                ],
              },
            ],
            apiFlows: [
              {
                title: "LINEログイン・承認フロー",
                description:
                  "お客様が「LINEでログイン」を押す → NestJSがLINEとコードを交換 → LINEのユーザーIDでユーザーを検索・作成 → httpOnlyのセッションCookieを設定 → SvelteKitが新しいお客様を /register、未承認のお客様を /pending へ → 管理者が承認 → お客様にLINEで通知。",
              },
              {
                title: "注文フロー（1つのトランザクション）",
                description:
                  "冪等性キーを確認 → カートの行をロック → 条件付きUPDATE（stock_remain >= 数量）で在庫を減らす → 注文と明細のスナップショットを保存 → クーポンを使用 → カートを空にする → コミット → お客様と管理者にLINE通知（待たない）。",
              },
              {
                title: "注文ステータス・スタンプフロー",
                description:
                  "管理者が注文を WAITING → CONFIRMED → DELIVERING → DONE に変更 → 同じトランザクションでスタンプを追加 → スタンプがいっぱいになるとクーポンに → お客様にLINEで通知。",
              },
              {
                title: "データ移行フロー",
                description:
                  "以前のショップのCSV → インポート用のCLIがステージング用のテーブルに入れてチェック（必須項目・IDの重複） → 以前のID（legacy_id）を残して保存 → すでにインポートした行は受け付けない。",
              },
            ],
            techDetails:
              "1つのSvelteKitアプリ（ショップと管理画面）と、NestJSのREST API（TypeORM・MariaDB/MySQL）の構成。SvelteKitがサーバー側でデータを取得し、httpOnlyのセッションCookieをバックエンドに渡すので、ブラウザのJavaScriptにトークンを持たない。お客様のログインはLINEだけで、通知もLINE Messaging APIで送る。どちらのアプリもXserver上でPM2のプロセスとして動き、Apacheから振り分ける。",
            engineeringChallenges: [
              {
                title: "二重注文と在庫の売りすぎを防ぐ",
                description:
                  "注文は1つのトランザクションで処理。カートの行をロックし、条件付きUPDATEで在庫を減らし、1つでも失敗したらすべてロールバックする。冪等性キーにユニークインデックスを付けて、ボタンの2回押しやレスポンスが届かない場合でも、2つ目の注文ができないようにした。",
              },
              {
                title: "以前のショップからの安全なデータ移行",
                description:
                  "お客様・商品・注文のCSVインポートを作成。先にステージング用のテーブルでデータをチェックし、以前のIDを残すことで、移行した注文やスタンプが正しいお客様につながるようにした。",
              },
              {
                title: "通知の失敗で注文を止めない",
                description:
                  "LINE通知は変更を保存した後に送り、結果を待たない。LINEが止まっていたり、お客様がブロックしていたりしても、エラーをログに残すだけで注文は成功する。",
              },
            ],
            systemArchitecture: [
              {
                title: "概要",
                description:
                  "SvelteKit（フロントエンド）＋ NestJS（バックエンド）＋ MariaDB の構成で、Xserverで運用。Apacheが /api と /uploads をNestJSに、それ以外をSvelteKitに振り分け、PM2で両方を動かし続ける。",
              },
              {
                title: "フロントエンド (SvelteKit)",
                description:
                  "ショップと管理画面を1つのアプリで管理。サーバー側でのデータ取得、注文・プロフィールはフォームアクション、お気に入りやカートのボタンは許可リスト付きのプロキシで処理。",
              },
              {
                title: "バックエンド (NestJS)",
                description:
                  "認証・ユーザー・商品・カート・注文・スタンプカード・LINE通知のモジュール。TypeORMのマイグレーション、Swaggerでの API仕様、Testcontainersを使った本物のMariaDBでのテスト。",
              },
            ],
            images: {
              functionalMap: `/luana-images/functional_map.png`,
              erDiagram: `/luana-images/er_diagram.png`,
            },
            githubDocs: {
              architecture:
                "https://github.com/KieenVux/MyProfolio/blob/main/Hamanoya/LuanaOluOlu/docs/architecture.md",
              erDiagram:
                "https://github.com/KieenVux/MyProfolio/blob/main/Hamanoya/LuanaOluOlu/docs/er-diagram.md",
              apiFlows:
                "https://github.com/KieenVux/MyProfolio/blob/main/Hamanoya/LuanaOluOlu/docs/api-flow.md",
              features:
                "https://github.com/KieenVux/MyProfolio/blob/main/Hamanoya/LuanaOluOlu/docs/features.md",
              functionalMap:
                "https://github.com/KieenVux/MyProfolio/blob/main/Hamanoya/LuanaOluOlu/docs/functional-map.md",
            },
          },
        },
        {
          id: "internal-app",
          name: "社内ポータル — お知らせ・社内文書・AIチャットボット",
          duration: "2025年12月 - 現在",
          description:
            "お知らせ・ニュース・マニュアル・社内規程の共有、社員の意見箱、社内文書をもとに質問に答えるAIチャットボット（RAG）を持つ社内ポータル。1人でゼロから開発し、400名以上の社員が使っています。",
          techStack: [
            "TypeScript",
            "SvelteKit",
            "NestJS",
            "MySQL",
            "Gemini API",
            "Tiptap",
            "LINE WORKS API",
            "Jest",
            "PM2",
            "Xserver",
          ],
          responsibilities: [
            "フロントエンドとバックエンドを1人で開発（要件定義からリリース・運用まで）",
            "管理者向けのお知らせ・ニュース・マニュアル・社内規程の投稿・管理機能（Tiptapのリッチテキスト）",
            "意見箱：社員が管理職や社長に意見を送れる（匿名も選べる）",
            "社内文書をもとに答えるAIチャットボット（Gemini API・RAG）。日本語・ベトナム語・ミャンマー語に対応",
            "LINE WORKSのBotとWebプッシュでの通知",
            "SwaggerでAPI仕様書を作成、Jestで単体・結合・E2Eテスト、GitHub ActionsでCI、PM2でデプロイ",
          ],
          extendedDetails: {
            features: [
              "Tiptapで作るリッチテキストのお知らせ・ニュース・マニュアル・社内規程",
              "匿名も選べる意見箱：匿名にすると、読む人には送った人の名前が見えない",
              "RAGのAIチャットボット：Geminiが関係のある文書を選び、その文書だけをもとに答える",
              "外国人の社員も多いため、日本語・ベトナム語・ミャンマー語に対応",
              "LINE WORKSのBot通知（失敗したら再送）とWebプッシュ通知",
            ],
            userRoles: [
              {
                role: "社員",
                details: [
                  "お知らせ・ニュース・マニュアル・社内規程を読む",
                  "管理職や社長に意見を送る（匿名も選べる）",
                  "AIチャットボットに社内ルールやマニュアルについて質問する",
                ],
              },
              {
                role: "管理者・管理職",
                details: [
                  "お知らせ・ニュース・社内文書の作成・公開",
                  "ユーザーとカテゴリの管理",
                  "管理職で共有する受信箱で意見を読む",
                  "チャットボットの質問トピックの統計（匿名）を見る",
                ],
              },
            ],
            apiFlows: [
              {
                title: "意見の送信フロー",
                description:
                  "社員が意見を書く → 送り先（管理職か社長）と匿名にするかを選ぶ → NestJSがMySQLに保存 → バックグラウンドのジョブが送り先にLINE WORKSで通知（失敗したら約1時間再送）。",
              },
              {
                title: "AIチャットボット (RAG) フロー",
                description:
                  "ユーザーが質問する → Geminiが文書のタイトル一覧から関係のある文書・ニュースのIDを選ぶ → バックエンドがMySQLから全文を取得 → Geminiがその文書だけをもとに回答 → 質問のトピックを匿名で記録して統計にする。",
              },
            ],
            techDetails:
              "SvelteKitがBFF（Backend for Frontend）として、NestJSのREST APIとやり取りする構成。データはMySQL（TypeORM）に保存し、リッチテキストはTiptapのJSONで管理。AIチャットボットはベクトルDBを使わず、Google GeminiでRAGを実現。XserverでPM2を使って運用。",
            engineeringChallenges: [
              {
                title: "リッチテキストデータの管理",
                description:
                  "Tiptapで作るJSON/HTMLのデータを、SvelteKitとNestJSの間で安全に管理・サニタイズ・表示する流れを作った。",
              },
              {
                title: "ベクトルDBを使わないRAG",
                description:
                  "まずGeminiに文書のタイトルから必要な文書を選ばせ、その全文だけをもとに答えさせる（Router → Fetch → Answer）。社内文書にもとづいた回答になり、トークンも少なく、ベクトルDBの運用も必要ない。",
              },
            ],
            systemArchitecture: [
              {
                title: "概要",
                description:
                  "SvelteKit（フロントエンド）とNestJS（バックエンド）の2層構成。XserverでPM2を使って運用し、AIチャットボットにGoogle Geminiを使用。",
              },
              {
                title: "フロントエンド (SvelteKit)",
                description:
                  "画面、リッチテキスト編集（Tiptap）、ファイルのアップロード、AIチャットの画面を担当。セッションのトークンはサーバー側のhttpOnly Cookieに保存。",
              },
              {
                title: "バックエンド (NestJS)",
                description:
                  "PM2で動くNode.jsサーバー。REST API、TypeORMでのMySQLの処理、LINE WORKS通知、GeminiのRAG処理を担当。",
              },
            ],
            images: {
              functionalMap: `/internal-app-images/functional_map.png`,
              erDiagram: `/internal-app-images/er_diagram.png`,
            },
            githubDocs: {
              architecture:
                "https://github.com/KieenVux/MyProfolio/blob/main/internal-app/docs/architecture.md",
              erDiagram:
                "https://github.com/KieenVux/MyProfolio/blob/main/internal-app/docs/er-diagram.md",
              features:
                "https://github.com/KieenVux/MyProfolio/blob/main/internal-app/docs/features.md",
              functionalMap:
                "https://github.com/KieenVux/MyProfolio/blob/main/internal-app/docs/functional-map.md",
            },
          },
        },
      ],
    },
    {
      name: "株式会社 玉吉製作所",
      role: "ソフトウェアエンジニア",
      duration: "2025年5月 - 2025年8月",
      color: "#555555",
      logo_path: "tamayoshi_logo.png",
      projects: [
        {
          id: "t-next",
          name: "T-Next — 見積・購買管理システム",
          duration: "2025年5月 - 2025年8月",
          description:
            "見積や購買品目を管理する社内業務システム。チーム規模：4名。",
          techStack: [
            "C#",
            "TypeScript",
            ".NET",
            "Angular",
            "RESTful API",
            "MSSQL",
          ],
          responsibilities: [
            "見積プロジェクトおよび購買品目管理のためのダッシュボード開発",
            "配送種別および計測方法に関するCRUD機能の実装",
            "要件定義・基本設計・詳細設計への参加",
          ],
        },
      ],
    },
    {
      name: "株式会社 Finviet",
      role: "バックエンドエンジニア",
      duration: "2024年6月 - 2025年5月",
      color: "#9b1578",
      logo_path: "finviet_logo.png",
      projects: [
        {
          id: "finviet-dms",
          name: "ECODMS — 流通管理システム",
          duration: "2024年6月 - 2024年12月",
          description:
            "複数倉庫・販売チャネルにまたがる商品流通・在庫追跡・注文管理を効率化するDMS。",
          techStack: [
            "NestJS",
            "Socket.io",
            "RESTful",
            "MongoDB",
            "Redis",
            "マイクロサービス",
          ],
          responsibilities: [
            "営業チェックイン機能の保守・最適化: 朝のピーク時における大量のリクエストにも耐えうるよう、GPS位置情報バリデーションを含むコアAPIのパフォーマンスを最適化しました。",
            "KPI集計パイプラインの管理: CQRSアーキテクチャとRabbitMQを活用し、毎日数千件のイベントを処理して、個人・チーム向けのリアルタイムKPI（日/週/月）を正確に算出するエンジンを管理しました。",
            "非同期データエクスポート: Bull Queueを用いたバックグラウンド処理により、注文データや割り当てルートの大量データエクスポート機能を開発し、システムの応答性を向上させました。",
            "将来のルート計画機能: 営業担当者のKPI目標に基づき、将来の店舗訪問スケジュールを効率的にクエリ・計画できるモジュールを実装しました。",
            "本番環境のバグ修正・安定化: 代理店変更時のルート再割り当てにおける複雑なデータ不整合問題などを解決し、システムの安定性・整合性を確保しました。",
          ],
          extendedDetails: {
            githubDocs: {
              architecture:
                "https://github.com/KieenVux/MyProfolio/blob/main/Finviet/ECODMS/docs/architecture.md",
              erDiagram:
                "https://github.com/KieenVux/MyProfolio/blob/main/Finviet/ECODMS/docs/er-diagram.md",
              functionalMap:
                "https://github.com/KieenVux/MyProfolio/blob/main/Finviet/ECODMS/docs/functional-map.md",
              apiFlows:
                "https://github.com/KieenVux/MyProfolio/blob/main/Finviet/ECODMS/docs/api-flow.md",
            },
            features: [
              "GPS認証による営業担当者数千人のチェックイン・チェックアウト機能",
              "日次・週次・月次のKPI目標をリアルタイムで追跡・集計するエンジン",
              "数百万件のレコードを高速処理するCQRSレポートパイプライン",
              "毎晩の自動クロンジョブによるデータバックアップ、ZIPレポート生成、および7つのPM2インスタンス間のデータ同期",
            ],
            userTypes: [
              {
                role: "Sales (営業担当者)",
                details: [
                  "販売店でのチェックイン（GPS位置情報による認証）",
                  "KPI目標に基づいた訪問予定店舗のルート作成・管理（CRUD）",
                  "新規・既存加盟店の作成および管理",
                  "訪問時の割り当てタスク（アンケート、写真撮影、注文）の実行",
                  "個人のKPI（日次/週次/月次）の確認",
                ],
              },
              {
                role: "Manager Sale (グループ管理者)",
                details: [
                  "チームのチェックイン状況を監視する概要ダッシュボード",
                  "割り当てリストに対する加盟店訪問状況の追跡",
                  "グループ内の各営業担当者の個人KPIの確認",
                ],
              },
              {
                role: "Manager (シニア管理者)",
                details: [
                  "営業グループ全体のKPI追跡（集計ビュー）",
                  "グループおよび個人に対するKPI目標の割り当て",
                  "全体的なレポート作成（日次/月次サマリー）",
                ],
              },
              {
                role: "Merchant (販売店/加盟店 - モバイルアプリ)",
                details: [
                  "ディストリビューターへの直接商品注文",
                  "在庫状況の確認",
                ],
              },
            ],
            apiFlows: [
              {
                title: "営業のチェックイン＆店舗訪問",
                description:
                  "ルートを開く → GPSチェックイン → タスク実行 → 写真撮影 → アンケート → チェックアウト。",
              },
              {
                title: "ルートプランニング",
                description:
                  "KPI目標の確認 → ルート計画の作成 → 今後の訪問店舗の選択 → システムによる検証。",
              },
              {
                title: "CQRS KPI集計パイプライン",
                description:
                  "データ収集 → report-write-service → RabbitMQ → report-kpi-serviceで集計 → report-read-serviceが高速ダッシュボードへデータを提供。",
              },
              {
                title: "クロンジョブ＆レポートデータパイプライン",
                description: [
                  "深夜のシーケンス: processEndDay (23:59) → processExpired (00:15) → processFuture (00:30)。",
                  "データ生成: createRealRoute (01:00) → createDailyKpiTargets (02:00)。",
                  "レポート作成: backupReportSummary (03:00) → createCompressReport (04:00) → pushFileCompressReport (5分毎)。",
                  "常時実行ジョブ: pingReportStatus (3秒毎)、triggerNotifications (1分毎)。",
                  "データ同期: report-sync-serviceが7つの並行インスタンスを実行し、マスターデータ、店舗、ルート、イベント、在庫を同期。",
                ],
              },
            ],
            techDetails:
              "マルチテナント向けのMongoDBによるデータ分離、キャッシュおよびSocketセッション用Redis、SSO認証用Keycloakの採用。",
            engineeringChallenges: [
              {
                title: "CQRSレポートアーキテクチャ",
                description:
                  "7つの並行データ同期インスタンスを用いたRead/Write分離により、数百万件のレコードを処理。",
              },
              {
                title: "深夜のクロンジョブパイプライン",
                description:
                  "マイクロサービス間で10以上のスケジュールジョブ（バックアップ、ZIP化、同期など）を正しい順序でオーケストレーション。",
              },
              {
                title: "マルチキュー メッセージアーキテクチャ",
                description:
                  "RPC用に30以上のRabbitMQキュー、バックグラウンドジョブ用にBull、外部CRM同期用にKafkaを構成。",
              },
              {
                title: "マルチテナントのデータ分離",
                description:
                  "会社単位のMongoDBスキーマを実装し、安全な企業別レポート生成を実現。",
              },
            ],
            systemArchitecture: [
              {
                title: "概要",
                description:
                  "CQRSアーキテクチャと3つのメッセージブローカー（RabbitMQ, Bull, Kafka）を採用した15のマイクロサービス（NestJS）構成。KubernetesとArgoCDを用いてコンテナ化されています。",
              },
              {
                title: "15のマイクロサービス・モノレポ構成",
                description: [
                  "NestJS上に構築され、厳格なモノレポ構造で管理されています。",
                  "Master Data Service（マスターデータ）: 商品、カテゴリ、代理店などの基本データを管理します。",
                  "Store & Route Service（店舗・ルート）: 店舗のCRUD、GPSチェックイン、およびルート計画を処理します。",
                  "Order Service（注文管理）: 加盟店の注文を処理し、外部の代理店システムと連携します。",
                  "Report & KPI Service（レポート・KPI計算 - CQRS）: 毎日のデータを集計し、ダッシュボード用の高速な読み取りビューを提供します。",
                  "Event & Promo Service（イベント・プロモーション）: ロイヤリティプログラム、報酬、イベント参加を管理します。",
                  "Scheduler Service（スケジューラ）: データバックアップや日次集計など、深夜のクロンジョブを実行します。",
                  "Sync Service（データ同期）: 7つの並行インスタンスで外部のレガシーCRMシステムとデータを同期します。",
                ],
              },
              {
                title: "CQRS データフロー",
                description:
                  "読み取り操作（ダッシュボード）と書き込み操作（チェックイン、注文）は完全に分離されています。バックグラウンドの同期インスタンスが書き込みを処理し、MongoDB内のマテリアライズド・リードビューを更新します。",
              },
              {
                title: "分散メッセージブローカー",
                description:
                  "RabbitMQは高速なRPCリクエスト（30以上のキュー）を処理します。Bull Queueは重いバックグラウンドジョブ（レポート、インポート）をオーケストレーションします。Kafkaは外部のレガシーCRMシステムにデータをストリーミングします。",
              },
              {
                title: "マルチテナント永続化",
                description:
                  "MongoDBは、会社単位で厳格に分離されたスキーマ設計を採用しています。Redisは、分散キャッシュ、レート制限、およびWebSocketセッション状態を管理します。",
              },
            ],
            images: {
              functionalMap: `/dms-images/functional_map.png`,
              erDiagram: `/dms-images/er_diagram.png`,
            },
          },
        },
        {
          id: "finviet-lending",
          name: "Lending — ローンライフサイクル管理",
          duration: "2024年10月 - 2025年5月",
          description:
            "借り手審査から融資実行・返済までのローンライフサイクル全体を管理するプラットフォームをゼロから構築。",
          techStack: ["NestJS", "RESTful", "PostgreSQL", "マイクロサービス"],
          responsibilities: [
            "要件定義（経営層/SA/PMとの連携）からDBスキーマ設計、本番環境へのデプロイまでの全SDLCを主導",
            "マルチレンダースイッチングロジックのアーキテクチャ設計および、商品・手数料・ドキュメントの動的設定エンジンの構築",
            "Node.js StreamsとPostgreSQLのバッチトランザクションを活用した、メモリ効率の高いホワイトリスト処理パイプラインの開発",
            "外部の貸付業者、eKYC、決済プロバイダーを統合するためのOpen APIゲートウェイの開発",
            "バックエンドの単体テストおよび結合テストを網羅的に作成し、QA引き継ぎ前に高い安定性を実現",
          ],
          githubDocs: {
            readme:
              "https://github.com/KieenVux/MyProfolio/blob/main/Finviet/Lending/README.md",
            architecture:
              "https://github.com/KieenVux/MyProfolio/blob/main/Finviet/Lending/docs/architecture.md",
            erDiagram:
              "https://github.com/KieenVux/MyProfolio/blob/main/Finviet/Lending/docs/er-diagram.md",
            apiFlow:
              "https://github.com/KieenVux/MyProfolio/blob/main/Finviet/Lending/docs/api-flow.md",
            features:
              "https://github.com/KieenVux/MyProfolio/blob/main/Finviet/Lending/docs/features.md",
            functionalMap:
              "https://github.com/KieenVux/MyProfolio/blob/main/Finviet/Lending/docs/functional-map.md",
          },
          extendedDetails: {
            features: [
              "Bao Viet Bankなどの新しい銀行を容易に導入できるマルチレンダースイッチングロジック",
              "Node.js StreamsとPostgreSQLバッチインサートを活用したメモリ効率の高いホワイトリスト処理パイプライン",
              "スポンサー銀行へ送信する前に、ユーザーのニーズに基づいて与信枠を評価する自動フィルタリング与信エンジン",
              "Eco Payment GatewayおよびEco eKYCとのシームレスな後払い（Paylater）統合",
              "Strategy Patternを使用した商品および手数料の動的設定マッピング",
            ],
            userRoles: [
              {
                role: "Sales (Eco Staff)",
                details: [
                  "見込み借り手のスカウト",
                  "管理ポータルを通じたホワイトリストExcelファイルのインポート",
                  "自動フィルターで拒否されたローン申請の手動レビュー",
                ],
              },
              {
                role: "Customer (Eco App User)",
                details: [
                  "Eco App経由での後払い（Paylater）申請",
                  "利用可能クレジット残高の確認",
                  "Eco Appチェックアウト時のPaylaterウォレットの使用",
                  "取引履歴と月次明細の表示",
                  "返済処理",
                ],
              },
              {
                role: "Lender (Bao Viet Bank)",
                details: [
                  "Open API経由で自動フィルターから適格ユーザーを受信",
                  "最終的な与信審査の実施",
                  "与信枠の付与と融資実行の処理",
                ],
              },
              {
                role: "System Admin",
                details: [
                  "金融商品、手数料、ドキュメントセット、およびパラメータの設定",
                  "サービスプロバイダー（SMS、eSign、eKYC）の管理",
                  "取引の照合と決済",
                ],
              },
            ],
            apiFlows: [
              {
                title: "ホワイトリストおよびローン申請フロー",
                description:
                  "Sales Excelインポート / User App Form → ニーズに基づく自動フィルター（BE） → 手動チェック（失敗時） → 最終承認のためにBao Viet Bankへ送信 → Ecoがクレジットを付与。",
              },
              {
                title: "動的手数料実行および検証フロー",
                description:
                  "入力手数料でAPIを実行 → 商品制約を取得 → DB手数料を取得 → マッピングおよびバッチインサート。",
              },
              {
                title: "後払い（Paylater）購入フロー",
                description:
                  "Paylater経由でユーザーがチェックアウト → 支払いリクエスト → 限度額確認 → Eco Payment Gateway経由で実行 → Bao Viet Bankと同期。",
              },
              {
                title: "CI/CD デプロイメントフロー",
                description:
                  "GitHub Push → GitHub Actions CI → Dockerイメージのビルド → AWS ECRへプッシュ → ArgoCD → Kubernetesローリングアップデート。",
              },
            ],
            techDetails:
              "RabbitMQ経由で通信するNestJSマイクロサービス。PostgreSQLがコア設定とトランザクションを処理し、Redisが高速キャッシングと重複チェックを提供。Dockerでコンテナ化され、Kubernetes上でオーケストレーション。",
            engineeringChallenges: [
              {
                title: "大容量データのインポート",
                description:
                  "ビジネスチームは数千のホワイトリストレコードをインポートします。メモリリークを防ぐため、ストリームベースの解析、RedisのO(1)重複チェック、およびPostgreSQLのチャンクバッチ操作で処理。",
              },
              {
                title: "マルチレンダルの抽象化と自動フィルタリング",
                description:
                  "Bao Viet Bank統合にStrategy Patternを実装。タイムアウトを防ぐため、RabbitMQを使用して外部API呼び出しから重い自動フィルタリングロジックを分離。",
              },
              {
                title: "複雑なマッピングにおけるデータ整合性",
                description:
                  "商品、手数料、ドキュメント設定を永続化する前に、DBレベルのON DELETE CASCADEおよび厳格なアプリケーションレベルの検証フローを強制。",
              },
            ],
            systemArchitecture: [
              {
                title: "概要",
                description:
                  "完全に分離された個別のデータベーススキーマを持つ5つのコアNestJSマイクロサービス。Kubernetes Ingressおよび非同期RabbitMQイベントストリーミングを介して管理。",
              },
              {
                title: "lending-common",
                description:
                  "共有モジュール、ユーティリティ統合（SMS、eSign、eKYC）、および一般的な顧客/ホワイトリスト管理を処理。",
              },
              {
                title: "loan-product",
                description:
                  "商品、ドキュメント、手数料、およびプロバイダー設定を管理する設定エンジン。",
              },
              {
                title: "lending-loan-transaction",
                description:
                  "コアのローンライフサイクルエンジンであり、自動フィルタリングロジックを処理し、Bao Viet BankのOpen APIと相互作用。",
              },
              {
                title: "lending-transaction",
                description:
                  "照合、決済、および後払い（Paylater）購入のためのEco Payment Gatewayとの統合を処理。",
              },
              {
                title: "dynamic-form",
                description:
                  "オンボーディングフォーム、KYCステップ、およびドキュメント収集ワークフローの動的作成を管理。",
              },
            ],
            images: {
              functionalMap: `/lending-images/functional_map.png`,
              erDiagram: `/lending-images/er_diagram.png`,
            },
          },
        },
      ],
    },
    {
      name: "株式会社 Lucents Technology",
      role: "フルスタックエンジニア",
      duration: "2022年6月 - 2024年5月",
      color: "#fc1f20",
      logo_path: "lucents_logo.svg",
      projects: [
        {
          id: "merritrade",
          name: "Merritrade — トレーディング・トーナメントプラットフォーム",
          duration: "2022年6月 - 2024年5月",
          description:
            "投資家向けのトレーディングトーナメントプラットフォーム開発。担当：フルスタック（バックエンド70%、フロントエンド20%、DevOps 10%）。",
          techStack: [
            "ReactJS",
            "NestJS",
            "PostgreSQL",
            "GraphQL",
            "RESTful",
            "AWS",
            "Docker",
          ],
          responsibilities: [
            "禁止ユーザー管理機能の実装",
            "トーナメント開始/終了時の自動メール通知の設定",
            "トーナメント終了時のランキング修正",
            "注文履歴・複数ランキングボードファイルのエクスポート",
            "記事・通知管理機能の開発",
            "AWSインフラ&CI/CD管理（EC2, S3, RDS, CodeBuild, ECR, R53）",
          ],
          extendedDetails: {
            features: [
              "ユーザー用のトレーディングWebと管理用の管理ポータルを備えたデュアルWebアーキテクチャ",
              "national-cardマイクロサービスを介してアップロードされた身分証明書（Identity Card）のOCRスキャンをトリガーする自動化されたeKYCオンボーディング",
              "トーナメント終了時にアクティブな注文を正確にクローズする高精度なトーナメントライフサイクル自動化",
              "カスタマイズ可能な基準に基づいてリーダーボードを計算する動的ランキングエンジン",
              "メインスレッドをブロックすることなく大規模なExcelファイルを生成できる非同期データエクスポート",
            ],
            userRoles: [
              {
                role: "トレーダー",
                details: [
                  "自動eKYC検証のために身分証明書（Identity Card）をアップロード",
                  "取引を行い、リアルタイムチャートを表示し、アクティブなトーナメントに参加",
                  "個人の注文履歴を確認し、BTCに異議申し立て（苦情）を提出",
                  "個人の取引履歴をExcel/CSVに直接エクスポート",
                ],
              },
              {
                role: "管理者 (BTC)",
                details: [
                  "トーナメントの開始/終了時間とランキング基準を定義する完全なCRUDコントロール",
                  "疑わしいユーザーを即座に禁止し、アクティブなSocket.ioセッションを強制的に切断",
                  "トーナメントの注文とリーダーボードのグローバルシステムエクスポートをトリガー",
                ],
              },
            ],
            apiFlows: [
              {
                title: "完全なトーナメントライフサイクルフロー",
                description:
                  "管理者がトーナメントを作成 → T-3 / T-1 リマインダーメールが送信される → トーナメントが終了 → cron-tournament-end が正確な為替レートに基づいて未決注文を自動的に強制終了 → ランキングボードを計算。",
              },
              {
                title: "eKYC 身元確認フロー",
                description:
                  "ユーザーが身分証明書（Identity Card）の写真をアップロード → national-card マイクロサービスがOCRスキャンをトリガー → 身元情報を抽出 → DBに保存し、eKYCステータスを更新。",
              },
              {
                title: "大規模データエクスポートフロー",
                description:
                  "管理者がエクスポートを要求 → export マイクロサービスが非同期的に履歴データを集約 → Excelファイルを生成 → AWS S3にストリーミング → 署名付きダウンロードリンクを返す。",
              },
            ],
            techDetails:
              "NX Monorepoを介して管理される大規模なNestJSマイクロサービスバックエンドと連携するデュアルWeb ReactJSアプリケーション。超高速なGraphQLのためのHasura、OCR eKYCおよび非同期データエクスポートのための専用NestJSサービス、およびトーナメントライフサイクルのための複雑なcronスケジューラを備えています。完全にコンテナ化され、AWSにデプロイされています。",
            engineeringChallenges: [
              {
                title: "トーナメント実行における数学的精度",
                description:
                  "トーナメントが終了した瞬間の正確な為替レートを使用して、数千の未決注文を同時に強制終了する際の絶対的な精度とゼロレイテンシを確保しました。",
              },
              {
                title: "データエクスポート中のメモリリーク防止",
                description:
                  "大規模なExcel/CSVデータセット（注文/ランキング）の生成を専用のエクスポートマイクロサービスにオフロードしてメインAPIのクラッシュを防ぎ、出力をAWS S3に直接ストリーミングしました。",
              },
              {
                title: "精密なCronjobの調整",
                description:
                  "プレトーナメントのマーケティング（メール）とミッションクリティカルなポストトーナメントのランキング計算を処理するために、複数のCronjobにわたる複雑なスケジューリングを管理しました。",
              },
            ],
            systemArchitecture: [
              {
                title: "概要",
                description:
                  "15以上のマイクロサービスをオーケストレーションするNX Monorepo。データ配信のためにPostgreSQLをラップするHasura（GraphQL）、リアルタイム機能を駆動するSocket.io。",
              },
              {
                title: "フロントエンド",
                description:
                  "分離されたReactJSトレーディングWebと管理ポータル。",
              },
              {
                title: "バックエンドコア",
                description:
                  "eKYC、エクスポート、取引ロジック、およびトーナメントスケジューラを処理するNestJSマイクロサービス。Pub/SubおよびSocket.io状態管理のためのRedis。",
              },
            ],
            images: {
              functionalMap: `/merritrade-images/functional_map.png`,
              erDiagram: `/merritrade-images/er_diagram.png`,
            },
          },
        },
        {
          id: "infofinance",
          name: "Infofinance — 金融ニュース・苦情管理",
          duration: "2022年12月 - 2024年5月",
          description:
            "投資家の苦情処理・最新金融ニュース表示を行うサードパーティプラットフォームをゼロから構築。担当：フルスタック（バックエンド70%）。",
          techStack: [
            "ReactJS",
            "Strapi",
            "NestJS",
            "Hasura",
            "GraphQL",
            "PostgreSQL",
            "RESTful",
            "AWS",
            "Cognito",
            "Amplify",
            "Docker",
          ],
          responsibilities: [
            "PostgreSQLで、メイン用（Hasura・NestJS）とStrapi用の2つのDBを設計・構築",
            "プロジェクト全体をゼロから構築",
            "ユーザー機能：苦情投稿・イベント参加・ニュース閲覧",
            "ダッシュボード：苦情/イベント/チーム/ニュースの管理機能",
            "AWSインフラ&CI/CD（EC2, S3, Cognito, Amplify, CodePipeline）",
          ],
          extendedDetails: {
            systemArchitecture:
              "Strapi CMS + Hasura GraphQL + NestJS Microservices + Airtable + AWS Lambda (MediaConvert)",
            techDetails:
              "疎結合なバックエンドアーキテクチャで設計されたデュアルポータル（ユーザー用とブローカー用）Webアプリケーションです。Strapi CMSはニュースとイベントコンテンツを管理し、HasuraはPostgreSQL上で超高速なGraphQLレイヤーを提供します。NestJSマイクロサービスは、イベント登録やユーザー連絡先をAirtableに直接同期するといった複雑なビジネスロジックを処理し、事実上のリアルタイムCRMとして機能します。AWS Cognito（カスタムトリガー）とAWS Lambda（AWS MediaConvert）を活用したAWSサーバーレススタックにより、ユーザーがアップロードしたビデオ（苦情の証拠）を最適化されたHLS（M3U8）ストリームへ自動変換します。",
            features: [
              "ブローカーのレビューおよび星評価システム",
              "マルチメディア苦情のための自動チケットキャプチャ",
              "サーバーレスなビデオトランスコーディング（AWS Lambda経由のMediaConvert）",
              "Airtableを活用したイベント登録と動的CRM同期",
              "AWS CognitoとLambdaトリガーによるカスタムアイデンティティ管理",
            ],
            metrics: [
              "Airtableを利用したゼロメンテナンスのCRM統合",
              "Apple HLS (M3U8) エンコーディングを使用した高スケーラブルなビデオストリーミング",
            ],
            githubMarkdownUrl:
              "file:///Users/KienVu/Desktop/Lucents/hasura-infofx/docs/README.md",
            images: [
              {
                url: "/infofx-images/er_diagram.png",
                caption: "InfoFX ER図",
                isMarkdownDiagram: true,
              },
              {
                url: "/infofx-images/functional_map.png",
                caption: "InfoFX 機能マインドマップ",
                isMarkdownDiagram: true,
              },
            ],
          },
        },
        {
          id: "sales-network",
          name: "Sales Network — スマートHRM・給与管理",
          duration: "2023年1月 - 2024年5月",
          description:
            "給与ソリューションを実装したスマートHRMシステムの開発。担当：バックエンドメイン。",
          techStack: [
            "ReactJS",
            "NX",
            "NestJS",
            "ExpressJS",
            "Socket.io",
            "GraphQL",
            "PostgreSQL",
            "AWS",
            "Docker",
          ],
          responsibilities: [
            "送金フローのリファクタリングにより送金エラーを約80%削減",
            "デザイン仕様に基づくUI実装とバックエンドAPIとの連携",
            "部署・チーム変更、苦情対応、給与エクスポートの処理",
            "ボーナス・ペナルティシステムのリファクタリング",
            "社内通知管理機能の開発",
            "AWSインフラ&CI/CD管理",
          ],
          extendedDetails: {
            images: {
              erDiagram: "/salesnetwork-images/er_diagram.png",
              functionalMap: "/salesnetwork-images/functional_map.png",
            },
            githubDocs: {
              architecture:
                "https://github.com/KieenVux/MyProfolio/blob/main/Lucents/SalesNetwork/docs/architecture.md",
              apiFlow:
                "https://github.com/KieenVux/MyProfolio/blob/main/Lucents/SalesNetwork/docs/api-flow.md",
              erDiagram:
                "https://github.com/KieenVux/MyProfolio/blob/main/Lucents/SalesNetwork/docs/er-diagram.md",
              features:
                "https://github.com/KieenVux/MyProfolio/blob/main/Lucents/SalesNetwork/docs/features.md",
              functionalMap:
                "https://github.com/KieenVux/MyProfolio/blob/main/Lucents/SalesNetwork/docs/functional-map.md",
            },
            features: [
              "承認ワークフローエンジン: 部署やチームの変更に関する厳格なリクエスト承認ロジック（PENDING -> DONE/REJECTED）を実装し、node-xlsxおよびpdfmakeを使用して大量の給与データのエクスポート機能を実装しました。",
              "財務フローのリファクタリング（9Pay）: 送金フローを同期API呼び出しから、新しいコアコードベースでの非同期Bull Queueアーキテクチャへと移行し、送金エラーを約80%削減して給与処理を円滑化しました。",
              "ボーナス・ペナルティシステム: 従業員のKPI報酬と懲戒控除を計算するコアロジックをリファクタリングしました。自動化されたCronワーカー（cron_update_bonus.js、calculate_penalize_bonus.js）とbonus-blacklistモジュールを備えています。",
              "社内通知: NestJS WebSockets（@nestjs/platform-socket.io）および内部メーラー（@nestjs-modules/mailer）によるリアルタイム通信を管理しました。",
            ],
            userRoles: ["セールス従業員", "承認者 / 管理者"],
            apiFlows: [
              "マネージャー承認フロー（Socket/Mailer通知によるイベント駆動のプロファイル更新）",
              "非同期9Pay送金フロー（Bull / Redis Queue経由）",
              "Cronワーカーによる自動ボーナス/ペナルティ処理",
            ],
            engineeringChallenges: [
              "課題1: 同期的な9Pay送金フローをBull Queueシステムに移行し、APIのタイムアウトを防ぎ、大量の給与を円滑に配信できるようにし、エラーを80%削減すること。",
              "課題2: 複雑な階層的承認（従業員 -> 承認者 -> 管理者）を処理し、プロファイルを動的に更新する内部イベントを発生させる柔軟なスキーマとイベント駆動型アーキテクチャの設計。",
              "課題3: 大量のKPIボーナスと懲戒控除のデータセットを効率的に計算するための、高度に並行処理されるバックグラウンドCronシステムの構築。",
            ],
            systemArchitecture:
              "ReactJS + Keycloak (IAM) + Hasura GraphQL + NestJS Microservices (NX Monorepo) + Bull Queue / Redis",
            techDetails:
              "アクセス管理にKeycloakを、高速なGraphQLデータアクセスにHasuraを利用する包括的なHRMシステム。非同期給与送金を円滑にし異常を80%削減するBull Queueを統合した、大幅にリファクタリングされた財務マイクロサービスを特徴としています。",
          },
        },
      ],
    },
  ],
};

export const projectsHeader = {
  title: "プロジェクト",
  description:
    "最新の技術ツールを活用して、多様なプロジェクトに取り組んできました。",
  avatar_image_path: "projects_image.svg",
};

export const publicationsHeader = {
  title: "出版物",
  description: "",
  avatar_image_path: "projects_image.svg",
};

export const publications = {
  data: [],
};

export const contactPageData = {
  contactSection: {
    title: "お問い合わせ",
    profile_image_path: "kien_avatar.png",
    description: "ソーシャルメディアやメールでお気軽にご連絡ください。",
  },
  blogSection: {
    title: "",
    subtitle: "",
    link: "",
    avatar_image_path: "blogs_image.svg",
  },
  addressSection: {
    title: "住所",
    subtitle: "661-0974 兵庫県尼崎市若王寺3丁目14番13",
    avatar_image_path: "address_image.svg",
    location_map_link:
      "https://www.google.com/maps/search/?api=1&query=兵庫県尼崎市若王寺3丁目14番13",
  },
  phoneSection: {
    title: "電話番号",
    subtitle: "07084736863",
  },
};
