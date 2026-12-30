import { Meta } from "../components/Meta";
import { CaseLinks } from "./CaseLinks";
import s from "./Case.module.css";
import n from "./Nikken.module.css";

export default function Nikken() {
  return (
    <article className={s.page}>
      <Meta
        name="NIKKEN NEXT"
        description="日本拳法大会の運営を支えるシステム。NIKKEN NEXTと方針を相談し、林田怜大が得点板を含むシステム開発全般を担当しました。"
      />
      <header className={n.hero}>
        <div>
          <small>日本拳法大会運営支援システム</small>
          <h1>NIKKEN NEXT</h1>
          <p>
            日本拳法の試合で使う得点板から、
            <br />
            大会全体の進行を支えるシステムへ。
          </p>
        </div>
      </header>
      <section className={n.demo}>
        <small>Scoreboard demo</small>
        <h2>運営席の手元と、観客席から見える得点板</h2>
        <figure>
          <video
            controls
            playsInline
            preload="metadata"
            aria-label="得点操作と観客用の表示が連動するデモ（無音）"
          >
            <source
              media="(max-width: 760px)"
              src="/nikken/narrow.webm"
              type="video/webm"
            />
            <source
              media="(max-width: 760px)"
              src="/nikken/narrow.mp4"
              type="video/mp4"
            />
            <source src="/nikken/wide.webm" type="video/webm" />
            <source src="/nikken/wide.mp4" type="video/mp4" />
          </video>
          <figcaption>操作デモの選手名・団体名は架空です。</figcaption>
        </figure>
      </section>
      <section className={n.flow}>
        <small>On the court</small>
        <h2>3回の大会で見えてきたこと</h2>
        <div>
          <section>
            <h3>試合は再開したのに、時計が止まっていた</h3>
            <p>
              得点を入力したあと、タイマーが止まったまま試合が進んでしまうことがありました。数字の変化を追わなくても気づけるように、タイマーの動作中は操作画面の時計の枠を毎秒緑色に点滅させています。
            </p>
          </section>
          <section>
            <h3>入力を間違えたとき、何点まで戻せばいいか</h3>
            <p>
              得点ボタンを押し間違えて、正しい点数が分からなくなったこともありました。今は、試合の残り時間と一緒に、赤と白のどちらを何点から何点に変えたかが履歴に残ります。反則や時計の停止・再開も、順を追って見返せます。
            </p>
          </section>
        </div>
      </section>
      <section className={s.split}>
        <div>
          <small>Starting point</small>
          <h2>始まりは、一試合分の得点板</h2>
        </div>
        <div>
          <p>
            紙での進行管理に手がかかる。今使っている得点板も操作しづらい。大会を運営するNIKKEN
            NEXTと相談し、まずは得点板をブラウザで作りました。
          </p>
          <p>
            赤と白の選手名を入れれば、その場で試合を始められます。大会の準備が整う前でも、得点板だけで使えるようにしたかったからです。
          </p>
          <p>
            そこから、参加選手の一括登録やトーナメント表、複数のコートを見渡せる試合一覧へと、作る範囲が広がりました。
          </p>
        </div>
      </section>

      <figure className={n.media}>
        <video
          controls
          playsInline
          preload="none"
          poster="/photos/courts.webp"
          aria-label="大会の得点一覧と会場の様子（無音）"
          width="960"
          height="540"
        >
          <source src="/photos/courts.webm" type="video/webm" />
          <source src="/photos/courts.mp4" type="video/mp4" />
        </video>
      </figure>
      <section className={n.flow}>
        <small>Offline first</small>
        <h2>体育館の電波が途切れても、試合は続く</h2>
        <div>
          <section>
            <h3>コートの得点板はそのまま動く</h3>
            <p>
              運営の方に聞くと、体育館によってはネットが不安定でした。そこで、運営席のパソコン内で操作画面と得点板をつなぎました。得点や残り時間はBroadcastChannelで直接やり取りするので、ネットが切れても更新できます。
            </p>
          </section>
          <section>
            <h3>スマホへの配信は、通信が戻ったら再開</h3>
            <p>
              一方、スマホで見る試合一覧には通信が必要です。ライブ公開中に接続が切れたら、手元に最新の得点を残し、通信が戻ったときに自動で送ります。
            </p>
          </section>
        </div>
      </section>
      <section className={s.split}>
        <div>
          <small>Scoreboard</small>
          <h2>モニターをつなぎ直したら、得点板も元の場所へ</h2>
        </div>
        <div>
          <p>
            外部モニターとの接続が一度切れると、ウィンドウの位置や表示倍率がリセットされることがありました。運営席で設定をやり直している間、観客に見えていたのはパソコンの壁紙です。
          </p>
          <p>
            そこで、大会用のデスクトップアプリをElectronで作り、画面の配置を自動化しました。モニターをつなぎ直すと、アプリが接続を検出し、操作画面は手元のパソコンに、得点板は外部モニターに全画面で表示します。
          </p>
        </div>
      </section>
      <figure className={n.media}>
        <video
          controls
          playsInline
          preload="none"
          poster="/photos/timer.webp"
          aria-label="日本拳法の試合と運営席の得点板（無音）"
          width="960"
          height="540"
        >
          <source src="/photos/timer.webm" type="video/webm" />
          <source src="/photos/timer.mp4" type="video/mp4" />
        </video>
      </figure>
      <div className={n.displays}>
        <figure className={n.media}>
          <img
            src="/photos/next.webp"
            alt="運営席のモニターに「次の試合 F-11」と表示された様子"
            width="512"
            height="264"
            loading="lazy"
          />
        </figure>
        <figure className={n.media}>
          <img
            src="/photos/score.webp"
            alt="運営席の隣で、得点が1対0、残り時間が14秒と表示されたモニター"
            width="1152"
            height="560"
            loading="lazy"
          />
        </figure>
      </div>
      <section className={n.demo}>
        <small>Tournament demo</small>
        <h2>ほかのコートは、今何試合目？</h2>
        <p>
          出番を待つ選手がコートまで足を運ばなくても、今どの試合が進んでいるか、手元のスマホで分かります。
        </p>
        <div className={n.devices}>
          <figure>
            <img
              src="/nikken/live.webp"
              width="1920"
              height="1095"
              loading="lazy"
              alt="AからDまでの4コートの試合番号と得点が並ぶパソコン画面"
            />
          </figure>
          <figure>
            <img
              src="/nikken/mobile.webp"
              width="585"
              height="1266"
              loading="lazy"
              alt="同じ4試合を2列で表示したスマホ画面"
            />
          </figure>
        </div>
        <p className={n.note}>掲載画面には架空の大会データを使っています。</p>
        <details>
          <summary>16人のトーナメント表を見る</summary>
          <div
            className={n.bracket}
            tabIndex={0}
            role="region"
            aria-label="個人戦トーナメント表（横にスクロールできます）"
          >
            <img
              src="/nikken/draw.webp"
              width="1920"
              height="1368"
              loading="lazy"
              alt="16人の対戦の組み合わせと決勝までの勝ち上がりを示すトーナメント表"
            />
          </div>
        </details>
        <details>
          <summary>大会一覧と選手登録の画面を見る</summary>
          <div className={n.admin}>
            <figure>
              <a
                href="/nikken/events.webp"
                aria-label="大会設定の画像を拡大表示"
              >
                <img
                  loading="lazy"
                  src="/nikken/events.webp"
                  width="1848"
                  height="2348"
                  alt="開催日と会場を表示し、並び順を選べる大会一覧"
                />
              </a>
              <figcaption>大会ごとの試合時間とコートの設定</figcaption>
            </figure>
            <figure>
              <a
                href="/nikken/roster.webp"
                aria-label="選手登録の画像を拡大表示"
              >
                <img
                  loading="lazy"
                  src="/nikken/roster.webp"
                  width="1488"
                  height="1446"
                  alt="チーム情報と選手ごとの氏名、都道府県、表示名の編集欄"
                />
              </a>
              <figcaption>チームごとの選手登録</figcaption>
            </figure>
          </div>
        </details>
      </section>
      <section className={n.roles}>
        <small>Collaboration</small>
        <h2>NIKKEN NEXTと一緒に</h2>
        <p>
          どんな機能が必要かは、大会当日の流れをよく知るNIKKEN
          NEXTと相談して決めました。設計から実装までは私が一人で担当し、大会での運用はNIKKEN
          NEXTが担っています。
        </p>
        <figure className={n.media}>
          <img
            src="/photos/entrance.webp"
            alt="日本拳法総合選手権大会の横断幕が掲げられた会場の入口"
            width="1200"
            height="560"
            loading="lazy"
          />
        </figure>
      </section>
      <CaseLinks />
    </article>
  );
}
