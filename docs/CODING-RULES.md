# CODING-RULES — コーディング規約

状態：基本方針採用・09レビュー反映版。実装状況はDECISION-REGISTERを参照。
参照：ARCHITECTURE.md、DESIGN-SYSTEM.md、INTERACTION-DESIGN.md、ENVIRONMENTS.md、TESTING.md。

## 1. 配置・命名・依存
| 領域 | 規約 | 検証 |
|---|---|---|
| routes/ | ルート登録・meta・ページ接続の薄い層。本文はpagesへ | 型・build・レビュー |
| pages/ | 各ページの専用TSX/CSS Modules。必要時のみsections/やscene/へ分割 | レビュー・E2E |
| content/ | 一覧とHomeの最小メタ情報。詳細全文を汎用スキーマ化しない | 件数・ID・整合テスト |
| components/ | Header/Footer等、実際に繰り返す責務のみ | レビュー |
| site/ | paths、seo、公開設定、型の正本。ルートの二重管理を避ける | unit・静的検査 |
| styles/ | tokens.css、global.css、個別CSS Modules。全ページへ漏れる個別ルールを置かない | lint・画面確認 |

コンポーネント名/ファイルはPascalCase、変数・関数・hooksはcamelCase、URLとフォルダのslugはkebab-case。既存の承認済みルート案に従う。TypeScript strictを基本にし、anyや型アサーションでエラーを隠さない。データの欠損はoptional型と明示的な分岐で扱う。例：detailPathがあるカードだけ通常リンク、ない場合は静的article。href="#"を偽リンクにしない。共通化のためだけの抽象層・CMS・状態管理ライブラリを増やさない。

ツール版はmise.toml、アプリ依存はnpm lockfileで管理。AI・非対話シェルではmise exec -- npm等を利用し、グローバルNode/npmを暗黙に使用しない。

## 2. UI・状態・エラー
JSに依存せず主要本文とリンクをSSG出力。window/document/WebGL等はビルド時に参照せずクライアント境界で扱う。状態は局所的なReact hooksを優先。装飾の初期化失敗時は静止代替。3DはHomeのみ遅延ロード、停止・画面外・タブ非表示・reduced motion・解放を処理。フレーム毎のReact state更新や全ページへの3D依存を避ける。GSAPは必要箇所のみ、CSSで十分な動きはCSS。スクロールを奪わない。意味のあるHTML、見出し順、alt、キーボード操作、フォーカス、メニューの開閉状態を明示する。色だけで情報を伝えない。エラー時に本文を消さない。外部リンクは検証済みURL、危険なschemeを拒否し、外部HTMLを無検証で挿入しない。ログに秘密・実データを出さない。

## 3. 変更手順とAI支援
作業前に設計索引・対象Feature・関連規約・git状態を確認。要件変更と不具合修正を区別し、未合意の仕様変更・技術変更・依存追加を独断で行わない。変更範囲を最小化し、無関係な整形・リファクタ・ファイル削除を避ける。確認済みACに対応する検証を追加し、標準検証と変更固有の確認を行い、未実行・失敗を報告。テスト削除、skip、型抑制、lint無効化、性能閾値緩和で問題を隠さない。例外は理由・対象・期限・代替検証を明記し本人承認。

設計と実装開始は別の承認。11の明示的な開始指示があるまでコード・設定を変更しない。実装開始後のGitコミット/pushは本人の許可した範囲とブランチのみ、mainへの統合・force push・履歴書換え・本番公開・外部課金は別承認。ローカル未コミット変更を勝手に破棄しない。外部データや秘密を公開リポジトリに入れない。共通の入口はAGENTS.md、Claude CodeはCLAUDE.mdからAGENTSへ誘導する。V2の規約は正式docsを正本とし、旧サイトの規約はV2に適用しない。

## 4. 例と検証
良い例：StudyNote2の独自レイアウトは専用CSS、共通色はtokens、一覧の短い紹介はcontent、ルートはpaths。避ける例：全詳細を単一テンプレートへ押し込む、Canvasに氏名だけを描く、全ルートでThree.jsを先読み、正確な成果が不明なまま数値を掲載。
標準検証はTESTINGに従う。Lint・CI等の独立文書は初期追加しない。既存のCI・Lint設定はV2の実装時に本規約・TESTING・ENVIRONMENTSに適合させる。
