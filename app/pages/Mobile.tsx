import { Meta } from "../components/Meta";
import { CaseLinks } from "./CaseLinks";
import s from "./Case.module.css";
import a from "./Amerci.module.css";
export default function Mobile() {
  return (
    <article className={s.page}>
      <Meta
        name="Amerci公式アプリ"
        description="お客様の再来店を増やすため、ポイントとプッシュ通知のアプリをオーナーに提案し、FlutterとFirebaseで開発。通信が不安定な店のレジと連携させるための工夫を紹介します。"
      />
      <header className={a.mobile}>
        <div>
          <small>Amerci / 03</small>
          <h1>Amerci公式アプリ</h1>
          <p className={s.lead}>
            自分がレジで接しているお客様に使ってもらえるアプリを作りたいと思い、オーナーに提案しました。iOS・Android向けのアプリと、お店で使う管理画面を開発し、リリース後の運用まで担当しました。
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
          <h2>お客様にまた来てもらうために</h2>
        </div>
        <div>
          <p>
            オーナーと相談したのは、一度来店したお客様にどうすればまた来てもらえるかです。私からは、100円の買い物につき3円分のポイントが貯まる仕組みと、新商品やイベントの情報をプッシュ通知で届ける機能を提案しました。ポイントの還元率を高くしたのは、レジで「アプリを入れてみよう」と思ってもらうきっかけにもなるからです。
          </p>
          <p>
            機能を決めるときには、いくつかの案とそれぞれの利点や困る点を説明し、オーナーに選んでもらいました。iOSとAndroidの両方で使えることが条件だったので、React
            Nativeと比べたうえでFlutterを選びました。バックエンドのFirebaseと同じGoogleのツールで揃えられること、JavaScriptを書いたことがなく、Swiftに近い書き味のDartのほうが学びやすかったことが理由です。
          </p>
          <p>
            アプリを知ってもらうための店内ポスターも自分で作り、SNSでの告知も担当しました。
          </p>
        </div>
      </section>
      <section className={s.split}>
        <div>
          <small>Excel era</small>
          <h2>当時のレジと連携する</h2>
        </div>
        <div>
          <p>
            アプリを公開した当時、店のレジはExcelとVBAのシステムでした。ポイントはこのレジで付与します。ただ、店の通信は安定しているとは限らず、会計のたびにサーバーへ問い合わせると、レジの前でお客様を待たせることになります。
          </p>
          <p>
            そこで、アプリのQRコードにユーザーIDと現在のポイントを入れ、レジで読み取るだけで済む方式にしました。通信は最小限で済みますが、QRの中身をすり替えればポイントを書き換えられてしまいます。対策として、QRの画面に秒単位で動く現在時刻を表示し、スタッフが本物の画面かどうかをその場で見分ける運用にしました。通信が失敗した場合に備えて、管理画面から手動でポイントを付与する機能も用意しました。
          </p>
          <p>
            当時のレジはVBAで動いていて、JSONを読み込む機能が足りませんでした。Firebaseから返ってきた結果を文字列として受け取り、正規表現で必要な値だけを取り出して連携しました。
          </p>
        </div>
      </section>
      <section className={s.split}>
        <div>
          <small>Admin</small>
          <h2>お店の人が自分で更新できる</h2>
        </div>
        <div>
          <p>
            お知らせやレシピ、プッシュ通知、店舗情報などは、スタッフが管理画面から自分で更新します。過去の通知を使い回して送ったり、お知らせを検索したりでき、会員のポイント履歴や日々の報告も、管理画面から確認できます。
          </p>
          <p>
            レジをFlutterで作り直したあとも、会員のQRコードを読み取る点は変わりません。変わったのは、会計でついたポイントの反映です。会計のたびに、レジからサーバーを通じて会員アプリへ自動で送られるようになりました。送信に失敗しても、同じ会計に二重でポイントがつかないよう、会計ごとの番号で重複を防いでいます。
          </p>
        </div>
      </section>
      <section className={s.split}>
        <div>
          <small>Support</small>
          <h2>レジで新規登録が終わらない</h2>
        </div>
        <div>
          <p>
            リリース後、レジでアプリに登録しようとしたお客様の画面で、読み込みが終わらないことがありました。毎回起きるわけではなく、私の手元でもなかなか再現できませんでした。
          </p>
          <p>
            そこで、レジに立つスタッフに協力をお願いし、問題が起きたときの端末と状況を記録してもらいました。記録を突き合わせると、通信が遅いときに初回のデータ取得に失敗していることが分かりました。
          </p>
          <p>
            初回の処理を軽くし、読み込みに時間がかかる場合には画面に案内を出すようにしました。
          </p>
        </div>
      </section>
      <section className={s.split}>
        <div>
          <small>Shopping</small>
          <h2>お店のスタッフが考えたレシピ</h2>
        </div>
        <div>
          <p>
            食品を扱うお店なので、スタッフが考えたレシピをアプリで紹介しています。使ってみたい食材があれば、材料の一覧からその商品の販売ページを直接開けるようにしました。
          </p>
          <p>
            賞味期限が近づいた商品は、会員限定の「訳あり商品」として紹介しています。
          </p>
        </div>
      </section>
      <CaseLinks parent />
    </article>
  );
}
