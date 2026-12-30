import { Fragment, useState, type CSSProperties } from "react";
import { NavLink } from "react-router-dom";
import logo from "@assets/img/nav-logo/logo-buenoo.svg";

import { useScreenSize } from "@hooks/useScreenSize";
import { useI18n, type Dictionary } from "@/i18n";
import { cx } from "@/utils/cx";
import { LanguageSwitcher } from "../LanguageSwitcher/LanguageSwitcher";
import styles from "./HeaderNav.module.css";

const LINKS: { path: string; label: keyof Dictionary["nav"] }[] = [
  { path: "/home", label: "home" },
  { path: "/experience", label: "experience" },
  { path: "/portfolio", label: "portfolio" },
  { path: "/contact", label: "contact" },
];

const linkClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? styles.activated : "";

export const HeaderNav = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isMobile } = useScreenSize();
  const { t, localePath } = useI18n();

  const links = LINKS.map(({ path, label }) => ({
    to: localePath(path),
    label: t.nav[label],
  }));

  const logoBlock = (
    <div className={styles.logo}>
      <img src={logo} alt={t.nav.logoAlt} />
    </div>
  );

  return (
    <header className={styles.header}>
      {!isMobile && (
        <>
          {logoBlock}
          <nav>
            <ul>
              {links.map(({ to, label }) => (
                <li key={to}>
                  <NavLink to={to} className={linkClass}>
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <LanguageSwitcher className={styles.language} />
        </>
      )}

      {isMobile && (
        <>
          {logoBlock}
          <div className={styles.burger}>
            <button
              type="button"
              className={cx(styles.burgerButton, isMenuOpen && styles.open)}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
            >
              <span className={styles.bar} />
              <span className={styles.bar} />
              <span className={styles.bar} />
            </button>
          </div>
          <div
            id="mobile-menu"
            className={cx(styles.menu, isMenuOpen && styles.menuOpen)}
          >
            <ul>
              {links.map(({ to, label }, index) => (
                <Fragment key={to}>
                  {index > 0 && <hr />}
                  <li style={{ "--i": index } as CSSProperties}>
                    <NavLink
                      to={to}
                      className={linkClass}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {label}
                    </NavLink>
                  </li>
                </Fragment>
              ))}
            </ul>
            <div className={styles.menuLanguage}>
              <LanguageSwitcher onSelect={() => setIsMenuOpen(false)} />
            </div>
          </div>
        </>
      )}
    </header>
  );
};
