import { Link } from "react-router";
import { Meta } from "../components/Meta";
import { Arrow } from "../components/Arrow";
import { paths } from "../site/paths";
import { CaseLinks } from "./CaseLinks";
import s from "./Case.module.css";
import a from "./Amerci.module.css";
const work = [
  {
    to: paths.excel,
    title: "Excel業務の自動化",
    label: "Excel / VBA / Python",
    text: "発注書の作成やラベルの印刷など、毎日の手作業を減らす。",
  },
  {
    to: paths.flutter,
    title: "Flutterでの再構築",
    label: "Flutter",
    text: "発注から在庫管理までの流れを踏まえ、店舗スタッフが使うシステムを組み直す。",
  },
  {
    to: paths.mobile,
    title: "Amerci公式アプリ",
    label: "Flutter / Firebase",
    text: "買い物をする人に向けて、商品の情報やポイントをスマートフォンに届ける。",
  },
];
export default function Amerci() {
  return (
    <article className={s.page}>
      <Meta
        name="Amerci"
        description="店舗スタッフとして経験した業務を起点に、Excelの改善、Flutterでの再構築、お客様向け公式アプリの開発を担当しました。"
      />
      <header className={a.shop}>
        <div>
          <small>Retail systems</small>
          <h1>Amerci</h1>
          <p>
            売り場で働きながら、
            <br />
            お店の仕組みをつくる。
          </p>
        </div>
        <img src="/works/amerci.svg" alt="" />
      </header>
      <section className={s.split}>
        <div>
          <small>Background</small>
          <h2>始まりは、店頭の仕事。</h2>
        </div>
        <p>
          接客やレジ、納品を担当するうちに、同じ情報を何度も扱う作業が気になりました。そこで、普段使っていたExcelの改善を提案しました。やがて仕事は、業務システム全体の再構築や、お客様が使うアプリの開発へと広がりました。
        </p>
      </section>
      <section className={a.chapters}>
        <h2>ひとつの店舗、3つの開発</h2>
        {work.map(({ to, title, label, text }, i) => (
          <Link key={to} to={to}>
            <span>0{i + 1}</span>
            <div>
              <small>{label}</small>
              <h3>{title}</h3>
            </div>
            <p>{text}</p>
            <Arrow />
          </Link>
        ))}
      </section>
      <CaseLinks next={{ to: paths.magma, name: "MAGMA HIRE" }} />
    </article>
  );
}
