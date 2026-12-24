import { Link } from "react-router";
import { Arrow } from "../components/Arrow";
import { Meta } from "../components/Meta";
import { categories, sections } from "../content/entries";
import { paths } from "../site/paths";
import s from "./About.module.css";

export default function About() {
  return (
    <article className={s.page}>
      <Meta
        name="About"
        description="林田怜大の自己紹介。ゲームで回路を組んでいた小学生の頃から、アプリ開発や子どもたちとの活動に夢中になるまで。"
      />
      <header className={s.hero}>
        <div>
          <small>About / Reo Hayashida</small>
          <h1>林田 怜大</h1>
          <p>
            興味を持ったことを、
            <br />
            とことん楽しむ。
          </p>
        </div>
        <img
          src="/circuit.svg"
          width="600"
          height="440"
          alt="ボタンから回路を通って明かりがつく仕組みのイラスト"
        />
      </header>
      <section className={s.section}>
        <h2>My Story</h2>
        <div>
          <h3>ボタンひとつで、家に明かりがつく。</h3>
          <p>
            小学生の頃、外ではサッカー、家ではゲームに夢中でした。とくに好きだったのは、Minecraftで回路を組むこと。動画を見てレッドストーンの使い方を調べ、ボタンを押すと家の照明がつく仕組みをつくっていました。
          </p>
          <h3>数学が面白くなった夏</h3>
          <p>
            中学でもサッカー部に入り、友達とボールを追いかける毎日でした。そこにもう一つ楽しみが増えたのが、中学3年の夏。塾で数学の面白さを知り、勉強した分だけ成績が伸びるのがうれしくて、高校では定期テストにも夢中になりました。
          </p>
          <h3>初めて書いたコードは、Excelの中。</h3>
          <p>
            高校生の頃、オンラインで商品を販売していて、売上と在庫をExcelで管理していました。もっと手間を減らせないかと調べるうちに、VBAにたどり着きました。これがプログラミングを始めたきっかけです。
          </p>
          <p>
            大学の入学前にはSwiftを独学し、受験生のときに欲しかった成績管理アプリ「StudyNote」をつくりました。頭の中にあったものが、自分のスマホで動く。その面白さが、今のアプリ開発につながっています。
          </p>
          <Link className={s.inline} to={paths.study}>
            後継アプリ StudyNote2 の開発へ <Arrow />
          </Link>
          <h3>教室を出て、キャンプへ。</h3>
          <p>
            大学に入ってからは、仕事でもシステムをつくるようになりました。もう一つ、時間をかけてきたのが子どもたちと過ごすことです。
          </p>
          <p>
            塾で教えているうちに、一緒に遊びながらもっと自然に話してみたくなりました。自分で調べて応募したのが、キャンプのボランティアです。無人島で薪を集めたり、雪山でスキーを教えたり。やってみたいと思ったら、まず自分で調べて試してみる。ゲームで回路を組んでいた頃から、そこは変わっていません。
          </p>
        </div>
      </section>
      <section className={s.section}>
        <h2>Interests</h2>
        <dl className={s.interests}>
          <div>
            <dt>スキー</dt>
            <dd>検定に向けて、滑りに磨きをかけています。</dd>
          </div>
          <div>
            <dt>サッカー</dt>
            <dd>
              小学生の頃から続く楽しみ。今は子どもたちの練習にもコーチとして参加しています。
            </dd>
          </div>
          <div>
            <dt>AIで競馬予想</dt>
            <dd>
              AIの予測と実際のレース結果を見比べて、分析と検証を楽しんでいます。
            </dd>
          </div>
          <div>
            <dt>音楽鑑賞</dt>
            <dd>Mrs. GREEN APPLEをよく聴きます。</dd>
          </div>
        </dl>
      </section>
      <nav className={s.section} aria-label="活動と連絡先">
        <h2>Explore</h2>
        <div className={s.links}>
          {categories.map((key) => (
            <Link key={key} to={paths[key]}>
              {sections[key][0]} <Arrow direction="right" />
            </Link>
          ))}
          <Link to={paths.contact}>
            Contact <Arrow />
          </Link>
        </div>
      </nav>
    </article>
  );
}
