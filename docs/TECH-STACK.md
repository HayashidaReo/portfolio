# 技術選定 — Portfolio V2

状態：基本方針採用・09レビュー反映版。SSG・CSS Modules＋CSS変数・Vercel・miseは採用済み。具体ライブラリと版は実装時の検証対象。
依存：[REQUIREMENTS.md](REQUIREMENTS.md) REQ-001〜011、[DECISION-REGISTER.md](DECISION-REGISTER.md) DEC-001〜022（承認状態は決定記録に従う）。
正式配置予定：docs/TECH-STACK.md。実装・パッケージインストール・契約・性能検証は行っていない。

## 1. 判断の前提

個人運用の公開ポートフォリオ。閲覧者はログイン不要、日本語のみ、連絡はメール/SNSリンクのみ、初期公開は全22件の掲載完成後。本文と実績はGit管理のTSX/TSで更新。DB、認証、API、CMS、問い合わせフォームは不要。Vite + React + TypeScriptの新規構築は確定済み。個別ページの自由度、3D・動き、SEO・SNS共有、PC・スマホでの操作性を両立する。

本人はReact/TypeScript等の経験あり。開発者は原則本人とAI支援。開発環境とCIはENVIRONMENTS/TESTINGを正本とし、独立CI文書は追加しない。ホスティングは既存Vercelを継続。予算・期限・公開URL・Vercel契約プラン・ドメインの契約状況は未確認。対象ブラウザは現行Chrome/Edge/Firefox/Safari、iOS Safari、Android Chromeを提案（対応下限は06で決める）。WebGLは必須機能にしない。

## 2. 比較
| 候補 | 利点 | 欠点・リスク | 費用・運用負担 | 採否 |
|---|---|---|---|---|
| Vite + React Router宣言的SPA | 最小構成、自由なTSX | 初期HTMLが薄い。ページ別OGP・404を独自対応 | 低、静的配信 | 不採用推奨 |
| Vite + React Router Framework Mode、全公開ルートプリレンダー | 個別TSX、ルート別HTML/metadata、静的配信、クライアント遷移、ビルド時のみレンダリング | ビルド時にDOM/WebGLを扱えない。ルート・生成物整合の検証必要 | 低、静的配信 | 第一候補 |
| Astro + React islands | HTML主体、JSを必要箇所だけ配信しやすい | React主体のページ遷移・横断演出、フレームワーク習熟の追加負担 | 低 | 今回見送り推奨 |
| Next.js static export | SSGとメタ情報、実務知識を利用可能 | Vite指定と異なる、不要なサーバー機能との境界管理 | 低（静的出力のみ） | 見送り |
| 実行時SSR/サーバー | 動的ページ・APIに適する | 今回不要、コスト・障害・管理対象増 | 高め | 対象外 |
| CSS Modules + CSS custom properties | 個別ページのデザイン・局所CSS・共通トークンが自然、依存を増やさない | 共通クラスや余白規約を決める必要 | 低 | 採用済 |
| Tailwind CSS / UIキット | 共通UIや定型レイアウトの作成が速い | 今回は独自表現とページ固有スタイルが多く、クラス/テーマ運用が追加 | 低〜中 | 初期導入見送り、必要時再評価 |
| CSSのみの演出 | 軽量、可読性 | 複雑なスクロール・3Dには不足 | 低 | 軽いhover/focus等に採用推奨 |
| GSAP + ScrollTrigger | 時系列制御、スクロール同期 | DOMのライフサイクル、独自ライセンス | 中 | 主要2D演出に採用推奨 |
| Motionとの併用 | Reactの入退出・レイアウト演出を簡潔に記述 | 競合、依存・学習コスト増 | 中 | 初期見送り、明確な不足時のみ |
| Three.jsを直接操作 | 描画を細かく制御 | Reactとのライフサイクルの手動管理 | 中〜高 | R3Fで困る場合のみ |
| React Three Fiber + Three.js | React内で3Dの責務を隔離しやすい | GPU/CPU負荷、端末差、SSR非対応部分の分離 | 中 | 3D演出に採用推奨 |
| 3Dを全ページに常駐 | インパクト | GPU負荷、読み込み、操作性悪化 | 高 | 見送り。必要ページ限定 |
| Cloudflare Workers Static Assets（実行スクリプトなし） | CDN静的配信、独自ドメイン候補、静的リクエスト無料 | 契約条件、ビルド・404/URL/ドメイン設定を確認 | 低 | 今回は見送り（移行しない） |
| Cloudflare Pages | 静的ホスト、Git連携、静的リクエスト無料 | 現行の推奨移行方針・上限を確認 | 低 | 今回は見送り |
| Vercel | Git連携とプレビュー、静的成果物配置 | Hobbyは個人・非商用限定。仕事依頼を扱うため無料利用の適否要確認 | プラン依存 | 採用済（既存継続）・プラン適合性確認 |
| GitHub Pages | Git管理と静的ホストが一体 | 商用取引中心のサイトへの制限、ベースパス/404の検証 | 低 | 代替候補、条件確認 |
| 既存Vercelプロジェクトを継続 | 移行・DNS変更が少ない | 現在の契約・仕様未確認 | 未確認 | 採用済。公開時の静的出力・OGP・404・費用条件を確認 |

