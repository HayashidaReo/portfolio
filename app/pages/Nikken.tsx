import { Meta } from "../components/Meta";
import { CaseLinks } from "./CaseLinks";
import s from "./Case.module.css";
import n from "./Nikken.module.css";

export default function Nikken() {
  return (
    <article className={s.page}>
      <Meta
        name="NIKKEN NEXT"
        description="日本拳法大会の運営を支えるシステム。NIKKEN NEXTと方針を相談し、林田怜大が得点板を含むシステム開発全般を担当しました。"
      />
      <header className={n.hero}>
        <div>
          <small>日本拳法大会運営支援システム</small>
          <h1>NIKKEN NEXT</h1>
          <p>
            体育館の通信が途切れたときも、
            <br />
            目の前の試合を進められるように。
          </p>
        </div>
      </header>
      <section className={s.split}>
        <div>
          <small>Starting point</small>
          <h2>得点板から始まった開発</h2>
        </div>
        <div>
          <p>
            出発点は、試合の得点を表示するWebの得点板でした。会場では、手元で得点を操作する人と、離れた場所から試合を見る人がいます。操作する画面と観客に見せる画面を分け、外部モニターにも得点を表示できるようにしました。
          </p>
          <p>
            運営側と話す中で、体育館によってはネット接続が不安定になることが分かりました。試合中に必要な処理を、どこまで会場の端末だけで完結させられるか。そこから、システムの構成を見直しました。
          </p>
        </div>
      </section>
      <section className={n.flow}>
        <small>Offline first</small>
        <h2>会場での記録と、端末間の共有</h2>
        <div>
          <section>
            <h3>会場の端末で記録</h3>
            <p>
              得点の操作や記録を端末側で行えるよう、ブラウザのデータベースを利用。通信が途切れても、試合中の入力を続けられる構成にしました。
            </p>
          </section>
          <section>
            <h3>接続時にデータを共有</h3>
            <p>
              ネットにつながるときは、クラウドを介して端末間で情報を共有。会場での操作と、別の端末に情報を届ける処理を分けました。
            </p>
          </section>
        </div>
      </section>
      <section className={n.roles}>
        <small>Collaboration</small>
        <h2>開発と運営の分担</h2>
        <dl>
          <dt>方針の検討</dt>
          <dd>林田 怜大 × NIKKEN NEXT</dd>
          <dd>
            実際の大会での使い方をもとに、システムの方向性を一緒に検討しました。
          </dd>
          <dt>設計・実装</dt>
          <dd>林田 怜大</dd>
          <dd>
            システム開発全般を一人で担当し、コードはすべて自分で実装しました。
          </dd>
          <dt>大会での運用</dt>
          <dd>NIKKEN NEXT</dd>
          <dd>大会当日にシステムを使用し、会場での運用を担当しました。</dd>
        </dl>
      </section>
      <CaseLinks />
    </article>
  );
}
