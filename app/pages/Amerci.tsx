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
    text: "Excelのレジを改修した時代の仕事です。発注書の自動作成、QRラベルの発行、BASEとの在庫連携、賞味期限の自動割引などを、一つずつ作りました。",
  },
  {
    to: paths.flutter,
    title: "Flutterでの再構築",
    label: "Flutter",
    text: "Excelの機能を引き継ぎつつ、スマートフォンでのスキャン、売上分析、勤怠・給与の計算を加えて、Flutterで作り直しました。更新は自動で店に届きます。",
  },
  {
    to: paths.mobile,
    title: "Amerci公式アプリ",
    label: "Flutter / Firebase",
    text: "来店したお客様向けに、ポイントとプッシュ通知のアプリを提案して開発しました。ポイントはレジと連携していて、今はFlutterのレジから自動で反映されます。",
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
            アルバイト先で提案した
            <br />
            業務改善とアプリ開発
          </p>
        </div>
        <img src="/works/amerci.svg" alt="" />
      </header>
      <section className={s.split}>
        <div>
          <small>Background</small>
          <h2>レジにある商品情報を発注にも使いたい</h2>
        </div>
        <div>
          <p>
            Amerciは食品や雑貨を扱うセレクトショップです。私がここで最初に担当したのは、接客やレジ、商品の納品作業でした。
          </p>
          <p>
            レジには商品名も金額も登録してあります。ところが発注のときは、同じ商品名をWordに打ち込み、金額を手で計算していました。レジのデータをそのまま使えれば、入力も計算も省けます。こうした作業を改善したいとオーナーに提案し、お店で使っていたExcelとVBAのシステムを改修し始めました。
          </p>
          <p>
            自分でレジに立つので、納品のときにどの操作に時間がかかるか、値引きシールを貼った商品を会計でどう扱うかも分かります。開発する範囲は発注から、店頭での値引きやネットショップの在庫管理にまで広がりました。
          </p>
        </div>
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
