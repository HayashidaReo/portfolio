import { Link } from "react-router";
import { Meta } from "../components/Meta";
import { paths } from "../site/paths";
import { pal } from "../content/activities";
import s from "./Activities.module.css";

export default function Pal() {
  return (
    <article className={`${s.page} ${s.pal}`}>
      <Meta name={pal.name} description={pal.description} />
      <header className={s.hero}>
        <div>
          <small>Activities / PAL</small>
          <h1>{pal.name}</h1>
          <p>
            塾で教えていた頃、先生と生徒という関係に加えて、子どもたちと遊びながら自然に話せる活動にも関心を持ちました。自分で調べて応募したのが、PALのキャンプボランティアです。
          </p>
        </div>
        <figure>
          <img
            src={pal.cover}
            width="1200"
            height="800"
            alt="青空の下に広がる海"
          />
          <figcaption>海キャンプ</figcaption>
        </figure>
      </header>
      <section className={s.chapter}>
        <div>
          <small>Island camp</small>
          <h2>無人島での3泊4日</h2>
        </div>
        <div>
          <p>
            無人島で3泊4日を過ごすキャンプです。ガスも電気も水道もありません。食料と飲み水を持ち込み、石を積んでかまどをつくり、薪を集めて火を起こす。そうやって朝も昼も夜も、みんなで食事をつくりました。
          </p>
          <p>島でどんなふうに過ごすかも、グループで相談して決めました。</p>
        </div>
      </section>
      <section className={s.chapter}>
        <div>
          <small>Winter camp</small>
          <h2>スキーキャンプで教える</h2>
        </div>
        <p>
          しまなみ海道のサイクリングや海での活動にも参加しています。スキーキャンプでは子どもたちに滑り方を教えました。長いキャンプでは、初日に難しかったことが最終日にはできるようになることもあります。その過程をすぐそばで見られるのが楽しみです。
        </p>
      </section>
      <section className={s.album}>
        <h2>海から山まで、PALでの活動</h2>
        <div>
          {[
            ["cycling", "しまなみ海道サイクリング", "海に架かる橋と船"],
            ["island", "無人島キャンプ", "島の木々に囲まれた広場"],
            ["cooking", "野外炊飯", "薪の火で焼いた餃子"],
            ["hike", "登山", "山の尾根に続く岩場"],
            ["harvest", "稲刈り", "実った稲穂"],
          ].map(([image, caption, alt]) => (
            <figure key={image}>
              <img
                src={`/photos/${image}.webp`}
                alt={alt}
                width="720"
                height="540"
                loading="lazy"
              />
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className={s.roles}>
        <h2>キャンプでの役割</h2>
        <dl>
          <div>
            <dt>グループリーダー</dt>
            <dd>
              子どもたちと生活をともにし、体調や気持ちに気を配りながら、子ども同士の関係づくりを支えました。
            </dd>
          </div>
          <div>
            <dt>アシスタントスタッフ</dt>
            <dd>
              職員と一緒にキャンプ全体の進み具合を見ながら、運営を補助しました。
            </dd>
          </div>
          <div>
            <dt>プログラムリーダー</dt>
            <dd>
              キャンプの企画を担当し、当日は参加者全員の前に立ってプログラムを進めました。
            </dd>
          </div>
        </dl>
      </section>
      <section className={s.chapter}>
        <div>
          <small>Behind the scenes</small>
          <h2>企画と進行を担当して</h2>
        </div>
        <p>
          初めてプログラムの企画や全体進行を担当したときは、人前に立つことに緊張と不安がありました。実際にやってみると、次に変えたいところが見えてきました。どう工夫するかを考えることも、少しずつ楽しくなりました。自分が企画や運営に関わったキャンプで、子どもたちが笑顔で帰る姿を見ると、やってよかったと感じます。
        </p>
      </section>
      <nav className={s.end} aria-label="教育活動のページ">
        <Link to={paths.activities}>← 教育活動一覧へ</Link>
        <Link to={paths.nature}>自然学校へ →</Link>
      </nav>
    </article>
  );
}
