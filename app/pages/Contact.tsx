import { Link } from "react-router";
import { Arrow } from "../components/Arrow";
import { Meta } from "../components/Meta";
import { email } from "../site/links";
import { paths } from "../site/paths";
import s from "./Contact.module.css";

export default function Contact() {
  return (
    <article className={s.page}>
      <Meta
        name="Contact"
        description="林田怜大へのお問い合わせ。開発のご相談や教育活動についてのご質問をメールで受け付けています。"
      />
      <header>
        <h1>Contact</h1>
        <p>
          開発のご相談や教育活動についてのご質問など、メールでお気軽にご連絡ください。
        </p>
      </header>
      <a className={s.email} href={`mailto:${email}`}>
        <span>{email}</span>
        <Arrow />
      </a>
      <Link className={s.back} to={paths.home}>
        ← ホームへ戻る
      </Link>
    </article>
  );
}
