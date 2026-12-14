import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const shots = process.env.SCREENSHOT_DIR;

async function check(page: Page, name: string) {
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations, name).toEqual([]);
  if (shots) await page.screenshot({ path: `${shots}/${test.info().project.name}-${name}.png`, fullPage: true });
}

test("make a card without an account and save the image (PRD 7.1)", async ({ page }) => {
  await page.goto("/make");
  await expect(page).toHaveURL(/\/make\/details$/);

  await page.getByLabel("Your name").fill("Aisha Benali");
  await page.getByLabel("What you do").fill("Product designer");
  await page.getByLabel("Where", { exact: true }).fill("Atlas");
  await page.getByLabel("City").fill("Casablanca");
  await check(page, "1-details");
  await page.getByRole("button", { name: "Next: your links" }).click();
  await expect(page).toHaveURL(/\/make\/links$/);

  // The draft survives a refresh (PRD FR-4).
  await page.reload();
  await page.getByLabel("Link, handle, email or number 1").fill("javascript:alert(1)");
  await page.getByLabel("Link, handle, email or number 1").blur();
  await expect(page.getByText("doesn't look like a valid link")).toBeVisible();
  await page.getByLabel("Link, handle, email or number 1").fill("@aishabenali");
  await check(page, "2-links");
  await page.getByRole("button", { name: "Next: your style" }).click();
  await expect(page).toHaveURL(/\/make\/style$/);

  for (const name of ["Teal and sun", "Waves"]) {
    await page.locator("label").filter({ hasText: name }).click(); // click the swatch, as a person would
    await expect(page.getByRole("radio", { name })).toBeChecked();
  }
  await check(page, "3-style");
  await page.getByRole("button", { name: "Next: see your card" }).click();

  await expect(page.getByRole("heading", { name: "Your card is ready!" })).toBeVisible();
  await expect(page.getByRole("img", { name: /Teem card for Aisha Benali, Product designer at Atlas, Casablanca/ })).toBeVisible();
  await page.waitForTimeout(1200); // let the lanyard settle before the screenshot
  await check(page, "4-done");

  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Save image" }).click();
  expect((await download).suggestedFilename()).toBe("teem-card.png");
  await expect(page.getByRole("status").filter({ hasText: "Image saved" })).toBeVisible();
});

test("the done step asks for details when the draft is incomplete", async ({ page }) => {
  await page.goto("/make/done");
  await expect(page.getByText("Your card needs a name and at least one link first.")).toBeVisible();
});
