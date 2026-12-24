import { defineConfig } from "@playwright/test";
const baseURL = "http://127.0.0.1:4173";
export default defineConfig({
  testDir: "tests",
  testMatch: "**/*.spec.ts",
  use: { baseURL, reducedMotion: "reduce" },
  webServer: { command: "npm run preview", url: baseURL },
  projects: [
    { name: "chromium", use: { browserName: "chromium" } },
    {
      name: "webkit",
      testMatch: "**/site.spec.ts",
      use: { browserName: "webkit" },
    },
    {
      name: "firefox",
      testMatch: "**/site.spec.ts",
      use: { browserName: "firefox" },
    },
  ],
});
