// Runs after `vite build` and the SSR build: renders every route to static HTML
// so search engines and link previews see the page text without running JavaScript.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const ssrEntry = path.join(root, "dist-ssr", "entry-server.js");
const SITE = "https://www.skolabilijarapecelj.com";

const { routes, render, pageSets, htmlLang } = await import(pathToFileURL(ssrEntry).href);
const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");

const escapeAttr = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// A function replacement keeps "$" in page text from being read as a replace pattern.
function replaceOnce(html, pattern, replacement) {
  const found = typeof pattern === "string" ? html.includes(pattern) : pattern.test(html);
  if (!found) throw new Error(`prerender: ${pattern} not found in index.html`);
  return html.replace(pattern, () => replacement);
}

const fullUrl = (p) => (p === "/" ? `${SITE}/` : `${SITE}${p}`);

for (const route of routes) {
  let html = replaceOnce(template, '<div id="root"></div>', `<div id="root">${render(route)}</div>`);

  // Tell search engines which pages are the same page in Serbian and English.
  const set = pageSets.find((s) => Object.values(s).includes(route.path));
  if (set) {
    const alternates = [
      ...Object.entries(set).map(
        ([lang, p]) => `<link rel="alternate" hreflang="${htmlLang[lang]}" href="${fullUrl(p)}" />`
      ),
      `<link rel="alternate" hreflang="x-default" href="${fullUrl(set.sr)}" />`,
    ].join("\n    ");
    html = replaceOnce(html, "</head>", `${alternates}\n  </head>`);
  }

  // Head tags that differ per language; the Serbian ones are already in index.html.
  const headByLang = {
    en: { locale: "en_US", siteName: "Pecelj Pool School", logoAlt: "Pecelj Pool School logo" },
    ru: { locale: "ru_RU", siteName: "Школа бильярда Пецель", logoAlt: "Логотип Школы бильярда Пецель" },
  };
  const head = headByLang[route.lang];
  if (head) {
    html = replaceOnce(html, '<html lang="sr-Latn">', `<html lang="${htmlLang[route.lang]}">`);
    html = replaceOnce(html, '<meta property="og:locale" content="sr_RS"', `<meta property="og:locale" content="${head.locale}"`);
    html = replaceOnce(html, '<meta property="og:site_name" content="Škola bilijara Pecelj"', `<meta property="og:site_name" content="${escapeAttr(head.siteName)}"`);
    html = replaceOnce(html, '<meta property="og:image:alt" content="Logo Škole bilijara Pecelj"', `<meta property="og:image:alt" content="${escapeAttr(head.logoAlt)}"`);
  }

  if (route.path !== "/") {
    const url = fullUrl(route.path);
    const title = escapeAttr(route.title);
    const description = escapeAttr(route.description);
    const shareDescription = escapeAttr(route.shareDescription ?? route.description);
    html = replaceOnce(html, /<title>.*?<\/title>/, `<title>${title}</title>`);
    html = replaceOnce(html, /<link rel="canonical" href="[^"]*"/, `<link rel="canonical" href="${url}"`);
    html = replaceOnce(html, /<meta property="og:url" content="[^"]*"/, `<meta property="og:url" content="${url}"`);
    html = replaceOnce(html, /<meta name="description" content="[^"]*"/, `<meta name="description" content="${description}"`);
    for (const attr of ['property="og:description"', 'name="twitter:description"']) {
      html = replaceOnce(html, new RegExp(`<meta ${attr} content="[^"]*"`), `<meta ${attr} content="${shareDescription}"`);
    }
    for (const attr of ['property="og:title"', 'name="twitter:title"']) {
      html = replaceOnce(html, new RegExp(`<meta ${attr} content="[^"]*"`), `<meta ${attr} content="${title}"`);
    }
    if (route.jsonLd) {
      const json = JSON.stringify(route.jsonLd).replace(/</g, "\\u003c");
      html = replaceOnce(html, "</head>", `<script type="application/ld+json">${json}</script>\n  </head>`);
    }
  }

  // /casovi-bilijara-beograd -> casovi-bilijara-beograd.html, /en/faq -> en/faq.html, /en -> en.html (same for /ru);
  // served without ".html" via cleanUrls in vercel.json
  const file = route.path === "/" ? "index.html" : `${route.path.slice(1)}.html`;
  fs.mkdirSync(path.dirname(path.join(dist, file)), { recursive: true });
  fs.writeFileSync(path.join(dist, file), html);
  console.log(`prerendered ${route.path}`);
}

fs.rmSync(path.join(root, "dist-ssr"), { recursive: true, force: true });
