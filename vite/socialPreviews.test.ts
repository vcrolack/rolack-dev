import { describe, expect, it } from "vitest";

import { pageMeta } from "../src/i18n/meta";
import { fileOf, renderPage } from "./socialPreviews";

const built = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Default title</title>
    <meta
      name="description"
      content="Default description"
    />
    <script type="module" src="/assets/index.js"></script>
  </head>
  <body><div id="root"></div></body>
</html>`;

describe("renderPage", () => {
  const html = renderPage(
    built,
    pageMeta("es", "/es/contact"),
    "https://rolackdev.com",
  );

  it("replaces the default title and description", () => {
    expect(html).not.toContain("Default");
    expect(html.match(/<title>/g)).toHaveLength(1);
    expect(html.match(/name="description"/g)).toHaveLength(1);
    expect(html).toContain("<title>Contacto | Rolack Dev</title>");
  });

  it("sets the language and the preview tags", () => {
    expect(html).toContain('<html lang="es"');
    expect(html).toContain(
      '<meta property="og:image" content="https://rolackdev.com/og/og-es.jpg" />',
    );
    expect(html).toContain(
      '<link rel="canonical" href="https://rolackdev.com/es/contact" />',
    );
  });

  it("keeps the rest of the document", () => {
    expect(html).toContain('<script type="module" src="/assets/index.js">');
    expect(html).toContain('<div id="root"></div>');
  });
});

describe("fileOf", () => {
  it("maps each URL to the file Netlify serves for it", () => {
    expect(fileOf("/")).toBe("index.html");
    expect(fileOf("/es")).toBe("es.html");
    expect(fileOf("/es/portfolio")).toBe("es/portfolio.html");
  });
});
