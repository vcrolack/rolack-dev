import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import { DEFAULT_LANG, LANGS, localizePath, stripLangPrefix } from "./config";
import { useI18n } from "./useI18n";

/** Finds a head element by selector, creating it with the given attributes. */
const headElement = <K extends "meta" | "link">(
  tag: K,
  selector: string,
  attributes: Record<string, string>,
) => {
  let element = document.head.querySelector<HTMLElementTagNameMap[K]>(selector);
  if (!element) {
    element = document.createElement(tag);
    Object.entries(attributes).forEach(([name, value]) =>
      element!.setAttribute(name, value),
    );
    document.head.appendChild(element);
  }
  return element;
};

/**
 * Keeps the document head in the current language: title, description, and
 * hreflang links pointing to the current page in every language.
 */
export const DocumentMeta = () => {
  const { t } = useI18n();
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = t.meta.title;
    headElement("meta", 'meta[name="description"]', {
      name: "description",
    }).content = t.meta.description;
  }, [t]);

  useEffect(() => {
    const appPath = stripLangPrefix(pathname);
    const url = (lang: (typeof LANGS)[number]) =>
      `${window.location.origin}${localizePath(appPath, lang)}`;

    const alternates = [
      ...LANGS.map((lang) => ({ hreflang: lang, href: url(lang) })),
      { hreflang: "x-default", href: url(DEFAULT_LANG) },
    ];
    alternates.forEach(({ hreflang, href }) => {
      headElement("link", `link[rel="alternate"][hreflang="${hreflang}"]`, {
        rel: "alternate",
        hreflang,
      }).href = href;
    });
  }, [pathname]);

  return null;
};
