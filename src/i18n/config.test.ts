import { describe, expect, it } from "vitest";

import { localizePath, stripLangPrefix } from "./config";

describe("localizePath", () => {
  it("keeps English at the root", () => {
    expect(localizePath("/", "en")).toBe("/");
    expect(localizePath("/portfolio", "en")).toBe("/portfolio");
  });

  it("puts Spanish under /es", () => {
    expect(localizePath("/", "es")).toBe("/es");
    expect(localizePath("/portfolio", "es")).toBe("/es/portfolio");
  });
});

describe("stripLangPrefix", () => {
  it("removes the language prefix", () => {
    expect(stripLangPrefix("/es")).toBe("/");
    expect(stripLangPrefix("/es/contact")).toBe("/contact");
  });

  it("leaves other paths alone", () => {
    expect(stripLangPrefix("/contact")).toBe("/contact");
    expect(stripLangPrefix("/estudio")).toBe("/estudio");
  });
});
