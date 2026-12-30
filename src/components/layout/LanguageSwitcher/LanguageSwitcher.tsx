import { Link, useLocation } from "react-router-dom";

import {
  LANGS,
  LANG_NAMES,
  localizePath,
  stripLangPrefix,
  useI18n,
} from "@/i18n";
import { cx } from "@/utils/cx";
import styles from "./LanguageSwitcher.module.css";

interface Props {
  className?: string;
  /** Called after a language is picked (e.g. to close the mobile menu). */
  onSelect?: () => void;
}

/** Links to the current page in each language. */
export const LanguageSwitcher = ({ className, onSelect }: Props) => {
  const { lang, t } = useI18n();
  const { pathname, search, hash } = useLocation();
  const appPath = stripLangPrefix(pathname);

  return (
    <div
      role="group"
      aria-label={t.languageSwitcher.label}
      className={cx(styles.switcher, className)}
    >
      {LANGS.map((target) => {
        const isActive = target === lang;
        return (
          <Link
            key={target}
            to={`${localizePath(appPath, target)}${search}${hash}`}
            hrefLang={target}
            lang={target}
            aria-label={LANG_NAMES[target]}
            aria-current={isActive ? "true" : undefined}
            className={cx(styles.option, isActive && styles.active)}
            onClick={onSelect}
          >
            {target.toUpperCase()}
          </Link>
        );
      })}
    </div>
  );
};
