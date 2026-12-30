import type { Plugin } from "vite";

import { LANGS, localizePath } from "../src/i18n/config.ts";
import {
  META_PATHS,
  OG_IMAGE,
  SITE_NAME,
  SITE_URL,
  pageMeta,
  type PageMeta,
} from "../src/i18n/meta.ts";

/*
 * Link previews (LinkedIn, WhatsApp, Slack...) come from the HTML the server
 * sends, as those crawlers don't run JavaScript. This plugin writes one copy
 * of index.html per page and language, each with its own head: title,
 * description, canonical, hreflang and Open Graph tags. Netlify serves a file
 * that exists before the SPA fallback in _redirects, and "/es/portfolio"
 * resolves to es/portfolio.html. The app itself does not change.
 */

/**
 * Origin of the preview images. A Netlify deploy preview points at its own
 * copy, so a preview can be checked before the images reach production.
 */
const imageOrigin = () => {
  const { CONTEXT, DEPLOY_PRIME_URL } = process.env;
  return CONTEXT && CONTEXT !== "production" && DEPLOY_PRIME_URL
    ? DEPLOY_PRIME_URL
    : SITE_URL;
};

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

const metaTag = (attribute: "name" | "property", key: string, value: string) =>
  `<meta ${attribute}="${key}" content="${escapeHtml(value)}" />`;

const headTags = (meta: PageMeta, origin: string) => {
  const image = `${origin}${meta.imagePath}`;
  return [
    `<title>${escapeHtml(meta.title)}</title>`,
    metaTag("name", "description", meta.description),
    `<link rel="canonical" href="${meta.canonical}" />`,
    ...meta.alternates.map(
      ({ hreflang, href }) =>
        `<link rel="alternate" hreflang="${hreflang}" href="${href}" />`,
    ),
    metaTag("property", "og:type", "website"),
    metaTag("property", "og:site_name", SITE_NAME),
    metaTag("property", "og:locale", meta.ogLocale),
    ...meta.ogLocaleAlternates.map((locale) =>
      metaTag("property", "og:locale:alternate", locale),
    ),
    metaTag("property", "og:url", meta.canonical),
    metaTag("property", "og:title", meta.title),
    metaTag("property", "og:description", meta.description),
    metaTag("property", "og:image", image),
    metaTag("property", "og:image:width", String(OG_IMAGE.width)),
    metaTag("property", "og:image:height", String(OG_IMAGE.height)),
    metaTag("property", "og:image:alt", meta.imageAlt),
    metaTag("name", "twitter:card", "summary_large_image"),
    metaTag("name", "twitter:title", meta.title),
    metaTag("name", "twitter:description", meta.description),
    metaTag("name", "twitter:image", image),
    metaTag("name", "twitter:image:alt", meta.imageAlt),
  ];
};

/** The built index.html with the head of one page in one language. */
export const renderPage = (html: string, meta: PageMeta, origin: string) => {
  const tags = headTags(meta, origin)
    .map((tag) => `    ${tag}\n`)
    .join("");
  return html
    .replace(/<html lang="[^"]*"/, `<html lang="${meta.lang}"`)
    .replace(/\s*<title>[\s\S]*?<\/title>/, "")
    .replace(/\s*<meta\s+name="description"[\s\S]*?\/>/, "")
    .replace(/\s*<\/head>/, `\n${tags}  </head>`);
};

/** File of a URL path: "/" → index.html, "/es/portfolio" → es/portfolio.html. */
export const fileOf = (urlPath: string) =>
  urlPath === "/" ? "index.html" : `${urlPath.slice(1)}.html`;

export const socialPreviews = (): Plugin => ({
  name: "social-previews",
  apply: "build",
  generateBundle: {
    order: "post",
    handler(_options, bundle) {
      const index = bundle["index.html"];
      if (index?.type !== "asset" || typeof index.source !== "string") {
        this.error("social-previews: the built index.html was not found");
      }
      const html = index.source as string;
      const origin = imageOrigin();

      for (const lang of LANGS) {
        for (const appPath of META_PATHS) {
          const urlPath = localizePath(appPath, lang);
          const source = renderPage(html, pageMeta(lang, urlPath), origin);
          const fileName = fileOf(urlPath);

          if (fileName === "index.html") index.source = source;
          else this.emitFile({ type: "asset", fileName, source });
        }
      }
    },
  },
});