### スタイリング比較の補足（採用確定）

CSS Modulesは表現力でTailwindより優れているという意味ではない。両方式とも複雑なレイアウトやアニメーションを実現できる。今回の個別TSXページに対応する専用.module.cssを配置し、ページ固有の疑似要素、グラデーション、レスポンシブ、@keyframes等をまとまったCSSとして管理しやすい点を優先する。名前付きクラスの局所化によって個別ページのスタイル衝突を抑える。共通色・フォント・余白はCSS変数、共通UIは必要最小限のコンポーネントで管理する。CSS ModulesはVite標準サポートでスタイリング用ライブラリの追加が不要。ただし共通CSS・命名・重複の管理は必要。Tailwindは定型UIを短時間で組む場合に強く、独自CSSの併用も可能。本人の既存習熟度を優先するならTailwindも合理的。GSAPの対象はrefまたは局所スコープで指定し、どちらのCSS方式にも依存させない。2026-12-16に本人がCSS Modules＋CSS変数の採用を承認。Tailwindは初期導入しない。

## 3. 推奨構成と版の扱い

版は採用予定系列。2026-12-16に下記の公式資料を確認したが、npmレジストリの実配布版、全peerDependencies、ライセンス一覧および動作の組合せは未検証。実装開始時に互換性が確認できる安定版を選び、固定する。最新版への無条件追随は禁止。

