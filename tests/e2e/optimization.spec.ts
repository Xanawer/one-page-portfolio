import { expect, test } from "@playwright/test";

test("homepage avoids eager wasted requests and console errors", async ({
  page,
}) => {
  const urls: string[] = [];
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];

  page.on("request", (req) => urls.push(req.url()));
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  page.on("pageerror", (err) => pageErrors.push(err.message));

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/", { waitUntil: "networkidle" });

  expect(consoleErrors).toEqual([]);
  expect(pageErrors).toEqual([]);
  expect(urls.some((u) => u.includes("_rsc="))).toBe(false);
  expect(urls.some((u) => u.endsWith("/mushroom_small.png"))).toBe(false);
  expect(urls.some((u) => u.endsWith("/noise.png"))).toBe(false);
});

test("security and caching headers are enforced across routes and assets", async ({
  request,
}) => {
  const home = await request.get("/");
  expect(home.status()).toBe(200);
  expect(home.headers()["x-powered-by"]).toBeUndefined();
  expect(home.headers()["strict-transport-security"]).toContain("max-age=");
  expect(home.headers()["x-content-type-options"]).toBe("nosniff");
  expect(home.headers()["cross-origin-opener-policy"]).toBe(
    "same-origin-allow-popups",
  );
  expect(home.headers()["cross-origin-resource-policy"]).toBe("same-origin");
  expect(home.headers()["content-security-policy"]).toContain(
    "default-src 'self'",
  );
  expect(home.headers()["content-security-policy-report-only"]).toBeUndefined();

  const offload = await request.get("/offload");
  expect(offload.status()).toBe(200);
  expect(offload.headers()["content-security-policy"]).toContain(
    "script-src 'none'",
  );
  expect(offload.headers()["x-frame-options"]).toBe("DENY");

  const frames = await request.get("/ascii/frames.json");
  expect(frames.status()).toBe(200);
  expect(frames.headers()["cache-control"]).toContain("max-age=604800");

  const font = await request.get("/offload/geist.woff2");
  expect(font.status()).toBe(200);
  expect(font.headers()["cache-control"]).toContain("immutable");

  const favicon = await request.get("/favicon.ico");
  expect(favicon.status()).toBe(200);
  expect(favicon.headers()["cross-origin-resource-policy"]).toBe(
    "cross-origin",
  );

  const og = await request.get("/opengraph-image");
  expect(og.status()).toBe(200);
  expect(og.headers()["cross-origin-resource-policy"]).toBe("cross-origin");
  expect(og.headers()["cache-control"]).toContain("max-age=86400");
});

test("SEO, OpenGraph, robots, sitemap, and web manifest are served cleanly", async ({
  page,
  request,
}) => {
  await page.goto("/");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://www.jameslimzz.me",
  );
  await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute(
    "content",
    "#0e0b1e",
  );
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    "content",
    /\/opengraph-image/,
  );

  const jsonLdText = await page
    .locator('script[type="application/ld+json"]')
    .textContent();
  const jsonLd = JSON.parse(jsonLdText ?? "{}") as {
    "@type"?: string;
    hasPart?: { name?: string };
  };
  expect(jsonLd["@type"]).toBe("ProfilePage");
  expect(jsonLd.hasPart?.name).toBe("Asciility");

  const og = await request.get("/opengraph-image");
  expect(og.status()).toBe(200);
  expect(og.headers()["content-type"]).toContain("image/png");

  const robots = await request.get("/robots.txt");
  expect(robots.status()).toBe(200);
  expect(robots.headers()["cache-control"]).toContain("max-age=3600");
  const robotsText = await robots.text();
  expect(robotsText).toContain("Disallow: /api/");
  expect(robotsText).toContain("sitemap.xml");

  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  expect(sitemap.headers()["cache-control"]).toContain("max-age=3600");
  const sitemapText = await sitemap.text();
  expect(sitemapText).toContain("https://www.jameslimzz.me/offload");
  expect(sitemapText).toContain("https://www.jameslimzz.me/offload/privacy");

  const manifest = await request.get("/manifest.webmanifest");
  expect(manifest.status()).toBe(200);
  const manifestJson = (await manifest.json()) as { theme_color?: string };
  expect(manifestJson.theme_color).toBe("#0e0b1e");
});

test("landmarks, skip link, no-JS skills accordion, and 404 page are accessible", async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({ baseURL, javaScriptEnabled: false });
  await page.goto("/");

  await expect(page.locator('a[href="#main-content"]')).toHaveText(
    "Skip to content",
  );
  await expect(page.locator("main aside")).toHaveCount(0);

  const firstSkill = page.locator("#skills details").first();
  await expect(firstSkill).not.toHaveAttribute("open", "");
  await firstSkill.locator("summary").click();
  await expect(firstSkill).toHaveAttribute("open", "");

  await page.goto("/this-route-does-not-exist");
  await expect(page.locator("a button")).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Back home" })).toHaveAttribute(
    "href",
    "/",
  );
  await page.close();
});

test("scroll progress bar starts at zero under reduced motion and fills on scroll", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const scaleAtTop = await page
    .locator(".scroll-progress-bar")
    .evaluate((el) => {
      const t = getComputedStyle(el).transform;
      return t === "none" ? 1 : new DOMMatrixReadOnly(t).a;
    });
  expect(scaleAtTop).toBeLessThan(0.05);
  await page.evaluate(() =>
    window.scrollTo(0, document.documentElement.scrollHeight),
  );
  await expect
    .poll(() =>
      page.locator(".scroll-progress-bar").evaluate((el) => {
        const t = getComputedStyle(el).transform;
        return t === "none" ? 1 : new DOMMatrixReadOnly(t).a;
      }),
    )
    .toBeGreaterThan(0.95);
});
