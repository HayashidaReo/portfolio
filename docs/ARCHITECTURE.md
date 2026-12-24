# アーキテクチャ設計 — Portfolio V2

状態：04基本方針採用（2026-12-16本人承認）。個別仕様は詳細設計で調整可能。実装なし。
参照：[REQUIREMENTS.md](REQUIREMENTS.md)、[CONTENT-MASTER.md](CONTENT-MASTER.md)、[TECH-STACK.md](TECH-STACK.md)、[DECISION-REGISTER.md](DECISION-REGISTER.md)。
確定事項：Vite + React + TypeScript、SSG、CSS Modules + CSS変数、Vercel継続、DB/認証/APIなし、日本語のみ、リンク式Contact、全22件の初期正式公開。システム全体・基本ディレクトリ・責務分担・必要最小限の共通化・静的ルーティングと配信・3D管理の原則は採用済み。以下の個別URL、ファイル名、ライブラリの具体利用方法は後続設計・実装時に調整する。現行コードから設計を引き継がず、新規に組み立てる。

## 1. 構成と責務

```mermaid
flowchart TD
  Owner[所有者・AI支援] --> Repo[Git管理 TSX / TS / CSS / 公開素材]
  Repo --> Build[mise管理のNode / npm / Vite / Router 静的生成]
  Build --> Check[ルート・HTML・リンク・素材の検査]
  Check --> Artifact[静的HTML / JS / CSS / 画像 / 404]
  Artifact --> Vercel[Vercel 静的ホスティング]
  Vercel --> Browser[閲覧者ブラウザ]
  Browser --> External[公開メール・SNS・制作物の外部リンク]
```

ツール版はmise.toml、アプリ依存はnpm lockfileで再現する（DEC-052）。ビルド時のみNodeを使う。実行時は配信済み静的ファイルとブラウザのReactに限定。サーバーAPI、DB、認証、CMS、ユーザー書き込み、メール送信機能を置かない。Vercelへのネットワークアクセスは静的ファイル取得が中心で、外部リンクは閲覧者の操作によって遷移する。実行時外部APIの取得を前提に本文を組み立てない。

### レイヤー
| 領域 | 責務 | 依存先 |
|---|---|---|
| root / routes | HTML文書・head・ルート登録、ナビゲーション、エラー処理 | pages、site、components、styles |
| pages | ページ固有の文章・構成・画像・演出 | components、site/content、motion、styles |
| components | ヘッダー/フッター/リンク等、真に共通なUI | styles、site |
| content | 一覧・トップ用の最小メタ情報、公開プロフィール・リンク | siteの型。ページ実装に依存しない |
| site | 公開ルート、URL、共通SEO、型、サイト設定 | 外部公開設定、純粋なTS |
| motion | GSAP等のライフサイクルと必要な共通フック | ブラウザAPI、React、GSAP |
| ページ固有scene | 3Dシーン、素材、カメラ、描画 | R3F/Three.js、共通描画補助 |
| styles | リセット、デザイントークン、ベース | なし |
| scripts | ビルド前後の検証、sitemap等の静的生成 | site/content、ファイルシステム |
| tests | ユニット、生成物、E2E | 公開契約、実装 |

上位から下位に依存し、共通部品から特定ページをimportしない。contentからページをimportしない。全ページの実装を一括で取り込むbarrelは避ける。データ層は静的なTSで十分であり、Repository/Service/UseCase等の業務システム向け抽象化は導入しない。

## 2. URLと公開対象（採用済み構成・slugは初期案）

小文字の英語kebab-case、安定したslug。階層は原則カテゴリ/詳細まで。Amerciは本人承認済みの例外としてカテゴリ/親詳細/子詳細を許容する（DEC-042）。日本語見出しは画面に表示し、URLは英語で統一する。各一覧から該当詳細へ、詳細からカテゴリとHomeへ遷移できる。

