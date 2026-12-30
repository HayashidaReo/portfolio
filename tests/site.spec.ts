import { expect, test } from "@playwright/test";
import { paths } from "../app/site/paths";
/** パンくずを除いた各ページ本文。本文内の導線だけを数える。 */
const body = 'main > :not(nav[aria-label="パンくずリスト"])';
const crumbs = 'main nav[aria-label="パンくずリスト"]';
test("詳細ページのパンくずから上位ページへ移動できる", async ({ page }) => {
  for (const [path, trail] of [
    [paths.excel, [paths.home, paths.professional, paths.amerci]],
    [paths.amerci, [paths.home, paths.professional]],
    [paths.magma, [paths.home, paths.professional]],
    [paths.study, [paths.home, paths.projects]],
    [paths.pal, [paths.home, paths.activities]],
  ] as const) {
    await page.goto(path);
    const links = page.locator(`${crumbs} a`);
    await expect(links).toHaveCount(trail.length);
    for (const [i, href] of trail.entries())
      await expect(links.nth(i)).toHaveAttribute("href", href);
  }
  for (const path of [paths.home, paths.professional, paths.about, "/nope"]) {
    await page.goto(path);
    await expect(page.locator(crumbs)).toHaveCount(0);
  }
  await page.goto(paths.excel);
  await page.locator(`${crumbs} a[href="${paths.amerci}"]`).click();
  await expect(page).toHaveURL(paths.amerci);
  await expect(page.locator("main h1")).toBeVisible();
});
test("主要導線と直接アクセス、戻る、404", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(page.locator("canvas")).toHaveCount(0);
  await page.getByRole("link", { name: /Amerci/ }).click();
  await page.getByRole("link", { name: /Excel業務/ }).click();
  await expect(page).toHaveURL(paths.excel);
  await page.reload();
  await expect(page.locator("h1")).toHaveText("Excel業務の自動化");
  await page.goBack();
  await expect(page.locator("h1")).toHaveText("Amerci");
  expect((await page.goto("/not-a-page"))?.status()).toBe(404);
  await page.getByRole("link", { name: "ホームへ戻る" }).click();
  await expect(page).toHaveURL("/");
  expect(errors).toEqual([]);
});
test("狭幅でのメニューとEscape", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/");
  const toggle = page.locator("header summary");
  await toggle.click();
  await page.keyboard.press("Escape");
  await expect(toggle).toBeFocused();
  await expect(page.locator("details")).not.toHaveAttribute("open", "");
  await toggle.click();
  await page.getByRole("link", { name: "教育活動", exact: true }).click();
  await expect(page.locator("h1")).toHaveText("子ども・教育活動");
});
test("JSなしの全ページと320px表示", async ({ browser, baseURL }) => {
  const page = await browser.newPage({
    javaScriptEnabled: false,
    baseURL,
    viewport: { width: 320, height: 720 },
  });
  for (const path of Object.values(paths)) {
    const response = await page.goto(path);
    expect(response?.status(), path).toBe(200);
    await expect(page.locator("main h1")).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
      path,
    ).toBeLessThanOrEqual(320);
    await page.locator("header summary").click();
    await expect(page.locator("details nav a")).toHaveCount(5);
    const menuBottom = await page
      .locator("details nav")
      .evaluate((el) => el.getBoundingClientRect().bottom);
    const mainTop = await page
      .locator("main")
      .evaluate((el) => el.getBoundingClientRect().top);
    expect(menuBottom, path).toBeLessThanOrEqual(mainTop + 1);
  }
  await page.close();
});
test("WebGLなしで本文と静止画が利用できる", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = () => null;
  });
  await page.goto("/");
  await expect(page.locator("h1")).toBeVisible();
  await expect(page.locator("canvas")).toHaveCount(0);
  expect((await page.request.get("/flame.png")).ok()).toBeTruthy();
});
test("メールのみの連絡先とStudyNote2公式サイト", async ({ page }) => {
  await page.goto("/contact");
  await expect(page.locator('main a[href^="mailto:"]')).toHaveAttribute(
    "href",
    "mailto:hayashida.dev@gmail.com",
  );
  await expect(page.locator('main a[href^="http"]')).toHaveCount(0);
  await page.goto(paths.study);
  await expect(page.getByRole("link", { name: /公式サイト/ })).toHaveAttribute(
    "href",
    "https://studynote2.com/",
  );
});

