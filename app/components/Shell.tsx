import { Link, NavLink, useLocation, useNavigationType } from "react-router";
import { useEffect, useRef, type ReactNode } from "react";
import { paths } from "../site/paths";
import s from "./Shell.module.css";
const links = [
  [paths.professional, "実務"],
  [paths.projects, "個人開発"],
  [paths.activities, "教育活動"],
  [paths.about, "About"],
  [paths.contact, "Contact"],
] as const;
function Navigation() {
  return (
    <nav aria-label="メイン">
      {links.map(([to, label]) => (
        <NavLink key={to} to={to}>
          {label}
          {label === "Contact" && <span aria-hidden>↗</span>}
        </NavLink>
      ))}
    </nav>
  );
}
export function Shell({ children }: { children: ReactNode }) {
  const location = useLocation();
  const action = useNavigationType();
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    if (menu.current) menu.current.open = false;
    if (action !== "POP" && !location.hash)
      document.querySelector("main")?.focus({ preventScroll: true });
  }, [location, action]);
  return (
    <>
      <a className={s.skip} href="#main">
        本文へ移動
      </a>
      <header className={s.header}>
        <div className={s.bar}>
          <Link className={s.logo} to="/" aria-label="林田怜大 ホーム">
            REO.
          </Link>
          <Navigation />
          <details
            ref={menu}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                e.currentTarget.open = false;
                e.currentTarget.querySelector("summary")?.focus();
              }
            }}
          >
            <summary>MENU</summary>
            <Navigation />
          </details>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <footer className={s.footer}>
        <Link to="/">© Reo Hayashida</Link>
        <Link to="/contact">Contact ↗</Link>
      </footer>
    </>
  );
}