| URL | ページ | 掲載 |
|---|---|---|
| / | Home | 名前・人物像・3軸・代表実績・About/Contact導線 |
| /professional | 実務・インターン一覧 | 7件。代表3件優先 |
| /professional/amerci | Amerci | 親詳細・3開発への導線 |
| /professional/amerci/excel-system | 既存Excelシステム改善 | 専用子詳細（slug候補） |
| /professional/amerci/flutter-system | Flutterリプレイス | 専用子詳細（slug候補） |
| /professional/amerci/mobile-app | Amerci公式アプリ | 専用子詳細（slug候補） |
| /professional/magma-hire | MAGMA HIRE | 代表詳細 |
| /professional/nikken-next | NIKKEN NEXT | 代表詳細 |
| /projects | 個人開発一覧 | StudyNote2とその他8件 |
| /projects/studynote2 | StudyNote2 | 唯一の代表詳細 |
| /activities | 子ども・教育活動一覧 | 自然学校・PALと他4件 |
| /activities/nature-school | 自然学校 | 大型専用詳細 |
| /activities/pal | PAL | 大型専用詳細 |
| /about | 自己紹介 | 生い立ち、価値観、趣味 |
| /contact | お問い合わせ | 公開許可済みメール・SNSリンク |

現時点の案は公開HTML15ルート（Amerci子詳細3件を含む。その他の追加詳細・404は別）。インターン4件は一覧内の簡潔な紹介に決定し、専用詳細ルートは設けない（DEC-043）。旧サイトの詳細URLは移行時に確認し、必要な互換性・リダイレクトを別途設計する。Amerciは親ページ＋3子詳細の4ページ構成を採用済み。StudyNote、フリマネ、イカすメモ、Link App、ゴージャスな国名クイズ、数字当てゲーム、ジャストストップ！、V2ポートフォリオは一覧に簡易掲載。活動一覧のサッカーコーチ・MAGMA RESORTは中規模紹介、学童・塾講師は簡易紹介。他4件の専用ルートは初期対象外。追加する場合は仕様変更として確認する。全22件の掲載は22個の専用ページを意味しない。詳細のない項目はカードを無意味なリンクにしない。存在しないルートは404。

旧コードから抽出した候補は末尾を参照。新規設計に依存させず、公開移行時に外部公開済みのURLだけを調査し、必要に応じて恒久リダイレクトを個別定義する。既存リンク・ドメインを破壊しないことを優先。旧名称は新規ページの見出しに使用しない。

## 3. ディレクトリ構成（新規実装時の候補）

React Router Framework Modeの appDirectory を app とする構成を想定。実際のファイル名・設定は採用版の仕様に合わせる。以下は文書上の設計で、現時点でファイル作成・削除しない。

