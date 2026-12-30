# PROFESSIONAL — 実務・インターン

状態：実装済み（2026-12-30時点）。掲載7件、Amerciの親＋3子詳細、インターン4件の一覧内紹介、代表詳細の個別デザインは本人承認済み（DEC-041〜044）。原稿・素材・期間の公開承認は保留。
実装：[Professional.tsx](../../app/pages/Professional.tsx)、各詳細の [Amerci](../../app/pages/Amerci.tsx)・[Excel](../../app/pages/Excel.tsx)・[Flutter](../../app/pages/Flutter.tsx)・[Mobile](../../app/pages/Mobile.tsx)・[Magma](../../app/pages/Magma.tsx)・[Nikken](../../app/pages/Nikken.tsx)。共有の文字組みと関連リンクは Case.module.css・CaseLinks.tsx。一覧の項目は [entries.ts](../../app/content/entries.ts)。文言の正本は実装ファイル。
参照：[REQUIREMENTS.md](../REQUIREMENTS.md)（REQ-002/006/007/008/009）、[CONTENT-MASTER.md](../CONTENT-MASTER.md) 第2節。

目的：仕事の依頼者・初対面の人が、本人の担当範囲、課題、取り組みを具体的に理解できること。会社のサービス説明に偏らず、本人の役割を明確にする。

## 1. 一覧 /professional
見出し「実務・インターン」、導入文、ページ内リンク（開発実績・インターン）、開発実績3件（Amerci全幅、MAGMA HIRE・NIKKEN NEXT 2列。Worksのカード）、インターン4件（STARUP・チームラボ・Gonmura・ナガセの順、文字だけの2列）、「仕事の相談をする」（/contact）。インターンはリンク・矢印なし。期間は掲載していない。

## 2. ページと掲載粒度
| 実績 | URL | 構成（h2） |
|---|---|---|
| Amerci（親） | /professional/amerci | 背景「レジにある商品情報を発注にも使いたい」、「ひとつの店舗、3つの開発」（3子詳細への番号付きリンク） |
| └ Excel業務の自動化 | /professional/amerci/excel-system | 発注から納品待ちまで（4工程の図）／冷蔵品の納品とQRラベルの印刷（改善前後）／在庫連携を二度作った理由／値引きの確認とレジでの処理 |
| └ Flutterでの再構築 | /professional/amerci/flutter-system | 再構築の理由／画面設計／引き継いだ機能4件／新しく加えた機能4件／自動更新／お金と在庫を守る設計／スタッフが話しかけて調べられる |
| └ Amerci公式アプリ | /professional/amerci/mobile-app | 目的／レジ連携／お店の人による更新／レジでの新規登録の課題／スタッフのレシピ |
| MAGMA HIRE | /professional/magma-hire | 依頼された2つのこと／応募から選考までの流れ（5機能）／カレンダー連携で気をつけたこと／社長と一緒に育てる進め方 |
| NIKKEN NEXT | /professional/nikken-next | 最初に作ったWebの得点板／会場での記録と端末間の共有／観客用の画面／開発と運営の分担 |
| インターン4件 | /professional 内のみ | 専用URLなし（DEC-043） |

実績件数はAmerciとして1件（子詳細は重複集計しない）。各詳細の冒頭にパンくず、末尾に関連リンク（実務一覧へ、Amerci子ページは親へ、次のページへ）。

## 3. 表現の方針（DEC-044）
統一テンプレートは使わず、実績ごとの配色と図で構成する（Amerciはベージュ、Excelは緑、Flutterは紺、MAGMA HIREは赤、NIKKEN NEXTは紺）。共通UIはモノクロのまま。図はすべて自作の説明図で、実画面・実データ・顧客情報は使っていない。

掲載上の注意：
- Amerciの3開発を混同しない。QRラベル発行の時間短縮（旧資料の3分→30秒）は測定条件の確認まで掲載しない。
- MAGMA HIREは実装済みと検討中の機能を区別する。応募者情報・社内資料は載せない。MAGMA RESORT（教育活動）とは別の実績。
- NIKKEN NEXTは、システム開発を本人が一人で担当し、NIKKEN NEXTは方向性の相談と大会での運用を担当したことを区別する。旧名称「まっちぶ」は使わない。
- インターンは未リリース製品や内部実装を開示しない。

## 4. 受入条件
| ID | 条件 | 状態 |
|---|---|---|
| PRO-01 | 7件を掲載し、代表3件が先に表示される | 自動検査済み（期間は未掲載） |
| PRO-02 | Amerciの3開発が区別でき、内容・役割の混同や重複件数がない | 実装済み・E2Eで導線確認 |
| PRO-03 | MAGMA HIREの実装状況とNIKKEN NEXTの役割分担が明確 | 実装済み。正確さは本人確認待ち |
| PRO-04 | インターン4件の担当が分かり、詳細の有無で誤誘導しない | 自動検査済み |
| PRO-05 | リンク・直接URL・戻る・静的生成・404・レスポンシブ・キーボード・alt | 自動検査・目視済み（実機は未確認） |
| PRO-06 | 画像の権利、顔写真なし、機密・個人情報、数値の根拠を公開前に確認 | 保留（[公開確認表](../CONTENT-MASTER.md)） |
