import { Link } from "react-router";
import { Meta } from "../components/Meta";
import s from "./Story.module.css";
export default function Excel() {
  return (
    <article className={s.page}>
      <Meta
        name="Excel業務の自動化"
        description="Amerciの店舗で、発注から在庫管理に至る繰り返しの作業を自動化しました。"
      />
      <small>Professional</small>
      <h1>Excel業務の自動化</h1>
      <p>
        Amerciの店舗で、発注から在庫管理に至る繰り返しの作業を自動化しました。
      </p>
      <section>
        <h2>手作業を減らす</h2>
        <dl>
          <dt>対象</dt>
          <dd>発注・納品・在庫・EC業務</dd>
          <dt>技術</dt>
          <dd>Excel / VBA / Python</dd>
        </dl>
        <p>
          既存のExcelシステムに手を加え、QRコードの発行や賞味期限の管理、BASEとの連携に取り組みました。
        </p>
      </section>
      <Link to="/professional/amerci/flutter-system">次の開発へ →</Link>
      <Link to="/professional/amerci">Amerciの全体像へ</Link>
      <Link to="/professional">← 実務一覧へ</Link>
    </article>
  );
}
