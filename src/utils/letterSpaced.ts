/**
 * The spaced-out style of section titles: "Contact me" → "C O N T A C T   M E".
 * Lets dictionaries hold plain words instead of pre-spaced strings.
 */
export const letterSpaced = (text: string) =>
  text
    .toUpperCase()
    .split(" ")
    .map((word) => [...word].join(" "))
    .join("   ");
