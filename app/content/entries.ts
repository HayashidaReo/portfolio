import { activities } from "./activities";
import { studyNote, archive } from "./projects";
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
        "大会運営側と方針を相談し、日本拳法の大会運営支援システムを単独で開発。",
    },
    {
      id: "starup",
      name: "STARUP",
      description:
        "SaaSの不具合修正と機能改善を担当しました。ReactとNext.jsを使った開発を通じて、既存のTypeScriptコードを読み解く経験を積みました。",
    },
    {
      id: "teamlab",
      name: "チームラボ",
      description:
        "Flutterで通知画面を担当しました。デザイナーと表示の仕様を調整しながら、データの取得から画面表示までを実装しました。",
    },
    {
      id: "gonmura",
      name: "Gonmura",
      description:
        "Flutterで管理画面を設計・実装しました。FAQの管理方法を見直し、Firebaseに保存するデータ構造の変更を提案して実装しました。",
    },
    {
      id: "nagase",
      name: "ナガセ",
      description:
        "必要なタイミングでバッチ処理を実行できる機能を提案し、PythonとDjangoで実装しました。運用する人のために、実行手順も文書にまとめました。",
    },
  ],
  projects: [studyNote, ...archive],
  activities: [...activities],
};
export const featured = categories.flatMap((category) =>
  entries[category].filter((item) => item.detail),
);
