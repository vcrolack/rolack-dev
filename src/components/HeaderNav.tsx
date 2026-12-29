import { Fragment, useState } from "react";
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
  const { width } = useScreenSize();

  const barClass = cx(styles.bar, isMenuOpen ? styles.clicked : styles.unclicked);

  const logoBlock = (
    <div className={styles.logo}>
      <img src={logo} alt="logo header" />
    </div>
  );

  return (
    <header className={styles.header}>
      {width > 767 && (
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

      {width < 767 && (
        <>
          {logoBlock}
          <div
            className={styles.burger}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <div className={barClass}></div>
            <div className={barClass}></div>
            <div className={barClass}></div>
          </div>
          <div
            className={cx(styles.menu, isMenuOpen ? styles.visible : styles.hidden)}
          >
            <ul>
              <hr />
              {LINKS.map(({ to, label }) => (
                <Fragment key={to}>
                  <li>
                    <NavLink to={to} className={linkClass}>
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
