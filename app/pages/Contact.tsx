import { email } from "../site/links";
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
      <small>お問い合わせ</small>
      <h1>Contact</h1>
      <p>
        お仕事のご相談や活動についてのご質問は、メールでお気軽にご連絡ください。
      </p>
      <section>
        <h2>メールアドレス</h2>
        <a href={`mailto:${email}`}>
          {email} <span aria-hidden>↗</span>
        </a>
      </section>
      <Link to="/">← ホームへ</Link>
    </article>
  );
}
