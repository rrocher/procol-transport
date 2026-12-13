import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");
const distDir = join(root, "dist");
const ssrEntry = join(root, "dist-ssr", "entry-server.js");

const { render, APP_ROUTES, REDIRECT_ROUTES, SITE_ORIGIN } = await import(
  pathToFileURL(ssrEntry).href
);

const template = readFileSync(join(distDir, "index.html"), "utf8");
const buildDate = new Date().toISOString().slice(0, 10);

const writeHtml = (relativePath, html) => {
  const outPath = join(distDir, relativePath);
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, html, "utf8");
};

const renderPage = (url) => {
  const { html, head, lang } = render(url);
  return template
    .replace(/<html[^>]*>/, `<html lang="${lang}">`)
    .replace("<!--app-head-->", head)
    .replace("<!--app-html-->", html);
};

console.log(`Prerendering ${APP_ROUTES.length} routes...`);

for (const route of APP_ROUTES) {
  const page = renderPage(route.path);
  if (route.path === "/") {
    writeHtml("index.html", page);
  } else {
    const folder = route.path.replace(/^\//, "");
    writeHtml(join(folder, "index.html"), page);
  }
  console.log(`  ✓ ${route.path}`);
}

const notFound = renderPage("/404-not-found-prerender");
writeHtml("404.html", notFound);
console.log("  ✓ /404.html");

for (const redirect of REDIRECT_ROUTES) {
  const target = `${SITE_ORIGIN}${redirect.to}`;
  const html = `<!doctype html>
<html lang="fr">
  <head>
    <meta charset="UTF-8" />
    <meta http-equiv="refresh" content="0;url=${redirect.to}" />
    <link rel="canonical" href="${target}" />
    <meta name="robots" content="noindex,follow" />
    <title>Redirecting…</title>
    <script>location.replace(${JSON.stringify(redirect.to)})</script>
  </head>
  <body>
    <p><a href="${redirect.to}">Continue</a></p>
  </body>
</html>
`;
  const folder = redirect.from.replace(/^\//, "");
  writeHtml(join(folder, "index.html"), html);
  console.log(`  ✓ redirect ${redirect.from} → ${redirect.to}`);
}

const indexable = APP_ROUTES.filter((route) => route.indexable);
const sitemapUrls = indexable
  .map((route) => {
    const loc = route.path === "/" ? SITE_ORIGIN : `${SITE_ORIGIN}${route.path}`;
    const altFr =
      route.lang === "fr"
        ? loc
        : route.alternatePath === "/"
          ? SITE_ORIGIN
          : `${SITE_ORIGIN}${route.alternatePath}`;
    const altEn =
      route.lang === "en"
        ? loc
        : route.alternatePath === "/"
          ? SITE_ORIGIN
          : `${SITE_ORIGIN}${route.alternatePath}`;
    return `  <url>
    <loc>${loc}</loc>
    <lastmod>${buildDate}</lastmod>
    <xhtml:link rel="alternate" hreflang="fr-CA" href="${altFr}" />
    <xhtml:link rel="alternate" hreflang="en-CA" href="${altEn}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${altFr}" />
  </url>`;
  })
  .join("\n");

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemapUrls}
</urlset>
`;
writeFileSync(join(distDir, "sitemap.xml"), sitemap, "utf8");
console.log("  ✓ sitemap.xml");

const robotsSource = join(root, "public", "robots.txt");
let robots = existsSync(robotsSource)
  ? readFileSync(robotsSource, "utf8").trimEnd()
  : "User-agent: *\nAllow: /";
if (!robots.includes("Sitemap:")) {
  robots += `\n\nSitemap: ${SITE_ORIGIN}/sitemap.xml\n`;
}
writeFileSync(join(distDir, "robots.txt"), robots, "utf8");
console.log("  ✓ robots.txt");

const extensionless = APP_ROUTES.filter((route) => route.path !== "/").map(
  (route) => route.path.replace(/^\//, "")
);
for (const redirect of REDIRECT_ROUTES) {
  extensionless.push(redirect.from.replace(/^\//, ""));
}
writeFileSync(
  join(distDir, "routes.json"),
  JSON.stringify({ extensionless }, null, 2),
  "utf8"
);
console.log("  ✓ routes.json");

console.log("Prerender complete.");
