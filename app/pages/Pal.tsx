import { Link } from "react-router";
import { Meta } from "../components/Meta";
import s from "./Story.module.css";
export default function Pal() {
  return (
    <article className={s.page}>
      <Meta
        name="People Active Life"
        description="塾講師を経験したあと、子どもたちともっと自然体で関われる場所を探して、PALのキャンプに参加しました。"
      />
      <small>Activities</small>
      <h1>People Active Life</h1>
      <p>
        塾講師を経験したあと、子どもたちともっと自然体で関われる場所を探して、PALのキャンプに参加しました。
      </p>
      <img src="/island.svg" alt="海と島のイメージイラスト" />
      <section>
        <h2>無人島での暮らし</h2>
        <p>
          食料と水を持ち込み、石を積んでかまどをつくる。木を探して火を起こし、食事をつくりました。何をして過ごすかも、グループで話し合って決める時間がありました。
        </p>
      </section>
      <section>
        <h2>雪の上で見える変化</h2>
        <p>
          スキーキャンプでは子どもたちに滑り方を教えました。初日に難しかったことが最終日にはできるようになる。その変化をそばで見られるのが楽しみでした。
        </p>
      </section>
      <section>
        <h2>グループから企画へ</h2>
        <p>
          グループを支える役割から、みんなの前に立ってプログラムを進める役割にも挑戦しました。最初は緊張しましたが、回を重ねると次にどう工夫するかを考えること自体が面白くなりました。
        </p>
      </section>
      <Link to="/activities">← 教育活動一覧へ</Link>
    </article>
  );
}
