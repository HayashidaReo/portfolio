export const studyNote = {
  id: "study",
  detail: "study",
  cover: "/studynote2/app-icon.webp",
  label: "個人開発 / 成績管理アプリ",
  name: "StudyNote2",
  description:
    "模試や共通テストの点数を志望校の配点に換算し、次に伸ばしたい科目を見つけるアプリ。",
} as const;

export const archive = [
  {
    id: "portfolio",
    name: "Portfolio V2",
    period: "開発中",
    tech: "React / TypeScript",
    description:
      "実務、個人開発、教育活動を紹介するこのサイト。本文は静的に生成し、トップの炎はWebGLで描画しています。",
  },
  {
    id: "link",
    name: "Link App",
    period: "2025.05–07",
    tech: "Flutter Web / Firebase",
    description:
      "子ども同士の関わりを、点と線で結んだネットワーク図に。グループごとに関係を見渡せるWebアプリです。",
  },
  {
    id: "flima",
    name: "フリマネ",
    period: "2024.02",
    tech: "Swift / UIKit",
    description:
      "フリマの仕入れ、出品、販売をまとめて記録。iPhoneとiPadで在庫と売上の推移を確認できます。",
  },
  {
    id: "country",
    name: "ゴージャスな国名クイズ",
    period: "2024.01",
    tech: "Swift / UIKit",
    description:
      "国旗を見て国の名前を当てるクイズ。答え合わせと一緒に、その国の位置や首都も学べます。",
  },
  {
    id: "numbers",
    name: "数字当てゲーム",
    period: "2023.12–2024.01",
    tech: "Swift / Game Center",
    description:
      "質問を繰り返し、答えを絞り込む推理ゲーム。桁数を変えると、必要な手がかりも変わります。",
  },
  {
    id: "memo",
    name: "イカすメモ",
    period: "2023.02",
    tech: "Swift / UIKit",
    description:
      "ゲームで使う装備の組み合わせを、ステージやルール別に記録。次に遊ぶときに使いたいセットを探せます。",
  },
  {
    id: "stop",
    name: "ジャストストップ！",
    period: "2023.02",
    tech: "Swift / UIKit",
    description:
      "狙うのは、ちょうど5秒。自分の時間感覚を頼りにストップウォッチを止めるゲームです。",
  },
  {
    id: "studynote",
    name: "StudyNote",
    period: "2023.01–02",
    tech: "Swift / UIKit",
    description:
      "模試や過去問の点数を記録し、志望校の配点に換算。大学入学前に開発したStudyNote2の前身です。",
  },
] as const;
