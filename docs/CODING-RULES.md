# CODING-RULES — コーディング規約

状態：採用済み。2026-12-30時点の実装に合わせて記述。
参照：[ARCHITECTURE.md](ARCHITECTURE.md)、[DESIGN-SYSTEM.md](DESIGN-SYSTEM.md)、[INTERACTION-DESIGN.md](INTERACTION-DESIGN.md)、[ENVIRONMENTS.md](ENVIRONMENTS.md)、[TESTING.md](TESTING.md)。

## 1. 配置・命名・依存
| 領域 | 規約 |
|---|---|
| app/routes.ts | ルート登録だけ。パスは site/paths.ts の定数を使う |
| app/pages/ | 各ページの専用TSXと同名の .module.css。フラットに置き、Homeの炎だけ scene/ に分ける。複数の実務詳細で共有する Case.module.css / CaseLinks.tsx は例外 |
| app/components/ | 実際に複数ページで繰り返す部品だけ（Shell・Works・Meta・Arrow） |
| app/content/ | 一覧とHomeの最小メタ情報。詳細の本文を汎用スキーマ化しない |
| app/site/ | 公開ルート（paths.ts）と公開リンク（links.ts）の正本。ルートを二重管理しない |
| app/styles/global.css | リセット、フォント、共通CSS変数（--bg / --line / --muted / --width）、フォーカス表示。ページ固有のルールを置かない |

- コンポーネント・ページのファイル名はPascalCase、変数・関数・hooksはcamelCase、URLのslugはkebab-case。
- TypeScript strict。anyや型アサーションでエラーを隠さない。欠損はoptional型と明示的な分岐で扱う（例：detail がある項目だけリンク、ない項目は article）。`href="#"` の偽リンクを作らない。
- 文字サイズはremで指定する（px不可）。ページ固有の色・余白はそのページの .module.css 内のCSS変数で定義する。
- 共通化のためだけの抽象層・CMS・状態管理ライブラリを追加しない。
- ツール版はmise.toml、依存はnpm lockfile。AI・非対話シェルでは `mise exec -- npm …` を使う。

## 2. UI・状態・エラー
- 主要な本文とリンクはJSに依存せずSSGで出力する。window/document/WebGLはマウント後に扱う。
- 状態はReactのhooksで局所的に持つ。フレームごとにReact stateを更新しない。
- 3DはHomeのみで遅延読み込みし、停止・画面外・タブ非表示・動き軽減・失敗・解放を処理する。動きはCSSで書き、スクロールを奪わない。
- 意味のあるHTML、見出し順（h1は1つ）、alt、キーボード操作、フォーカス、メニューの開閉状態を明示する。色だけで情報を伝えない。
- 装飾の失敗で本文を消さない。外部リンクは確認済みのURLだけを site/links.ts に置く。外部HTMLを挿入しない。ログに秘密・実データを出さない。

## 3. 変更手順とAI支援
- 作業前に文書索引・対象Feature・関連規約・git状態を確認する。
- 仕様変更と不具合修正を区別する。未合意の仕様変更・依存追加を独断で行わない。変更範囲を最小にし、無関係な整形・リファクタ・削除をしない。
- テスト削除・skip・型抑制・lint無効化・性能閾値の緩和で問題を隠さない。例外は理由と代替検証を明記して本人承認を得る。
- Gitは本人が許可した範囲とブランチだけ。main統合・force push・履歴書き換え・本番公開・課金は別承認。ローカルの未コミット変更を勝手に破棄しない。
- 入口はAGENTS.md。Claude CodeはCLAUDE.mdからAGENTSへ。旧サイトの規約はV2に適用しない。

## 4. 例
良い例：StudyNote2の独自レイアウトは Study.module.css、一覧の短い紹介は content/projects.ts、ルートは paths.ts、公式URLは links.ts。
避ける例：全詳細を単一テンプレートに押し込む、Canvasに氏名を描く、全ルートでThree.jsを読み込む、根拠のない数値を掲載する。

標準検証は [TESTING.md](TESTING.md) に従う。
