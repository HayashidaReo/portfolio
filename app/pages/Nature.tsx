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
            子どもたちと寝食をともにする自然学校。大学に入った頃から参加したくて、PALの仲間の紹介でようやく日程が合いました。
          </p>
        </div>
        <figure>
          <img
            src={nature.cover}
            width="800"
            height="470"
            alt="山あいの森を抜ける小道"
          />
          <figcaption>自然学校のイメージイラスト</figcaption>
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
              一人の子のそばで過ごし、その子のペースに合わせて活動に参加できるように支えました。
            </dd>
          </div>
          <div>
            <dt>クラスリーダー</dt>
            <dd>
              待ち時間にはクラスみんなで遊び、一日の終わりには輪になって、よかったことや明日変えたいことを話し合いました。
            </dd>
          </div>
          <div>
            <dt>リーダー長</dt>
            <dd>
              先生や施設の方と次の動きを相談し、各クラスのリーダーに伝えました。クラスを兼ねる回も、全体の進行に専念する回もありました。
            </dd>
          </div>
        </dl>
      </section>
      <section className={s.chapter}>
        <div>
          <small>Campfire</small>
          <h2>
            出し物を決めるのは、
            <br />
            子どもたち。
          </h2>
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
          <h2>最後に、目が合った。</h2>
        </div>
        <div>
          <p>
            全体の進行を担当したときのことです。初日は、前に立ってもざわめきの中に声が消えていきました。どう声をかければ届くだろう。みんなの前に立つたびに考えました。
          </p>
          <p>
            最終日、別れの言葉を伝えようとすると、みんなが静かに前を向いていました。一人ひとりと目が合う。その光景を見たら、涙があふれました。
          </p>
        </div>
      </section>
      <nav className={s.end} aria-label="教育活動のページ">
        <Link to={paths.activities}>← 教育活動一覧へ</Link>
        <Link to={paths.pal}>PALの活動へ →</Link>
      </nav>
    </article>
  );
}
