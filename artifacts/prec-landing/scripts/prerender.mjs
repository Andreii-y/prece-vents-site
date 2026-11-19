import { execFileSync } from "node:child_process";
import { createServer as createHttpServer } from "node:http";
import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import puppeteer from "puppeteer-core";
import React from "react";
import { renderToString } from "react-dom/server";
import { createServer as createViteServer } from "vite";

const artifactDir = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);
const publicDir = path.join(artifactDir, "dist", "public");
const appShell = await readFile(path.join(publicDir, "index.html"), "utf8");
const manifest = JSON.parse(
  await readFile(path.join(publicDir, ".vite", "manifest.json"), "utf8"),
);
const productionAssetPaths = buildProductionAssetPaths(manifest);
let routes = [];
const vite = await createViteServer({
  configFile: path.join(artifactDir, "vite.config.ts"),
  appType: "custom",
  server: { middlewareMode: true },
});

try {
  const { default: App, PUBLIC_ROUTE_PATHS } =
    await vite.ssrLoadModule("/src/App.tsx");
  const {
    ROUTE_METADATA,
    SITE_NAME,
    SITE_URL,
    SOCIAL_IMAGE_URL,
  } =
    await vite.ssrLoadModule("/src/lib/seo.ts");
  routes = [...PUBLIC_ROUTE_PATHS];

  await validateSitemap(routes, SITE_URL);

  for (const route of routes) {
    const metadata = ROUTE_METADATA[route];
    const canonicalUrl = new URL(metadata.path, SITE_URL).toString();
    const appHtml = renderToString(React.createElement(App, { ssrPath: route }));
    let html = appShell
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(metadata.title)}</title>`)
      .replace(
        /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
        `<meta name="description" content="${escapeHtml(metadata.description)}" />`,
      )
      .replace(
        /<link rel="canonical" href="[^"]*"\s*\/>/,
        `<link rel="canonical" href="${canonicalUrl}" />`,
      )
      .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

    const socialValues = {
      'property="og:url"': canonicalUrl,
      'property="og:title"': metadata.title,
      'property="og:description"': metadata.description,
      'property="og:image"': SOCIAL_IMAGE_URL,
      'property="og:site_name"': SITE_NAME,
      'property="og:locale"': "en_PH",
      'name="twitter:url"': canonicalUrl,
      'name="twitter:title"': metadata.title,
      'name="twitter:description"': metadata.description,
      'name="twitter:image"': SOCIAL_IMAGE_URL,
    };

    for (const [selector, value] of Object.entries(socialValues)) {
      html = replaceMetaContent(html, selector, value);
    }

    html = replaceDevAssetPaths(html, productionAssetPaths, route);

    if (route !== "/") {
      html = html.replace(
        /\s*<!-- Structured Data -->\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/,
        "",
      );
    }
    const outputPath =
      route === "/"
        ? path.join(publicDir, "index.html")
        : path.join(publicDir, route.slice(1), "index.html");

    await mkdir(path.dirname(outputPath), { recursive: true });
    await writeFile(outputPath, html);
    console.log(`Pre-rendered ${route}`);
  }
} finally {
  await vite.close();
}

async function validateSitemap(routes, siteUrl) {
  const sitemap = await readFile(
    path.join(artifactDir, "public", "sitemap.xml"),
    "utf8",
  );
  const sitemapPaths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    ([, location]) => new URL(location).pathname.replace(/\/$/, "") || "/",
  );
  const expectedPaths = routes.map((route) => route.replace(/\/$/, "") || "/");

  if (
    sitemapPaths.length !== expectedPaths.length ||
    expectedPaths.some((route) => !sitemapPaths.includes(route))
  ) {
    throw new Error(
      `public/sitemap.xml must contain exactly these public routes: ${expectedPaths.join(", ")}`,
    );
  }

  for (const location of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    if (new URL(location[1]).origin !== new URL(siteUrl).origin) {
      throw new Error(`Sitemap URL must use the canonical origin ${siteUrl}`);
    }
  }
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function replaceMetaContent(html, selector, value) {
  const escapedSelector = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(
    `<meta\\s+${escapedSelector}\\s+content="[^"]*"\\s*\\/>`,
  );
  return html.replace(
    pattern,
    `<meta ${selector} content="${escapeHtml(value)}" />`,
  );
}

function buildProductionAssetPaths(manifest) {
  const assets = new Map();
  const basePath = `/${(process.env.BASE_PATH ?? "/")
    .replace(/^\/+|\/+$/g, "")}`;
  const normalizedBasePath = basePath === "/" ? "" : basePath;

  for (const [key, entry] of Object.entries(manifest)) {
    if (!entry.file) {
      continue;
    }

    // JS/CSS chunk entries carry `src` (the originating source file path).
    // Pure asset entries (images, fonts, etc.) have no `src` field at all —
    // for those, the manifest key itself IS the resolved source path.
    // The previous version only ever read `entry.src`, so every image
    // manifest entry was silently skipped, leaving dev-only asset paths
    // baked into the pre-rendered production HTML (→ 404s in production).
    const sourcePath = decodeAssetPath(entry.src ?? key);
    const marker = "assets/attached_assets/";
    const markerIndex = sourcePath.indexOf(marker);

    if (markerIndex === -1) {
      continue;
    }

    const attachedAssetPath = sourcePath.slice(markerIndex + marker.length);
    assets.set(
      attachedAssetPath,
      `${normalizedBasePath}/${entry.file.replace(/^\/+/, "")}`,
    );
  }

  return assets;
}

