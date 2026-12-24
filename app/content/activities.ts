export const nature = {
  id: "nature",
  detail: "nature",
  cover: "/hills.svg",
  label: "教育活動 / 自然体験",
  name: "自然学校",
  description:
    "宿泊を伴う自然体験で、子ども一人ひとりの支援から全体運営までを経験。",
} as const;
export const pal = {
  id: "pal",
  detail: "pal",
  cover: "/island.svg",
  label: "教育活動 / キャンプ運営",
  name: "People Active Life",
  description: "無人島や雪山を舞台に、子どもたちと過ごすキャンプの企画と運営。",
} as const;
export const activities = [
  nature,
  pal,
  {
    id: "soccer",
    name: "サッカーコーチ",
    description:
      "小学生の頃に通ったスクールで、高学年の練習や試合をサポートしています。別のスクールでは幼児から小学生までを担当。輪から離れた子には一対一で話しかけ、上達を目指す子にはプレーのどこを変えるとよいかを伝えます。",
  },
  {
    id: "resort",
    name: "MAGMA RESORT",
    description:
      "短期インターンで、子どもたちがお店を開く縁日の進行を担当しました。子どもたちにお店の開き方を説明し、お客さんになる保護者には縁日で使うお金を配りました。",
  },
  {
    id: "after-school",
    name: "学童保育",
    description:
      "学校から帰ってきた子どもたちを迎え、一緒に遊びながら放課後の時間を見守りました。",
  },
  {
    id: "teacher",
    name: "塾講師",
    description:
      "高校まで通っていた塾に講師として戻り、小学生の算数から高校生の数学・物理までを教えました。",
  },
] as const;
