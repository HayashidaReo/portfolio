# Portfolio V2

林田怜大のポートフォリオサイト。実務・個人開発・子ども/教育活動の3領域を紹介する。

状態：V2基本設計。実装・依存・設定・テストは別途開始・検証する。進捗は [決定記録](docs/DECISION-REGISTER.md) を正本とする。

現行サイト（旧版）：[Portfolio Site](https://hysd-portfolio.vercel.app/)（既存README記載のURL。現況は公開移行前に確認）。V2はゼロから構築し、旧版のAtomic Design・Tailwind・Markdown本文・外部フォームの規約は継承しない。旧版の参照元は main の `8d6af40`（ローカルタグ `portfolio-v1`、別作業ツリー `../Portfolio-old`）。V2側は旧実装を整理済み。現在は起動・ビルド不可。旧CIは11の環境構築で更新する。

## 技術
Vite / React / TypeScript / SSG / CSS Modules + CSS変数。Homeの炎はR3F/Three.jsの試作で検証。Vercel静的配信。DB、認証、フォームなし。

## 開発環境（実装後の予定）
mise.tomlでNode/npm実版を固定し、npm lockfileでアプリ依存を管理する。Node 24 LTSは候補。mise設定の内容を確認して信頼設定を行う。
```sh
mise install
mise exec -- npm ci
mise exec -- npm run dev
mise exec -- npm run check
```
コマンドは導入予定で未検証。[環境](docs/ENVIRONMENTS.md)・[テスト](docs/TESTING.md)。

[文書索引](docs/README.md)・[AI向け開発ルール](AGENTS.md)。本番公開、契約・DNS変更は別承認。
