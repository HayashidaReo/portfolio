# ENVIRONMENTS — 環境・依存・起動

状態：ローカル開発環境とCIは構築済み。Vercelの配信設定は未確認（2026-12-30時点）。
参照：[TECH-STACK.md](TECH-STACK.md)、[ARCHITECTURE.md](ARCHITECTURE.md)、[TESTING.md](TESTING.md)。

## 1. 環境
| 環境 | 用途 | 状態 |
|---|---|---|
| ローカル | macOSで実装・確認 | 構築済み。公開可能な素材だけを扱う |
| CI | GitHub Actions（[ci.yml](../.github/workflows/ci.yml)）。main・develop・redesign/v2へのpush/PRで `npm run check` | 構築済み。成果物は検査専用 |
| Vercel Preview / Production | 静的出力の配信 | 設定未確認。直近のデプロイは失敗 |

DB・認証・CMS・API・送信サービス・実行時の外部取得はない。開発・テストに実在の顧客・児童・応募者のデータを使わない。GitHubのリポジトリは公開されており、Previewも公開されうるため、非公開素材をpushしない。検索除外はアクセス制御にならない。

## 2. 依存・設定
- Node.js 24.24.0、npm 11.21.3 を [mise.toml](../mise.toml) で固定（DEC-052）。.node-version等で二重管理しない。
- アプリ依存は package.json / package-lock.json。`npm ci` で再現する。
- Vercelがmiseを使えない場合は、ホスト側のNode/npmを合わせてビルドログで実版を確認する。
- node_modules・build・ローカル環境ファイルはコミットしない。

### ビルド時の環境変数
| 変数 | 内容 |
|---|---|
| `VITE_SITE_URL` | 末尾スラッシュなしのHTTPS origin。指定時のみcanonical・og:url・sitemapを出力。未指定なら3つとも省略。CIは検査用に `https://portfolio.example` を指定するため、CIの成果物は本番に使わない |

クライアントに公開される `VITE_` 変数に秘密を入れない。秘密を必要とする機能はない。

## 3. 起動・標準コマンド
初回のセットアップと日常の手順は [README](../README.md) を参照。

| コマンド（`mise exec -- npm run …`） | 内容 |
|---|---|
| dev | 開発サーバー |
| typecheck | React Routerの型生成＋tsc |
| lint | ESLint |
| test | Vitest |
| build | 静的生成と後処理（404.html・robots.txt・sitemap） |
| check:static | 生成HTMLの見出し・alt・メタ情報・内部リンク・404の検査 |
| preview | build/client を http://127.0.0.1:4173 で配信（ローカルの404応答を含む） |
| test:e2e | Playwright（previewを自動起動） |
| check | typecheck → lint → test → build → check:static → test:e2e |

Playwrightのブラウザは `mise exec -- npx playwright install chromium firefox webkit` で導入する。macOSのローカル環境ではFirefoxが起動できない既知の問題がある（[TESTING.md](TESTING.md)）。

## 4. 配信の現状（2026-12-24確認）
- e91ea4dのVercelデプロイは失敗。CLI未認証のためログを確認できず、原因は未確定。ビルドコマンド、出力先（build/client）、Node/npm版、production branch、プランと用途、共有範囲を管理画面で確認する。設定は変更していない。
- 旧サイト（main の 8d6af40）は全パスをindex.htmlに送る設定のため、HTTP 200だけでは各ページの有効性を判断できない。旧URLの転送は未実施（[ARCHITECTURE.md](ARCHITECTURE.md) 第9節）。
- 本番origin、検索公開の方針、OGP画像は未決定。現在は全ページnoindex、robots.txtで全体をクロール拒否。公開時は正規15件の検索設定とrobots.txtを揃え、404とPreviewの検索除外は維持する。

## 5. 本番切替と復旧（公開時の手順）
本番公開・プラン変更・DNS変更は本人の明示承認が必要。

1. 公開承認前に、現行本番のURL・デプロイ識別子・設定・復旧方法と権限を確認する。Previewで旧URLの転送、T-01〜T-07・T-09を確認し、初見レビューの結果を共有する。
2. 切替直後に、本番でHome・各一覧・代表詳細・Contact・旧URL・404、画像とJSの取得、canonical、検索除外の残存を確認する。
3. 主要ページの不通、連絡不能、誤公開があれば本人に報告し、承認の範囲で直前の正常な配信へ戻す。安全な戻り先がなければ公開停止を優先する。
