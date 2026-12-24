# ENVIRONMENTS — 環境・依存・起動

状態：2026-12-24 ローカル開発環境を導入。CIと配信状況の確認結果は末尾を参照。
参照：TECH-STACK.md、ARCHITECTURE.md、TESTING.md。

## 1. 環境と境界
| 環境 | 用途 | データ・権限 |
|---|---|---|
| ローカル | macOSで設計・実装・確認 | 公開可能な素材か架空fixtureのみ。秘密不要 |
| テスト | ローカルのユニット・静的ビルド・ブラウザテスト | 隔離した成果物、架空fixture。CIは既存GitHub ActionsをV2実装時に更新 |
| Vercel Preview | 静的出力・実配信・端末確認 | 公開してもよい素材のみ。検索除外・アクセス条件を事前確認 |
| Vercel Production | 既存公開先 | 本人が承認した成果物のみ。本番設定/DNS/契約変更は別承認 |

DB、認証、CMS、API、送信サービス、実行時外部取得は不要。開発・テストのための実顧客・児童・応募者データを用いない。Previewも公開されうるため非公開素材をpushしない。過去にVercelの成功履歴あり。最新の確認結果は末尾を参照。本番自動デプロイ条件、production branch、プラン、用途適合性、既存URL一覧は未確認。費用発生・契約変更・本番切替を自動で行わない。

## 2. 依存・設定
miseを開発ツール版管理に採用（DEC-052）。Node.js 24.24.0とnpm 11.21.3をmise.tomlに固定。mise.tomlを正本とし、.node-version等の独立した二重管理はしない。アプリ依存はnpmのpackage.json/package-lock.jsonで管理しnpm ciで再現する。mise.tomlとnpmの2ファイルをGit管理。Vercelがmiseを直接利用できない場合はホストのNode/npm設定を合わせ、ビルドログで実版を確認する。差異があれば影響を記録し公開前に合意する。公式資料（2026-12-16確認）：https://mise.jdx.dev/lang/node.html、https://mise.jdx.dev/getting-started 。React/Router/R3F等の組合せは初期実装で検証。版を無断で一括更新しない。環境固有の公開originは site/config等に集約。ビルド設定としてSITE_URL等を採用する場合、公開値に限定し、名称・必要環境・検証を追記。VITE_等のクライアント公開変数に秘密を入れない。秘密を必要とする機能は初期対象外。node_modules、生成物、ローカル環境ファイルをコミットしない。

## 3. 起動・標準コマンド
| コマンド | 用途 |
|---|---|
| mise trust（設定内容確認後） | 信頼設定 |
| mise install | 開発ツールを導入 |
| mise exec -- node --version / mise exec -- npm --version | 個別に実版確認 |
| mise exec -- npm ci | ロックファイルから再現 |
| npm run dev | 開発サーバー |
| npm run typecheck | TypeScript型検査・必要なRouter型生成 |
| npm run lint | ESLint基本検査 |
| npm run test | Vitest単発実行 |
| npm run build | 全ルートのSSG成果物生成 |
| npm run check:static | 生成HTML・内部リンク・sitemap・404・メタ検査 |
| npm run preview | 生成済み成果物のローカル配信。実ホスト404は別検証 |
| npm run test:e2e | Playwright、ビルド済み成果物対象 |
| npm run check | typecheck→lint→test→build→check:static→test:e2eの標準検証 |

npm run系コマンドはmise有効環境で実行し、AI・CI・非対話シェルはmise exec -- npm run <script>を基本とする。mise run setup/dev/check等の薄いタスクは実装時に必要性を検討し、実処理はnpm scriptsに集約する。ブラウザバイナリ導入候補はmise exec -- npx playwright install。採用版の公式手順に従いREADMEを更新。スクリプトは [package.json](../package.json) に定義。

## 4. 検証・未決事項
クリーン環境のmise installとmise exec -- npm ci、全標準検証、静的出力先、ホストのURL/404、OS・ブラウザ互換、Vercel契約・費用・公開設定、旧URL移行、公開originを確認。プラン変更や本番デプロイは本人の明示承認が必要。独立CI・運用等の追加文書は作らない（DEC-054）。既存CIは実装時にmise導入・npm ci・Playwrightブラウザ導入（必要なOS依存含む）・npm run check・実際のSSG成果物パスへ更新し、Vercelとの役割を分離する。CI合格と本番公開承認は別。

## 本番切替と復旧（公開時の手順案）

1. 公開承認前に現行本番のURL・デプロイ識別子・設定差分・復旧方法と権限を確認する。旧コードのタグだけでは配信設定を復元できない。Previewで移行表とT-01〜07、T-09を確認し、初見レビュー結果も共有する。
2. 本人承認後の切替直後に、本番でHome、一覧、各代表詳細、Contact、旧URL、404を確認する。画像・JSの取得、canonical、検索除外設定の残存も確認する。
3. 主要ページ不通、連絡不能、誤公開があれば本人に報告し、影響範囲を特定する。復旧先に同じ問題や掲載不可の情報がないことを確認し、本人の承認範囲で直前の正常な配信へ戻す。安全な復旧先がない場合は対象の公開停止を優先する。復旧後は同じ経路を再確認して記録する。

## 11のビルド設定

`VITE_SITE_URL` は末尾スラッシュなしのHTTPS origin。ビルド時の環境変数として渡す。未指定時はcanonical、og:url、sitemapを省略する。CIでは検査専用に https://portfolio.example を指定するため、CIの成果物は本番に配信しない。公開URLの確定後に本番用originで再生成する。現在は全環境でnoindexとrobots.txtの検索除外を設定している。公開前に404の除外を保ちながら公開ページの検索設定を見直す。

## 2026-12-24 公開前の配信確認

- GitHubのリポジトリは公開、既定ブランチはmain。redesign/v2の資料も公開されている。検索除外はアクセス制御にならない。
- e91ea4d の [Vercelデプロイ](https://vercel.com/hayashidas-projects-61403224/portfolio/BCHmi6UhcfB1u9hfCvkjiw4gqPys) は失敗。CLI未認証でログを確認できず、原因は未確定。ビルドコマンド、出力先 build/client、Node/npm版、production branch、プランと用途、共有範囲を管理画面で確認する。設定は変更していない。
- 旧サイトのトップと /works/studynote2 はHTTP 200。旧版にはすべてのパスをindex.htmlに送る設定があるため、200だけでは個々のページの有効性は判断できない。[移行表](ARCHITECTURE.md)は候補のまま。旧設定を一括で復元せず、転送・直リンク・未知URLの404をPreviewで検証する。
- 本番originと検索公開方針は未決定。共有カードの画像は未設定。公開する場合は正規15件の検索設定とrobots.txtを整合させ、404とPreviewの検索除外を維持する。
