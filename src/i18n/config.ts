export const LANGS = ["en", "es"] as const;

export type Lang = (typeof LANGS)[number];

/** The default language is served at the root, without a URL prefix. */
export const DEFAULT_LANG: Lang = "en";

/** A value written in every language, such as a translated text. */
export type Localized<T> = Record<Lang, T>;

/** Each language's name, written in that language. */
export const LANG_NAMES: Record<Lang, string> = {
  en: "English",
  es: "Español",
};

/** URL prefix of a language: "" for the default one, "/es" for Spanish. */
export const langPrefix = (lang: Lang) =>
  lang === DEFAULT_LANG ? "" : `/${lang}`;

/** URL of an app path ("/experience") in a language ("/es/experience"). */
export const localizePath = (path: string, lang: Lang) => {
  const prefix = langPrefix(lang);
  if (!prefix) return path;
  return path === "/" ? prefix : `${prefix}${path}`;
};

/** App path of a URL path: removes its language prefix, if it has one. */
export const stripLangPrefix = (pathname: string) => {
  for (const lang of LANGS) {
    const prefix = langPrefix(lang);
    if (prefix && (pathname === prefix || pathname.startsWith(`${prefix}/`))) {
      return pathname.slice(prefix.length) || "/";
    }
  }
  return pathname;
};
