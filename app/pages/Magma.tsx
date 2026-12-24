import { Link } from "react-router";
import { Meta } from "../components/Meta";
import s from "./Story.module.css";
export default function Magma() {
  return (
    <article className={s.page}>
      <Meta
        name="MAGMA HIRE"
        description="採用業務の流れを整理し、採用管理システムの設計と開発を担当しました。"
      />
      <small>Professional</small>
      <h1>MAGMA HIRE</h1>
      <p>
        採用業務の流れを整理し、採用管理システムの設計と開発を担当しました。
      </p>
      <section>
        <h2>採用の仕事を分解する</h2>
        <p>
          採用に関わる一連の作業を整理し、どこでどんな情報が必要になるかを考えながら、業務をシステムに落とし込む経験をしました。
        </p>
      </section>
      <section>
        <h2>もうひとつの関わり</h2>
        <Link to="/activities#resort">
          MAGMA RESORTでの子どもたちとの活動 ↗
        </Link>
      </section>
      <Link to="/professional">← 実務一覧へ</Link>
    </article>
  );
}
