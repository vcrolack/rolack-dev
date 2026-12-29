/**
 * English UI strings: the reference dictionary. Its shape defines the
 * Dictionary type, so every other language must provide the same keys.
 */
export const en = {
  nav: {
    home: "Home",
    experience: "Experience",
    portfolio: "Portfolio",
    contact: "Contact",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    logoAlt: "Rolack Dev logo",
  },
  languageSwitcher: {
    label: "Language",
  },
};

export type Dictionary = typeof en;
