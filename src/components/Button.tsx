import React from "react";
import { cx } from "@/utils/cx";
import styles from "./Button.module.css";

export const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>> = ({
  className,
  ...props
}) => <button className={cx(styles.button, className)} {...props} />;
