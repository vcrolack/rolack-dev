/** Joins class names, skipping falsy values: cx(styles.a, isActive && styles.b) */
export const cx = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(" ");
