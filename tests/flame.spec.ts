import { expect, test } from "@playwright/test";
import { paths } from "../app/site/paths";
test.describe("WebGL描画", () => {
  test("炎の停止・ホーム再訪・再生・動き軽減への切替", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/");
    await expect(page.locator("canvas")).toBeVisible();
    await page.getByRole("button", { name: "炎を停止" }).click();
    await expect(page.locator("canvas")).toHaveCount(0);
    await page.getByRole("link", { name: "プロフィール" }).click();
    await expect(page).toHaveURL(paths.about);
    await page.getByRole("link", { name: "林田怜大 ホーム" }).click();
    await page.getByRole("button", { name: "炎を再生" }).click();
    await expect(page.locator("canvas")).toBeVisible();
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(page.locator("canvas")).toHaveCount(0);
  });
});
