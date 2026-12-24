import { Arrow } from "../components/Arrow";
import Flame from "./scene/Flame";
import { Link } from "react-router";
import { Meta } from "../components/Meta";
import { Works } from "../components/Works";
import { featured, categories, sections } from "../content/entries";
import { paths } from "../site/paths";
import s from "./Home.module.css";
import { email } from "../site/links";
const symbols = {
  professional: "M4 12h32v23H4zM13 12V6h14v6M4 20l14 3m4 0 14-3M18 20h4v6h-4z",
  projects: "m12 11-9 9 9 9m16-18 9 9-9 9M24 5l-8 30",
  activities:
    "M2 34 16 9l14 25H2ZM23 21l4-7 11 20h-8M11 18l5 4 5-4M30 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6",
};
export default function Home() {
  return (
    <>
      <Meta
        name="Reo Hayashida"
        description="林田怜大のポートフォリオ。実務でのシステム開発、個人開発、子どもたちとの教育活動を紹介します。"
      />
      <section className={s.hero}>
        <div>
          <div className={s.name}>林田 怜大</div>
          <h1 lang="en">
            REO
            <br />
            HAYASHIDA.
          </h1>
          <h2>好奇心を、原動力に。</h2>
          <p>
            仕事では業務システム、個人では学習アプリを開発。
            <br />
            キャンプでは子どもたちと一緒に山や海へ。
          </p>
          <div className={s.actions}>
            <a href="#works">
              実績・活動を見る <Arrow direction="down" />
            </a>
            <Link to="/about">
              プロフィール <Arrow />
            </Link>
          </div>
        </div>
        <Flame />
      </section>
      <section id="works" className={s.section}>
        <h2>
          Explore <small>活動領域</small>
        </h2>
        <div className={s.categories}>
          {categories.map((c, i) => (
            <Link key={c} to={paths[c]}>
              <div className={s.categoryLabel}>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 40 40"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  width="38"
                  height="38"
                >
                  <path d={symbols[c]} />
                </svg>
                <small>
                  0{i + 1} / {sections[c][1]}
                </small>
              </div>
              <h3>
                {sections[c][0]} <Arrow />
              </h3>
              <p>{sections[c][2]}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className={s.section}>
        <h2>
          Selected Works <span>&amp; Activities</span>
        </h2>
        <Works items={featured} />
      </section>
      <section className={s.about} id="about">
        <h2>About</h2>
        <div>
          <h3>きっかけは、ゲームの中の回路。</h3>
          <p>
            小学生の頃、ボタンひとつで家の明かりがつく仕組みをゲームの中でつくっていました。そこから始まったプログラミングとの出会いや、今も夢中になっていることを紹介します。
          </p>
          <Link to={paths.about}>
            もっと知る <Arrow />
          </Link>
        </div>
      </section>
      <section className={s.contact} id="contact">
        <h2>
          <Link to={paths.contact}>
            Contact <Arrow />
          </Link>
        </h2>
        <p>お仕事のご相談や活動についてのご質問は、お気軽にどうぞ。</p>
        <a href={`mailto:${email}`}>{email}</a>
      </section>
    </>
  );
}