| 領域 | 技術・版候補 | 理由 | 根拠URL | 状態 |
|---|---|---|---|---|
| 開発環境 | mise（採用）、Node.js 24 LTS・npm（実版はmise.tomlで固定予定） | ツール版の再現性、npm lockfileによる依存管理 | https://mise.jdx.dev/lang/node.html 、https://nodejs.org/en/about/previous-releases | mise採用済・版は検証後 |
| ビルド | Vite 8系を候補、Routerのpeer範囲に合わせる | Vite採用確定、標準的ビルド | https://vite.dev/guide/ 、 https://v8.vite.dev/guide/ | Vite採用済、版未確定 |
| UI | React / react-dom 19系、同じ版 | TSX、個別ページ、R3Fとの整合 | https://react.dev/versions | React採用済、版未確定 |
| 言語 | TypeScript 6系候補（互換性不足なら対応安定版） | strict型検査、TSX | https://www.typescriptlang.org/docs/handbook/release-notes/typescript-6-0.html | TS採用済、版未確定 |
| ルート/SSG | React Router Framework Mode（8系候補、互換性により7系も比較）、@react-router/dev同系列 | ssr:false + prerenderで全公開ルート静的生成 | https://reactrouter.com/how-to/pre-rendering | SSGは採用済、Routerの具体方式は推奨 |
| スタイル | CSS Modules / CSS custom properties / CSS | ページ個別表現と共通トークン | https://vite.dev/guide/features.html#css-modules | 採用済 |
| 2D演出 | GSAP 3系、@gsap/react。ScrollTriggerは必要時のみ | 短いDOM演出、useGSAPによるクリーンアップ。スクロール同期は原則不要 | https://gsap.com/docs/v3/Plugins/ScrollTrigger/ 、 https://gsap.com/resources/React/ | 推奨 |
| 3D | Three.js（R3Fのpeer範囲）+ @react-three/fiber 9系 | React19とR3F9の対応が公式に明記。WebGLを基本としWebGPU必須にしない | https://r3f.docs.pmnd.rs/getting-started/installation | 推奨 |
| 3D補助 | dreiは具体的な必要性が確認された場合のみ | 不要な依存削減 | 採用時公式確認 | 保留 |
| 状態管理 | React hooks / props。必要最小限のcontext | 閲覧中心、グローバル状態がほぼ不要 | https://react.dev/reference/react | 推奨 |
| 保存 | TS/TSX、公開用のローカル静的素材 | Git管理。ランタイム保存なし | REQ-009 | 採用済 |
| 認証/API/DB | なし | 公開閲覧のみ、問い合わせはリンク | DEC-002/016 | 対象外 |
| SEO | ルートごとの静的HTML、title/description/OGP、canonical、sitemap、robots、404 | JS非実行のクローラと共有時にもページ固有情報を渡す | https://reactrouter.com/how-to/pre-rendering | 推奨 |
| テスト | Vitest（5系候補）、Playwright（安定版） | データ/ルートのユニット検査、複数ブラウザE2E | https://vitest.dev/guide/ 、 https://playwright.dev/docs/browsers | 推奨、版未確定 |
| 静的検査 | TypeScript、ESLint、必要ならPrettier | 型・構文・品質確認。実行入口と版は06 | 採用時公式確認 | 推奨 |
| 配置 | Vercel（現行継続・静的出力） | 既存の環境を維持、常時稼働サーバー不要 | https://vercel.com/docs/builds/configure-a-build | 採用済、プラン/設定確認待ち |

## 4. 技術構成の契約案（04への引継ぎ）

- 各詳細は個別ルートモジュール/TSXとページ固有CSS。共通化はレイアウト、トークン、繰返しの一覧メタ情報など必要範囲に限定。CMSスキーマやMarkdownレンダラは導入しない。
- 全公開ルートをビルド時に列挙してプリレンダーする。動的slugを採る場合も対象を明示。ビルド成果物のHTMLを直接検査し、JSなしでも本文と基本リンクが読めることを確認。静的出力先は採用Router版に従う（現行ドキュメントではbuild/client）。存在しないURLはホスト側で実際の404応答にし、SPA catch-allで200にしない。末尾スラッシュやデータファイルの配信・直リンクを実環境で検証する。
- window/document、WebGL、時刻や乱数を使う処理はクライアント側に隔離し、プリレンダーとhydrationで不一致を起こさない。3Dは遅延ロードし、最初にHTML見出しと静的なSVG/CSS代替を表示。主要情報はCanvas内に閉じ込めない。
- DOMの複雑な演出はGSAP、軽いhover/focusはCSS、3D描画はR3Fに分担する。同じプロパティを複数のアニメーション系で競合させない。スクロールはネイティブとし、スクロールジャック、強制横スクロール、スクロール連動3D移動、pin/scrubによる閲覧遅延、操作待機を採用しない。ScrollTriggerは必須依存ではなく、軽い表示演出が必要ならIntersectionObserver/CSSを含めて05-3で比較する。ページ遷移はルート遷移とCSS/GSAP、必要ならView Transition APIを段階的に検討。Motionは初期必須でない。
- reduced motion、タッチ端末、WebGL未対応/喪失、描画失敗、低性能端末の代替動作を実装する。フォーカス・読み上げ・スクロール復元、バックグラウンド時の描画停止、アンマウント時のタイムライン/イベント/GPU資源破棄を設計する。
- 画像は自前の公開許可済み素材を最適化して配信。AVIF/WebP等と適切な代替・サイズ指定。ファーストビューのLCP対象は不用意に遅延させず、3Dや下部画像は後からロード。フォントも権利確認し必要なウェイトに絞る。外部埋込・分析サービス・動画配信は初期導入しない。
- 性能目標案：モバイルを含む計測条件を定め、LCP 2.5秒以下、INP 200ms以下、CLS 0.1以下を目標とする（実測の保証ではない。公開後のフィールド計測と開発時のラボ計測を区別）。初期JS/画像/3D資産の容量予算は05/06で決める。3D品質は目標を満たす範囲で調整する。