test("代表実績から履歴で戻ると元のリンクにフォーカスする", async ({ page }) => {
  await page.goto("/");
  const card = page.locator('main a[href="/activities/pal"]');
  await card.focus();
  await card.press("Enter");
  await expect(page).toHaveURL(paths.pal);
  await expect(page.locator("main")).toBeFocused();
  await page.goBack();
  await expect(card).toBeFocused();
  await expect(card).toBeInViewport();
});
test("ホームの活動領域と代表実績、メールの導線", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "実績・活動を見る" }).click();
  await expect(page.locator("#works h2")).toBeInViewport();
  await expect(page.locator("#works a")).toHaveCount(3);
  await expect(page.locator("main a:has(h3)")).toHaveCount(9);
  await expect(page.locator('#contact a[href^="mailto:"]')).toHaveAttribute(
    "href",
    "mailto:hayashida.dev@gmail.com",
  );
});

test("代表6件の図と境界幅でのレイアウト", async ({ page }) => {
  await page.goto("/");
  const images = page.locator("main img");
  await expect(images).toHaveCount(6);
  for (const image of await images.all()) {
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        image.evaluate(
          (element) =>
            element instanceof HTMLImageElement && element.naturalWidth > 0,
        ),
      )
      .toBe(true);
  }
  for (const width of [320, 375, 700, 701, 760, 761, 1024, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
      String(width),
    ).toBeLessThanOrEqual(width);
    const lines = await page
      .locator("h1")
      .evaluate(
        (el) => el.clientHeight / parseFloat(getComputedStyle(el).lineHeight),
      );
    expect(lines, String(width)).toBeCloseTo(2, 1);
  }
});

test("実務一覧の代表3件とインターン4件", async ({ page }) => {
  await page.goto(paths.professional);
  await expect(page.locator("main h1")).toBeVisible();

  for (const path of [paths.amerci, paths.magma, paths.nikken]) {
    await expect(page.locator(`${body} a[href="${path}"]`)).toHaveCount(1);
  }
  const internships = page.locator("#internships article");
  await expect(internships).toHaveCount(4);
  await expect(internships.locator("a,button")).toHaveCount(0);
  for (const name of ["チームラボ", "STARUP", "Gonmura", "ナガセ"]) {
    await expect(page.locator("#internships")).toContainText(name);
  }
});

test("Amerciの親子導線と代表詳細の一覧への戻り導線", async ({ page }) => {
  await page.goto(paths.amerci);
  for (const path of [paths.excel, paths.flutter, paths.mobile]) {
    await expect(page.locator(`${body} a[href="${path}"]`)).toHaveCount(1);
  }
  await expect(
    page.locator(`${body} a[href="${paths.professional}"]`),
  ).toHaveCount(1);

  for (const path of [paths.excel, paths.flutter, paths.mobile]) {
    await page.goto(path);
    await expect(page.locator(`${body} a[href="${paths.amerci}"]`)).toHaveCount(
      1,
    );
    await expect(
      page.locator(`${body} a[href="${paths.professional}"]`),
    ).toHaveCount(1);
  }
  for (const [path, name, role] of [
    [paths.magma, "MAGMA HIRE", /担当|役割/],
    [paths.nikken, "NIKKEN NEXT", /自分で実装|方向性|運用/],
  ] as const) {
    await page.goto(path);
    await expect(page.locator("main h1")).toHaveText(name);
    await expect(
      page.locator(`${body} a[href="${paths.professional}"]`),
    ).toHaveCount(1);
    await expect(page.locator("main")).toContainText(role);
  }
});

test("キーボードで実務一覧から子詳細を経由して戻る", async ({ page }) => {
  await page.goto(paths.professional);
  for (const target of [
    paths.amerci,
    paths.flutter,
    paths.mobile,
    paths.amerci,
    paths.professional,
  ]) {
    const link = page.locator(`${body} a[href="${target}"]`);
    await link.focus();
    await link.press("Enter");
    await expect(page).toHaveURL(target);
    await expect(page.locator("main")).toBeFocused();
  }
});

test("個人開発一覧の代表詳細とその他8件", async ({ page }) => {
  await page.goto(paths.projects);
  await expect(page.locator(`${body} a[href="${paths.study}"]`)).toHaveCount(1);

  const otherProjects = page.locator("#more article");
  await expect(otherProjects).toHaveCount(8);
  await expect(otherProjects.locator('a[href^="/projects/"]')).toHaveCount(0);
});

