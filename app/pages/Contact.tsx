import { Link } from "react-router";
import { Meta } from "../components/Meta";
import s from "./Story.module.css";
export default function Contact() {
  return (
    <article className={s.page}>
      <Meta
        name="Contact"
        description="お仕事のご相談や活動についてのお問い合わせ"
      />
      <small>Contact</small>
      <h1>Contact</h1>
      <p>お仕事のご相談や活動についてのお問い合わせ</p>
      <section>
        <h2>連絡先</h2>
        <p>現在、公開用の連絡先を準備しています。</p>
      </section>
      <Link to="/">← ホームへ</Link>
    </article>
  );
}
