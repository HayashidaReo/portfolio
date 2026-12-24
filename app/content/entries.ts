import type { Page } from "../site/paths";
export const categories = ["professional", "projects", "activities"] as const;
export type Category = (typeof categories)[number];
export const sections = {
  professional: [
    "実務・インターン",
    "Professional",
    "店舗の在庫管理から大会運営まで、現場の声を聞いて仕組みをつくる。",
  ],
  projects: [
    "個人開発",
    "Projects",
    "自分が使いたいものを、ひとつずつアプリにしてきました。",
  ],
  activities: [
    "子ども・教育活動",
    "Activities",
    "自然学校やキャンプ、サッカーを通じて、子どもたちと一緒に挑戦する。",
  ],
};
export type Entry = {
  id: string;
  name: string;
  description: string;
} & ({ detail: Page; cover: string; label: string } | { detail?: never });
export const entries: Record<Category, Entry[]> = {
  professional: [
    {
      id: "amerci",
      detail: "amerci",
      cover: "/works/amerci.svg",
      label: "実務 / 業務改善・アプリ開発",
      name: "Amerci",
      description:
        "店舗の発注・在庫管理を支えるシステムの改善と再構築、公式アプリの開発。",
    },
    {
      id: "magma",
      detail: "magma",
      cover: "/works/magma.svg",
      label: "実務 / 採用管理システム",
      name: "MAGMA HIRE",
      description:
        "採用にまつわる複雑な業務を整理し、採用管理システムを設計・開発。",
    },
    {
      id: "nikken",
      detail: "nikken",
      cover: "/works/nikken.svg",
      label: "実務 / 大会運営システム",
      name: "NIKKEN NEXT",
      description:
        "日本拳法の大会運営を支えるシステムを、運営側と協働して開発。",
    },
    {
      id: "starup",
      name: "STARUP",
      description: "ReactとNext.jsを使い、SaaSの不具合修正と機能改善を担当。",
    },
    {
      id: "teamlab",
      name: "チームラボ",
      description:
        "Flutterの通知画面をデータ層からUIまで実装。デザイナーと仕様を調整しました。",
    },
    {
      id: "gonmura",
      name: "Gonmura",
      description:
        "管理画面を設計・実装し、Firebaseで扱うFAQのデータ構造を改善。",
    },
    {
      id: "nagase",
      name: "ナガセ",
      description:
        "PythonとDjangoでバッチ処理を任意に実行する機能を提案・実装し、手順を文書化。",
    },
  ],
  projects: [
    {
      id: "study",
      detail: "study",
      cover: "/works/study.svg",
      label: "個人開発 / 成績管理アプリ",
      name: "StudyNote2",
      description:
        "テストの結果を記録し、成績の変化を振り返るための学習アプリ。",
    },
    {
      id: "portfolio",
      name: "Portfolio V2",
      description:
        "実務、個人開発、教育活動をつなぐこのサイト。Reactと静的生成で開発中。",
    },
    {
      id: "link",
      name: "Link App",
      description: "子ども同士の関わりをネットワーク図で可視化するWebアプリ。",
    },
    {
      id: "flima",
      name: "フリマネ",
      description: "フリマの出品・在庫・売上を管理するiOSアプリ。",
    },
    {
      id: "country",
      name: "ゴージャスな国名クイズ",
      description: "クイズで世界の国の名前を覚えるゲーム。",
    },
    {
      id: "numbers",
      name: "数字当てゲーム",
      description: "ヒントをもとに正解の数字を推理するゲーム。",
    },
    {
      id: "memo",
      name: "イカすメモ",
      description: "ゲームで使う装備の組み合わせを記録するメモアプリ。",
    },
    {
      id: "stop",
      name: "ジャストストップ！",
      description: "ストップウォッチをちょうど5秒で止めるゲーム。",
    },
    {
      id: "studynote",
      name: "StudyNote",
      description:
        "高校時代に欲しかった成績管理アプリ。Swiftを学びながら制作。",
    },
  ],
  activities: [
    {
      id: "nature",
      detail: "nature",
      cover: "/hills.svg",
      label: "教育活動 / 自然体験",
      name: "自然学校",
      description:
        "宿泊を伴う自然体験で、子ども一人ひとりの支援から全体運営までを経験。",
    },
    {
      id: "pal",
      detail: "pal",
      cover: "/island.svg",
      label: "教育活動 / キャンプ運営",
      name: "People Active Life",
      description:
        "無人島や雪山を舞台に、子どもたちと過ごすキャンプの企画と運営。",
    },
    {
      id: "soccer",
      name: "サッカーコーチ",
      description:
        "年代の違う子どもたちを指導。初めて参加する子にも声をかけ、輪に入りやすい練習を心がけています。",
    },
    {
      id: "resort",
      name: "MAGMA RESORT",
      description:
        "滞在型リゾートで子どもたちの遊びを支え、子ども自身がお店を開く縁日の進行を担当。",
    },
    {
      id: "after-school",
      name: "学童保育",
      description: "放課後の子どもたちを迎え、遊びと見守りを担当。",
    },
    {
      id: "teacher",
      name: "塾講師",
      description: "小学生から高校生まで、算数や数学、理科などを指導。",
    },
  ],
};
export const featured = categories.flatMap((category) =>
  entries[category].filter((item) => item.detail),
);
