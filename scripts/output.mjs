import { URL } from "node:url";
import { copyFileSync, rmSync, writeFileSync } from "node:fs";
import { env } from "node:process";
import { paths } from "../app/site/paths.ts";

const root = "build/client";
copyFileSync(root + "/404/index.html", root + "/404.html");
rmSync(root + "/__spa-fallback.html", { force: true });
const origin = env.VITE_SITE_URL;
if (origin) {
  const url = new URL(origin);
  if (url.protocol !== "https:" || origin !== url.origin)
    throw new Error(
      "VITE_SITE_URL must be an HTTPS origin without a trailing slash",
    );
  const urls = Object.values(paths).map(
    (path) => "<url><loc>" + origin + path + "</loc></url>",
  );
  writeFileSync(
    root + "/sitemap.xml",
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      urls.join("") +
      "</urlset>",
  );
}
writeFileSync(root + "/robots.txt", "User-agent: *\nDisallow: /\n");
