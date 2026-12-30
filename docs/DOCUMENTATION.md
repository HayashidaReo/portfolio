# DOCUMENTATION — 文書管理規約

状態：採用済み。2026-12-30に実装を正とする運用へ更新（DEC-061）。

## 1. 正本と読む順
| 情報 | 正本 |
|---|---|
| 文書索引 | [docs/README.md](README.md) |
| 進捗・承認・未決事項 | [DECISION-REGISTER.md](DECISION-REGISTER.md) |
| 要件・共通AC | [REQUIREMENTS.md](REQUIREMENTS.md) |
| 事実の原資料・公開承認 | [CONTENT-MASTER.md](CONTENT-MASTER.md) |
| 技術・構成・ルート | [TECH-STACK.md](TECH-STACK.md)、[ARCHITECTURE.md](ARCHITECTURE.md) |
| デザイン・モーション | [DESIGN-CONCEPT.md](DESIGN-CONCEPT.md)、[DESIGN-SYSTEM.md](DESIGN-SYSTEM.md)、[INTERACTION-DESIGN.md](INTERACTION-DESIGN.md) |
| ページごとの構成・AC | features/*.md |
| 環境・規約・検証 | [ENVIRONMENTS.md](ENVIRONMENTS.md)、[CODING-RULES.md](CODING-RULES.md)、[TESTING.md](TESTING.md) |

AGENTS.mdが共通の入口、CLAUDE.mdはAGENTSを参照、docs/README.mdが索引。設計を重複して書かず、参照リンクにする。AIは索引から対象の文書だけを読む。[INTERVIEW-RECORD.md](INTERVIEW-RECORD.md) は参考記録で正本ではない。

## 2. 実装と文書の関係
- 実装済みの事項は実装を正とし、文書は実装の事実（構成・値・挙動）を記録する。食い違いを見つけたら、仕様変更の承認がない限り文書を実装に合わせる。
- サイトの文言・数値は各ページのTSXとcontent/が正本。文書に原稿を複製せず、構成と掲載の境界だけを書く。
- 「計画」「候補」「案の比較」は採用・不採用が決まった時点で結果だけを残し、検討の経緯はDECISION-REGISTERとgit履歴に任せる。
- 実装の変更でUI・構成・挙動が変わったら、同じ変更の中で関係する正本とテストの期待値を更新する。

## 3. 状態の区別
採用済み（本人合意）、未決（実装根拠にしない）、対象外（理由）、実装済み（コードがある）、検証済み（実行環境と結果の証跡がある）を区別する。仕様変更は影響箇所と理由を示し、本人承認後に正本・AC・テスト・決定記録を同時に更新する。バグは承認済み仕様に合わせて直し、仕様を無断で緩めない。日付、REQ/AC/DEC ID、相対リンクを使う。

## 4. 公開安全性
GitHubの公開ブランチ・履歴・プレビューは誰でも閲覧できるものとして扱う。連絡先は明示許可済みのものだけ。顧客・児童・応募者・内部データ、秘密、未公開のスクリーンショット、本人未承認の私的な記録を文書・fixture・ログ・画像メタデータに含めない。自然学校・PALは本人提供・使用許可済みの児童が写らない写真のみ使用可。秘密や個人情報の露出が分かったら作業を止めて本人に報告し、無効化・履歴の対処を別途合意する。

## 5. 変更管理
- 文書は上表の正本＋INTERVIEW-RECORDに限る。独立したCI・Lint・運用・実装計画の文書は追加せず、必要なルールは既存の文書に統合する。
- ツール版はmise.toml、アプリ依存はpackage.json / package-lock.json。
- 検証の記録はTESTINGの「現在の検証状況」を上書き更新し、過去の詳細はgit履歴に残す。
- 本番公開・課金・契約・DNS・履歴書き換えは別承認。

## 6. 公開後の更新
- 実績の追加・異動・進級・サービス終了時に、所属・時制・担当・期間・外部リンクを見直す。点検の目安は半年ごと。新しい掲載では公開確認表、対象Feature、件数、ルートとテストの期待値を合わせる。
- 許諾が撤回されたら該当項目を保留に戻し、Home・一覧・詳細・OGP・静的素材・過去のPreviewなどの公開箇所を洗い出す。本人と取り下げ範囲を確認し、配信停止後に直接URLも再確認する。履歴の対応は別途合意する。
