import { Link } from "react-router";
import { Meta } from "../components/Meta";
import { Arrow } from "../components/Arrow";
import { paths } from "../site/paths";
import { CaseLinks } from "./CaseLinks";
import s from "./Case.module.css";
import m from "./Magma.module.css";

export default function Magma() {
  return (
    <article className={s.page}>
      <Meta
        name="MAGMA HIRE"
        description="体験型リゾートを運営するスタートアップの社長から直接依頼を受け、約2か月で開発した採用管理システム。応募フォームから選考管理、Googleカレンダー連携までを紹介します。"
      />
      <header className={m.hero}>
        <small>Recruitment system</small>
        <h1>MAGMA HIRE</h1>
        <p>社長の依頼から、約2か月でつくった採用管理システム。</p>
      </header>
      <section className={m.overview}>
        <h2>依頼された2つのこと</h2>
        <p>
          依頼主は、体験型リゾート「MAGMA
          RESORT」を運営するスタートアップです。小さな組織から事業を広げていく時期にあり、採用活動が活発になっていました。そうした中で、社長から直接、開発の依頼を受けました。
        </p>
        <p>
          一つは、採用の管理を楽にしたいということ。もう一つは、広告の効果を知りたいということでした。どの広告から、どんな人が応募してくれているのかが分かれば、どの広告に費用をかけるべきか判断できます。
        </p>
      </section>
      <section className={m.process}>
        <small>Features</small>
        <h2>応募から選考までの流れ</h2>
        <ol>
          <li>
            <h3>フォームをつくる</h3>
            <p>
              新卒の応募や説明会の申し込みなど、用途に合わせた応募フォームを管理画面から作成し、公開できます。
            </p>
          </li>
          <li>
            <h3>応募すると、人物と選考が自動でできる</h3>
            <p>
              応募者が入力した名前などの基本情報から、人物のデータを作ります。フォームごとに採用フローが関連付けてあるので、応募があるとそのフローも自動で作られます。
            </p>
          </li>
          <li>
            <h3>結果を記録して、次のステップへ</h3>
            <p>
              説明会が終わったら、合格か不合格かを記録します。合格にすると次のステップに進み、そのステップの管理に移ります。
            </p>
          </li>
          <li>
            <h3>どの広告から来たかを分析する</h3>
            <p>
              採用サイトや応募フォームへの訪問を計測し、どこから来た人が応募したのかを見られるようにしました。広告の判断に使うための機能です。
            </p>
          </li>
          <li>
            <h3>Googleカレンダーとつなぐ</h3>
            <p>
              一番大変だった部分です。採用担当者のGoogleカレンダーとシステムをつなぎ、説明会や面接の日程を自動でカレンダーに登録します。Google
              MeetのURLも自動で作り、応募者にメールで送るので、担当者の手間を大きく減らせます。
            </p>
          </li>
        </ol>
      </section>
      <section className={m.overview}>
        <h2>カレンダー連携で気をつけたこと</h2>
        <p>
          カレンダーには、採用とは関係のない予定も入っています。そこで、空き状況を確認するときに予定の件名や内容は読まず、日程の登録に必要な権限だけを許可してもらう形にしました。連携の認証情報は暗号化して保存し、期限が切れたときは本人に再認証を求めます。
        </p>
      </section>
      <section className={m.overview}>
        <h2>社長と一緒に育てる進め方</h2>
        <p>
          最初にもらったのは「こんなものを作ってほしい」というおおまかなイメージだけでした。それを自分で具体的な機能に落とし込み、設計して、まず土台をつくりました。その土台を見てもらうと、社長から「こんな機能もあったらいい」と意見が出ます。それを取り入れて磨く、という繰り返しで開発しています。
        </p>
        <p>
          開発期間は約2か月で、年末から実際に使われ始めています。使いながら出てくる要望にも、引き続き対応していきます。
        </p>
      </section>
      <aside className={m.related}>
        <small>Related activity</small>
        <Link to={paths.activities + "#resort"}>
          MAGMA RESORTでの子どもたちとの活動 <Arrow />
        </Link>
      </aside>
      <CaseLinks next={{ to: paths.nikken, name: "NIKKEN NEXT" }} />
    </article>
  );
}
