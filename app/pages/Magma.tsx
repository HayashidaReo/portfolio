import { Link } from "react-router";
import { Meta } from "../components/Meta";
import { Arrow } from "../components/Arrow";
import { paths } from "../site/paths";
import { CaseLinks } from "./CaseLinks";
import s from "./Case.module.css";
import m from "./Magma.module.css";

export default function Magma() {
  return (
    <article className={s.page}>
      <Meta
        name="MAGMA HIRE"
        description="採用の仕事をどこで区切り、どの情報を引き継ぐか。採用管理システムMAGMA HIREの設計と開発で考えたことを紹介します。"
      />
      <header className={m.hero}>
        <small>Recruitment system</small>
        <h1>MAGMA HIRE</h1>
        <p>採用の流れを、システムに。</p>
      </header>
      <section className={m.overview}>
        <h2>次の人に、何を渡すか。</h2>
        <p>
          たとえば、面接の日程が決まったとき。日程を調整した人にとっては仕事の区切りでも、面接を担当する人にとっては準備の始まりです。こうした仕事の受け渡しに着目し、採用管理システムの設計と開発を担当しました。
        </p>
      </section>
      <section className={m.process}>
        <small>My role</small>
        <h2>私が取り組んだこと</h2>
        <ol>
          <li>
            <h3>業務を整理する</h3>
            <p>
              採用の仕事を、誰が何をするかに沿って分けました。担当者ごとに見ていくと、同じ情報でも必要になるタイミングが違います。
            </p>
          </li>
          <li>
            <h3>つながりを設計する</h3>
            <p>
              作業の区切りごとに、そこで決まることと、次の担当者が判断するために必要なことを整理しました。
            </p>
          </li>
          <li>
            <h3>システムに落とし込む</h3>
            <p>
              業務の整理から実装まで携わり、ある人が入力する情報を、後で使う人の立場からも考えるようになりました。
            </p>
          </li>
        </ol>
      </section>
      <aside className={m.related}>
        <small>Related activity</small>
        <Link to={paths.activities + "#resort"}>
          MAGMA RESORTでの子どもたちとの活動 <Arrow />
        </Link>
      </aside>
      <CaseLinks next={{ to: paths.nikken, name: "NIKKEN NEXT" }} />
    </article>
  );
}
