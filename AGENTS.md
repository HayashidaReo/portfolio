# AI向け開発ルール

V2の共通入口。進捗・許可は [決定記録](docs/DECISION-REGISTER.md) と本人の指示を確認する。旧版のCODING_RULES.md・FUNCTIONAL_DESIGN.mdなどをV2の実装根拠にしない。応答・作業報告は原則日本語。

- [文書索引](docs/README.md)から対象要件・Feature・関連規約のみ読む。全docsを毎回一括読込しない。
- 承認済み仕様を守り、未決事項・実装・検証を区別。公開事実・素材の許可を確認。
- mise.tomlでツール版、npm lockfileでアプリ依存を管理。mise exec -- npm等を標準とする。
- 専用TSX/CSS Modulesと最小共通化。主要本文はSSG。演出で操作を妨げない。秘密・実顧客/児童/応募者データや非公開素材は公開しない。自然学校・PALは本人提供・使用許可済みの児童が写らない写真のみ使用可。
- 無関係な変更・依存追加・破壊的操作を避ける。型/lint/テストを抑制して成功を作らない。
- Git操作は許可範囲のみ。main統合・push・本番公開・課金・契約・DNS・履歴書換えは本人の明示承認が必要。独立CI文書は追加しない。
- 実装済みの事項は実装を正とする。UI・構成・挙動を変えたら関係する正本も同じ変更で更新する。

| 作業 | 参照 |
|---|---|
| 仕様・実績 | [要件](docs/REQUIREMENTS.md)、[原資料](docs/CONTENT-MASTER.md)、担当Feature、[決定記録](docs/DECISION-REGISTER.md) |
| 環境・依存 | [技術](docs/TECH-STACK.md)、[構成](docs/ARCHITECTURE.md)、[環境](docs/ENVIRONMENTS.md) |
| UI・3D | [コンセプト](docs/DESIGN-CONCEPT.md)、[UI](docs/DESIGN-SYSTEM.md)、[動き](docs/INTERACTION-DESIGN.md)、担当Feature |
| 実装・検証 | [規約](docs/CODING-RULES.md)、[テスト](docs/TESTING.md) |
| 文書変更 | [文書管理](docs/DOCUMENTATION.md) |

報告：対象仕様、変更、検証結果、未検証、残作業、必要な設計変更。導入予定コマンドを実行済みとしない。
