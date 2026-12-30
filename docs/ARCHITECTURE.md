# アーキテクチャ — Portfolio V2

状態：実装済み（2026-12-30時点の `redesign/v2`）。本書は実装を正として記述する。本番未公開。
参照：[REQUIREMENTS.md](REQUIREMENTS.md)、[TECH-STACK.md](TECH-STACK.md)、[DECISION-REGISTER.md](DECISION-REGISTER.md)。

## 1. 全体構成

```mermaid
flowchart TD
  Owner[所有者・AI支援] --> Repo[Git管理 TSX / TS / CSS / 公開素材]
  Repo --> Build[mise管理のNode / npm で React Router を静的生成]
  Build --> Check[scripts/check.mjs で HTML・リンク・素材を検査]
  Check --> Artifact[build/client: 静的HTML / JS / CSS / 画像 / 404.html]
  Artifact --> Vercel[Vercel 静的ホスティング（設定未確認）]
  Vercel --> Browser[閲覧者ブラウザ]
  Browser --> External[公開メール・StudyNote2公式サイト・ストア]
```

ビルド時のみNodeを使う。実行時は静的ファイルとブラウザ上のReactだけで動く。サーバーAPI、DB、認証、CMS、ユーザー書き込み、メール送信機能はない。実行時に外部APIから本文を取得しない。

## 2. ディレクトリと責務

```text
app/
├── root.tsx            # html/head（lang=ja, noindex）、Shell、Outlet
├── routes.ts           # 15ルート＋404（catch-all）を明示登録
├── components/         # 複数ページで使う部品のみ
│   ├── Shell.tsx       # ヘッダー・モバイルメニュー・パンくず・main・フッター、フォーカス管理
│   ├── Works.tsx       # 代表実績カード（Home・実務一覧・教育活動一覧で共用）
│   ├── Meta.tsx        # title / description / OGP / canonical
│   └── Arrow.tsx       # 矢印アイコン
├── content/            # 一覧・Home用の最小メタ情報
│   ├── entries.ts      # 3分類・22件・代表6件（featured）
│   ├── projects.ts     # 個人開発9件
│   └── activities.ts   # 教育活動6件
├── pages/              # 各ページの専用TSXとCSS Modules（フラット配置）
│   ├── Home / Professional / Projects / Activities / About / Contact / NotFound
│   ├── Amerci / Excel / Flutter / Mobile / Magma / Nikken / Study / Nature / Pal
│   ├── Case.module.css, CaseLinks.tsx  # 実務詳細6ページで共用する文字組みと関連リンク
│   └── scene/          # Homeの炎（Flame.tsx, FlameCanvas.tsx, fire.frag）
├── site/
│   ├── paths.ts        # 公開ルートの正本
│   └── links.ts        # 公開メール、StudyNote2公式サイト・ストアURL
└── styles/global.css   # リセット、Interの読み込み、共通CSS変数、フォーカス表示
public/                 # 自作SVG、炎の静止画、StudyNote2公式画像、photos/ のWebPと無音動画、nikken/ の架空試合デモ
scripts/                # output.mjs（404.html・sitemap・robots）、check.mjs、preview.mjs
tests/                  # content.test.ts（Vitest）、site.spec.ts / flame.spec.ts（Playwright）
```

依存は pages → components / content / site / styles の一方向。共通部品から特定ページをimportしない。contentはページに依存しない。Repository / Service等の抽象層、状態管理ライブラリ、CMS、Markdownレンダラは使わない。

## 3. URLと公開対象

公開ルートの正本は [app/site/paths.ts](../app/site/paths.ts)。ルート登録（routes.ts）、プリレンダー対象（react-router.config.ts）、sitemap（scripts/output.mjs）、静的検査（scripts/check.mjs）はすべて同じ定義から生成・検証する。

| URL | ページ | 掲載 |
|---|---|---|
| / | Home | 氏名・コピー・炎、3領域、代表6件、About、Contact |
| /professional | 実務・インターン一覧 | 開発実績3件、インターン4件（一覧内のみ） |
| /professional/amerci | Amerci | 親詳細、3開発への導線 |
| /professional/amerci/excel-system | Excel業務の自動化 | 子詳細 |
| /professional/amerci/flutter-system | Flutterでの再構築 | 子詳細 |
| /professional/amerci/mobile-app | Amerci公式アプリ | 子詳細 |
| /professional/magma-hire | MAGMA HIRE | 代表詳細 |
| /professional/nikken-next | NIKKEN NEXT | 代表詳細 |
| /projects | 個人開発一覧 | StudyNote2とその他8件 |
| /projects/studynote2 | StudyNote2 | 唯一の代表詳細 |
| /activities | 子ども・教育活動一覧 | 自然学校・PAL、その他4件 |
| /activities/nature-school | 自然学校 | 代表詳細 |
| /activities/pal | People Active Life | 代表詳細 |
| /about | About | 生い立ち・趣味・各領域への導線 |
| /contact | Contact | 公開メールのみ |

