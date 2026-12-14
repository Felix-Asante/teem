import { defineConfig, devices } from "@playwright/test";

const baseURL = process.env.PLAYWRIGHT_BASE_URL ?? "http://localhost:3000";

export default defineConfig({
  testDir: "./e2e",
  use: { baseURL },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  // Against a preview deploy, PLAYWRIGHT_BASE_URL is set and no local server starts.
  webServer: process.env.PLAYWRIGHT_BASE_URL
    ? undefined
    : { command: "bun run build && bun run start", url: baseURL, reuseExistingServer: true, timeout: 180_000 },
});
