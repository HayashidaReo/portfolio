# Portfolio V2

林田怜大の実務、個人開発、子ども・教育活動を紹介するサイト。15ページと404を実装済み。掲載22件の原稿・素材は本人の公開承認待ち。本番未公開。

## ローカル開発

[ツール設定](mise.toml)を確認してから初回のセットアップを行う。

```sh
mise trust
mise install
mise exec -- npm ci
mise exec -- npx playwright install chromium firefox webkit
mise exec -- npm run dev
```

## 検証とプレビュー

```sh
mise exec -- npm run check
mise exec -- npm run preview
```

型検査、Lint、Vitest、SSG、静的検査、Playwrightの順で実行する。生成先は `build/client`。プレビューは [ローカル配信](http://127.0.0.1:4173/) を使用する。ビルドだけ行う場合は `mise exec -- npm run build`。

React Router、React、TypeScript、Vite、CSS Modulesを使用。Homeの炎はThree.jsとReact Three Fiberで遅延描画する。動き軽減時やWebGL非対応時は静止画を表示する。

- [ページ構成](app/site/paths.ts)・[掲載項目](app/content/entries.ts)・[連絡先と公式サイト](app/site/links.ts)
- [設計書](docs/README.md)・[進捗と保留事項](docs/DECISION-REGISTER.md)・[検証結果](docs/TESTING.md)・[開発規約](AGENTS.md)
- [旧サイト](https://hysd-portfolio.vercel.app/) の参照元は main の `8d6af40`。ローカルタグは `portfolio-v1`、別作業ツリーは `../Portfolio-old`。

公開前のため検索除外を有効化している。[環境設定](docs/ENVIRONMENTS.md)と原稿の公開許可を確認する。本番公開、main統合、契約・DNS変更は別承認。
