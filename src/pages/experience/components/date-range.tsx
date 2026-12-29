// src/components/experience/DateRange.tsx
import { rangeLabel } from "../utils/date";
import styles from "./Timeline.module.css";
export function DateRange({ start, end }: { start: string; end?: string }) {
  return <time className={styles.dates}>{rangeLabel(start, end)}</time>;
}
