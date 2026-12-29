import { createContext, useEffect, useMemo, type ReactNode } from "react";

import { localizePath, type Lang, type Localized } from "./config";
import { en, type Dictionary } from "./dictionaries/en";
import { es } from "./dictionaries/es";

const DICTIONARIES: Record<Lang, Dictionary> = { en, es };

export interface I18nContextValue {
  lang: Lang;
  /** UI strings of the current language. */
  t: Dictionary;
  /** URL of an app path ("/experience") in the current language. */
  localePath: (path: string) => string;
  /** The current language's version of a localized value. */
  localize: <T>(value: Localized<T>) => T;
}

export const I18nContext = createContext<I18nContextValue | null>(null);

interface Props {
  lang: Lang;
  children: ReactNode;
}

export const I18nProvider = ({ lang, children }: Props) => {
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo<I18nContextValue>(
    () => ({
      lang,
      t: DICTIONARIES[lang],
      localePath: (path) => localizePath(path, lang),
      localize: (value) => value[lang],
    }),
    [lang],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};
