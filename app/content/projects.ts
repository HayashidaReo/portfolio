export const studyNote = {
  id: "study",
  detail: "study",
  cover: "/studynote2/app-icon.webp",
  label: "個人開発 / 成績管理アプリ",
  name: "StudyNote2",
  description:
    "模試や過去問の成績を記録し、志望校ごとの配点で換算して比べられる成績管理アプリです。毎日100人以上がアプリを開いています。",
} as const;

export const archive = [
  {
    id: "portfolio",
    name: "Portfolio V2",
    period: "開発中",
    tech: "React / TypeScript",
    description:
      "実務・個人開発・教育活動をまとめるポートフォリオを制作中です。各活動の一覧と詳細ページを作り、本文をビルド時に生成しています。",
  },
  {
    id: "link",
    name: "Link App",
    period: "2025.05–07",
    tech: "Flutter Web / Firebase",
    description:
      "子ども同士の関係をグループごとに記録し、ネットワーク図で見返せるWebアプリを制作しました。活動・グループの管理と、関係の可視化に取り組みました。",
  },
  {
    id: "flima",
    name: "フリマネ",
    period: "2024.02",
    tech: "Swift / UIKit",
    description:
      "フリマアプリ運営で使う仕入れ・在庫・販売を記録し、売上をグラフで確認できるiOSアプリを制作しました。商品状態の管理、CSVの取込・出力にも対応しました。",
  },
  {
    id: "country",
    name: "ゴージャスな国名クイズ",
    period: "2024.01",
    tech: "Swift / UIKit",
    description:
      "国旗から国名を答えるクイズを制作しました。正解後に首都や地図上の位置を確認でき、利用者が問題を投稿して共有する機能も実装しました。",
  },
  {
    id: "numbers",
    name: "数字当てゲーム",
    period: "2023.12–2024.01",
    tech: "Swift / Game Center",
    description:
      "質問を重ねて数字を絞り込むゲームを制作しました。1桁・2桁・3桁の難易度と、Game Centerのランキングを実装しました。",
  },
  {
    id: "memo",
    name: "イカすメモ",
    period: "2023.02",
    tech: "Swift / UIKit",
    description:
      "ゲームで使う装備の組み合わせを、ステージやルールごとに記録するメモアプリを制作しました。よく使うセットの保存と、セットごとのコメントに対応しました。自分のアプリの中で、最も多くダウンロードされました。",
  },
  {
    id: "stop",
    name: "ジャストストップ！",
    period: "2023.02",
    tech: "Swift / UIKit",
    description:
      "ストップウォッチを5.00秒で止めるゲームを制作しました。小数第4位まで合わせるモードも加え、企画からアプリ公開までを短期間で進めました。",
  },
  {
    id: "studynote",
    name: "StudyNote",
    period: "2023.01–02",
    tech: "Swift / UIKit",
    description:
      "模試や過去問の成績を記録し、志望校ごとの傾斜配点に換算するアプリを制作しました。大学受験時に感じた手間を減らすため、大学入学前にSwiftとXcodeを学びながら開発しました。StudyNote2の前身です。",
  },
] as const;
