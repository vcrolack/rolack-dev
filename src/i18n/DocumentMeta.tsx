import { useEffect } from "react";
import { useLocation } from "react-router";

import { pageMeta } from "./meta";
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
 * Keeps the document head in step with the current page and language:
 * title, description, canonical URL and hreflang links. The build writes the
 * same head, plus the link preview tags, into each route's HTML (see meta.ts).
 */
export const DocumentMeta = () => {
  const { lang } = useI18n();
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = pageMeta(lang, pathname);

    document.title = meta.title;
    headElement("meta", 'meta[name="description"]', {
      name: "description",
    }).content = meta.description;
    headElement("link", 'link[rel="canonical"]', {
      rel: "canonical",
    }).href = meta.canonical;
    meta.alternates.forEach(({ hreflang, href }) => {
      headElement("link", `link[rel="alternate"][hreflang="${hreflang}"]`, {
        rel: "alternate",
        hreflang,
      }).href = href;
    });
  }, [lang, pathname]);

  return null;
};
