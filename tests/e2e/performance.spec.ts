import { expect, test } from "@playwright/test";

const poster = '[data-testid="ascii-hero"] pre';

test("the hero and its ASCII poster render before hydration", async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({ baseURL, javaScriptEnabled: false });
  await page.goto("/");
  await expect(page.locator("#ascii").locator("..")).toHaveCSS("opacity", "1");
  await expect(page.locator(poster)).toHaveText(/\S/);
  await expect(page.locator(poster)).toBeInViewport();
  const heading = page.getByRole("heading", { name: "James Lim", level: 1 });
  await expect(heading.locator("svg")).toBeInViewport();
  await expect(heading.locator("text")).toHaveCount(8);
  await page.close();
});

test("reduced motion uses the poster without downloading animation frames", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const downloads: string[] = [];
  page.on("request", (request) => {
    if (request.url().endsWith("/ascii/frames.json"))
      downloads.push(request.url());
  });
  await page.goto("/");
  await expect(
    page.getByRole("button", { name: "Chat with me!" }),
  ).toBeVisible();
  const artwork = page.locator(poster);
  const still = await artwork.textContent();
  expect(still).toMatch(/\S/);
  expect(downloads).toHaveLength(0);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect.poll(() => artwork.textContent()).not.toBe(still);
  expect(downloads).toHaveLength(1);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect.poll(() => artwork.textContent()).toBe(still);
});

test("public visits skip Clerk until chat opens", async ({ page }) => {
  const scripts: string[] = [];
  await page.route("**/clerk.browser.js*", async (route) => {
    scripts.push(route.request().url());
    await route.abort();
  });
  const response = await page.goto("/");
  expect(response?.request().redirectedFrom()).toBeNull();
  const open = page.getByRole("button", { name: "Chat with me!" });
  await expect(open).toBeVisible();
  expect(scripts).toHaveLength(0);
  await open.click();
  await expect(page.getByText("Please sign in to chat.")).toBeVisible();
  await expect.poll(() => scripts.length).toBeGreaterThan(0);
  await page.getByRole("button", { name: "Close", exact: true }).click();
  await expect(open).toBeVisible();
});
