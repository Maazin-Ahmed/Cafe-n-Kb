import { JSDOM } from "jsdom";
import fs from "node:fs";
import assert from "node:assert/strict";
import axe from "axe-core";

const html = fs.readFileSync("dist/index.html", "utf8");
const js = fs.readFileSync(
  "dist" + html.match(/src="(\/assets\/[^"]+.js)"/)[1],
  "utf8",
);
async function run(path) {
  const response = fs.readFileSync(
    "dist" + (path === "/" ? "/index" : path) + ".html",
    "utf8",
  );
  const dom = new JSDOM(response, {
    url: "https://cafein.test" + path,
    runScripts: "outside-only",
    pretendToBeVisual: true,
  });
  const w = dom.window,
    d = w.document;
  Object.assign(w, {
    TextEncoder,
    TextDecoder,
    Request,
    Response,
    Headers,
    fetch,
    scrollTo() {},
    matchMedia: () => ({ addEventListener() {}, removeEventListener() {} }),
  });
  Object.assign(w.HTMLDialogElement.prototype, {
    close() {
      if (this.open) {
        this.open = false;
        this.dispatchEvent(new w.Event("close"));
      }
    },
    showModal() {
      this.open = true;
    },
  });
  const errors = [];
  w.addEventListener("error", (e) => errors.push(e.message));
  w.eval(js);
  const tick = () => new Promise((r) => setTimeout(r, 80));
  await tick();
  assert.equal(d.querySelectorAll("h1").length, 1);
  console.log(path, d.title);
  for (const a of d.links) {
    if (a.getAttribute("href") === "#main") continue;
    if (a.origin === w.location.origin)
      assert(
        ["/", "/menu", "/contact", "/gallery", "/about", "/menu.png"].includes(
          a.pathname,
        ),
      );
    else assert(["https:", "tel:"].includes(a.protocol));
  }
  assert.equal(d.querySelectorAll("title").length, 1);
  assert.equal(d.querySelectorAll('meta[name="description"]').length, 1);
  assert.equal(
    d.querySelectorAll('script[type="application/ld+json"]').length,
    path === "/404" ? 0 : 1,
  );
  if (!fs.readFileSync("dist/robots.txt", "utf8").includes("Allow: /"))
    assert.equal(
      d.querySelector('meta[name="robots"]').content,
      "noindex,nofollow",
    );
  for (const img of d.images) {
    assert(fs.existsSync("dist" + img.getAttribute("src")));
    assert(img.hasAttribute("alt"));
  }
  w.eval(axe.source);
  const scan = await w.axe.run(d, {
    rules: { "color-contrast": { enabled: false } },
  });
  assert.deepEqual(
    Array.from(scan.violations, (v) => v.id),
    [],
  );
  if (path === "/menu") {
    const count = () => d.querySelectorAll(".dish").length;
    assert.equal(count(), 50);
    assert(
      fs.existsSync(
        "dist" + d.querySelector('a[href="/menu.png"]').getAttribute("href"),
      ),
    );
    const prices = Array.from(
      d.querySelectorAll(".dish span"),
      (el) => el.textContent,
    );
    assert.deepEqual(
      prices,
      [
        "15 30 40 40 40 30 40 40 70 40/60",
        "80 100 120 60 90 60 70 100 120 140 120 140 150 80 100 120 120 20 30",
        "50 60 50 60 40 50 50 60",
        "70 80 100",
        "100/160 120 140 160 160 240 100 240 60 40",
      ]
        .join(" ")
        .split(" ")
        .map((row) =>
          row
            .split("/")
            .map((n) => "₹" + n)
            .join(" / "),
        ),
    );
    d.querySelector(".filters button:last-child").click();
    await tick();
    assert.equal(count(), 10);
    assert.equal(w.location.search, "?category=friday");
    const input = d.querySelector("input");
    const search = async (value) => {
      Object.getOwnPropertyDescriptor(
        w.HTMLInputElement.prototype,
        "value",
      ).set.call(input, value);
      input.dispatchEvent(new w.Event("input", { bubbles: true }));
      await tick();
    };
    await search("CHICKEN BIRYANI");
    assert.equal(count(), 1);
    await search("no results");
    assert.equal(count(), 0);
    assert.match(d.querySelector("[role=status]").textContent, /No matching/);
    d.querySelector("main button.action").click();
    await tick();
    assert.equal(count(), 50);
    assert(!w.location.search);
  }
  if (path === "/contact") {
    assert(!d.querySelector("iframe"));
    for (const target of [
      "tel:+917517388458",
      "https://wa.me/917517388458",
      "https://share.google/GUHiej4EQ7xKSWj2I",
    ])
      assert(d.querySelector('main a[href="' + target + '"]'));
    assert(
      decodeURIComponent(d.querySelector("main a.button").href).includes(
        "Filli Bites, Kausar Baugh, Pune",
      ),
    );
  }
  if (path === "/gallery") {
    const btn = d.querySelector(".gallery button");
    btn.click();
    await tick();
    const dialog = d.querySelector(".lightbox");
    assert(dialog.open);
    const current = () => dialog.querySelector("img").src;
    const first = current();
    dialog.querySelector('[aria-label="Next image"]').click();
    await tick();
    assert.notEqual(current(), first);
    dialog.dispatchEvent(
      new w.KeyboardEvent("keydown", { bubbles: true, key: "ArrowLeft" }),
    );
    await tick();
    assert.equal(current(), first);
    dialog.querySelector('[aria-label="Previous image"]').click();
    await tick();
    assert.equal(
      current(),
      Array.from(d.querySelectorAll(".gallery button img")).at(-1).src,
    );
    dialog.querySelector('[aria-label="Close image"]').click();
    await tick();
    assert(!dialog.open);
    assert.equal(d.activeElement, btn);
    d.querySelector(".filters button:last-child").click();
    await tick();
    assert(d.querySelectorAll(".gallery img").length > 0);
  }
  if (path === "/") {
    for (const image of d.images)
      assert(fs.existsSync("dist" + image.getAttribute("src")));
    d.querySelector('.category-link[href="/menu?category=breakfast"]').click();
    await tick();
    assert.equal(d.querySelectorAll(".dish").length, 19);
    d.querySelector('footer a[href="/"]').click();
    await tick();
    d.querySelector("button").click();
    await tick();
    assert(d.querySelector("dialog").open);
    d.querySelector('dialog a[href="/menu"]').click();
    await tick();
    assert(!d.querySelector("dialog").open);
    assert.equal(w.location.pathname, "/menu");
    for (const a of d.querySelectorAll("footer nav a")) {
      a.click();
      await tick();
      assert.equal(a.pathname, w.location.pathname);
      assert.equal(a.getAttribute("aria-current"), "page");
    }
  }
  if (path === "/404") {
    d.querySelector("main a").click();
    await tick();
    assert.equal(w.location.pathname, "/");
  }
  assert.deepEqual(errors, []);
  console.log("passed");
  w.close();
}

for (const path of ["/", "/menu", "/about", "/contact", "/gallery", "/404"])
  await run(path);
