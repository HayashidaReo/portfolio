import { activities } from "./activities";
import { studyNote, archive } from "./projects";
import type { Page } from "../site/paths";
export const categories = ["professional", "projects", "activities"] as const;
export type Category = (typeof categories)[number];
export const sections = {
  professional: [
    "実務・インターン",
    "Professional",
    "アルバイト先で自分から提案したレジの改善、日本拳法の大会運営システム、採用管理の開発を紹介します。",
  ],
  projects: [
    "個人開発",
    "Projects",
    "受験中に欲しかった成績管理アプリが最初の作品です。ゲームや、物販の在庫を管理するアプリも作りました。",
  ],
  activities: [
    "子ども・教育活動",
    "Activities",
    "塾講師を始めたのをきっかけに、キャンプの企画や自然学校の全体進行、サッカーの指導にも携わりました。",
  ],
};
export type Entry = {
  id: string;
  name: string;
  description: string;
  period?: string;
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
        "レジや納品を担当していたアルバイト先で、オーナーに業務の自動化を提案。店員が使うシステムと、お客様向けの公式アプリを開発しました。",
    },
    {
      id: "magma",
      detail: "magma",
      cover: "/works/magma.svg",
      label: "実務 / 採用管理システム",
      name: "MAGMA HIRE",
      description:
        "スタートアップの社長から直接依頼を受け、応募フォームから選考管理、広告の効果分析、Googleカレンダー連携までを約2か月で開発しました。",
    },
    {
      id: "nikken",
      detail: "nikken",
      cover: "/photos/arena.webp",
      label: "実務 / 大会運営システム",
      name: "NIKKEN NEXT",
      description:
        "日本拳法の大会で使う得点板から、選手管理や試合の記録まで一人で開発しました。体育館でネットが切れても、得点を入力して保存できます。",
    },
    {
      id: "starup",
      name: "STARUP",
      period: "2025.09–2026.04",
      description:
        "React・Next.js・TypeScriptは、いずれも実務では初めてでした。Flutterで慣れていた画面の組み立て方や状態管理と比べながら、既存のSaaSの不具合を修正しました。仕様を決めるところから関わりたいと上司に伝え、管理画面の要件定義から設計、実装までを担当しました。",
    },
    {
      id: "teamlab",
      name: "チームラボ",
      period: "2025.08（2週間）",
      description:
        "利用者の多いアプリで、Flutterによるお知らせ画面のAPI連携と表示を担当しました。横に並ぶバナーは、高さを長い文章に合わせると短いものが余白だらけになり、全件の高さを事前に計算すると件数に応じて表示が遅くなるおそれがありました。そこでデザイナーに両案の難点を伝え、タイトルと本文の行数に上限を設けて解決しました。リリース後の運用も見据えた設計や、品質を保つ仕組みなど、チームでの開発を学びました。",
    },
    {
      id: "gonmura",
      name: "Gonmura",
      period: "2025.02–2025.07",
      description:
        "インターンで初めてFlutterを使い、新規開発を中心に、マッチングアプリ、介護施設の顧客管理アプリ、建築会社とお客様をつなぐアプリなどを作りました。AIコーディングエージェントが広まり始めた時期だったので、その最新技術もキャッチアップしながら開発を進めました。",
    },
    {
      id: "nagase",
      name: "ナガセ",
      period: "2024.01–2025.02",
      description:
        "受講後のアンケートを集計し、Excelのレポートを毎月自動で作る処理をPythonで開発しました。月の途中にも発行依頼が何度も来たので、講座名と閉講年月を指定すればいつでも発行できるようにする案を出し、実装しました。他のメンバーも依頼に対応できるよう、操作手順をまとめて共有しました。",
    },
  ],
  projects: [studyNote, ...archive],
  activities: [...activities],
};
export const featured = categories.flatMap((category) =>
  entries[category].filter((item) => item.detail),
);
