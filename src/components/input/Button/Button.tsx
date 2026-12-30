import React from "react";
import { cx } from "@/utils/cx";
import styles from "./Button.module.css";

export const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>> = ({
  className,
  ...props
}) => <button className={cx(styles.button, className)} {...props} />;

/** A link styled as a button, for navigation and downloads. */
export const ButtonLink: React.FC<
  React.AnchorHTMLAttributes<HTMLAnchorElement>
> = ({ className, ...props }) => (
  <a className={cx(styles.button, styles.link, className)} {...props} />
);
