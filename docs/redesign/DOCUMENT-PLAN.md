# DOCUMENT-PLAN — 07基本文書計画

2026-12-16、22件を集約し07承認済み。正式配置なし。下書きはdocs/redesign/内。既存README/CLAUDEは置換候補で現行維持。

| ID | 下書き（作業領域内） | 正式配置先候補 | 正本 | 状態 |
|---|---|---|---|---|
| DOC-001 | REQUIREMENTS.md | docs/REQUIREMENTS.md | 要件・AC | 基本・承認済み |
| DOC-002 | CONTENT-MASTER.md | docs/CONTENT-MASTER.md | 掲載候補・事実・公開条件 | 基本・承認済み |
| DOC-003 | TECH-STACK.md | docs/TECH-STACK.md | 技術選定 | 基本・承認済み |
| DOC-004 | ARCHITECTURE.md | docs/ARCHITECTURE.md | 構成・URL・SSG | 基本・承認済み |
| DOC-005 | DESIGN-CONCEPT.md | docs/DESIGN-CONCEPT.md | 世界観 | 基本・承認済み |
| DOC-006 | DESIGN-SYSTEM.md | docs/DESIGN-SYSTEM.md | 共通UI・色・文字 | 基本・承認済み |
| DOC-007 | INTERACTION-DESIGN.md | docs/INTERACTION-DESIGN.md | 炎・縮退・性能 | 基本・承認済み |
| DOC-008 | features/HOME.md | docs/features/HOME.md | HomeとAC | 基本・承認済み |
| DOC-009 | features/PROFESSIONAL.md | docs/features/PROFESSIONAL.md | 実務とAC | 基本・承認済み |
| DOC-010 | features/PROJECTS.md | docs/features/PROJECTS.md | 個人開発とAC | 基本・承認済み |
| DOC-011 | features/ACTIVITIES.md | docs/features/ACTIVITIES.md | 教育活動とAC | 基本・承認済み |
| DOC-012 | features/ABOUT.md | docs/features/ABOUT.md | 自己紹介とAC | 基本・承認済み |
| DOC-013 | features/CONTACT.md | docs/features/CONTACT.md | 連絡とAC | 基本・承認済み |
| DOC-014 | ENVIRONMENTS.md | docs/ENVIRONMENTS.md | 環境・mise・起動 | 基本・承認済み |
| DOC-015 | CODING-RULES.md | docs/CODING-RULES.md | 実装・AI規約 | 基本・承認済み |
| DOC-016 | DOCUMENTATION.md | docs/DOCUMENTATION.md | 文書正本・更新 | 基本・承認済み |
| DOC-017 | TESTING.md | docs/TESTING.md | AC・テスト・性能 | 基本・承認済み |
| DOC-018 | DECISION-REGISTER.md | docs/DECISION-REGISTER.md | 判断・保留 | 基本・承認済み |
| DOC-019 | drafts/README.md | README.md | プロジェクト入口 | 基本・承認済み |
| DOC-020 | drafts/docs/README.md | docs/README.md | 索引 | 基本・承認済み |
| DOC-021 | drafts/AGENTS.md | AGENTS.md | AI共通規約 | 基本・承認済み |
| DOC-022 | drafts/CLAUDE.md | CLAUDE.md | Claude Code入口 | 基本・承認済み |

利用モデルはREQUIREMENTS、最小データ・外部境界はARCHITECTUREとFeature、安全性は基本規約・TESTINGに統合。DB/認証/管理画面/マイグレーション/独立API契約は機能がないため省略。CI、Lint詳細、運用、旧URL移行、実装計画等は07承認後に08で必要性を検討。正式配置と実装は未許可。

## 08 追加文書の候補（採否待ち）

| 候補・正式パス案 | 目的・利点 | 負担・統合案 | 推奨 |
|---|---|---|---|
| docs/CI.md | mise、npm、標準検証、PR/ブランチ、失敗時に公開しない境界 | 小。既存CIはNode20/dist/旧scriptに依存しV2へそのまま引き継げない。TESTINGと重複させず参照 | 作る |
| docs/DEPLOYMENT.md | Vercel静的配信、既存URL調査・移行、404、Preview、本番切替・復旧、プラン確認 | 中。現行vercel.jsonの全URL index.html rewriteは新SSGの404方針と不整合。設定・実配信は検証待ち | 作る |
| docs/IMPLEMENTATION-PLAN.md | 初期骨格・共通UI・炎試作・各ページ・内容素材・検証の実装順、依存、完了条件 | 小〜中。個別仕様はFeature/TESTING参照。開発フローもここへ必要最小限統合 | 作る |
| LINT独立規約 | 静的チェックの詳細 | CODING-RULES/TESTINGの既存方針で足りる。必要時に設定へ反映 | 独立不要 |
| DEVELOPMENT-FLOW独立規約 | チーム・レビュー・リリース | 個人開発。既存規約と実装計画/CIで十分 | 統合 |
| ログ・診断・監視独立文書 | 本番障害調査 | 静的サイトでサーバー処理なし。開発時エラーと配信確認を既存TESTING/DEPLOYMENTで扱う | 後回し |
| DB/API/認証/決済/国際化 | 外部契約等 | 初期対象外 | 不要 |
| ルール改善・判断履歴独立文書 | 継続改善 | DECISION-REGISTER/DOCUMENTATIONを正本にする | 不要 |

