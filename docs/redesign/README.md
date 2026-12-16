# ポートフォリオ V2 設計セッション

状態：07基本文書22件承認済み・08追加文書なしで完了・09全体レビュー待ち（正式配置・実装前）。作成日：2026-12-16。

## 対象と進め方
- 対象：HayashidaReo/portfolio、作業ブランチ redesign/v2。現行 main のコード・既存文書を変更しない。
- 新規設計として扱い、実装段階では Vite から新規構築する。現行サイトの文章・画像は必要な場合に限り移行元として利用する。
- 参照：AI開発スターターキット v1.0.0（指定Driveフォルダ内ZIP）。00→01→02→03→04→05→06→07→08→09→10→11の順で進める。
- 00〜02の草稿と追加3判断の確定を経て、03の技術選定草稿を作成。SSG・CSS ModulesとCSS変数・Vercel継続を本人が確定。04のアーキテクチャ基本方針を本人承認により採用。詳細URL・個別コンポーネント・具体ライブラリの版は後続設計と実装検証で調整する。05-1の世界観A（静かな未来感）とスクロールを妨げない方針を本人が選択。Heroは単一のリアル寄りの炎、共通UIはモノクロ（Silver案B）に確定。タイポグラフィはA（Bold / Modern）を基本として確定。コピーは「好奇心を、原動力に。」に確定。05-1の主要判断を完了し、05-2デザインシステムのレビューを開始し、UI形状A（Sharp）およびページ種別による作品集型・グリッド型の使い分けを採用。05-2最終提案を基本方針として採用し、05-3の炎・インタラクション基本方針（控えめなマウス反応）を本人が採用。05-4のHOME設計草稿を作成し、HeroのPC左右分割型Aと、3軸の入口・代表実績を分離する構成Aを採用。代表6件の順番・相対サイズも採用。自然学校・PALは撮影禁止のため写真なし、イラスト・図解で構成する。PC常時リンクとスマホメニューの使い分けも採用。紹介文の方向性も本人同意により05-4の基本方針採用。05-5実務・インターン設計草稿を作成し、Amerciの親＋3子詳細の4ページ構成と、インターン4件の一覧内簡潔紹介（専用ページなし）を採用。代表詳細の個別デザイン方針も本人同意により05-5基本方針採用。05-6個人開発の基本方針（StudyNote2はアプリ紹介型・公式サイトへの導線、細部は後続確認）を採用。05-7教育活動のイラスト重視Aを本人が採用。05-8 Aboutはストーリー型、Contactは簡潔なリンク型を本人承認。05の基本方針を採用し、06基本開発ルールとmiseを採用、07の基本文書を集約。基本版の一括承認・正式配置・実装は未実施。
- キットの一時領域はGitに追加しない原則を維持する。リモートでレビューできるよう、ユーザーのGitHub保存指示に基づき公開候補に限定した設計ドラフトのみこの専用ディレクトリにコミットする。会話の生ログ、非公開資料、児童情報、キット原本はコミットしない。
- このディレクトリは現行サイトの規約を置換しない。正式配置は10で差分承認後に行う。実装開始は別指示。

## 現在の文書
| 文書 | 責務 | 状態 |
|---|---|---|
| [REQUIREMENTS.md](REQUIREMENTS.md) | 目的・範囲・利用モデル・受入条件 | 01/02ドラフト |
| [CONTENT-MASTER.md](CONTENT-MASTER.md) | 公開候補の事実・エピソード・掲載粒度 | 01/02ドラフト |
| [TECH-STACK.md](TECH-STACK.md) | 技術・環境・配置候補、比較、依存関係と採用条件 | 03レビュー用草稿 |
| [ARCHITECTURE.md](ARCHITECTURE.md) | 構成・URL・責務境界・静的配信・描画のライフサイクル | 04基本方針採用・詳細調整可 |
| [DESIGN-CONCEPT.md](DESIGN-CONCEPT.md) | 世界観、視覚方針、コンセプト候補 | 05-1基本方針採用 |
| [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md) | 共通トークン、書体、余白、部品、アクセシビリティ | 05-2基本方針採用・実画面調整可 |
| [INTERACTION-DESIGN.md](INTERACTION-DESIGN.md) | 炎の描画・モーション・停止制御・性能 | 05-3基本方針採用・試作検証待ち |
| [features/HOME.md](features/HOME.md) | トップページの情報構成・導線・Heroレイアウト | 05-4基本方針採用・公開原稿調整可 |
| [features/PROFESSIONAL.md](features/PROFESSIONAL.md) | 実務一覧と7件の詳細構成・掲載粒度 | 05-5基本方針採用・公開原稿調整可 |
| [features/PROJECTS.md](features/PROJECTS.md) | 個人開発9件・StudyNote2専用詳細・その他8件の一覧紹介 | 05-6基本方針採用・詳細後続確認 |
| [features/ACTIVITIES.md](features/ACTIVITIES.md) | 子ども・教育活動6件の一覧と代表詳細・素材方針 | 05-7基本方針採用・詳細後続確認 |
| [features/ABOUT.md](features/ABOUT.md) | 生い立ち・価値観・趣味の構成 | 05-8基本方針採用・原稿後続確認 |
| [features/CONTACT.md](features/CONTACT.md) | 公開メール・SNSへの連絡導線 | 05-8基本方針採用・連絡先後続確認 |
| [ENVIRONMENTS.md](ENVIRONMENTS.md) | 環境・依存・起動・公開境界 | 06基本方針採用・一括承認待ち |
| [CODING-RULES.md](CODING-RULES.md) | 実装規約・AI支援の変更境界 | 06基本方針採用・一括承認待ち |
| [DOCUMENTATION.md](DOCUMENTATION.md) | 正本・状態・変更手順・公開安全性 | 06基本方針採用・一括承認待ち |
| [TESTING.md](TESTING.md) | 標準検証・AC・性能・公開前確認 | 06基本方針採用・一括承認待ち |
| [DECISION-REGISTER.md](DECISION-REGISTER.md) | 合意事項・提案・未決事項・後続への引継ぎ | 設計記録 |