```text
/
├── app/
│   ├── root.tsx                 # html/head, Shell, error boundary
│   ├── routes.ts               # ルート登録
│   ├── routes/                 # ルート単位の薄い接続・meta
│   │   ├── home.tsx
│   │   ├── professional.tsx
│   │   ├── professional.amerci.tsx
│   │   ├── professional.amerci.excel-system.tsx
│   │   ├── professional.amerci.flutter-system.tsx
│   │   ├── professional.amerci.mobile-app.tsx
│   │   ├── professional.magma-hire.tsx
│   │   ├── professional.nikken-next.tsx
│   │   ├── projects.tsx
│   │   ├── projects.studynote2.tsx
│   │   ├── activities.tsx
│   │   ├── activities.nature-school.tsx
│   │   ├── activities.pal.tsx
│   │   ├── about.tsx
│   │   ├── contact.tsx
│   │   └── not-found.tsx        # 未知URL・404用
│   ├── pages/
│   │   ├── home/
│   │   │   ├── HomePage.tsx
│   │   │   ├── HomePage.module.css
│   │   │   ├── sections/       # Home固有の必要な部分のみ
│   │   │   └── scene/          # Home固有3D（遅延ロード）
│   │   ├── professional/
│   │   │   ├── ProfessionalPage.tsx
│   │   │   ├── ProfessionalPage.module.css
│   │   │   ├── magma-hire/      # 専用詳細
│   │   │   ├── nikken-next/     # 専用詳細
│   │   │   └── amerci/
│   │   │       ├── AmerciPage.tsx
│   │   │       ├── AmerciPage.module.css
│   │   │       ├── excel-system/       # 独立したTSX/CSS Modules
│   │   │       ├── flutter-system/     # 独立したTSX/CSS Modules
│   │   │       └── mobile-app/         # 独立したTSX/CSS Modules
│   │   ├── projects/
│   │   │   └── studynote2/
│   │   ├── activities/
│   │   │   ├── nature-school/
│   │   │   └── pal/
│   │   ├── about/
│   │   ├── contact/
│   │   └── not-found/
│   ├── components/
│   │   ├── layout/             # Header / Footer / Shell / SkipLink
│   │   └── ui/                 # 実際に共用する部品のみ
│   ├── content/
│   │   ├── profile.ts
│   │   ├── professional.ts
│   │   ├── projects.ts
│   │   └── activities.ts
│   ├── site/
│   │   ├── paths.ts            # ルート定数、生成対象
│   │   ├── config.ts           # 公開URL、サイト名等
│   │   └── seo.ts              # title/description/canonical等
│   ├── motion/                 # 必要な再利用フック
│   └── styles/
│       ├── tokens.css
│       └── global.css
├── public/
│   ├── images/                 # 公開許可済み素材のみ
│   ├── og/
│   ├── fonts/
│   └── favicon.svg
├── scripts/                    # ビルド後の静的生成物・リンク検証
├── tests/
│   ├── unit/
│   └── e2e/
├── docs/                       # 承認後の正式設計文書
├── react-router.config.ts
├── vite.config.ts
├── tsconfig.json
├── mise.toml                   # 開発ツールの版の正本
├── package.json
├── package-lock.json
└── vercel.json                 # 本当に必要な設定だけ
```

上の15公開ルート表を正本とし、404は別途扱う。ファイル名は採用版で調整する。薄いroute moduleを分離する価値がない単純ページは直接実装してよい。空フォルダや使わない抽象部品を先に作らない。各ページ内で閉じた小コンポーネント・スタイルは局所に置き、他ページの私有部品を横断利用しない。CSS Modulesは該当TSXに近接し、グローバルCSSはトークン/ベースに限定する。CSS変数でページ単位のアクセントを上書き可能。サイト全体の共通化はヘッダー、フッター、基本ナビゲーション、アクセシビリティ、デザイントークン程度に絞る。

## 4. コンテンツとルート整合

本文は専用TSXに直接記述できる。共通化の対象は一覧・トップ・公開URL・SEOに必要な最小情報のみ。以下は型の案であり、全詳細をこの構造に押し込まない。

```ts
type Category = "professional" | "projects" | "activities";
type EntrySummary = {
  id: string;
  category: Category;
  title: string;
  summary: string;
  periodLabel?: string;
  featured?: boolean;
  detailPath?: string;
  externalUrl?: string;
  thumbnail?: { src: string; alt: string };
};
```

カテゴリ配列の並びを基本の掲載順とする。代表枠は明示し、個人開発の非代表は日付確認後に新しい順。featuredの指定だけでトップ掲載順が決まらない場合は明示したIDの選択リストを設ける。重複した並び管理を避ける。公開前の作品（V2自身を含む）は開発中・予定と明示し、初期正式公開時には掲載を完成させる。非公開資料はリポジトリに入れない。掲載保留や許諾未取得を隠すために公開用JSへ下書きデータを含めない。

