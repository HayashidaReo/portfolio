import { test, expect } from "vitest";
import { categories, entries, featured } from "../app/content/entries";
import { paths } from "../app/site/paths";
test("掲載件数・一意なID・代表の掲載順", () => {
  expect(categories.map((c) => entries[c].length)).toEqual([7, 9, 6]);
  expect(
    new Set(
      Object.values(entries)
        .flat()
        .map((e) => e.id),
    ).size,
  ).toBe(22);
  expect(featured.map((e) => e.detail)).toEqual([
    "amerci",
    "magma",
    "nikken",
    "study",
    "nature",
    "pal",
  ]);
});
test("詳細への導線とAmerciの子ページ", () => {
  const routes = Object.values(paths);
  expect(new Set(routes).size).toBe(15);
  expect(
    routes.filter((path) => path.startsWith(paths.amerci + "/")),
  ).toHaveLength(3);
  for (const entry of featured)
    expect(entry.detail && paths[entry.detail]).toBeTruthy();
});