URLは小文字の英語kebab-case。階層はカテゴリ/詳細まで。Amerciだけカテゴリ/親/子の3階層を許容する（DEC-042）。全22件の掲載は22ページを意味せず、詳細のない項目はリンクにしない。未知のURLは404。

上位ページへの移動：詳細ページの冒頭にパンくず（Shellが paths から自動生成）、末尾に各ページの関連リンク（実務はCaseLinks）を置く。

## 4. コンテンツとルートの整合

本文は各ページのTSXに直接書く。共通化するのは一覧・Homeで繰り返す最小情報（[entries.ts](../app/content/entries.ts) の `Entry`：id・名称・説明、詳細がある場合のみ detail・cover・label）だけ。詳細ページを共通スキーマに押し込まない。

件数（7/9/6）、IDの一意性、代表6件の順序、15ルート、Amerci子ページ3件は [content.test.ts](../tests/content.test.ts) で検査する。一覧と詳細で同じ事実を書く場合は両方を同時に直す。

## 5. SSGと配信

- React Router（Framework Mode）の `ssr: false` と `prerender: [...paths, "/404"]` で全ページを静的生成する。出力は `build/client`。
- `scripts/output.mjs` がビルド後に `404.html` を作り、SPA fallbackを削除し、`robots.txt`（全体をクロール拒否）を書き出す。`VITE_SITE_URL` があればsitemap（正規15件）を生成する。
- head：ページごとに固有のtitle/description/OGP（Meta.tsx）。`VITE_SITE_URL` 指定時のみcanonicalとog:urlを出力する。全ページ `noindex`（公開前のため）。OGP画像は未設定。
- Vercel：既存プロジェクトを継続する方針。vercel.jsonは置いていない。ビルド設定・出力先・production branch・プラン適合性は未確認で、直近のデプロイは失敗している（[ENVIRONMENTS.md](ENVIRONMENTS.md)）。
- 実ホストでのHTTP 404、末尾スラッシュ、キャッシュ、セキュリティヘッダーは未検証。

## 6. インタラクションの境界

HTML/CSSだけで本文と導線が成立し、炎は追加の装飾。スクロールはネイティブのまま（DEC-024）。

| 層 | 担当 |
|---|---|
| CSS | hover/focusの短いトランジション（reduced-motion時は無効）、静的代替 |
| React Three Fiber / Three.js | Homeの炎のみ。遅延import、WebGL2判定後に描画 |
| React Router | クライアント遷移、スクロール復元。遷移後は main にフォーカス、履歴で戻ると元のリンクにフォーカスを戻す（Shell） |

GSAP等のアニメーションライブラリは使っていない。DOM参照・WebGL判定はマウント後に行い、プリレンダーとhydrationの出力を一致させる。炎の詳細は [INTERACTION-DESIGN.md](INTERACTION-DESIGN.md)。

## 7. 素材と公開境界

public には公開許可済みの素材だけを置く（自作SVG、炎の静止画、本人許可済みのStudyNote2公式画像）。原本の temp_image/ はGit対象外。本人の顔写真、個人情報・社内画面は置かない。自然学校・PALは本人提供・使用許可済みの児童が写らない写真のみ使用可。HTML・JS・公開ブランチはすべて公開情報として扱う。トラッキングや外部埋め込みはない。

## 8. 変更手順

新しい実績は、一覧用メタ情報（content）を追加し、詳細が必要なら paths・routes・専用TSX/CSSを追加する。件数を変える場合は content.test.ts と site.spec.ts の期待値も更新する。本文やレイアウトの変更は原則そのページのファイル内で完結させる。

## 9. 旧サイトからの移行（未実施）

旧版（8d6af40）の公開URLへの転送は未設計・未実装。下表は旧版の src/data とセクションIDから抽出した転送先の候補で、実際の公開履歴を確認してから個別に設定する。転送元を公開ルートやsitemapに加えない。

| 旧パス | ID | 転送先の候補 |
|---|---|---|
| /works/ | studynote2 | /projects/studynote2 |
| /works/ | matchub | /professional/nikken-next |
| /works/ | amerci-official-app | /professional/amerci/mobile-app |
| /works/ | studynote, flima-manager, ikasu-memo, link-app, country-quiz, number-guessing-game, just-stop | /projects |
| /works/ | portfolio-website | /projects または404 |
| /works/ | warikan-app, matching-app, github-app | 非掲載のため404 |
| /careers/ | Amerci | /professional/amerci |
| /careers/ | teamlab, starup, gonmura, nagase | /professional |
| /careers/ | university | 公開有無を確認。対応する経歴があれば /about |
| /# | about, contact, career, works | /about、/contact、/professional、Homeの3領域 |
| /# | skills, social | 対応情報がなければHome |

ハッシュはサーバーに届かないため、必要ならHome側で補助する。旧版のpublicやdistは一括で持ち込まない。
