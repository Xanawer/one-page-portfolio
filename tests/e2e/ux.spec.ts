import { expect, test } from "@playwright/test";

test("phone navigation exposes every destination and chat without covering the content", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Portfolio sections" });
  const buttons = nav.getByRole("button");
  await expect(buttons).toHaveCount(6);
  await expect(
    nav.getByRole("button", { name: "Experience", exact: true }),
  ).toBeInViewport({ ratio: 1 });
  for (const button of await buttons.all()) {
    await expect(button).toBeInViewport({ ratio: 1 });
  }
  await page.locator("#contact").evaluate((el) => el.scrollIntoView());
  await expect(nav.getByRole("button", { name: "Contact" })).toHaveAttribute(
    "aria-current",
    "location",
  );
  const barTop = (await nav.boundingBox())!.y;
  const chat = await page
    .getByRole("button", { name: "Chat with me!" })
    .boundingBox();
  expect(chat!.y).toBeGreaterThanOrEqual(barTop - 1);
  await expect(page.locator("#contact a button")).toHaveCount(0);
  const github = page.getByRole("link", { name: "github.com/Xanawer" });
  await expect(github).toBeInViewport({ ratio: 1 });
  await github.click({ trial: true });
});

test("chat moves focus inside, closes on Escape, and returns focus to its trigger", async ({
  page,
}) => {
  await page.route("**/clerk.browser.js*", (route) => route.abort());
  await page.goto("/");
  const button = page.getByRole("button", { name: "Chat with me!" });
  await button.focus();
  await page.keyboard.press("Enter");
  const chat = page.getByRole("dialog", { name: "Chat with me" });
  await expect(chat.getByText("Please sign in to chat.")).toBeVisible();
  await expect(chat).toBeFocused();
  await expect(chat.getByRole("textbox")).toHaveCount(0);
  await page.keyboard.press("Escape");
  await expect(chat).toHaveCount(0);
  await expect(button).toBeFocused();
});

test("gallery opens above navigation and its named close button stays reachable", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#experience");
  const open = page.getByRole("button", { name: "View Gallery" });
  await open.click();
  const gallery = page.getByRole("dialog", {
    name: /Generative AI Application gallery/i,
  });
  const close = gallery.getByRole("button", { name: "Close" });
  await expect(close).toBeInViewport({ ratio: 1 });
  await expect(gallery.getByRole("img")).toHaveCount(2);
  await gallery.evaluate((el) => {
    el.scrollTop = el.scrollHeight;
  });
  await expect(close).toBeInViewport({ ratio: 1 });
  await close.click();
  await expect(open).toBeFocused();
});

test("short desktop sidebar keeps the profile and contact navigation reachable", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 680 });
  await page.goto("/");
  const sidebar = page.locator("aside");
  await expect(
    sidebar.getByText("Full-Stack Developer", { exact: true }),
  ).toBeInViewport({ ratio: 1 });
  await expect(
    sidebar.getByRole("link", { name: "Contact.", exact: true }),
  ).toBeInViewport({ ratio: 1 });
  await expect(
    sidebar.getByRole("link", { name: "View LinkedIn" }),
  ).toHaveAttribute("href", /linkedin\.com/);
  await expect(page.locator('.flip-link[href="#"]')).toHaveCount(0);
});

for (const viewport of [
  { width: 320, height: 568 },
  { width: 568, height: 320 },
  { width: 667, height: 375 },
  { width: 844, height: 390 },
]) {
  test(`hero links and the ring controls clear the navigation at ${viewport.width}px`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    const bar = page.getByRole("navigation", { name: "Portfolio sections" });
    // The bar extends beyond the tab buttons, including on devices with a safe area.
    const barY = await bar.evaluate(
      (nav) => nav.parentElement!.getBoundingClientRect().top,
    );
    const demo = page.getByRole("link", { name: "Try Asciility" });
    const email = page
      .locator("#ascii")
      .getByRole("link", { name: "Email me" });
    await expect(email).toHaveAttribute("href", "mailto:hello@jameslimzz.me");
    for (const link of [demo, email]) {
      const box = (await link.boundingBox())!;
      expect(box.y + box.height).toBeLessThanOrEqual(barY - 8);
    }
    await expect(
      page.getByRole("button", { name: "Pause background" }),
    ).toBeHidden();
    await demo.focus();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#asciility$/);
    await expect(bar.getByRole("button", { name: "Projects" })).toHaveAttribute(
      "aria-current",
      "location",
    );
    const play = page.getByRole("button", { name: "Play ASCII preview" });
    const box = (await play.boundingBox())!;
    expect(box.y).toBeGreaterThan(0);
    expect(box.y + box.height).toBeLessThanOrEqual(barY - 8);
    await page.keyboard.press("Tab");
    await expect(play).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(
      page.getByRole("button", { name: "Pause ASCII preview" }),
    ).toBeFocused();
  });
}

test("one control pauses and resumes both background animations", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const rain = page.locator(".ascii-waterfall-column").first();
  const portrait = page.getByTestId("ascii-hero").locator("pre");
  const first = await portrait.textContent();
  await expect.poll(() => portrait.textContent()).not.toBe(first);
  await page.getByRole("button", { name: "Pause background" }).click();
  await expect(rain).toHaveCSS("animation-play-state", "paused");
  const still = await portrait.textContent();
  await page.waitForTimeout(320);
  expect(await portrait.textContent()).toBe(still);
  await page.getByRole("button", { name: "Resume background" }).click();
  await expect(rain).toHaveCSS("animation-play-state", "running");
  await expect.poll(() => portrait.textContent()).not.toBe(still);
});

test("the ASCII name keeps all eight rows on the same character grid", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const heading = page.getByRole("heading", {
    level: 1,
    name: "James Lim",
    exact: true,
  });
  const name = heading.locator("svg");
  for (const width of [375, 768, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    await expect(name).toBeVisible();
    const rows = await name.locator("text").evaluateAll((lines) =>
      lines.map((line) => {
        const row = line as SVGTextElement;
        return {
          start: row.getStartPositionOfChar(0).x,
          // The L in Lim starts in the same column in every row, including the short ones.
          surname: row.getStartPositionOfChar(60).x,
          length: row.getNumberOfChars(),
        };
      }),
    );
    expect(rows.map((row) => row.length)).toEqual([
      73, 74, 86, 87, 88, 88, 88, 88,
    ]);
    for (const key of ["start", "surname"] as const) {
      const positions = rows.map((row) => row[key]);
      expect(Math.max(...positions) - Math.min(...positions)).toBeLessThan(1);
    }
    const box = (await name.boundingBox())!;
    expect(box.width / box.height).toBeCloseTo(6, 2);
  }
  await page.setViewportSize({ width: 320, height: 568 });
  await expect(name).toBeHidden();
  await expect(
    heading.getByText("James Lim", { exact: true }),
  ).toBeInViewport();
});
