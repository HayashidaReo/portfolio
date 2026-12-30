# HOME — トップページ

状態：実装済み（2026-12-30時点）。構成・代表6件・ヘッダーは本人承認済み（DEC-034〜040）。原稿・素材の公開承認は保留（[CONTENT-MASTER.md](../CONTENT-MASTER.md)）。
実装：[Home.tsx](../../app/pages/Home.tsx)、[Home.module.css](../../app/pages/Home.module.css)、代表カードは [Works.tsx](../../app/components/Works.tsx)、項目は [entries.ts](../../app/content/entries.ts)。文言の正本は実装ファイル。
参照：[REQUIREMENTS.md](../REQUIREMENTS.md)（REQ-001/006/007/008）、[DESIGN-SYSTEM.md](../DESIGN-SYSTEM.md)、[INTERACTION-DESIGN.md](../INTERACTION-DESIGN.md)。

URL: /。初見の人が人物の概要と3つの活動領域をすぐ理解し、目的の実績・プロフィール・連絡先へ移動できること。

## 1. セクション構成
| 順 | セクション | 内容と導線 |
|---|---|---|
| 1 | ヘッダー | 共通（[DESIGN-SYSTEM.md](../DESIGN-SYSTEM.md) 第4節） |
| 2 | Hero | 和文氏名「林田 怜大」、英字氏名「REO / HAYASHIDA.」（h1、2行）、コピー「好奇心を、原動力に。」、2文の紹介、「実績・活動を見る」（#worksへのアンカー）と「プロフィール」（/about）。右（狭幅は下）に炎 |
| 3 | Explore 活動領域 | 実務・インターン／個人開発／子ども・教育活動の3枚。線画アイコン、番号と英字ラベル、短い説明。各一覧へ直接リンク |
| 4 | Selected Works & Activities | 代表6件（下表）。各詳細へ直接リンク |
| 5 | About | 見出し「受験が終わって、最初のアプリを作るまで」と短い本文、「もっと知る」（/about） |
| 6 | Contact | 「Contact」（/contactへのリンク）、案内文、公開メールのmailtoリンク |
| 7 | フッター | 共通 |

通常のスクロールのみ。演出用の空白や全画面固定はない。全22件は列挙せず、各一覧で確認できる。

## 2. 代表6件（DEC-037）
| 順 | 実績 | 表示 |
|---|---|---|
| 1 | Amerci | 全幅（横長） |
| 2 | MAGMA HIRE | 2列の左 |
| 3 | NIKKEN NEXT | 2列の右 |
| 4 | StudyNote2 | 全幅（横長）、公式アプリアイコン |
| 5 | 自然学校 | 2列の左 |
| 6 | People Active Life | 2列の右 |

DOM順は表のとおりで、700px以下は1列。Amerci・MAGMA HIREは自作SVG、StudyNote2は公式アイコン、NIKKEN NEXTはぼかし処理した会場、自然学校は焚き火、PALは海の写真を使用。各カードは画像・ラベル・名称・説明をまとめた1つのリンク。

## 3. Hero
- 炎は一つだけ。PCは左に文字、右に炎（DEC-035）。760px以下は縦配置で、主要リンクの後に炎。
- 高さは内容基準（最大940px）。主要リンクは初期画面に表示される。
- 炎の挙動・停止ボタンは [INTERACTION-DESIGN.md](../INTERACTION-DESIGN.md)。

## 4. 受入条件
| ID | 条件 | 状態 |
|---|---|---|
| HOME-01 | 初期表示から氏名・コピー・主要導線が使える。顔写真なし | 実装済み |
| HOME-02 | 3領域・各一覧・代表詳細・About・Contactへ移動できる | E2Eで確認 |
| HOME-03 | スマホ・PC、キーボード・タッチ、JS無効・WebGL不可・動き軽減で主要情報を閲覧できる | E2Eで確認（実機は未確認） |
| HOME-04 | 通常スクロール、演出による待機なし。炎の停止を含むINT条件 | E2Eで確認 |
| HOME-05 | 許諾済みの素材と事実だけを掲載。画像が失敗してもリンク・概要が成立 | 大会素材の掲載範囲と原稿の最終確認は保留 |
| HOME-06 | 初期HTML・リンク・メタ情報・レスポンシブ・負荷 | ローカル確認済み。実機のCore Web Vitalsは未計測 |
