import { build, loadEnv } from "vite";
import { readFile, writeFile } from "node:fs/promises";
import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const outDir = "node_modules/.cafein-render";
await build({
  build: {
    ssr: "src/render.tsx",
    outDir,
    emptyOutDir: true,
    copyPublicDir: false,
  },
});
const { paths, render, origin, canPublish } = await import(
  pathToFileURL(resolve(outDir, "render.js"))
);
if (loadEnv("production", process.cwd()).VITE_CONTENT_APPROVED === "true") {
  assert(
    canPublish,
    "Cannot approve a build with missing visit details, menu categories or artwork",
  );
  assert(origin, "Set the confirmed HTTPS domain for release");
}
if (origin) {
  const url = new URL(origin);
  assert(
    url.protocol === "https:" &&
      url.origin === origin &&
      url.hostname.includes(".") &&
      url.hostname !== "127.0.0.1",
    "Use a public HTTPS origin without a trailing slash",
  );
  assert(
    !process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production",
    "Preview deployments must be noindex",
  );
}
const shell = await readFile("dist/index.html", "utf8");
for (const path of [...paths, "/404"]) {
  const body = render(path);
  const split = body.indexOf("<header");
  assert(split >= 0);
  const html = shell
    .replace("</head>", () => body.slice(0, split) + "</head>")
    .replace(
      '<div id="root"></div>',
      () =>
        '<div id="root" data-route="' +
        path +
        '">' +
        body.slice(split) +
        "</div>",
    );
  await writeFile("dist" + (path === "/" ? "/index" : path) + ".html", html);
}
await writeFile(
  "dist/robots.txt",
  origin
    ? "User-agent: *\nAllow: /\nSitemap: " + origin + "/sitemap.xml\n"
    : "User-agent: *\nDisallow: /\n",
);
await writeFile(
  "dist/sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    (origin
      ? paths
          .map((path) => "<url><loc>" + origin + path + "</loc></url>")
          .join("\n")
      : "") +
    "</urlset>\n",
);
