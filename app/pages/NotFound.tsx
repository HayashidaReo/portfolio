import { Link } from "react-router";
import { paths } from "../site/paths";
import s from "./NotFound.module.css";

export default function NotFound() {
  return (
    <div className={s.page}>
      <title>404 | 林田 怜大</title>
      <span>404</span>
      <h1>ページが見つかりません</h1>
      <p>URLをご確認いただくか、ホームからお探しください。</p>
      <Link to={paths.home}>← ホームへ戻る</Link>
    </div>
  );
}