## 07 承認済み版・08追加候補
[DOCUMENT-PLAN.md](DOCUMENT-PLAN.md)、[REVIEW.md](REVIEW.md)、[MANIFEST.json](MANIFEST.json)。正式入口案：[プロジェクトREADME](drafts/README.md)、[AGENTS](drafts/AGENTS.md)、[CLAUDE](drafts/CLAUDE.md)、[文書索引](drafts/docs/README.md)。入口案の相対リンクは正式配置後のパスを前提とする。

## 文書計画（暫定）
正式配置先はプロジェクトルートからの相対パス。必要に応じて統合する。

| 段階 | 文書候補 | 生成条件・依存 | 状態 |
|---|---|---|---|
| 01/02 | docs/REQUIREMENTS.md, docs/CONTENT-MASTER.md | 対象・範囲・利用フロー | レビュー用草稿 |
| 03 | docs/TECH-STACK.md | 要件・言語・公開方式・技術選定 | 基本方針確定、具体技術・版は検証待ち |
| 04 | docs/ARCHITECTURE.md | 技術選定・責務とルーティング | 基本方針採用・詳細調整可 |
| 05 | docs/DESIGN-CONCEPT.md, docs/DESIGN-SYSTEM.md | 人物像・視覚方針・実装方式 | コンセプト・システム基本方針採用 |
| 05 | docs/features/HOME.md, PROFESSIONAL.md, PROJECTS.md, ACTIVITIES.md, ABOUT.md, CONTACT.md（統合可） | 要件・構成・ページの受入条件 | HOME・PROFESSIONAL・PROJECTS・ACTIVITIES基本方針採用・ABOUT/CONTACT基本方針採用 |
| 05 | docs/INTERACTION-DESIGN.md | 3D・動き・フォールバック・性能 | 05-3基本方針採用・試作検証待ち |
| 06 | docs/CODING-RULES.md, DOCUMENTATION.md, ENVIRONMENTS.md, TESTING.md（統合可） | 技術・構成・品質要件 | 基本方針採用・07承認待ち |
| 07 | README.md, docs/README.md, AGENTS.md, CLAUDE.md | 基本文書の確認・承認 | 22件承認済み（MANIFEST参照） |
| 08 | CI、運用・移行、実装計画等の追加文書 | 07承認済み | 追加なし・完了 |
| 09/10 | 全体レビュー・正式配置 | 差分・配置承認 | 未開始 |

DB、認証、管理画面、DBマイグレーション、API契約の独立文書は原則対象外。問い合わせ方式によって必要となる外部境界・安全性は基本設計で扱う。

## 次のゲート
日本語のみ・メール/SNSリンクのみ・全22件の初期公開は本人承認済み。SSG・CSS ModulesとCSS変数・Vercel継続は本人承認済み。04の基本構成・責務・ルーティング原則を採用済み。05-1で世界観A・ネイティブスクロールを採用済み。Heroのモチーフは単一のリアル寄りの炎、共通UIはモノクロに確定。タイポグラフィとコピーも確定。05-2の基本方針も採用。05-3の基本方針も採用。05-4 HOMEの基本方針採用。05-5実務・インターンの基本方針採用。05-6個人開発の基本方針採用。StudyNote2の具体内容・公式サイトURL等は後続確認。05-7教育活動の基本方針採用。05-8 About/Contact基本方針採用。06の基本開発ルールとmiseを採用。07の候補22件は本人の次段階への進行指示で承認済み。08は追加文書なしで完了。次は09全体レビューへ進む。承認済み本文の状態表記は版固定のため維持し、承認状態はMANIFESTを正本とする。08の追加文書は07承認後に検討する。個別URL・ファイル分割は05で調整し、07/09でアーキテクチャを再確認する。具体ライブラリの互換性・静的出力・Vercel設定は実装前後の検証対象。個々の素材・掲載許可は公開前に確認し、未確認の内容は公開しない。重大な未決事項が残る機能の完成を宣言しない。

## 08 採否確定
独立したCI.mdを含む追加文書は作成しない。既存のENVIRONMENTS/CODING-RULES/TESTING/ARCHITECTUREで方針を管理する。既存CI設定は維持し、V2実装時にmise・新しいnpm scripts・SSG成果物と整合させる。次は09全体レビュー。