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
          発注する商品と数量が決まれば、発注書にも、納品待ちリストにも同じ情報が必要です。一度の入力を次の作業にも使えるよう、既存のExcelに手を加えました。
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
          Excel関数とVBAを使って発注書を作り、Outlookと連携して送信するところまで、ひと続きの処理にまとめました。
        </p>
      </section>
      <section className={s.split}>
        <div>
          <small>Label printing</small>
          <h2>ラベル発行の手順を減らす</h2>
        </div>
        <dl className={a.change}>
          <dt>改善前</dt>
          <dd>
            CSVを書き出してから、ラベル印刷ソフトに手作業で取り込み、印刷設定を行う。
          </dd>
          <dt>改善後</dt>
          <dd>
            PythonとPyAutoGUIで、CSVの取り込みと設定操作を自動化。QRラベルを発行するたびに繰り返していた操作を減らしました。
          </dd>
        </dl>
      </section>
      <section className={s.split}>
        <div>
          <small>Inventory</small>
          <h2>店頭とネットの在庫をつなぐ</h2>
        </div>
        <p>
          ECサイトのBASEに在庫を反映する方法も見直しました。最初はVBAでCSVを出力し、その後はPythonからBASEのAPIを使う方式へ。商品ごとの賞味期限を考慮して、販売できる在庫を計算しました。
        </p>
      </section>
      <CaseLinks
        parent
        next={{ to: paths.flutter, name: "Flutterでの再構築" }}
      />
    </article>
  );
}
