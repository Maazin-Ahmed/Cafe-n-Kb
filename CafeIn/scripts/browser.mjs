import { chromium } from "playwright-core";
import { preview } from "vite";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";

const widths = [
  320, 360, 375, 390, 414, 480, 640, 768, 820, 1024, 1280, 1440, 1920, 2560,
];
const captures = new Set([390, 768, 1024, 1440, 1920]);
const browser = await chromium.launch({ channel: "chrome" });
let server;
try {
  server = await preview({ preview: { host: "127.0.0.1", open: false } });
  const page = await browser.newPage({ baseURL: server.resolvedUrls.local[0] });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("requestfailed", (r) => errors.push(r.url()));
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  await mkdir("docs/screenshots", { recursive: true });
  for (const width of widths) {
    await page.setViewportSize({ width, height: width < 640 ? 844 : 1000 });
    for (const path of [
      "/",
      "/menu",
      "/about",
      "/gallery",
      "/contact",
      "/missing",
    ]) {
      await page.goto(path);
      await page.waitForSelector("h1");
      await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all(
          [...document.images].map((img) => {
            img.loading = "eager";
            return img.decode();
          }),
        );
      });
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        path + " overflows at " + width,
      );

      if (captures.has(width))
        await page.screenshot({
          fullPage: true,
          path:
            "docs/screenshots/" +
            (path.slice(1) || "home") +
            "-" +
            width +
            ".png",
        });
      await page.reload();
      await page.waitForSelector("h1");
      if (path === "/gallery") {
        const opener = page.locator(".gallery button").first();
        await opener.click();
        await page.waitForSelector(".lightbox[open]");
        await page.keyboard.press("ArrowRight");
        await page.keyboard.press("Escape");
        await page.waitForSelector(".lightbox", { state: "hidden" });
        assert(await opener.evaluate((el) => el === document.activeElement));
      }
      if (path !== "/") continue;
      if (width < 960) {
        const toggle = page.getByRole("button", { name: "Open navigation" });
        await toggle.click();
        await page.keyboard.press("Escape");
        await page.waitForSelector("dialog", { state: "hidden" });
        assert(await toggle.evaluate((el) => el === document.activeElement));
        await toggle.click();
        await page.click('dialog a[href="/menu"]');
      } else await page.click('main a[href="/menu"]');
      await page.waitForURL("**/menu");
      await page.waitForSelector("dialog", { state: "hidden" });
    }
    console.log(width, "passed");
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  if (server) await server.close();
}
