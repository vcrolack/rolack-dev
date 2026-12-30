import React from "react";
import styles from "./Title.module.css";

interface TitleProps {
  text: React.ReactNode;
  /** Heading level: a section title by default. It does not change the look. */
  as?: "h2" | "h3";
}

export const Title: React.FC<TitleProps> = ({ text, as: Heading = "h2" }) => {
  return <Heading className={styles.title}>{text}</Heading>;
};
