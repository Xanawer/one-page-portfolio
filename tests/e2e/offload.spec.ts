import { expect, test } from "@playwright/test";

// These are public OAuth information URLs. Neither page can require a session
// or client-side rendering, and the portfolio shell must not inject scripts.
test.use({ javaScriptEnabled: false, reducedMotion: "reduce" });

for (const width of [320, 1440]) {
  test(`Offload Drive pages are public and linked at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 850 });
    const home = await page.goto("/offload");
    expect(home?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Build remotely.",
    );
    await expect(page.locator("script")).toHaveCount(0);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    await page
      .getByRole("main")
      .getByRole("link", { name: "Privacy policy" })
      .click();
    await expect(page).toHaveURL(/\/offload\/privacy$/);
    await expect(
      page.getByRole("heading", { name: "Privacy policy" }),
    ).toBeVisible();
    await expect(page.locator("script")).toHaveCount(0);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    await expect(page.locator("article")).toContainText("drive.file");
    await expect(
      page.getByRole("link", { name: "Google Account connections" }),
    ).toHaveAttribute("href", "https://myaccount.google.com/connections");
    await page
      .getByRole("link", { name: /Back to Offload Drive/ })
      .press("Enter");
    await expect(page).toHaveURL(/\/offload$/);
    await page.getByRole("link", { name: "Drive permissions" }).click();
    await expect(page).toHaveURL(/\/offload#access$/);
    await expect(page.locator("#access")).toContainText("drive.file");
    await page
      .getByRole("contentinfo")
      .getByRole("link", { name: "Privacy policy" })
      .press("Enter");
    await expect(page).toHaveURL(/\/offload\/privacy$/);
  });
}