既存設定確認：.github/workflows/ci.yml（Node20.x、setup-node、npm ci、lint/test/build、dist artifact、main/develop向け）、package.json（旧scripts）、eslint.config.js、vercel.json（全URLをindex.htmlにrewrite）。すべて現行サイトの設定であり、V2へ無条件に継承しない。現時点で追加文書の生成は未開始。採用後に各文書の依存・詳細を確定する。基本設計を変える判断は07の再承認を要する。

## 08 最終採否（2026-12-16）
本人の意向により追加文書は0件とする。CI.md、DEPLOYMENT.md、IMPLEMENTATION-PLAN.md等はすべて省略。上の追加候補表は検討履歴であり採用ではない。CIは既存ENVIRONMENTS/CODING-RULES/TESTINGで管理し、現行 .github/workflows/ci.yml は変更せず、V2実装時にmise・標準検証・SSG出力へ適合させる。Vercelの公開設定・旧URL移行等はARCHITECTURE/ENVIRONMENTS/TESTINGに従い確認。実装計画は11の作業開始時に必要に応じ作成する。07承認済み基本文書22件は変更しない。08完了、09へ進む。

## 09 レビュー結果
正式文書22件・追加0件を維持。レビュー指摘はREVIEW.mdのR09-01〜07。正式配置に先立ち修正案を確認し、承認済み本文の必要差分を反映・再承認する。README/AGENTS/CLAUDE/docs索引は採用文書のみを参照し、現行README/CLAUDEの置換は10の別承認。新たな独立CI/運用/実装計画は作らない。

## 10 正式配置案（改訂 DEC-055、承認待ち）
既存基準のREADME.mdとCLAUDE.mdが07候補時点から変化していないことをGit blob SHAで確認。ほか20パスは不存在。正式配置先は全て通常ファイルの候補であり、既存のコード、CI、設定は維持。

| 操作 | 正式パス | 内容 |
|---|---|---|
| 新規 | docs/REQUIREMENTS.md | 09改訂候補を配置（SHA-256はMANIFEST） |
| 新規 | docs/CONTENT-MASTER.md | 09改訂候補を配置（SHA-256はMANIFEST） |
| 新規 | docs/TECH-STACK.md | 09改訂候補を配置（SHA-256はMANIFEST） |
| 新規 | docs/ARCHITECTURE.md | 09改訂候補を配置（SHA-256はMANIFEST） |
| 新規 | docs/DESIGN-CONCEPT.md | 09改訂候補を配置（SHA-256はMANIFEST） |
| 新規 | docs/DESIGN-SYSTEM.md | 09改訂候補を配置（SHA-256はMANIFEST） |
| 新規 | docs/INTERACTION-DESIGN.md | 09改訂候補を配置（SHA-256はMANIFEST） |
| 新規 | docs/features/HOME.md | 09改訂候補を配置（SHA-256はMANIFEST） |
| 新規 | docs/features/PROFESSIONAL.md | 09改訂候補を配置（SHA-256はMANIFEST） |
| 新規 | docs/features/PROJECTS.md | 09改訂候補を配置（SHA-256はMANIFEST） |
| 新規 | docs/features/ACTIVITIES.md | 09改訂候補を配置（SHA-256はMANIFEST） |
| 新規 | docs/features/ABOUT.md | 09改訂候補を配置（SHA-256はMANIFEST） |
| 新規 | docs/features/CONTACT.md | 09改訂候補を配置（SHA-256はMANIFEST） |
| 新規 | docs/ENVIRONMENTS.md | 09改訂候補を配置（SHA-256はMANIFEST） |
| 新規 | docs/CODING-RULES.md | 09改訂候補を配置（SHA-256はMANIFEST） |
| 新規 | docs/DOCUMENTATION.md | 09改訂候補を配置（SHA-256はMANIFEST） |
| 新規 | docs/TESTING.md | 09改訂候補を配置（SHA-256はMANIFEST） |
| 新規 | docs/DECISION-REGISTER.md | 09改訂候補を配置（SHA-256はMANIFEST） |
| 置換 | README.md | 旧版URLを残し、旧Atomic/Tailwind/フォーム/Markdown方式からV2概要・mise・索引へ変更 |
| 新規 | docs/README.md | 09改訂候補を配置（SHA-256はMANIFEST） |
| 新規 | AGENTS.md | 09改訂候補を配置（SHA-256はMANIFEST） |
| 置換 | CLAUDE.md | 日本語応答を維持し、旧規約全読込・定型発言からAGENTS参照へ変更 |

維持：CODING_RULES.md、FUNCTIONAL_DESIGN.md等の既存文書（旧版扱い）、既存ソース・package.json・CI・vercel.json・本番設定、docs/redesign/のGit追跡記録。削除0件。既存2文書の変更前内容はGit履歴に残る。配置後は全22件を読み戻し・ハッシュ/リンク検証する。別途明示承認後にだけ配置。実装開始は別承認。

## 10 配置実績（2026-12-17）
DEC-055改訂候補の一括承認および配置承認取得。上記22件を計画どおり配置（新規20、置換2）。全22件の正式パスのGit blob SHA・modeと候補が一致。配置コミット 174a79218cf429619769022fc0b245324cb0a311。旧版のCODING_RULES.md・FUNCTIONAL_DESIGN.md、既存コード・設定、docs/redesign記録は維持。削除なし。11実装は未承認。
