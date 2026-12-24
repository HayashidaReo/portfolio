import { Meta } from "../components/Meta";
import { paths } from "../site/paths";
import { CaseLinks } from "./CaseLinks";
import s from "./Case.module.css";
import a from "./Amerci.module.css";
export default function Flutter() {
  return (
    <article className={s.page}>
      <Meta
        name="Flutterでの再構築"
        description="AmerciでのExcel改善を通して理解した発注・納品・在庫管理のつながりを、Flutterによる業務システムの設計に生かしました。"
      />
      <header className={a.flutter}>
        <small>Amerci / 02</small>
        <h1>Flutterでの再構築</h1>
        <p className={s.lead}>
          Excelで個々の作業を改善したあと、店舗スタッフが使う業務システムをFlutterで再構築しました。
        </p>
        <figure>
          <figcaption>設計の出発点になった店舗業務</figcaption>
          <ol>
            <li>
              発注<span>何を、いくつ頼んだか</span>
            </li>
            <li>
              納品<span>実際にいくつ届いたか</span>
            </li>
            <li>
              在庫管理<span>いくつ販売できるか</span>
            </li>
          </ol>
        </figure>
      </header>
      <section className={s.split}>
        <div>
          <small>Design</small>
          <h2>次の作業で必要な情報を考える</h2>
        </div>
        <div>
          <p>
            商品が届いたら、まず発注した内容と照らし合わせます。確認した数量は、次に在庫を把握するための情報になります。
          </p>
          <p>
            Excelの改善に関わっていたからこそ、作業ごとに必要な情報と、それを次に誰が使うのかを具体的にイメージできました。このつながりを、新しいシステムの設計に生かしました。
          </p>
        </div>
      </section>
      <CaseLinks parent next={{ to: paths.mobile, name: "Amerci公式アプリ" }} />
    </article>
  );
}
