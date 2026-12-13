import { expect, test } from "@playwright/test";

test("Asciility is visible on a small phone with live demo and source links", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/");
  await page.getByRole("button", { name: "Projects", exact: true }).click();
  const projects = page.locator("#projects .portfolio-panel");
  await expect(projects).toHaveCSS("opacity", "1");
  const card = projects.locator("article").first();
  await expect(card).toHaveCSS("opacity", "1");
  await expect(
    card.getByRole("heading", { name: "Asciility" }),
  ).toBeInViewport();
  await expect(card.getByRole("link", { name: "Live Demo" })).toHaveAttribute(
    "href",
    "https://xanawer.github.io/asciility/",
  );
  await expect(card.getByRole("link", { name: "GitHub" })).toHaveAttribute(
    "href",
    "https://github.com/Xanawer/asciility",
  );
});

test("the preview can pause and the hero resumes without fetching twice", async ({
  page,
}) => {
  const downloads: string[] = [];
  page.on("request", (request) => {
    if (request.url().endsWith("/ascii/frames.json"))
      downloads.push(request.url());
  });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const hero = page.getByTestId("ascii-hero").locator("pre");
  await expect.poll(() => downloads.length).toBe(1);
  await page.getByRole("link", { name: "Projects.", exact: true }).click();
  await expect(hero).toBeHidden();
  const preview = page
    .getByRole("img", { name: "Interactive ASCII torus" })
    .locator("pre");
  await expect(preview).toBeInViewport();
  await page.getByRole("button", { name: "Pause ASCII preview" }).click();
  const still = await preview.textContent();
  expect(still).toMatch(/\S/);
  await page.waitForTimeout(180);
  expect(await preview.textContent()).toBe(still);
  await page.getByRole("button", { name: "Play ASCII preview" }).click();
  await expect.poll(() => preview.textContent()).not.toBe(still);
  await page.getByRole("link", { name: "ASCII.", exact: true }).click();
  await expect(hero).toBeInViewport();
  const frame = await hero.textContent();
  await expect.poll(() => hero.textContent()).not.toBe(frame);
  expect(downloads).toHaveLength(1);
});