## 5. 費用・運用・ライセンス・セキュリティ

静的配信のためDB/認証/メール送信APIの課金は発生する構成にしない。Vercelを継続し、静的ビルド成果物のみの配信を原則とする。出力ディレクトリ、URL/404、プレビューと本番ブランチ、必要な設定はARCHITECTURE/ENVIRONMENTSに従い実装・公開前に確認する。既存の本番設定、契約、DNS、公開先は今回変更しない。Hobbyは個人・非商用用途限定であるため、仕事の依頼にもつなげるサイトの用途に現行プランが適合するかを公開前に確認する。利用条件に適合するプランを本人と確認し、勝手にアップグレードしない。
- Cloudflare: https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/ 、 https://developers.cloudflare.com/pages/functions/pricing/ 、 https://developers.cloudflare.com/pages/platform/limits/
- Vercel: https://vercel.com/docs/plans/hobby 、 https://vercel.com/docs/limits/fair-use-guidelines 、 https://vercel.com/legal/terms （Hobbyの利用条件を2026-12-16に再確認。今回の具体用途に適合するか未確定）、 https://vercel.com/docs/builds/configure-a-build （出力ディレクトリ設定）
- GitHub Pages: https://docs.github.com/en/site-policy/github-terms/github-terms-for-additional-products-and-features （オンライン事業/取引中心サイト等の制限）
- GSAP: https://gsap.com/standard-license/ （現行Standard No Charge Licenseは商用サイト利用可、競合するビジュアルアニメーションビルダー等の制限あり。MITと同一視しない。配布・通知保持条件も確認）
- 全依存のライセンス・著作権表示、脆弱性、peer依存を正式採用時に検証。素材、フォント、ロゴ、画像も同様。無料・OSSの一括断定はしない。公開リポジトリに秘密・内部データを置かない。
- サイト側には個人情報フォームやCookieベースのトラッキングを導入しない。公開連絡先は本人承認後に設定。ホスト側ログ等の扱いは公開前に確認。
- ホストに依存する機能を使わずHTML/CSS/JS/画像として移行できるようにする。契約者・DNS管理・費用上限・デプロイ/ロールバック・本番移行は06/08以降の運用設計で整理。既存サイトの配信先/ドメインは勝手に変更しない。

## 6. 更新方針

実装初期に公式のサポート状況・peerDependencies・ライセンスを確認し、mise.tomlにNode/npm実版を固定し、package.json、package-lock.jsonとともにGit管理。mise installとmise exec -- npm ciで再現する。Vercelとの版整合はENVIRONMENTSに従う。Reactとreact-dom、Router関連の版整合に注意する。型検査・ビルド・プリレンダー・3D初期化・E2Eで組合せを検証し、失敗すれば安定版の組合せへ変更する。ライブラリの追加は必要性と影響をレビューする。実行入口、コード規約、CI等はENVIRONMENTS/CODING-RULES/TESTINGに従う。現段階でコード・設定は生成しない。

## 7. 決定・未決事項・03ゲート

- 採用済み：Vite/React/TSの新規構築、DB/認証なし、コード直接更新、日本語のみ、メール/SNSリンクのみ、全22件を初期公開。
- 追加承認済み：DEC-018のSSG方式、DEC-019のCSS Modules＋CSS変数、DEC-020の既存Vercel継続（2026-12-16本人回答）。
- 設計前提の推奨案（未検証）：DEC-021のGSAP/R3Fと依存最小化、React Router Framework Mode、npm・Node版候補、テスト方式。実装開始時の互換性・ライセンス・ビルド検証で確定し、重大な変更は再合意する。
- 最終版数・実互換性・性能計測・費用は未検証。既存公開URL、Vercel契約プラン、静的ビルド設定、用途適合性は未確認。主要技術方針が承認されたため04の草稿を作成する。具体的なURL構造、ディレクトリ、責務境界、公開ルート生成と404契約は [ARCHITECTURE.md](ARCHITECTURE.md) を参照。07の基本文書承認、10の正式配置、11の実装開始は別ゲート。
