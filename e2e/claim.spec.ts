import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { magicLinkToken, scanCount, sql } from "./db";

test.afterAll(() => sql.end());

async function noViolations(page: Page, name: string) {
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations, name).toEqual([]);
}

test("claim a card, then scan and save it (PRD 7.2 and 7.3)", async ({ page, browser }, info) => {
  const id = `${info.project.name}-${Date.now().toString(36)}`;
  const name = `Aisha ${id}`; // a fresh name gives a fresh handle on every run
  const email = `aisha+${id}@example.com`;
  const draft = { name, role: "Product designer", organisation: "Atlas", location: "Casablanca", note: "", palette: "federal", pattern: "dots", links: [{ kind: "linkedin", value: "@aishabenali" }, { kind: "email", value: "aisha@atlas.ma" }] };
  await page.addInitScript((value) => localStorage.setItem("teem:draft:v1", value), JSON.stringify(draft));

  // Get my link → sign in → back to /claim.
  await page.goto("/make/done");
  await page.getByRole("link", { name: "Get my link" }).click();
  await expect(page).toHaveURL(/\/sign-in\?next=%2Fclaim$/);
  await expect(page).toHaveTitle("Sign in to Teem"); // after a client navigation the title arrives a moment later
  await noViolations(page, "sign-in");
  await page.getByLabel("Email").fill(email);
  await page.getByRole("button", { name: "Email me a sign-in link" }).click();
  await expect(page.getByRole("status")).toContainText("Check your inbox");
  await page.goto(`/api/auth/magic-link/verify?token=${await magicLinkToken(email)}&callbackURL=%2Fclaim`);

  // Pick the suggested handle and save the draft to the account.
  await expect(page).toHaveURL(/\/claim$/);
  const handle = name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  await expect(page.getByLabel("Handle")).toHaveValue(handle);
  await expect(page.getByText("That handle is free.")).toBeVisible();
  await expect(page).toHaveTitle("Get your link");
  await noViolations(page, "claim");
  await page.getByRole("button", { name: "Get my link" }).click();
  await expect(page).toHaveURL(/\/dashboard$/);
  await expect(page.getByRole("heading", { name: "Your link is ready" })).toBeVisible();
  await expect(page).toHaveTitle("Your card");
  await noViolations(page, "dashboard");
  expect(await page.evaluate(() => localStorage.getItem("teem:draft:v1"))).toBeNull();

  // A stranger scans the QR code: no account, no app.
  const stranger = await browser.newContext();
  const scanner = await stranger.newPage();
  await scanner.goto(`/u/${handle}?s=qr`);
  await expect(scanner.getByRole("heading", { name })).toBeVisible();
  await expect(scanner.getByRole("img", { name: `Teem card for ${name}, Product designer at Atlas, Casablanca` })).toBeVisible();
  await noViolations(scanner, "profile");
  await expect.poll(() => scanCount(handle)).toBe(1);

  const vcard = await scanner.request.get((await scanner.getByRole("link", { name: "Save contact" }).getAttribute("href"))!);
  expect(vcard.headers()["content-type"]).toContain("text/vcard");
  const text = await vcard.text();
  expect(text).toContain(`FN:${name}`);
  expect(text).toContain("EMAIL;TYPE=INTERNET:aisha@atlas.ma");
  expect(text).toContain(`/u/${handle}`);

  // The stranger shares their details back (PRD 1.8)...
  await scanner.getByRole("button", { name: "Share yours back" }).click();
  const sheet = scanner.getByRole("dialog", { name: "Share yours back" });
  await sheet.getByLabel("Your name").fill("Sam Haddad");
  await sheet.getByLabel("Email, link, phone or @handle").fill("not a contact");
  await sheet.getByRole("button", { name: "Send my details" }).click();
  await expect(sheet.getByText("Add an email, a link, a phone number or an @handle.")).toBeVisible();
  await expect(sheet.getByLabel("Your name")).toHaveValue("Sam Haddad"); // kept after the error
  await sheet.getByLabel("Email, link, phone or @handle").fill("sam@studio.co");
  await sheet.getByLabel("A short note (optional)").fill("Loved your talk");
  await noViolations(scanner, "share-back sheet");
  await sheet.getByRole("button", { name: "Send my details" }).click();
  await expect(sheet.getByRole("status")).toContainText("will see your details");
  await expect(sheet.getByRole("link", { name: "Now make your own card" })).toBeVisible();
  await stranger.close();

  // ...and the owner finds them in their inbox.
  await page.reload();
  const inbox = page.getByRole("region", { name: "Inbox" });
  await expect(inbox.getByText("Sam Haddad")).toBeVisible();
  await expect(inbox.getByRole("link", { name: "sam@studio.co" })).toHaveAttribute("href", "mailto:sam@studio.co");
  await expect(inbox.getByText("Loved your talk")).toBeVisible();
  await noViolations(page, "dashboard with inbox");
});

test("a profile reads and saves with JavaScript off (PRD FR-6)", async ({ browser }) => {
  const [row] = await sql<{ handle: string }[]>`select handle from profiles order by created_at desc limit 1`;
  test.skip(!row, "needs a claimed card from the test above");
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(`/u/${row.handle}`);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByRole("link", { name: "Save contact" })).toHaveAttribute("href", /\/api\/card\/.+\/vcard$/);
  await context.close();
});

test("unknown handles are not found, and signed-out visitors are sent to sign in", async ({ page }) => {
  // In production the prebuilt outline is sent before the lookup, so the status is 200; the page itself
  // says "not found" and tells search engines not to index it.
  await page.goto("/u/no-such-handle-here");
  await expect(page.getByText("This page could not be found.")).toBeVisible();
  await expect(page.locator('meta[name="robots"][content*="noindex"]').first()).toBeAttached();
  await page.goto("/dashboard");
  await expect(page).toHaveURL(/\/sign-in\?next=%2Fdashboard$/);
});