公開ルートの正本は app/site/paths.ts 等の明示的な定義とし、route registration、プリレンダー対象、一覧のdetailPath、sitemapの間で整合を検証する。生成ルートと登録ルートの二重管理が避けられない場合はテストで検出。IDとパスの重複、リンク切れ、非掲載作品、各カテゴリ件数（7/9/6）、代表作指定、全公開ルートの生成物をチェックする。本文と一覧で数値・役割を修正する場合は両方をレビューする。独立のCMS・スキーマ・Markdownレンダラを作らない。

## 5. SSGとVercel配信

推奨方式はReact Router Framework Modeの ssr:false と全公開ルートの prerender。Nodeでビルドし、生成済みHTMLと静的アセットを配信する。公式参考 https://reactrouter.com/how-to/pre-rendering 。構文・出力先・必要なデータファイルは採用版で確認する。出力先候補は build/client。クライアント遷移はReact Routerで行い、直接アクセス・再読み込み・JS無効でも各ページ固有の本文と基本リンクをHTMLから読めることを検証する。

- head：ルートごとに一意のtitle/description、canonical、OGP、必要なSNSカード。html lang=ja。canonical/OGPの本番originは公開URL確定後に設定し、環境依存のoriginを誤って埋め込まない。
- sitemap：公開済みの正規URLのみ、404・プレビュー・非掲載を除外。robots.txtと整合。更新日を捏造しない。
- Vercel：既存プロジェクト継続、静的出力を配信対象にする。実行時Functionsは不要。現行のbuild command/output directory/framework preset/production branch/URL設定は未調査。実装後に静的出力・プレビューの検証を行い、承認後に本番切替。Vercelの自動プレビューが発生する可能性を考慮し、公開前素材はpushしない。プレビューの検索除外・アクセス制御を確認する。
- 404：未知URLで実際のHTTP 404と復帰導線を提供する。SPA fallbackで全URLを200にしない。ホスト側404.html等の挙動を実機検証し、クライアント内のnot-foundとも一致させる。末尾スラッシュの正規化、直接URL、ルートデータファイル・assetsの配信を確認する。
- 旧版のvercel.jsonは全URLをindex.htmlへrewriteするためV2から除外済み。既存CIもNode20/dist/旧scriptsのためENVIRONMENTSとTESTINGに従い更新する。GitHub上のVercel successは連携動作の証拠だが本番自動公開条件・CI合格は未確認。
- HTTPS、キャッシュ、ハッシュ付き資産、セキュリティヘッダーは実装・公開前に確認。更新時に旧HTMLと新アセットの不整合を避け、ロールバック方法を確認。既存本番やDNS・プランを勝手に変更しない。Hobbyの用途適合性を公開前に確認する。

## 6. インタラクションの境界

HTML/CSSでコンテンツとナビゲーションを先に成立させ、演出を段階的に追加する。ホームの装飾3DはHTMLの上または背面の独立レイヤーであり、名前・本文・リンクをCanvasに置かない。ページ全体のスクロールはネイティブとし、スクロールジャック・強制横スクロール・スクロール連動3D空間移動・pin/scrubによる閲覧遅延・強制ローディングを採用しない（DEC-024）。

| 層 | 担当 | ルール |
|---|---|---|
| CSS | hover/focus、軽いトランジション、静的代替 | reduced-motion時は抑制、見える本文をデフォルト |
| GSAP（ScrollTriggerは必要時のみ） | 短い文字・DOM・遷移演出 | 対象はページ内refに限定、同一プロパティの競合回避。通常のスクロール操作を妨げない |
| R3F/Three.js | 3Dシーン・カメラ・粒子・ポインター | 必要ページだけ遅延ロード、描画品質を調整 |
| React Router | ナビゲーション、ページ切替 | URL変更・戻る・直リンクを優先。演出完了を強制しない |

初期HTMLには可視コンテンツとSVG/CSSの代替を含める。クライアントでマウント後に機能判定し、動き軽減・低性能モード・WebGL失敗時は代替を維持。DOM参照、WebGL、乱数、端末判定はサーバー/プリレンダー時に実行せず、初期HTMLとhydrateの出力を一致させる。必要ならWebGLコンポーネントのみクライアント遅延importする。GSAPの初期化失敗でも本文を不可視にしない。

