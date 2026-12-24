import { Link } from "react-router";
import { Meta } from "../components/Meta";
import s from "./Story.module.css";
export default function Flutter() {
  return (
    <article className={s.page}>
      <Meta
        name="Flutterでの再構築"
        description="既存の業務システムを改善する中で得た知識を、Flutterでの設計に生かしました。"
      />
      <small>Professional</small>
      <h1>Flutterでの再構築</h1>
      <p>
        既存の業務システムを改善する中で得た知識を、Flutterでの設計に生かしました。
      </p>
      <section>
        <h2>業務の流れを引き継ぐ</h2>
        <p>
          発注と納品、在庫の管理は、店舗の中でつながっています。Excelの改善で把握した作業のつながりを手がかりに、システムを組み直しました。
        </p>
      </section>
      <Link to="/professional/amerci/mobile-app">公式アプリへ →</Link>
      <Link to="/professional/amerci">Amerciの全体像へ</Link>
      <Link to="/professional">← 実務一覧へ</Link>
    </article>
  );
}
