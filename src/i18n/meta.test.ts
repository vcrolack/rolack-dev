import { describe, expect, it } from "vitest";

import { en } from "./dictionaries/en";
import { es } from "./dictionaries/es";
import { pageMeta } from "./meta";

describe("pageMeta", () => {
  it("gives each page its own head in each language", () => {
    const meta = pageMeta("es", "/es/portfolio");

    expect(meta.title).toBe(es.meta.pages.portfolio.title);
    expect(meta.canonical).toBe("https://rolackdev.com/es/portfolio");
    expect(meta.imagePath).toBe("/og/og-es.jpg");
    expect(meta.alternates).toEqual([
      { hreflang: "en", href: "https://rolackdev.com/portfolio" },
      { hreflang: "es", href: "https://rolackdev.com/es/portfolio" },
      { hreflang: "x-default", href: "https://rolackdev.com/portfolio" },
    ]);
  });

  it("points /home at the home page", () => {
    const meta = pageMeta("en", "/home");

    expect(meta.title).toBe(en.meta.title);
    expect(meta.canonical).toBe("https://rolackdev.com/");
  });

  it("gives unknown paths the home page's head", () => {
    expect(pageMeta("es", "/es/unknown").canonical).toBe(
      "https://rolackdev.com/es",
    );
  });
});
