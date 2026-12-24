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
            大会運営を担うNIKKEN NEXTと方針を決め、
            <br />
            設計と実装は私一人で担当しました。
          </p>
        </div>
      </header>
      <section className={s.split}>
        <div>
          <small>Starting point</small>
          <h2>最初に作ったのはWebの得点板です</h2>
        </div>
        <div>
          <p>
            日本拳法の大会では、紙での運営に手間がかかり、既存の得点板も操作しづらいという課題がありました。まずはパソコンで得点を操作し、観客には外部モニターやプロジェクターで試合の状況を見せられるようにしました。
          </p>
          <p>
            大会全体を登録しなくても、選手名を入力するだけですぐに得点をつけられるモードも作りました。一方で、大会ごとに参加者をまとめて登録して管理することもできます。
          </p>
          <p>
            運営側と相談していて分かったのが、会場になる体育館によってはネットが安定しないことです。試合中に得点を入れるたびにサーバーからの応答を待っていたら、通信の都合で試合を止めることになります。そこで、得点を記録する部分から設計を見直しました。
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
              得点を入れたら、まず会場の端末に保存します。ブラウザ内のデータベース（IndexedDB）をDexie.jsから使うことで、ネットに接続していない間も入力と保存を続けられるようにしました。
            </p>
          </section>
          <section>
            <h3>接続時にデータを共有</h3>
            <p>
              端末同士のデータ共有にはFirebaseを使いました。通信が戻ったときに別の端末での変更と競合するおそれがあるので、オフライン中に編集した内容は、操作する人が手動で送信する仕様にしました。
            </p>
          </section>
        </div>
      </section>
      <section className={s.split}>
        <div>
          <small>Scoreboard</small>
          <h2>観客用の画面をどう映すか</h2>
        </div>
        <div>
          <p>
            操作する人には得点を変更するボタンが必要ですが、観客が見たいのは試合の得点や残り時間です。そこで、操作用と観客用の画面を分け、パソコンにつないだ外部モニターに観客用の画面を映しました。
          </p>
          <p>
            外部画面の制御にはPresentation
            APIを使いました。対応していないブラウザでは、別のタブに得点板を開き、Broadcast
            Channel
            APIで操作画面から変更を伝える方式に切り替わります。どちらも得点の表示にサーバーを経由しません。大会用のパソコン向けにはElectronのアプリも作りました。起動すると外部モニターを見つけて、得点板を自動でそこに表示します。
          </p>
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
