import { Link } from "react-router";
import { Arrow } from "../components/Arrow";
import { Meta } from "../components/Meta";
import { studyNote } from "../content/projects";
import { paths } from "../site/paths";
import { studyNoteSite, studyNoteStores } from "../site/links";
import s from "./Study.module.css";

function WeightingExample() {
  return (
    <section className={s.example}>
      <div>
        <small>Weighted scores</small>
        <h2>
          志望校ごとの配点で、
          <br />
          成績を換算する
        </h2>
        <p>
          英語80点、数学60点の例です。志望校ごとの配点を切り替えると、換算後の合計点と目標点までの差が変わります。
        </p>
        <p>
          配点を登録すると、模試の成績を志望校ごとの基準で換算して比べられます。
        </p>
      </div>
      <fieldset className={s.demo}>
        <legend>志望校別の配点換算</legend>
        <p>架空の点数を使った説明図</p>
        <div className={s.options}>
          <label>
            <input
              type="radio"
              name="school"
              value="english"
              aria-describedby="score-english goal-english"
              defaultChecked
            />
            A大学<span>英語重視</span>
          </label>
          <label>
            <input
              type="radio"
              name="school"
              value="math"
              aria-describedby="score-math goal-math"
            />
            B大学<span>数学重視</span>
          </label>
        </div>
        {(
          [
            ["english", 2, 1],
            ["math", 1, 2],
          ] as const
        ).map(([id, en, math]) => {
          const englishPoints = 80 * en,
            mathPoints = 60 * math;
          const total = englishPoints + mathPoints;
          return (
            <div key={id} className={s.result} data-school={id}>
              <div id={`score-${id}`} className={s.score}>
                <strong>{total}</strong> / 300点
              </div>
              <div className={s.chart} aria-hidden="true">
                <span style={{ width: englishPoints / 3 + "%" }} />
                <span style={{ width: mathPoints / 3 + "%" }} />
              </div>
              <dl>
                <dt>英語</dt>
                <dd>
                  80点 × {en} = <b>{englishPoints}点</b>
                </dd>
                <dt>数学</dt>
                <dd>
                  60点 × {math} = <b>{mathPoints}点</b>
                </dd>
              </dl>
              <p id={`goal-${id}`}>
                目標の230点まで、あと<strong>{230 - total}点</strong>
              </p>
            </div>
          );
        })}
      </fieldset>
    </section>
  );
}
export default function Study() {
  return (
    <article className={s.page}>
      <Meta name={studyNote.name} description={studyNote.description} />
      <header className={s.hero}>
        <div>
          <img
            className={s.icon}
            src={studyNote.cover}
            width="64"
            height="64"
            alt=""
          />
          <small>個人開発 / iOS・Android</small>
          <h1>StudyNote2</h1>
          <h2>模試・過去問の記録と志望校別換算</h2>
          <p>
            模試や共通テストの成績を記録し、志望校ごとの配点で換算する成績管理アプリです。換算後の点数と目標点との差を確認できます。
          </p>
          <a href={studyNoteSite}>
            StudyNote2 公式サイトへ <Arrow />
          </a>
        </div>
        <img
          src="/studynote2/mulch-univ.webp"
          width="1258"
          height="2512"
          alt="志望校を登録した一覧画面"
        />
      </header>
      <WeightingExample />
      <section className={s.features}>
        <small>Features</small>
        <h2>成績の記録・換算・比較</h2>
        <ol>
          <li>
            <img
              loading="lazy"
              src="/studynote2/hero-main-screen.webp"
              width="1188"
              height="2374"
              alt="記録した成績の詳細と科目別の得点"
            />
            <h3>成績表を撮影して入力する</h3>
            <p>
              成績表を撮影すると、AIが科目名や点数の入力を補助します。模試や過去問の成績を記録できます。
            </p>
          </li>
          <li>
            <img
              loading="lazy"
              src="/studynote2/graph.webp"
              width="1162"
              height="2295"
              alt="科目ごとの得点率を比べる折れ線グラフ"
            />
            <h3>成績の推移をグラフで見る</h3>
            <p>
              模試ごとの点数をグラフで振り返り、科目別の得点率を比べられます。
            </p>
          </li>
          <li>
            <img
              loading="lazy"
              src="/studynote2/simulator.webp"
              width="1277"
              height="2374"
              alt="科目の点数を入力して換算後の合計を確認する画面"
            />
            <h3>科目別の点数を試算する</h3>
            <p>
              科目ごとの点数を入力して、配点換算後の合計点と目標点との差を確認できます。
            </p>
          </li>
        </ol>
      </section>
      <section className={s.story}>
        <div>
          <small>Development</small>
          <h2>開発の経緯</h2>
        </div>
        <div>
          <h3>受験中に困ったこと</h3>
          <p>
            受験生の頃、手間だったのは、模試や過去問の点数を記録することと、志望校ごとの傾斜配点に換算し直すことでした。市販の学習管理アプリには傾斜配点を自動で計算するものがなく、Webの計算ツールは毎回点数を入力し直す必要がありました。同じ悩みを持つ受験生が勉強に集中できるようにしたいと考えて作り始めました。
          </p>
          <h3>Swift版からFlutter版へ</h3>
          <p>
            初代StudyNoteはSwiftで作りました。あとから振り返ると、コードの無駄の多さと、画面の使いにくさが目につきました。Flutterを学び始め、インターンへの参加も決まったので、独学の集大成としてFlutterで作り直したのがStudyNote2です。iOSとAndroidの両方で使えます。
          </p>
          <h3>もう一度、ゼロから作り直した</h3>
          <p>
            最初のFlutter版は、機能を足すうちにアーキテクチャもファイルの置き場所もぐちゃぐちゃになっていました。そこで、インターンで学んだ設計の考え方を使い、約2か月かけてもう一度作り直しました。データベースも、壊れにくい設計に改めています。
          </p>
          <p>
            デザインのコンセプトを決め直して、画面の統一感も高めました。ただ、見た目も機能も大きくは変えない作り直しです。使っている人にとって動きが変わらないよう、機能を保ったままコードだけを入れ替えるのが、一番大変でした。
          </p>
          <h3>使われ方とフィードバックで直し続ける</h3>
          <p>
            作り直しと同時に、どの画面でどんな操作をされているかを分析できるようにしました。アプリの中でフィードバックも受け付けています。すると、自分では気づけなかったエラーや使いにくい場所を、たくさん教えてもらえるようになりました。それをもとに、作り直したあとも毎日のように改善しています。
          </p>
          <p>
            以前は実装できなかった通知や、出せなかった広告も、この作り直しで解決しました。いまは1日に100人以上がアプリを開いています。
          </p>
          <p>
            試験日までのカウントダウンを通知で知らせる機能もあります。ストアへの公開は自動化していて、iOSもAndroidも、コマンド一つでアップロードまで進みます。ログインしなくても試せるデモのモードもあります。
          </p>
          <h3>グラフは比べたい内容に合わせる</h3>
          <p>
            成績の見せ方では、棒・折れ線・円など、見たい内容に合うグラフを選びました。共通テストの詳細画面には、志望校ごとの得点率と、目標との差が一目で分かる専用のグラフを作っています。
          </p>
        </div>
      </section>
      <section className={s.download}>
        <h2>StudyNote2を使ってみる</h2>
        <div>
          <a href={studyNoteStores.ios}>
            App Store <Arrow />
          </a>
          <a href={studyNoteStores.android}>
            Google Play <Arrow />
          </a>
        </div>
      </section>
      <Link className={s.back} to={paths.projects}>
        ← 個人開発一覧へ
      </Link>
    </article>
  );
}
