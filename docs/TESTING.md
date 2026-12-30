# TESTING — テスト・品質

状態：自動テストを実装済み。現在の検証状況は第5節（2026-12-30時点）。フェーズごとの詳細な記録はgit履歴（c608caf時点のこのファイル）を参照。
参照：[REQUIREMENTS.md](REQUIREMENTS.md)、[ARCHITECTURE.md](ARCHITECTURE.md)、[ENVIRONMENTS.md](ENVIRONMENTS.md)、[INTERACTION-DESIGN.md](INTERACTION-DESIGN.md)、[DESIGN-SYSTEM.md](DESIGN-SYSTEM.md)、features/*.md。

## 1. 優先順位
最優先は公開情報・権利・機密、リンク切れ、静的生成、操作できること。次にHomeの炎の性能、画面の安定性、レスポンシブ、各ページの内容の整合。見た目の完全一致やテスト件数は目的にしない。DB/API/認証はないため結合テストは対象外。

## 2. 検証レベル
| レベル | 内容 | 実体 |
|---|---|---|
| 静的 | TypeScript・ESLint | `npm run typecheck` / `lint` |
| Unit | 件数（7/9/6）、ID22件の一意性、代表6件の順序、15ルート、Amerci子3件 | [content.test.ts](../tests/content.test.ts)（2件） |
| Build | 全15ページのh1単一・見出し階層・imgのaltと参照先・lang・固有title/description・OGP・canonical/sitemap（origin指定時）・内部リンク・NIKKEN NEXTの拡大用画像リンク（実ファイルとWebPヘッダー）・404・旧ファイル混入 | `npm run build` / `check:static`（[check.mjs](../scripts/check.mjs)） |
| E2E | 得点板デモの縦横版と静止画5点、大会動画2本と各ポスターの読込・手動再生、主要導線・直リンク・戻る・404・メニューとEscape・JS無効の全ページと320px・WebGL不可・パンくず・各一覧と詳細の往復・キーボード操作・配点例（JS無効）・メール導線、炎の停止/再訪/再生/動き軽減 | [site.spec.ts](../tests/site.spec.ts)（Chromium・WebKit・Firefox）、[flame.spec.ts](../tests/flame.spec.ts)（Chromium） |
| 手動・配信 | 実機、Vercel PreviewのHTTP・見た目・性能・権利・外部リンク | 公開前に実施（未実施） |

変更後は原則 `mise exec -- npm run check` と変更に固有の確認を行う。文章だけの変更でもリンク・静的HTML・表現を確認する。テスト0件・未実行・skipを合格扱いせず、実行コマンド・対象・環境・結果・失敗理由・残るリスクを報告する。Vercelの成功表示をCI合格の代わりにしない。テスト合格だけで公開しない（原稿・素材・連絡先・ホスト・デプロイの本人承認が必要）。

## 3. ACとの対応
| ID | 対応 | 期待結果 | 状態 |
|---|---|---|---|
| T-01 | REQ-001〜006、各Feature | 件数・代表6件・除外作品・Amerci子3件・インターン専用URLなし・15ルート | 自動検査済み |
| T-02 | REQ-006/011 | 直URL・再読込・戻る、リンク解決、固有title/description、canonical/OGP、sitemap、未知URLのHTTP 404 | ローカル済み。実ホストの404は未確認 |
| T-03 | REQ-007/008、INT | JS無効・WebGL不可・動き軽減・画面外・タブ非表示・停止/再開・遷移時の解放 | E2E済み。画面外の負荷・メモリは未計測 |
| T-04 | REQ-008 | 320px〜デスクトップ、タッチ/キーボード、メニュー・フォーカス・見出し・alt・コントラスト、横スクロールなし | Chromiumで確認済み。実機は未確認 |
| T-05 | REQ-002〜005/009/010 | 役割・期間・数値・素材権利、StudyNote2公式URL、Contact、自然学校/PALの写真に児童なし、大会の匿名化、秘密・実データなし | 自動・目視の範囲で確認。本人の公開承認は保留（[CONTENT-MASTER.md](CONTENT-MASTER.md)） |
| T-06 | REQ-007/011、INT | LCP・INP・CLS、初期転送量、遅延3D、品質低下・静止代替 | ローカル計測のみ（第6節） |
| T-07 | REQ-006/009/011 | 旧URLごとの転送先・HTTP状態・ループなし（Preview） | 未実施（移行未実装） |
| T-08 | REQ-001 | 初見の人がHomeを30秒ほど見て人物像と3領域を説明でき、ヒントなしで代表実績とContactに到達できる | 未実施 |
| T-09 | REQ-006/008 | 一覧下部の詳細を開いて戻ったときの位置とフォーカス、アンカー移動、炎停止後のHome再訪 | E2E済み |

## 4. 対応環境・性能目標
対象は公開時点の安定版Chrome/Edge/Firefox/Safari、iOS Safari、Android Chrome。Playwrightは実機のSafari/端末を保証しないため、公開前に実機で確認し、未確認の端末を報告する。WCAG 2.2 AA相当（適合の主張はしない）、通常文字4.5:1・大きな文字/UI 3:1、操作対象44px。

| 指標 | 目標 |
|---|---|
| LCP | 2.5秒以下 |
| INP | 200ms以下 |
| CLS | 0.1以下 |
| 炎の遅延JS | gzip 500KB以下 |
| 炎の静止画 | 150KB以下 |
| 炎の描画 | 高品質60fps・低品質30fps目標、維持できなければ静止 |

Core Web Vitalsは本来フィールドの75パーセンタイル。ラボのTBTでINPの合格を代用しない。性能閾値の緩和は本人承認。

## 5. 現在の検証状況（2026-12-30）
- ローカル（macOS、Node 24.24.0、npm 11.21.3）で `npm run check` を実行。型検査・Lint・Vitest 2件・ビルド・15ページの静的検査が合格。動画テスト追加前にChromium・WebKitのE2E 39件が合格。
- DEC-062で大会動画の再生テストを追加。Docker（Playwright v1.66.1）でChromium・WebKit・Firefoxの計61件が合格。Chromeで幅390・1280pxの対象7ページの画像読込と横幅、大会動画の終端までの再生を確認。
- NIKKEN NEXTの連動デモの静止画欄を削除後、Dockerで3ブラウザ計67件が合格。390px・1280pxで読み込まれた動画の寸法と再生、静止画5点のデコードを検査。スマホ幅はブラウザでの確認。
- Firefoxはローカルで起動できない（`Could not find profile folder.` / `Failed to launch the browser process`）。別の一時ホームでも再現し、コード変更前から発生する環境の問題。2026-12-24にDocker（mcr.microsoft.com/playwright:v1.66.1-noble）では Firefox を含む55件が合格。GitHub ActionsではFirefoxの画像デコード検査1件が失敗し、遅延読込の完了を待つよう修正済み（修正後のCI再実行は未確認）。
- 静的出力の全ページを320・375・390・700・701・760・761・850・851・1024・1440px等で確認し、ページの横はみ出しなし。ルート文字サイズ20px（125%）でも320・390pxで横スクロールなし。
- 検証用originあり・なしのビルドで、canonical・og:url・sitemap（正規15件）の出力と省略を確認。全ページnoindex、robots.txtは全体をクロール拒否。
- 未検証：実機（iPhone Safari・Android Chrome）、スクリーンリーダー、実ホストでの404・旧URL転送・HTTPヘッダー、Core Web Vitals（フィールド）、炎の実機負荷、初見レビュー（T-08）、OGP画像、原稿・素材の本人承認。

## 6. ローカル計測（2026-12-24）
静的プレビューを新規ブラウザコンテキストで各3回、画面高820px、動き軽減、通信・CPU制限なしで計測した中央値。読込量はResource TimingのencodedBodySize合計（HTML本体除外、HTTP圧縮なし）。実回線・実機・INP・通常動作時の3D負荷は評価できない。

| ページ・幅 | 読込量 B | LCP候補 ms | レイアウトシフト合計 |
|---|---:|---:|---:|
| Home 375 | 536,996 | 52 | 0.00102 |
| Home 1280 | 537,986 | 48 | 0.00159 |
| StudyNote2 375 | 614,911 | 40 | 0.00072 |
| StudyNote2 1280 | 1,366,279 | 44 | 0.00080 |

StudyNote2の画面4点は可逆WebP化で1,926,021Bから935,096Bに削減（全画素のRGBA一致を確認）。FlameCanvasの遅延チャンクはgzip 242,070B、静止画は104,724B。
