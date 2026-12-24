import { Link } from "react-router";
import { Meta } from "../components/Meta";
import s from "./Story.module.css";
export default function Amerci() {
  return (
    <article className={s.page}>
      <Meta
        name="Amerci"
        description="店舗の仕事を知るところから始めて、Excelの改善、業務システムの再構築、公式アプリの開発へと関わりを広げました。"
      />
      <small>Professional</small>
      <h1>Amerci</h1>
      <p>
        店舗の仕事を知るところから始めて、Excelの改善、業務システムの再構築、公式アプリの開発へと関わりを広げました。
      </p>
      <section>
        <h2>ひとつの店舗、3つの開発</h2>
        <ol>
          <li>
            <Link to="/professional/amerci/excel-system">
              Excel業務の自動化
            </Link>
          </li>
          <li>
            <Link to="/professional/amerci/flutter-system">
              Flutterでの再構築
            </Link>
          </li>
          <li>
            <Link to="/professional/amerci/mobile-app">Amerci公式アプリ</Link>
          </li>
        </ol>
      </section>
      <Link to="/professional">← 実務一覧へ</Link>
    </article>
  );
}