function replaceDevAssetPaths(html, assets, route) {
  const missingAssets = new Set();
  const updatedHtml = html.replace(
    /\/@fs\/[^"'<>\\s)]*?\/assets\/attached_assets\/([^"'<>\\s)]+)/g,
    (match, encodedAssetPath) => {
      const assetPath = decodeAssetPath(encodedAssetPath);
      const productionPath = assets.get(assetPath);

      if (!productionPath) {
        missingAssets.add(assetPath);
        return match;
      }

      return productionPath;
    },
  );

  for (const assetPath of missingAssets) {
    console.warn(
      `No production manifest entry for pre-rendered asset "${assetPath}" on ${route}`,
    );
  }

  return updatedHtml;
}

function decodeAssetPath(value) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".avif": "image/avif",
  ".gif": "image/gif",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

const server = createHttpServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(
      new URL(request.url ?? "/", "http://localhost").pathname,
    );
    const relativePath = pathname.replace(/^\/+/, "");
    let requestedPath = path.resolve(publicDir, relativePath);
    const isInsidePublicDir =
      requestedPath === publicDir ||
      requestedPath.startsWith(`${publicDir}${path.sep}`);

    if (!isInsidePublicDir) {
      response.writeHead(403).end("Forbidden");
      return;
    }

    const fileInfo = await stat(requestedPath).catch(() => null);
    if (!fileInfo?.isFile()) {
      requestedPath =
        pathname === "/"
          ? path.join(publicDir, "index.html")
          : path.join(publicDir, relativePath, "index.html");
    }

    const body = await readFile(requestedPath);

    response.writeHead(200, {
      "Content-Type":
        contentTypes[path.extname(requestedPath).toLowerCase()] ??
        "application/octet-stream",
    });
    response.end(body);
  } catch {
    if (!response.headersSent) {
      response.writeHead(404);
    }
    response.end("Not found");
  }
});

await new Promise((resolve, reject) => {
  server.once("error", reject);
  server.listen(0, "127.0.0.1", resolve);
});

const address = server.address();
if (!address || typeof address === "string") {
  server.close();
  throw new Error("Could not determine pre-render server port");
}

let browser;
const validatedImageUrls = new Set();

try {
  const executablePath =
    process.env.CHROME_PATH ??
    execFileSync("sh", ["-c", "command -v chromium"], {
      encoding: "utf8",
    }).trim();

  browser = await puppeteer.launch({
    executablePath,
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  for (const route of routes) {
    const page = await browser.newPage();
    const hydrationErrors = [];
    const failedImages = [];

    page.on("console", (message) => {
      if (/hydration|did not match/i.test(message.text())) {
        hydrationErrors.push(message.text());
      }
    });
    page.on("pageerror", (error) => {
      hydrationErrors.push(error.message);
    });
    page.on("response", (response) => {
      if (response.request().resourceType() === "image" && response.status() >= 400) {
        failedImages.push(`${response.status()} ${response.url()}`);
      }
    });

    try {
      await page.goto(`http://127.0.0.1:${address.port}${route}`, {
        waitUntil: "domcontentloaded",
      });
      await page.waitForSelector('html[data-hydrated="true"]');

      if (hydrationErrors.length > 0) {
        throw new Error(
          `Hydration failed for ${route}:\n${hydrationErrors.join("\n")}`,
        );
      }

      console.log(`Hydrated ${route}`);

      if (route === "/" || route === "/4th-edition") {
        const imageUrls = await page.$$eval(
          "img, picture source",
          (elements) => elements.flatMap((element) => {
            const urls = [];
            const src = element.getAttribute("src");
            const srcset = element.getAttribute("srcset");
            if (src) urls.push(new URL(src, document.baseURI).href);
            if (srcset) {
              for (const candidate of srcset.split(",")) {
                const url = candidate.trim().replace(/\s+\d+(?:\.\d+)?[wx]$/, "");
                urls.push(new URL(url, document.baseURI).href);
              }
            }
            return urls;
          }),
        );

        // Check every local candidate, including images not yet requested by
        // native lazy loading and responsive picture sources not selected here.
        for (const url of new Set(imageUrls)) {
          if (!url.startsWith(`http://127.0.0.1:${address.port}/`)) continue;
          if (validatedImageUrls.has(url)) continue;
          const response = await fetch(url);
          await response.arrayBuffer();
          if (!response.ok || !response.headers.get("content-type")?.startsWith("image/")) {
            throw new Error(`Invalid image on ${route}: ${response.status} ${url}`);
          }
          validatedImageUrls.add(url);
        }

        if (failedImages.length > 0) {
          throw new Error(`Image requests failed on ${route}:\n${failedImages.join("\n")}`);
        }
        console.log(`Validated image URLs for ${route} (including lazy/responsive candidates)`);
      }
    } finally {
      await page.close();
    }
  }
} finally {
  await browser?.close();
  await new Promise((resolve) => server.close(resolve));
}
