export const nature = {
  id: "nature",
  detail: "nature",
  cover: "/photos/fire.webp",
  label: "教育活動 / 自然体験",
  name: "自然学校",
  description:
    "小学5年生の4泊5日の自然体験に11回参加し、一人の子の支援から全体の進行までを担当しました。",
} as const;
export const pal = {
  id: "pal",
  detail: "pal",
  cover: "/photos/sea.webp",
  label: "教育活動 / キャンプ運営",
  name: "People Active Life",
  description:
    "無人島やスキー場のキャンプで子どもたちと過ごし、企画と全体の進行も担当しました。",
} as const;
export const activities = [
  nature,
  pal,
  {
    id: "soccer",
    name: "サッカーコーチ",
    description:
      "小学生の頃に通ったスクールでは、高学年の練習や試合でメインコーチを補助しています。別のスクールでは幼児から小学生までを担当。輪から離れた子には一人ずつ声をかけ、上達を目指す子にはプレーの改善点を伝えています。",
  },
  {
    id: "resort",
    name: "MAGMA RESORT",
    description:
      "短期インターンで、子どもたちが縁日のお店を開いて保護者などを迎える活動の進行を毎日担当しました。子どもたちへの説明や、保護者への活動用のお金の配布を行い、当日の流れを支えました。",
  },
  {
    id: "after-school",
    name: "学童保育",
    description:
      "学校から帰ってきた子どもたちを迎え、見守りながら一緒に遊びました。キャンプとは違う、放課後の日常の時間を子どもたちと過ごしました。",
  },
  {
    id: "teacher",
    name: "塾講師",
    description:
      "高校まで通っていた塾で講師をしました。小学生の算数、中学生の数学・理科・英語、高校生の数学・物理を中心に担当。子どもたちと関わる中で、教えることに加えて、一緒に遊びながら話せる活動にも関心を持ちました。",
  },
] as const;
