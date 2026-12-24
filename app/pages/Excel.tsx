import { Meta } from "../components/Meta";
import { paths } from "../site/paths";
import { CaseLinks } from "./CaseLinks";
import s from "./Case.module.css";
import a from "./Amerci.module.css";
export default function Excel() {
  return (
    <article className={s.page}>
      <Meta
        name="Excel業務の自動化"
        description="Amerciの既存システムを改善。発注書の作成、QRラベル発行、EC在庫の更新をExcel、VBA、Pythonで効率化しました。"
      />
      <header className={a.excel}>
        <small>Amerci / 01</small>
        <h1>Excel業務の自動化</h1>
        <p className={s.lead}>
          Wordで発注書を作り、金額を計算し、PDFにしてメールに添付する。店で毎回やっていたこの作業を、レジの商品一覧から商品を選んで数量を入力するだけで済むようにしました。
        </p>
      </header>
      <section className={a.sheet}>
        <h2>発注から納品待ちまで</h2>
        <ol>
          <li>
            <small>01 入力</small>商品を選び、数量を入力
          </li>
          <li>
            <small>02 書類作成</small>発注書をPDFに変換
          </li>
          <li>
            <small>03 送信</small>取引先へメールで送付
          </li>
          <li>
            <small>04 記録</small>納品待ちリストに登録
          </li>
        </ol>
        <p>
          発注書はExcel関数とVBAで作成し、Outlookから送信します。その後、注文した商品を自動で納品待ちリストに加えます。商品が届いたときに、何をいくつ頼んだかをそのまま照合できるからです。
        </p>
      </section>
      <section className={s.split}>
        <div>
          <small>Label printing</small>
          <h2>冷蔵品の納品とQRラベルの印刷</h2>
        </div>
        <dl className={a.change}>
          <dt>改善前</dt>
          <dd>
            納品した商品のデータをCSVに書き出し、ラベル印刷ソフトに読み込んでから、印刷のたびにいくつも設定項目を選んでいました。冷蔵品が届いたときにもこの作業が必要でした。
          </dd>
          <dt>改善後</dt>
          <dd>
            PythonのPyAutoGUIを使い、スタッフが毎回行っていた印刷ソフトの画面操作を自動化しました。CSVを作成した後は、取り込みから設定、発行まで自動で進みます。
          </dd>
        </dl>
      </section>
      <section className={s.split}>
        <div>
          <small>Inventory</small>
          <h2>在庫連携を二度作った理由</h2>
        </div>
        <div>
          <p>
            店に商品が残っていても、賞味期限が近ければネットでは販売を止めます。店頭の在庫数をそのままネットショップのBASEに載せるわけにはいきません。手で数えていた頃は、在庫に余裕がある商品に絞って出品していました。
          </p>
          <p>
            最初は、商品IDと賞味期限から販売できる数をVBAで計算し、BASEに取り込めるCSVを作りました。出品できる商品は増えましたが、取り込みは手作業で、更新は一日一回が限度でした。たとえば更新直後に店で最後の一つが売れると、次の更新までネット上には在庫が残ってしまいます。
          </p>
          <p>
            そこで、Excelからのデータ抽出はVBAに残し、在庫数や割引の計算をPythonに移しました。計算結果をBASEのAPIに直接送るようにしたので、人がファイルを取り込むのを待たずに在庫を更新できるようになりました。
          </p>
        </div>
      </section>
      <section className={s.split}>
        <div>
          <small>Expiration dates</small>
          <h2>値引きの確認とレジでの処理</h2>
        </div>
        <div>
          <p>
            店頭では、スタッフが在庫表を賞味期限で絞り込んで、値引きする商品を探していました。商品にシールを貼っても、レジでは割引額を手で入力する必要がありました。
          </p>
          <p>
            商品ごとに値引きを始める時期を設定できるようにして、その日から対象になる商品を毎日一覧にしました。会計時にも同じ設定を使って、自動で値引きするようにしました。
          </p>
        </div>
      </section>
      <CaseLinks
        parent
        next={{ to: paths.flutter, name: "Flutterでの再構築" }}
      />
    </article>
  );
}
