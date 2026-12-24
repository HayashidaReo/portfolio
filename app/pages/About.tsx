import { Link } from "react-router";
import { Meta } from "../components/Meta";
import s from "./Story.module.css";
export default function About() {
  return (
    <article className={s.page}>
      <Meta
        name="林田 怜大"
        description="仕組みを考えることと、人と一緒に何かを始めること。どちらも、きっかけは「面白そう」という気持ちです。"
      />
      <small>About</small>
      <h1>林田 怜大</h1>
      <p>
        仕組みを考えることと、人と一緒に何かを始めること。どちらも、きっかけは「面白そう」という気持ちです。
      </p>
      <section>
        <h2>ボタンひとつで、明かりがつく</h2>
        <p>
          小学生の頃、Minecraftの中で回路を組み、家の照明を動かして遊んでいました。外ではサッカーに夢中で、チームのキャプテンも経験しました。
        </p>
      </section>
      <section>
        <h2>自分のための道具づくり</h2>
        <p>
          中学で数学の面白さを知り、勉強の成果が目に見えるのが楽しみになりました。高校では物販の売上や在庫を管理するためにVBAを独学。大学入学前にはSwiftで初めての成績管理アプリをつくりました。
        </p>
        <Link to="/projects/studynote2">StudyNote2の開発へ →</Link>
      </section>
      <section>
        <h2>今、夢中になっていること</h2>
        <p>
          スキーの検定に向けた練習、サッカー、AIを使った競馬予想の分析と検証。音楽はMrs.
          GREEN APPLEをよく聴きます。
        </p>
      </section>
      <Link to="/contact">Contact ↗</Link>
      <Link to="/">← ホームへ</Link>
    </article>
  );
}
