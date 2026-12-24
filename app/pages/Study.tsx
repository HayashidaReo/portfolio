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
          同じ点数でも、
          <br />
          配点で結果が変わる。
        </h2>
        <p>
          英語が80点、数学が60点。どちらも100点満点とします。英語と数学のどちらを重く見るかで、同じ模試の結果がどう変わるか、志望校を切り替えてみてください。
        </p>
        <p>
          StudyNote2では、志望校ごとに配点を登録しておけば、毎回計算し直さずに結果を比べられます。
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
          <h2>次はどの科目を伸ばそう？</h2>
          <p>
            模試や共通テストの結果を、志望校ごとの配点で比較。目標点までの差を見ながら、次の勉強の計画を立てられる成績管理アプリです。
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
        <h2>模試が返ってきたら。</h2>
        <ol>
          <li>
            <img
              loading="lazy"
              src="/studynote2/hero-main-screen.webp"
              width="1188"
              height="2374"
              alt="記録した成績の詳細と科目別の得点"
            />
            <h3>成績表から記録する</h3>
            <p>
              成績表を撮影すると、AIが科目名や点数の入力を手伝います。模試や過去問の結果をまとめて残せます。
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
            <h3>伸びた科目を見つける</h3>
            <p>
              科目ごとに過去の点数をグラフで振り返れます。合計点が同じでも、前回からどこが伸びたかが分かります。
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
            <h3>得点の目安を立てる</h3>
            <p>
              苦手な科目であと何点取れたら、目標に届くのか。科目別の点数を変えてシミュレーションできます。
            </p>
          </li>
        </ol>
      </section>
      <section className={s.story}>
        <div>
          <small>Development</small>
          <h2>
            受験生の頃に、
            <br />
            欲しかったもの。
          </h2>
        </div>
        <div>
          <h3>最初のStudyNote</h3>
          <p>
            高校生の頃、模試や過去問を解くたびに、志望校ごとの配点で点数を計算し直していました。自分の成績を記録すれば、換算まで一度に済む道具が欲しい。そこで大学入学までの間にSwiftを独学し、初めてのアプリ「StudyNote」をつくりました。
          </p>
          <h3>Flutterでつくり直す</h3>
          <p>
            初代を使って気になったのは、操作の流れと、成績の見せ方です。後継版では画面の設計から実装までを見直し、FlutterでiOSとAndroidの両方に対応しました。
          </p>
          <h3>比べたいものに合わせて、図を選ぶ</h3>
          <p>
            模試ごとの変化は折れ線で、志望校ごとの得点率は並べて比較できるグラフで。同じ点数でも、知りたいことによって表示を変えました。複数端末での記録の共有にはFirestoreを使いました。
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
