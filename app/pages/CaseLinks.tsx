import { Link } from "react-router";
import { paths } from "../site/paths";
import { Arrow } from "../components/Arrow";
import s from "./Case.module.css";

export function CaseLinks({
  parent = false,
  next,
}: {
  parent?: boolean;
  next?: { to: string; name: string };
}) {
  return (
    <nav className={s.links} aria-label="関連ページ">
      <Link to={paths.professional}>← 実務一覧へ</Link>
      {parent && <Link to={paths.amerci}>Amerciの全体像へ</Link>}
      {next && (
        <Link className={s.next} to={next.to}>
          {next.name} <Arrow direction="right" />
        </Link>
      )}
    </nav>
  );
}
