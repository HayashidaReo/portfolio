import { Link } from "react-router";
import { Meta } from "../components/Meta";
import s from "./Story.module.css";
export default function Mobile() {
  return (
    <article className={s.page}>
      <Meta
        name="Amerci公式アプリ"
        description="店舗の業務を支えるシステムに続いて、公式モバイルアプリの開発にも携わりました。"
      />
      <small>Professional</small>
      <h1>Amerci公式アプリ</h1>
      <p>
        店舗の業務を支えるシステムに続いて、公式モバイルアプリの開発にも携わりました。
      </p>
      <section>
        <h2>モバイルでの取り組み</h2>
        <p>
          業務システムの再構築と並ぶ、Amerciでのアプリ開発です。店舗での経験を生かし、スマートフォンで使う画面と機能に取り組みました。
        </p>
      </section>
      <Link to="/professional/amerci">Amerciの全体像へ</Link>
      <Link to="/professional">← 実務一覧へ</Link>
    </article>
  );
}
