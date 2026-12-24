import { Link } from "react-router";
import { Meta } from "../components/Meta";
import s from "./Story.module.css";
export default function Nikken() {
  return (
    <article className={s.page}>
      <Meta
        name="NIKKEN NEXT"
        description="日本拳法の大会運営を支えるシステムを、実際に大会を運営する方々と一緒につくりました。"
      />
      <small>Professional</small>
      <h1>NIKKEN NEXT</h1>
      <p>
        日本拳法の大会運営を支えるシステムを、実際に大会を運営する方々と一緒につくりました。
      </p>
      <section>
        <h2>開発と運営の分担</h2>
        <dl>
          <dt>林田 怜大</dt>
          <dd>システム開発全般を担当。コードはすべて自分で実装しました。</dd>
          <dt>NIKKEN NEXT</dt>
          <dd>システムの方向性を一緒に検討し、大会当日の利用と運用を担当。</dd>
        </dl>
      </section>
      <Link to="/professional">← 実務一覧へ</Link>
    </article>
  );
}
