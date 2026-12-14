import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("home loads with no accessibility violations", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("Teem");
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations).toEqual([]);
});

test("design system page has no accessibility violations", async ({ page }) => {
  const response = await page.goto("/dev/ui");
  test.skip(response?.status() === 404, "/dev/ui is only served by the dev server");
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations).toEqual([]);
});
