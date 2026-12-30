import { Link } from "react-router";
import { Meta } from "../components/Meta";
import { paths } from "../site/paths";
import { nature } from "../content/activities";
import s from "./Activities.module.css";

export default function Nature() {
  return (
    <article className={s.page}>
      <Meta name={nature.name} description={nature.description} />
      <header className={s.hero}>
        <div>
          <small>Activities / 自然体験</small>
          <h1>{nature.name}</h1>
          <p>
            自然学校は、子どもたちと寝食をともにしながら過ごす活動です。大学に入った頃から参加したいと思っていましたが、日程が合わず、PALの仲間に紹介してもらい、2025年9月に初めて参加しました。それから2026年までに11回参加し、個別支援を4回、クラスリーダーを5回、リーダー長を2回担当しました。
          </p>
        </div>
        <figure>
          <img
            src={nature.cover}
            width="1200"
            height="800"
            alt="薪を囲むキャンプファイヤーの炎"
          />
          <figcaption>自然学校のキャンプファイヤー</figcaption>
        </figure>
      </header>
      <section className={s.roles}>
        <h2>
          一人のそばから、
          <wbr />
          全体を見渡す立場へ
        </h2>
        <dl>
          <div>
            <dt>個別支援</dt>
            <dd>
              一人の子のそばで過ごし、生活や活動への参加をその子のペースに合わせて支えました。日を重ねるにつれて関係が深まっていくことに、楽しさを感じました。
            </dd>
          </div>
          <div>
            <dt>クラスリーダー</dt>
            <dd>
              一人のそばで支える経験を重ね、クラスの子ども同士の関係にも目が向くようになりました。待ち時間にはみんなで遊び、出し物の話し合いや一日の振り返りを支えました。
            </dd>
          </div>
          <div>
            <dt>リーダー長</dt>
            <dd>
              先生や施設の方と次の動きを相談し、全体の進行や各クラスへの連絡を担いました。クラスリーダーを兼ねることも、全体の運営に専念することもありました。
            </dd>
          </div>
        </dl>
      </section>
      <section className={s.chapter}>
        <div>
          <small>Campfire</small>
          <h2>出し物は子どもたちが決める</h2>
        </div>
        <div>
          <p>
            キャンプファイヤーで披露するクラスの出し物を「スタンツ」と呼んでいました。現地に着いてから、何をするか考え始めるクラスもあります。
          </p>
          <p>
            大事にしたのは、最後に自分たちでやり切ったと思えること。班長やレクリエーション係を中心に、子どもたちが自分たちで相談して決められるよう、話し合いを支えました。
          </p>
        </div>
      </section>
      <section className={s.chapter}>
        <div>
          <small>Last day</small>
          <h2>全体進行を担当した5日間</h2>
        </div>
        <div>
          <p>
            全体の進行を担当したとき、初日は前に立っても、ざわめきの中に声が消えていくようでした。どう声をかければ届くのか、みんなの前に立つたびに考えました。
          </p>
          <p>
            最終日には、子どもたちが静かに前を向いて話を聞いてくれました。目が合い、別れの言葉を伝えながら涙が出ました。子どもたちの成長を感じた出来事として、今も心に残っています。
          </p>
        </div>
      </section>
      <figure className={s.night}>
        <img
          src="/photos/lights.webp"
          loading="lazy"
          alt="小さな灯りが並ぶ夜の道"
          width="1080"
          height="608"
        />
        <img
          src="/photos/embers.webp"
          loading="lazy"
          alt="火が落ちて赤く光る薪"
          width="1080"
          height="608"
        />
      </figure>
      <nav className={s.end} aria-label="教育活動のページ">
        <Link to={paths.activities}>← 教育活動一覧へ</Link>
        <Link to={paths.pal}>PALの活動へ →</Link>
      </nav>
    </article>
  );
}
