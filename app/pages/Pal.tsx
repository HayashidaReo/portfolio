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
            塾で教えていた頃、子どもたちと一緒に遊びながら、もっと自然体で話せる場所を探していました。そこで見つけたのが、PALのキャンプボランティアです。
          </p>
        </div>
        <figure>
          <img
            src={pal.cover}
            width="800"
            height="470"
            alt="夕暮れの海とテント"
          />
          <figcaption>キャンプのイメージイラスト</figcaption>
        </figure>
      </header>
      <section className={s.chapter}>
        <div>
          <small>Island camp</small>
          <h2>
            ごはんの前に、
            <br />
            かまどをつくる。
          </h2>
        </div>
        <div>
          <p>
            無人島には、ガスも電気も水道もありません。食料と飲み水を持ち込み、石を積んでかまどをつくり、薪を集めて火を起こす。そうやって朝も昼も夜も、みんなで食事をつくりました。
          </p>
          <p>島でどんなふうに過ごすかも、グループで相談して決めました。</p>
        </div>
      </section>
      <section className={s.chapter}>
        <div>
          <small>Winter camp</small>
          <h2>雪の上で見えた変化</h2>
        </div>
        <p>
          しまなみ海道のサイクリングや海での活動に加え、冬にはスキーキャンプで子どもたちに滑り方を教えました。初日は難しかったことが、最終日にはできるようになる。その過程をすぐそばで見られるのが楽しみでした。
        </p>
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
          <h2>次はどう工夫しよう？</h2>
        </div>
        <p>
          初めて運営に回ったときは緊張しました。慣れてくると、次に変えたいところを見つけては、どう工夫するかを考えるのが面白くなりました。帰り際の子どもたちの笑顔を見ると、やってよかったと思えます。
        </p>
      </section>
      <nav className={s.end} aria-label="教育活動のページ">
        <Link to={paths.activities}>← 教育活動一覧へ</Link>
        <Link to={paths.nature}>自然学校へ →</Link>
      </nav>
    </article>
  );
}
