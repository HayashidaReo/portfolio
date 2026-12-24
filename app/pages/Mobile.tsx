import { Meta } from "../components/Meta";
import { CaseLinks } from "./CaseLinks";
import s from "./Case.module.css";
import a from "./Amerci.module.css";
export default function Mobile() {
  return (
    <article className={s.page}>
      <Meta
        name="Amerci公式アプリ"
        description="店舗のお客様に向けたiOS・Androidアプリ。オーナーと要件を整理し、FlutterとFirebaseを使って開発しました。"
      />
      <header className={a.mobile}>
        <div>
          <small>Amerci / 03</small>
          <h1>Amerci公式アプリ</h1>
          <p className={s.lead}>
            お店からのお知らせを読んだり、買い物で貯めたポイントを確認したり。来店の前後にも使える、お客様向けのアプリを開発しました。
          </p>
        </div>
        <svg viewBox="0 0 340 340" aria-hidden="true" fill="none">
          <circle cx="170" cy="170" r="160" fill="#ecba86" />
          <g transform="rotate(13 170 170)">
            <rect
              x="94"
              y="26"
              width="152"
              height="288"
              rx="32"
              fill="#593123"
            />
            <rect
              x="100"
              y="32"
              width="140"
              height="276"
              rx="27"
              fill="#fff7df"
            />
            <rect x="144" y="39" width="52" height="11" rx="6" fill="#593123" />
            <path d="M132 145H208L217 224H123Z" fill="#bb4f30" />
            <path
              d="M151 162V138a19 19 0 0 1 38 0v24"
              stroke="#593123"
              strokeWidth="6"
              strokeLinecap="round"
            />
          </g>
          <circle cx="260" cy="94" r="35" fill="#ae432a" />
          <path
            d="M260 72Q260 94 238 94Q260 94 260 116Q260 94 282 94Q260 94 260 72"
            fill="#fff7df"
          />
        </svg>
      </header>
      <section className={s.split}>
        <div>
          <small>Product development</small>
          <h2>オーナーと一緒に考える</h2>
        </div>
        <p>
          お客様にどんな情報を届けたいか、店舗側ではどう更新するか。オーナーと直接相談して要件を整理し、企画から設計、開発、運用まで担当しました。iOSとAndroid向けに、FlutterとFirebaseを使いました。
        </p>
      </section>
      <section className={s.split}>
        <div>
          <small>Shopping experience</small>
          <h2>来店前から、買い物のあとまで</h2>
        </div>
        <div>
          <p>
            お知らせや訳あり商品の情報、食材を使ったレシピを届ける機能に取り組みました。
          </p>
          <p>
            ポイントの仕組みでは、お客様が使うアプリと、店舗で使っていたVBAのレジを連携させました。
          </p>
        </div>
      </section>
      <CaseLinks parent />
    </article>
  );
}
