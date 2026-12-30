import {
  DEFAULT_LANG,
  LANGS,
  localizePath,
  stripLangPrefix,
  type Lang,
} from "./config.ts";
import { en, type Dictionary } from "./dictionaries/en.ts";
import { es } from "./dictionaries/es.ts";

/*
 * The head of every page, shared by the app (DocumentMeta) and the build,
 * which writes it into a static HTML file per route for link previews:
 * LinkedIn, WhatsApp and the like read the HTML and never run JavaScript.
 * Keep this module free of browser APIs and path aliases, since the Vite
 * config imports it, and keep the file extensions on its imports: Vite's
 * native config loader, its planned default, needs them.
 */

/** Production origin: canonical URLs always point here. */
export const SITE_URL = "https://rolackdev.com";

export const SITE_NAME = "Rolack Dev";

const DICTIONARIES: Record<Lang, Dictionary> = { en, es };

/** Pages with their own head. "/home" is an alias of the home page. */
const PAGE_PATHS = {
  home: "/",
  experience: "/experience",
  portfolio: "/portfolio",
  contact: "/contact",
} as const;

type Page = keyof typeof PAGE_PATHS;

/** App paths that serve a page: what the build writes a file for. */
export const META_PATHS = [...Object.values(PAGE_PATHS), "/home"];

/** Locale of each language, in the og:locale format. */
const OG_LOCALES: Record<Lang, string> = { en: "en_US", es: "es_LA" };

/** Link preview image of each language, 1200 × 630, served from /public. */
export const OG_IMAGE = { width: 1200, height: 630 };
const ogImagePath = (lang: Lang) => `/og/og-${lang}.jpg`;

const pageOf = (appPath: string): Page | undefined =>
  appPath === "/home"
    ? "home"
    : (Object.keys(PAGE_PATHS) as Page[]).find(
        (page) => PAGE_PATHS[page] === appPath,
      );

export interface PageMeta {
  lang: Lang;
  title: string;
  description: string;
  /** Absolute URL of this page in this language, without aliases. */
  canonical: string;
  /** The page in every language, plus x-default. */
  alternates: { hreflang: string; href: string }[];
  ogLocale: string;
  ogLocaleAlternates: string[];
  /** Path of the preview image, to be made absolute by the caller. */
  imagePath: string;
  imageAlt: string;
}

/**
 * Head of an app path ("/portfolio") in a language. Unknown paths get the
 * home page's head, as the app redirects them there.
 */
export const pageMeta = (lang: Lang, appPath: string): PageMeta => {
  const t = DICTIONARIES[lang].meta;
  const page = pageOf(stripLangPrefix(appPath)) ?? "home";
  const path = PAGE_PATHS[page];
  const url = (l: Lang) => `${SITE_URL}${localizePath(path, l)}`;
  const { title, description } = page === "home" ? t : t.pages[page];

  return {
    lang,
    title,
    description,
    canonical: url(lang),
    alternates: [
      ...LANGS.map((l) => ({ hreflang: l, href: url(l) })),
      { hreflang: "x-default", href: url(DEFAULT_LANG) },
    ],
    ogLocale: OG_LOCALES[lang],
    ogLocaleAlternates: LANGS.filter((l) => l !== lang).map(
      (l) => OG_LOCALES[l],
    ),
    imagePath: ogImagePath(lang),
    imageAlt: t.imageAlt,
  };
};