ページ離脱時はGSAPのcontext/ScrollTrigger、resizeやpointer等のイベント、タイマー、アニメーションフレーム、ページ固有GPUリソースを解放する。R3Fの自動破棄対象と手動生成/共有資産を区別する。タブ非表示や画面外では描画を停止する。スクロール位置復元、アンカー、キーボードのフォーカス、aria-current等を先に成立させる。常駐Canvasやサイト全体の独自スクロール制御は初期導入しない。演出仕様・容量予算・端末別代替は05で設計。

## 7. 素材・品質・公開境界

公開許可済みの素材だけをpublic等の配信対象に置く。写真は権利、児童や第三者の顔、学校・企業情報、EXIF位置情報等を確認し、必要に応じて匿名化してから追加する。本人の顔写真なし。クライアントバンドル・HTML・公開ブランチも公開情報であり、秘密や内部情報を埋め込まない。問い合わせ先は本人承認済みの公開値のみ。トラッキングや外部埋込は初期導入しない。

検証の境界：ユニットテストで公開件数・ID・ルート・SEOヘルパー、ビルド検査で各HTMLの本文/metadata/リンク/404生成物、E2Eでデスクトップとモバイルの遷移・キーボード・WebGL不可・動き軽減・直リンク/再読込、VercelプレビューでHTTPステータス/ヘッダー/本番想定の出力。Core Web Vitals等の性能目標はTECH-STACKの提案値を06で測定条件とともに決める。現時点では実測なし。

## 8. 変更手順・未決事項

新規実績は一覧メタ情報、必要なら専用TSX/CSS/ルート/SEO/素材を追加。公開前に件数・表示順・ルート・プリレンダー・sitemapを検証。本文の表現・レイアウト変更は原則当該ページのファイルに限定。既存の共通部品へ強制的に合わせない。

基本構成・責務・最小共通化・15ルートを採用済み。代表・掲載粒度は各Featureと決定記録に従う。実配信中のURL一覧、Vercel本番条件・プラン、公開連絡先、画像許可、ライブラリ実版・互換性は保留し、実装・公開前に確認する。独立CI/運用/実装計画文書は初期追加しない。実装・本番公開は別承認。

## 旧サイトからの移行候補（未確定）

旧版 8d6af40 の src/data とセクションIDから抽出。実際の公開履歴と移行先を確認してから転送を設定する。複数のIDはカンマ区切り。下表の転送元を新規公開ルートやsitemapに加えない。

| 旧パスの接頭辞 | ID | 移行先案 |
|---|---|---|
| /works/ | studynote2 | /projects/studynote2 |
| /works/ | matchub | /professional/nikken-next |
| /works/ | amerci-official-app | /professional/amerci/mobile-app |
| /works/ | studynote, flima-manager, ikasu-memo, link-app, country-quiz, number-guessing-game, just-stop | /projects の対応項目 |
| /works/ | portfolio-website | 旧版とV2の違いを明示できれば /projects、なければ404 |
| /works/ | warikan-app, matching-app, github-app | 非掲載のため404 |
| /careers/ | Amerci | /professional/amerci |
| /careers/ | teamlab, starup, gonmura, nagase | /professional の対応項目 |
| /careers/ | university | 旧詳細の公開有無を確認。対応する経歴があれば /about |
| /# | about, contact, career, works | 順に /about、/contact、/professional、Homeの3領域入口 |
| /# | skills, social | 対応情報の有無を確認し、なければHomeで主要導線を表示 |

ハッシュはサーバーに届かない。Home内の対応位置に旧IDを残すか、ブラウザ側で補助し、JS無効でも通常リンクから移動可能にする。旧版のpublicやdistを一括で持ち込まず、使用許可を確認した素材だけを選ぶ。
