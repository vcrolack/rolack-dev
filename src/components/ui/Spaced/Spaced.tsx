import React from "react";
import styles from "./Spaced.module.css";

/**
 * The spaced-out capitals of section titles ("E X P E R I E N C E"), drawn
 * with CSS so screen readers read the word instead of its letters.
 */
export const Spaced: React.FC<{ children: string }> = ({ children }) => (
  <span className={styles.spaced}>{children}</span>
);
