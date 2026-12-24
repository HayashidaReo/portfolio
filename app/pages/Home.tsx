import Flame from "./scene/Flame";
import { Link } from "react-router";
import { Meta } from "../components/Meta";
import { Works } from "../components/Works";
import { featured, categories, sections } from "../content/entries";
import { paths } from "../site/paths";
import s from "./Home.module.css";
export default function Home() {
  return (
    <>
      <Meta
        name="Reo Hayashida"
        description="林田怜大のポートフォリオ。実務でのシステム開発、個人開発、子どもたちとの教育活動を紹介します。"
      />
      <section className={s.hero}>
        <div>
          <h1>
            REO
            <br />
            HAYASHIDA.
          </h1>
          <div className={s.name}>林田 怜大</div>
          <h2>好奇心を、原動力に。</h2>
          <p>
            システム開発、個人開発、子どもたちとの活動。
            <br />
            興味を持ったことを、自分の手で形にしています。
          </p>
          <div className={s.actions}>
            <a href="#works">
              実績・活動を見る <span aria-hidden>↓</span>
            </a>
            <Link to="/about">
              プロフィール <span aria-hidden>↗</span>
            </Link>
          </div>
        </div>
        <Flame />
      </section>
      <section id="works" className={s.section}>
        <h2>Explore</h2>
        <div className={s.categories}>
          {categories.map((c, i) => (
            <Link key={c} to={paths[c]}>
              <small>
                0{i + 1} / {sections[c][1]}
              </small>
              <h3>
                {sections[c][0]} <span aria-hidden>↗</span>
              </h3>
              <p>{sections[c][2]}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className={s.section}>
        <h2>Selected Works &amp; Activities</h2>
        <Works items={featured} />
      </section>
      <section className={s.section} id="about">
        <h2>
          <Link to="/about">About ↗</Link>
        </h2>
        <p>
          ゲームの中で回路を組んだ小学生の頃から、仕組みを考えるのが好きでした。
          <br />
          プログラミングとの出会いや、今も夢中になっていることを紹介します。
        </p>
      </section>
      <section className={s.section} id="contact">
        <h2>
          <Link to="/contact">Contact ↗</Link>
        </h2>
      </section>
    </>
  );
}
