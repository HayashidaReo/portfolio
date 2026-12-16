# TESTING — テスト・品質戦略

状態：基本方針採用・09レビュー反映版。検証方針と初期目標、スクリプトは実装・実測前。
参照：REQUIREMENTS.md、ARCHITECTURE.md、ENVIRONMENTS.md、INTERACTION-DESIGN.md、DESIGN-SYSTEM.md、features/*.md。

## 1. 優先順位
最優先：公開情報・権利・機密・リンク切れ・静的生成・操作可能性。次にHomeの炎の性能・画面の安定性・レスポンシブ、個別ページの内容整合。見た目の完全一致やテスト件数・網羅率の数字自体を目的にしない。DB/API/認証の結合テストは機能がないため対象外。静的出力と配信・ブラウザ境界は検証する。

## 2. 検証レベル（導入予定）
| レベル | 内容 | 入口候補 |
|---|---|---|
| 静的 | TypeScript・ESLint | npm run typecheck / lint |
| Unit | Vitest、ID/件数・URL・SEO・純粋な品質切替判定 | npm run test |
| Build integration | 全公開ルートのHTML・内部リンク・canonical・OGP・sitemap・404成果物・JS非依存本文 | npm run build / check:static |
| E2E | Playwright Chromium/Firefox/WebKit、主要導線・直リンク・戻る・メニュー・縮退動作 | npm run test:e2e |
| 手動/配信 | 実機・ブラウザ・Vercel PreviewのHTTP・見た目・性能・権利・外部リンク | 公開前チェック |

npmコマンドはmise有効環境で実行。AI・CIはmise exec -- npm run <script>を基本に、クリーン環境のmise install・Node/npm版・npm ciも検証する。

## 3. ACとの対応
| ID | 対応 | 検証と期待結果 |
|---|---|---|
| T-01 | REQ-001〜006、HOME/PRO/PJ/ACT/AB/CT | 7/9/6件・代表6件・除外作品・Amerci子詳細3件・インターン専用URLなし・全15ルートの現行案が整合。設計変更時に期待値を更新 |
| T-02 | REQ-006/011、PRO-05等 | 全公開HTMLの直URL・再読込・戻る、リンク解決、固有title/description、canonical/OGP、sitemap、未知URLの実HTTP404（実ホスト） |
| T-03 | REQ-007/008、HOME-01〜04、INT | JS無効、WebGL不可、reduced motion、画面外・タブ非表示、停止・再開操作の存在と動作、遷移時の解放。本文とリンクが利用可能。通常スクロール |
| T-04 | REQ-008、各ページ操作AC | 320CSS px〜デスクトップ、タッチ/キーボード、メニュー・Escape・フォーカス・見出し・alt・コントラスト、JSなしの全主要リンク、横スクロールなし |
| T-05 | REQ-002〜005/009/010、PRO-02/03/06、PJ-02a、ACT-02/03、AB/CT | 本人の役割・期間・数値・素材権利・未実装機能の区別、StudyNote2公式URL、Contact公開許可、自然学校/PALの写真禁止、秘密・実データなし |
| T-06 | REQ-007/011、INT、HOME-06 | LCP・INP・CLS、初期転送量、遅延3D、品質低下・静止代替、画面外負荷とメモリ解放 |

## 4. 対応環境・性能目標案
対象は公開時点の現行安定版Chrome/Edge/Firefox/Safari、iOS Safari・Android Chrome。古い端末は主要情報が読める静的代替を重視。Playwrightの各エンジンは実Safari/実端末を保証しないためiPhone SafariとAndroid Chromeの実機確認を公開前に実施できる範囲で行い、未確認端末を報告する。WCAG2.2 AA相当を目標（認証・完全適合の主張はしない）、通常文字4.5:1・大文字/必要UI3:1。44pxを操作ターゲット目標。

| 指標 | 初期目標 |
|---|---|
| LCP | 2.5秒以下 |
| INP | 200ms以下 |
| CLS | 0.1以下 |
| 遅延3D増分JS | 圧縮500KB以下を初期予算（INTERACTION-DESIGNと整合） |
| 炎静止代替 | 150KB以下を初期予算 |
| 炎描画 | 高品質60fps目標、低品質30fps目標、維持できなければ静止 |

Core Web Vitalsは本来フィールド75パーセンタイルの目標。現段階は未実測。開発時には本番相当ビルドでHomeと代表詳細をモバイル/デスクトップ条件でキャッシュ冷・各3回を候補にLighthouse等を用い、中央値・条件・ツール版を記録。INPは実際の操作計測や公開後フィールドデータで確認し、ラボTBTで代用して合格とはしない。フィールドデータが不足なら評価不能と記録。3D予算・実端末負荷は試作で確認し、性能悪化時は表現を簡略化する。一般ページの初期JS/画像予算は初期ビルド後に根拠を示して確定し、性能閾値の緩和は本人承認。

## 5. 標準検証・完了
変更後は原則mise exec -- npm run check（ENVIRONMENTSの順序を想定）と変更固有のケース。文章だけの変更でもリンク・静的HTML・表現を確認。実装前の文書コミットには存在しないコマンドを要求しない。fixtureは架空データ・隔離・後片付け。テスト0件・未実行・skipを合格扱いせず、実行コマンド、対象、環境、結果、失敗理由、残るリスクを報告。公開はテスト合格だけで許可せず、本人による原稿・素材・連絡先・ホスト・プラン・デプロイ承認を必須とする。独立CI文書は追加しない。V2実装時に既存GitHub Actionsをmise・npm ci・Playwrightの必要ブラウザ/OS依存導入・npm run check・実際のSSG出力に対応させる。Vercelの成功ステータスをCI合格の代用としない。プレビューのHTTP・実ホスト404・本番条件を別確認。現時点でV2のコード・テスト・CIは未実装。
