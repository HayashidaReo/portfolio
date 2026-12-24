import { Link } from "react-router";
import { Meta } from "../components/Meta";
import s from "./Story.module.css";
export default function Nature() {
  return (
    <article className={s.page}>
      <Meta
        name="自然学校"
        description="子どもと一対一で向き合うことから、リーダー全体を支えることまで。立場が変わるたびに、見える景色も変わりました。"
      />
      <small>Activities</small>
      <h1>自然学校</h1>
      <p>
        子どもと一対一で向き合うことから、リーダー全体を支えることまで。立場が変わるたびに、見える景色も変わりました。
      </p>
      <img src="/hills.svg" alt="山並みのイメージイラスト" />
      <section>
        <h2>3つの立場から</h2>
        <dl>
          <dt>個別支援</dt>
          <dd>一人ひとりのペースに合わせて活動への参加を支える。</dd>
          <dt>クラスリーダー</dt>
          <dd>
            クラスでの日々の活動を支え、合間の時間にも子どもたちと交流する。
          </dd>
          <dt>リーダー長</dt>
          <dd>クラスを兼務する回と、全体運営に専念する回の両方を経験。</dd>
        </dl>
      </section>
      <section>
        <h2>活動の合間にも</h2>
        <p>
          プログラムの合間に交わす会話や、一日の終わりの振り返りも大切な時間です。子どもたちが自分から動き出せるように、どんな関わり方ができるかを考えました。
        </p>
      </section>
      <Link to="/activities/pal">PALの活動へ →</Link>
      <Link to="/activities">← 教育活動一覧へ</Link>
    </article>
  );
}
