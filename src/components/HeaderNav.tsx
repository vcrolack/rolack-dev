import { Fragment, useState, type CSSProperties } from "react";
import { NavLink } from "react-router-dom";
import logo from "@assets/img/nav-logo/logo-buenoo.svg";

import { useScreenSize } from "@hooks/useScreenSize";
import { cx } from "@/utils/cx";
import styles from "./HeaderNav.module.css";

const LINKS = [
  { to: "/home", label: "Home" },
  { to: "/experience", label: "Experience" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/contact", label: "Contact" },
];

const linkClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? styles.activated : "";

export const HeaderNav = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isMobile } = useScreenSize();

  const logoBlock = (
    <div className={styles.logo}>
      <img src={logo} alt="logo header" />
    </div>
  );

  return (
    <header className={styles.header}>
      {!isMobile && (
        <>
          {logoBlock}
          <nav>
            <ul>
              {LINKS.map(({ to, label }) => (
                <li key={to}>
                  <NavLink to={to} className={linkClass}>
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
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
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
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
              <hr />
              {LINKS.map(({ to, label }, index) => (
                <Fragment key={to}>
                  <li style={{ "--i": index } as CSSProperties}>
                    <NavLink
                      to={to}
                      className={linkClass}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {label}
                    </NavLink>
                  </li>
                  <hr />
                </Fragment>
              ))}
            </ul>
          </div>
        </>
      )}
    </header>
  );
};
