import { studyNoteSite } from "../site/links";
import { Link } from "react-router";
import { Meta } from "../components/Meta";
import s from "./Story.module.css";
export default function Study() {
  return (
    <article className={s.page}>
      <Meta
        name="StudyNote2"
        description="テストが終わったあと、これまでの成績と見比べたい。高校生の自分が欲しかった成績管理アプリの第2作です。"
      />
      <small>Projects</small>
      <h1>StudyNote2</h1>
      <p>
        テストが終わったあと、これまでの成績と見比べたい。高校生の自分が欲しかった成績管理アプリの第2作です。
      </p>
      <section>
        <h2>志望校ごとの目標を知る</h2>
        <p>
          模試や共通テストの点数を志望校の配点に合わせて換算し、目標まであと何点かを確かめられます。
        </p>
        <a href={studyNoteSite}>StudyNote2 公式サイトへ ↗</a>
      </section>
      <section>
        <h2>記録して、振り返る</h2>
        <p>
          テストの点数を記録して、グラフで変化を追う。ひとつの結果だけでは気づきにくい、学習の積み重ねを見返せるようにしました。
        </p>
      </section>
      <section>
        <h2>SwiftからFlutterへ</h2>
        <p>
          大学入学前にSwiftで制作したStudyNoteをもとに、画面と操作の流れを見直しました。後継版ではFlutterで複数のプラットフォームに対応し、広告やアプリ内課金も実装しました。
        </p>
      </section>
      <Link to="/projects">← 個人開発一覧へ</Link>
    </article>
  );
}
