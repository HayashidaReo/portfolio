import "./styles/global.css";
import { Shell } from "./components/Shell";
import { Links, Outlet, Scripts, ScrollRestoration } from "react-router";
import type { ReactNode } from "react";
export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="ja">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="robots" content="noindex" />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}
export default function App() {
  return (
    <Shell>
      <Outlet />
    </Shell>
  );
}
