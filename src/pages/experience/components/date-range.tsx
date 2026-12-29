import { useI18n } from "@/i18n";
import { rangeLabel } from "../utils/date";
import styles from "./Timeline.module.css";

export function DateRange({ start, end }: { start: string; end?: string }) {
  const { lang, t } = useI18n();

  return (
    <time className={styles.dates}>
      {rangeLabel(start, end, lang, t.experience.current)}
    </time>
  );
}