test("StudyNote2詳細の公式サイト・一覧導線とキーボード往復", async ({
  page,
}) => {
  await page.goto(paths.projects);
  const studyLink = page.locator(`${body} a[href="${paths.study}"]`);
  await studyLink.focus();
  await studyLink.press("Enter");
  await expect(page).toHaveURL(paths.study);
  await expect(page.locator("main h1")).toHaveText("StudyNote2");
  await expect(
    page.locator('main a[href="https://studynote2.com/"]'),
  ).toHaveCount(1);

  const screens = page.locator('main img[src^="/studynote2/"]');
  await expect(screens).toHaveCount(5);
  for (const screen of await screens.all()) {
    await screen.scrollIntoViewIfNeeded();
    // 遅延画像はスクロール直後にまだリクエストが始まっていない場合がある。
    await expect
      .poll(
        () =>
          screen.evaluate(
            (img: HTMLImageElement) => img.complete && img.naturalWidth > 0,
          ),
        { message: (await screen.getAttribute("src")) ?? "StudyNote2" },
      )
      .toBe(true);
    await screen.evaluate((img: HTMLImageElement) => img.decode());
  }

  const returnLink = page.locator(`${body} a[href="${paths.projects}"]`);
  await expect(returnLink).toHaveCount(1);
  await returnLink.focus();
  await returnLink.press("Enter");
  await expect(page).toHaveURL(paths.projects);
  await expect(page.locator("main h1")).toBeVisible();
});

test("StudyNote2の換算例はJSなしでも配点と目標との差が切り替わる", async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({
    javaScriptEnabled: false,
    baseURL,
    viewport: { width: 320, height: 780 },
  });
  try {
    await page.goto(paths.study);
    const example = page.getByRole("group", { name: "志望校別の配点換算" });
    const english = example.getByRole("radio", { name: /A大学/ });
    const math = example.getByRole("radio", { name: /B大学/ });
    await expect(english).toBeChecked();
    await expect(english).toHaveAccessibleDescription(/220.*あと10点/);
    await expect(example.getByText("220", { exact: true })).toBeVisible();
    await expect(example.getByText("10点", { exact: true })).toBeVisible();
    await english.focus();
    await english.press("ArrowRight");
    await expect(math).toBeChecked();
    await expect(math).toHaveAccessibleDescription(/200.*あと30点/);
    await expect(example.getByText("200", { exact: true })).toBeVisible();
    await expect(example.getByText("30点", { exact: true })).toBeVisible();
    await expect(example.getByText("220", { exact: true })).toBeHidden();
    await expect(page.getByRole("link", { name: "App Store" })).toHaveAttribute(
      "href",
      /apps\.apple\.com\/jp\/app\/id6740814731$/,
    );
    await expect(
      page.getByRole("link", { name: "Google Play" }),
    ).toHaveAttribute("href", /id=com\.hayashida\.studynote2$/);
  } finally {
    await page.close();
  }
});

test("教育活動一覧の代表2件とその他4件", async ({ page }) => {
  await page.goto(paths.activities);
  await expect(page.locator(`${body} a[href="${paths.nature}"]`)).toHaveCount(
    1,
  );
  await expect(page.locator(`${body} a[href="${paths.pal}"]`)).toHaveCount(1);
  await expect(page.locator("#more article")).toHaveCount(4);
  await expect(page.locator("#resort")).toHaveText(/MAGMA RESORT/);
  await expect(page.locator("#more h3")).toHaveText([
    "サッカーコーチ",
    "MAGMA RESORT",
    "学童保育",
    "塾講師",
  ]);
});

test("自然学校とPALの詳細、相互リンク、キーボード往復", async ({ page }) => {
  await page.goto(paths.activities);
  const natureLink = page.locator(`${body} a[href="${paths.nature}"]`);
  await natureLink.focus();
  await natureLink.press("Enter");
  await expect(page).toHaveURL(paths.nature);
  await expect(page.locator("main h1")).toContainText("自然学校");
  await expect(
    page.locator(`${body} a[href="${paths.activities}"]`),
  ).toHaveCount(1);
  const palLink = page.locator(`${body} a[href="${paths.pal}"]`);
  await expect(palLink).toHaveCount(1);
  await palLink.focus();
  await palLink.press("Enter");
  await expect(page).toHaveURL(paths.pal);
  await expect(page.locator("main h1")).toContainText("People Active Life");
  await expect(
    page.locator(`${body} a[href="${paths.activities}"]`),
  ).toHaveCount(1);
  const backToNature = page.locator(`${body} a[href="${paths.nature}"]`);
  await expect(backToNature).toHaveCount(1);
  await backToNature.focus();
  await backToNature.press("Enter");
  await expect(page).toHaveURL(paths.nature);
  const returnToActivities = page.locator(
    `${body} a[href="${paths.activities}"]`,
  );
  await returnToActivities.focus();
  await returnToActivities.press("Enter");
  await expect(page).toHaveURL(paths.activities);
});

