import { defineConfig, devices } from "@playwright/test";
import { loadEnvConfig } from "@next/env";

loadEnvConfig(process.cwd()); // the tests read the same database as the app

const baseURL = process.env.PLAYWRIGHT_BASE_URL ?? "http://localhost:3000";

export default defineConfig({
  testDir: "./e2e",
  // A stray test.only would silently skip every other test.
  forbidOnly: !!process.env.CI,
  use: { baseURL },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  // In CI the app is already built by `bun run check`.
  // Against a preview deploy, PLAYWRIGHT_BASE_URL is set and no local server starts.
  webServer: process.env.PLAYWRIGHT_BASE_URL
    ? undefined
    : { command: process.env.CI ? "bun run start" : "bun run build && bun run start", url: baseURL, reuseExistingServer: !process.env.CI, timeout: 180_000 },
});
