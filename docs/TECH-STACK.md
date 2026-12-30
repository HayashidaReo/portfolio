# 技術選定 — Portfolio V2

状態：実装済み（2026-12-30時点）。版の正本は [mise.toml](../mise.toml) と [package-lock.json](../package-lock.json)。本書の版は記録時点の値。
参照：[ARCHITECTURE.md](ARCHITECTURE.md)、[ENVIRONMENTS.md](ENVIRONMENTS.md)、[DECISION-REGISTER.md](DECISION-REGISTER.md)。

## 1. 前提

個人運用の公開ポートフォリオ。閲覧者はログイン不要、日本語のみ、連絡はメールリンクのみ。本文と実績はGit管理のTSX/TSを直接編集して更新する。DB・認証・API・CMS・フォームは使わない（DEC-001/002/016）。WebGLは必須機能にしない。

## 2. 採用構成

| 領域 | 採用 | 版（記録時点） | 用途・補足 |
|---|---|---|---|
| ツール版管理 | mise | Node 24.24.0 / npm 11.21.3 | DEC-052。依存はnpm lockfile |
| ビルド | Vite | 8.4.6 | |
| UI | React / react-dom | 19.3.1 | |
| 言語 | TypeScript（strict） | 5.9.3 | |
| ルーティング・SSG | React Router Framework Mode（react-router, @react-router/dev, @react-router/node） | 7.18.8 | `ssr: false` ＋全ルートの `prerender`（DEC-018） |
| スタイル | CSS Modules ＋少数のCSS変数 | — | DEC-019。Tailwind・UIキットなし |
| 3D | Three.js ＋ @react-three/fiber | 0.188.0 / 9.8.2 | Homeの炎のみ。dreiなし |
| フォント | Inter（@fontsource-variable/inter、自己ホスト） | 5.3.2 | 欧文のみ。和文はOS標準のゴシック（ヒラギノ角ゴ・游ゴシック） |
| テスト | Vitest / Playwright | 5.1.2 / 1.66.1 | Chromium・WebKit・Firefox |
| 静的検査 | ESLint（typescript-eslint）/ Prettier | 10.17.0 / 3.10.3 | |
| 配信 | Vercel（既存プロジェクト継続） | — | DEC-020。設定・プランは未確認 |

状態管理はReactのhooksのみ。アニメーションはCSSトランジションのみで、GSAP・Motionは導入していない（DEC-021を実装に合わせて更新）。Noto Sans JPは導入しておらず、和文はOS標準のフォントを使う。

## 3. 採用しなかった主な選択肢

| 候補 | 理由 |
|---|---|
| 宣言的SPA（プリレンダーなし） | 初期HTMLが空になり、ページ別OGP・404・JS無効時の本文を満たせない |
| Astro / Next.js static export | Vite・React Routerの指定と異なる |
| 実行時SSR | 動的機能がなく、運用対象が増える |
| Tailwind CSS | ページ固有のスタイルが多く、CSS Modulesで足りる |
| GSAP / Motion | 実装した演出はCSSと炎のシェーダーで足り、依存を増やす理由がなかった |
| Cloudflare / GitHub Pages | 既存Vercelを継続するため移行しない |

## 4. 実装上の契約

- 全公開ルートをビルド時に列挙してプリレンダーする。JS無効でも本文と基本リンクがHTMLから読める。
- window/document・WebGL判定はクライアントでマウント後に行う。3Dは遅延importし、最初は静止画を表示する。主要情報をCanvasに置かない。
- 画像は public の静的ファイルを配信する。StudyNote2の画面は可逆WebP、他は自作SVG。外部埋め込み・分析サービス・動画はない。
- 性能目標（LCP 2.5秒以下、INP 200ms以下、CLS 0.1以下）と計測状況は [TESTING.md](TESTING.md) を参照。

## 5. 費用・ライセンス・セキュリティ

静的配信のみでDB・認証・メール送信の課金は発生しない。VercelのHobbyプランは個人・非商用限定のため、仕事の相談を受けるサイトとして現行プランが適合するかは公開前に確認する（未確認）。プラン変更・契約・DNS変更は本人承認が必要。

主要依存のライセンス（各package.jsonで確認）はReact・Vite・React Router・Three.js・R3F・Vitest・ESLint・PrettierがMIT、TypeScript・PlaywrightがApache-2.0、InterがOFL-1.1、isbotがUnlicense。全依存の一覧確認は公開前に行う。公開リポジトリに秘密・内部データを置かない。Cookie・トラッキングはない。

## 6. 更新方針

版を無断で一括更新しない。更新時は型検査・ビルド・プリレンダー・炎の初期化・E2Eで組合せを確認し、mise.toml・package.json・package-lock.jsonを一緒にコミットする。依存の追加は必要性と影響を説明して本人承認を得る。
