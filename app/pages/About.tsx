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
          <p>アプリを開発したり、子どもたちとキャンプに行ったりしています。</p>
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
          <h3>小学生の頃に作っていたもの</h3>
          <p>
            小学生の頃はサッカーのキャプテンをしていて、家に帰るとよくゲームをしていました。Minecraftで特に好きだったのが、レッドストーンで回路を組むことです。ボタンを押すと家の明かりがついたり、仕掛けたトラップが動いたり。YouTubeで作り方を調べて、自分のワールドで試していました。
          </p>
          <p>
            ゲームを作る仕事にも興味があって、小学6年生の職業研究ではゲームの企画について発表しました。
          </p>
          <h3>受験中に欲しかったアプリ</h3>
          <p>
            中学3年の夏に塾に通い始めて、数学が面白くなりました。勉強した分だけ点数が伸びるのがうれしくて、高校では定期テストの勉強にもかなり力を入れました。
          </p>
          <p>
            大学受験で模試や過去問を解くようになると、同じ点数でも志望校によって英語や数学の配点が違います。結果を記録するときに一度点数を入れたら、受けたい大学の配点で全部計算してくれるアプリが欲しいと思っていました。
          </p>
          <p>
            高校3年の12月に推薦入試が終わり、大学に入るまで約3か月ありました。その間にSwiftを一から勉強して作ったのが「StudyNote」です。受験生の自分が欲しかったアプリを、今度は自分でApp
            Storeに出すことができました。
          </p>
          <Link className={s.inline} to={paths.study}>
            その後、StudyNote2を作った理由 <Arrow />
          </Link>
          <h3>アルバイト先で開発を始めた経緯</h3>
          <p>
            初めてプログラムを書いたのは、アプリを作るより前のことです。高校生の頃にネットで商品を販売していて、売上や在庫を管理するExcelの作業を楽にしたくてVBAを独学しました。
          </p>
          <p>
            その経験が役に立ったのが、アルバイト先のAmerciです。接客や納品をしていて、発注書に手で入力している情報が、普段使っているレジのExcelにすでに入っていることに気づきました。オーナーに改善を提案したのが、お店のシステムを開発するきっかけです。
          </p>
          <Link className={s.inline} to={paths.amerci}>
            Amerciで提案したこと <Arrow />
          </Link>
          <h3>大学で塾講師を始めてから</h3>
          <p>
            大学に入ると、高校まで通っていた塾に講師として戻りました。子どもたちに算数や数学を教えているうちに、今度は教室の外で一緒に遊んだり、もっと自然に話したりしてみたくなりました。そこで自分で調べて応募したのが、PALのキャンプボランティアです。
          </p>
          <p>
            キャンプでは子どもたちと一緒にごはんを作り、スキーを教え、やがて自分でプログラムを企画してみんなの前で進行する役も経験しました。最初はかなり緊張しましたが、一度やってみると、次はここを変えたいと考えるのが面白くなりました。
          </p>
          <Link className={s.inline} to={paths.pal}>
            PALで過ごした無人島と雪山の話 <Arrow />
          </Link>
        </div>
      </section>
      <section className={s.section}>
        <h2>Interests</h2>
        <dl className={s.interests}>
          <div>
            <dt>スキー</dt>
            <dd>スキーの検定に挑戦しています。</dd>
            <dd className={s.ski}>
              <img
                src="/photos/skiing.webp"
                alt="斜面をターンしながら滑る様子"
                width="480"
                height="640"
                loading="lazy"
              />
              <img
                src="/photos/slope.webp"
                alt="ゲレンデから見下ろす雪山"
                width="800"
                height="500"
                loading="lazy"
              />
              <img
                src="/photos/gear.webp"
                alt="愛用のブーツとストック、ヘルメット"
                width="800"
                height="500"
                loading="lazy"
              />
            </dd>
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
            <dd className={s.music}>
              <img
                src="/photos/concert.webp"
                alt="ライブ会場のゲート前でタオルを広げた記念写真"
                width="960"
                height="720"
                loading="lazy"
              />
            </dd>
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
