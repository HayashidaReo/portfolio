import { Link, NavLink, useLocation, useNavigationType } from "react-router";
import { useEffect, useRef, type ReactNode } from "react";
import { paths } from "../site/paths";
import s from "./Shell.module.css";
import { Arrow } from "./Arrow";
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
          {label === "Contact" && <Arrow />}
        </NavLink>
      ))}
    </nav>
  );
}
const crumbLabels: Partial<Record<string, string>> = {
  [paths.professional]: "実務",
  [paths.amerci]: "Amerci",
  [paths.projects]: "個人開発",
  [paths.activities]: "教育活動",
};
const knownPaths = new Set<string>(Object.values(paths));
/** 2階層以上の詳細ページで、上位ページへのリンクを返す。 */
function Breadcrumbs({ pathname }: { pathname: string }) {
  const path = pathname.replace(/\/+$/, "");
  if (!knownPaths.has(path)) return null;
  const parts = path.split("/").filter(Boolean);
  if (parts.length < 2) return null;
  const ancestors = parts
    .slice(0, -1)
    .map((_, i) => "/" + parts.slice(0, i + 1).join("/"))
    .filter((to) => crumbLabels[to]);
  return (
    <nav className={s.crumbs} aria-label="パンくずリスト">
      <ol>
        <li>
          <Link to={paths.home}>ホーム</Link>
        </li>
        {ancestors.map((to) => (
          <li key={to}>
            <Link to={to}>{crumbLabels[to]}</Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}
export function Shell({ children }: { children: ReactNode }) {
  const location = useLocation();
  const action = useNavigationType();
  const menu = useRef<HTMLDetailsElement>(null);
  const lastLink = useRef(new Map<string, string>());
  useEffect(() => {
    const panel = menu.current;
    if (!panel) return;
    function dismiss(event: Event) {
      if (
        panel?.open &&
        event.target instanceof Node &&
        !panel.contains(event.target)
      )
        panel.open = false;
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, []);
  useEffect(() => {
    if (menu.current) menu.current.open = false;
    if (action === "POP") {
      const href = lastLink.current.get(location.key);
      if (href) {
        const source = Array.from(
          document.querySelectorAll<HTMLAnchorElement>("main a"),
        ).find((a) => a.href === href);
        source?.focus({ preventScroll: true });
      }
    } else if (!location.hash)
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
      <main
        id="main"
        tabIndex={-1}
        onClickCapture={(event) => {
          if (!(event.target instanceof Element)) return;
          const link = event.target.closest("a");
          if (
            link instanceof HTMLAnchorElement &&
            link.origin === window.location.origin
          ) {
            lastLink.current.set(location.key, link.href);
          }
        }}
      >
        <Breadcrumbs pathname={location.pathname} />
        {children}
      </main>
      <footer className={s.footer}>
        <Link to="/">© Reo Hayashida</Link>
        <nav aria-label="フッター">
          {links.map(([to, label]) => (
            <Link key={to} to={to} aria-label={label + "へ"}>
              {label}
            </Link>
          ))}
        </nav>
        <a href="#main" aria-label="ページの先頭へ">
          <Arrow direction="up" />
        </a>
      </footer>
    </>
  );
}