test("Aboutの趣味4件と開発・教育活動への導線", async ({ page }) => {
  await page.goto(paths.about);
  await expect(page.locator("main h1")).toHaveText("林田 怜大");
  await expect(page.locator("main dt")).toHaveText([
    "スキー",
    "サッカー",
    "AIで競馬予想",
    "音楽鑑賞",
  ]);
  for (const path of [
    paths.study,
    paths.professional,
    paths.projects,
    paths.activities,
  ]) {
    await expect(page.locator(`${body} a[href="${path}"]`)).toHaveCount(1);
  }
});

test("JSなしでAboutからContactへ進み、メールを確認してホームへ戻る", async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
  try {
    await page.goto(paths.about);
    const contact = page.locator(`${body} a[href="${paths.contact}"]`);
    await contact.focus();
    await contact.press("Enter");
    await expect(page).toHaveURL(paths.contact);
    const mail = page.locator('main a[href^="mailto:"]');
    await expect(mail).toHaveText("hayashida.dev@gmail.com");
    await expect(page.locator("main form")).toHaveCount(0);
    await mail.focus();
    // macOSのWebKitではリンクを含めたフォーカス移動にOption+Tabを使う。
    const useOption =
      browser.browserType().name() === "webkit" &&
      process.platform === "darwin";
    await page.keyboard.press(useOption ? "Alt+Tab" : "Tab");
    const homeLink = page.locator(`${body} a[href="${paths.home}"]`);
    await expect(homeLink).toBeFocused();
    await homeLink.press("Enter");
    await expect(page).toHaveURL(paths.home);
    await expect(page.locator("main h1")).toBeVisible();
  } finally {
    await page.close();
  }
});

test("大会の無音動画は手動再生で、ポスターと映像を読み込める", async ({
  page,
}) => {
  await page.goto(paths.nikken);
  const clips = page.locator("main video[poster]");
  await expect(clips).toHaveCount(2);
  for (const name of ["courts", "timer"]) {
    const clip = clips.and(page.locator(`[poster="/photos/${name}.webp"]`));
    await expect(clip).toHaveAttribute("controls", "");
    await expect(clip).toHaveAttribute("preload", "none");
    await expect(clip).not.toHaveAttribute("autoplay");
    const size = await clip.evaluate(async (video: HTMLVideoElement) => {
      const poster = new Image();
      poster.src = video.poster;
      await poster.decode();
      await video.play();
      video.pause();
      return [
        poster.naturalWidth,
        poster.naturalHeight,
        video.videoWidth,
        video.videoHeight,
      ];
    });
    expect(size).toEqual([960, 540, 960, 540]);
  }
});

for (const width of [390, 1280]) {
  test(`得点板デモの連動動画と架空の大会画面（${width}px）`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 860 });
    await page.goto(paths.nikken);
    const clip = page.getByLabel(
      "得点操作と観客用の表示が連動するデモ（無音）",
    );
    await expect(page.locator("main video")).toHaveCount(3);
    await expect(clip).toHaveAttribute("controls", "");
    await expect(clip).not.toHaveAttribute("autoplay");
    const dimensions = await clip.evaluate(async (v: HTMLVideoElement) => {
      await v.play();
      v.pause();
      return [v.videoWidth, v.videoHeight];
    });
    expect(dimensions).toEqual(width === 390 ? [960, 1200] : [1920, 600]);
    for (const item of await page.locator("main details summary").all())
      await item.click();
    const images = page.locator('main img[src^="/nikken/"]');
    await expect(page.getByText("操作画面と得点板を静止画で見る")).toHaveCount(
      0,
    );
    await expect(images).toHaveCount(5);
    for (const image of await images.all()) {
      await image.scrollIntoViewIfNeeded();
      await image.evaluate((img: HTMLImageElement) => img.decode());
    }
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
  });
}
