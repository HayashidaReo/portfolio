import console from "node:console";
import assert from "node:assert/strict";
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { env } from "node:process";
import { paths } from "../app/site/paths.ts";
const root = "build/client";
const read = (path) => readFileSync(root + path, "utf8");
const routes = Object.values(paths);
const titles = new Set(),
  descriptions = new Set();
const origin = env.VITE_SITE_URL;
for (const path of routes) {
  const html = read(path + "/index.html");
  const headings = [...html.matchAll(/<h([1-6])[ >]/g)].map((match) =>
    Number(match[1]),
  );
  assert.equal(headings.filter((n) => n === 1).length, 1, path);
  let previous = 0;
  for (const level of headings) {
    assert(
      level <= previous + 1,
      path + " heading h" + previous + " -> h" + level,
    );
    previous = level;
  }
  for (const [tag] of html.matchAll(/<img [^>]*>/g)) {
    assert.match(tag, / alt="[^"]*"/, path + " " + tag);
    const src = tag.match(/ src="([^"]+)"/)?.[1];
    assert(src?.startsWith("/") && existsSync(root + src), path + " -> " + src);
  }
  assert.match(html, /<html lang="ja"/);
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  const desc = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  assert(title && desc, path);
  titles.add(title);
  descriptions.add(desc);
  assert(html.includes('property="og:title" content="' + title + '"'));
  assert(html.includes('property="og:description" content="' + desc + '"'));
  if (origin) {
    assert(html.includes('rel="canonical" href="' + origin + path + '"'));
    assert(html.includes('property="og:url" content="' + origin + path + '"'));
    assert(read("/sitemap.xml").includes("<loc>" + origin + path + "</loc>"));
  }
  for (const [, href] of html.matchAll(/<a [^>]*href="([^"]+)"/g)) {
    if (/^(https:|mailto:)/.test(href)) continue;
    if (/^\/nikken\/[a-z-]+\.webp$/.test(href)) {
      const image = readFileSync(root + href);
      assert.equal(image.toString("ascii", 0, 4), "RIFF", href);
      assert.equal(image.toString("ascii", 8, 12), "WEBP", href);
      continue;
    }
    const [target, hash] = href.split("#");
    assert(routes.includes(target || path), path + " -> " + href);
    if (hash)
      assert(
        read((target || path) + "/index.html").includes('id="' + hash + '"'),
        href,
      );
  }
}
assert.equal(titles.size, 15);
assert.equal(descriptions.size, 15);
assert.match(read("/404.html"), /ページが見つかりません/);
assert(!existsSync(root + "/__spa-fallback.html"));
assert(statSync(root + "/flame.png").size <= 150000);
for (const file of readdirSync(root, { recursive: true })) {
  assert(
    !/\.md$|^markdown\/|matchub|warikan-app|matching-app|github-app/i.test(
      file,
    ),
    file,
  );
  if (/\.(html|js|json|xml|css)$/.test(file))
    assert.doesNotMatch(
      read("/" + file),
      /まっちぶ|割り勘アプリ|マッチングアプリ|GitHubリポジトリ検索アプリ/,
    );
}
console.log("Verified 15 pages, metadata, links, assets and 404");
