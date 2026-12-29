import type { Lang } from "@/i18n";

export const isCurrent = (end?: string) => !end;

/** "2024-05" → "May 2024" / "may 2024", in the given language. */
export function formatMonth(iso: string, lang: Lang) {
  const [y, m] = iso.split("-");
  const d = new Date(Number(y), Number(m) - 1, 1);
  return d.toLocaleString(lang, { month: "short", year: "numeric" });
}

export const rangeLabel = (
  start: string,
  end: string | undefined,
  lang: Lang,
  currentLabel: string,
) =>
  `${formatMonth(start, lang)} — ${end ? formatMonth(end, lang) : currentLabel}`;
