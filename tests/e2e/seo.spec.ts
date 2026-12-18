import { expect, test } from "@playwright/test";

const canonicalOrigin = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://sodohnigerialtd.com").replace(/\/+$/, "");
const crawlers = [
  "Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)",
  "DuckDuckBot/1.0; (+http://duckduckgo.com/duckduckbot.html)",
  "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
  "GPTBot/1.2",
  "ClaudeBot/1.0",
  "PerplexityBot/1.0",
  "OAI-SearchBot/1.0",
  "Google-Extended",
];
const publicRoutes = ["/", "/products", "/about", "/contact"];
const suppressesSnippet = /\b(?:noindex|nosnippet|none)\b|\bmax-snippet\s*:\s*0\b/i;

const expectedTitles: Record<string, RegExp[]> = {
  "/": [/Sodoh Nigeria Limited/, /Sourcing Agricultural Produce in Nigeria/i],
  "/products": [/Nigerian Agricultural Produce/, /Sodoh Nigeria Limited/],
  "/about": [/About Sodoh Nigeria Limited/],
  "/contact": [/Contact Sodoh Nigeria Limited/],
};

for (const userAgent of crawlers) {
  test(`public pages are crawlable and provide descriptions to ${userAgent}`, async ({ playwright, baseURL }) => {
    // Dev-server compiles + CMS fetches can exceed the 30s default.
    test.setTimeout(180_000);
    const request = await playwright.request.newContext({ baseURL, userAgent });
    try {
      const robotsResponse = await request.get("/robots.txt");
      expect(robotsResponse.status()).toBe(200);
      const robots = await robotsResponse.text();

      // Wildcard group plus explicit permission for search engines, AI
      // search agents and AI training crawlers. Every group allows the
      // public site and blocks only /admin and /api (named groups do not
      // inherit the wildcard group, so the rules repeat per group).
      expect(robots).toMatch(/User-Agent:\s*\*/i);
      for (const agent of ["Googlebot", "bingbot", "DuckDuckBot", "GPTBot", "ClaudeBot", "PerplexityBot", "OAI-SearchBot", "Google-Extended"]) {
        expect(robots).toContain(`User-Agent: ${agent}`);
      }
      expect(robots).toMatch(/Content-Signal:\s*ai-train=yes, search=yes, ai-input=yes/);
      const allowLines = robots.match(/^Allow:.*$/gim) ?? [];
      const disallowLines = robots.match(/^Disallow:.*$/gim) ?? [];
      expect(allowLines.length).toBeGreaterThanOrEqual(4);
      expect(allowLines.every((line) => /Allow:\s*\//.test(line))).toBe(true);
      expect(disallowLines.length).toBeGreaterThanOrEqual(8);
      expect(disallowLines.every((line) => /Disallow:\s*\/(?:admin|api)\b/.test(line))).toBe(true);
      expect(robots).toContain(`Sitemap: ${canonicalOrigin}/sitemap.xml`);

      const sitemapResponse = await request.get("/sitemap.xml");
      expect(sitemapResponse.status()).toBe(200);
      const sitemap = await sitemapResponse.text();
      const sitemapLocs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).toString());

      for (const route of publicRoutes) {
        const canonical = route === "/" ? canonicalOrigin : `${canonicalOrigin}${route}`;
        const response = await request.get(route);
        expect(response.status()).toBe(200);
        expect(response.headers()["x-robots-tag"] ?? "").not.toMatch(suppressesSnippet);
        const html = await response.text();
        expect(html).toMatch(/<meta name="description" content="[^\"]+"\s*\/?\s*>/i);
        const robotsTags = html.match(/<meta name="(?:robots|bingbot|duckduckbot)"[^>]*>/gi) ?? [];
        for (const tag of robotsTags) expect(tag).not.toMatch(suppressesSnippet);
        const canonicalMatch = html.match(/<link rel="canonical" href="([^"]+)"/i);
        expect(canonicalMatch).not.toBeNull();
        expect(new URL(canonicalMatch?.[1] ?? "").toString()).toBe(new URL(canonical).toString());
        expect(sitemapLocs).toContain(new URL(canonical).toString());

        // Brand + target phrase in the title, social image injected,
        // and structured data with the alternate brand names.
        for (const pattern of expectedTitles[route]) {
          expect(html).toMatch(new RegExp(`<title>[^<]*${pattern.source}[^<]*</title>`, pattern.flags.includes("i") ? "i" : ""));
        }
        expect(html).toMatch(/<meta property="og:image"/i);
        expect(html).toContain("application/ld+json");
        expect(html).toContain("Sodoh Nigeria Ltd");
        if (route !== "/") {
          expect(html).toContain("BreadcrumbList");
        }
      }
    } finally {
      await request.dispose();
    }
  });
}

test("llms.txt and manifest describe the business to AI agents and browsers", async ({ request }) => {
  const llms = await request.get("/llms.txt");
  expect(llms.status()).toBe(200);
  const llmsText = await llms.text();
  expect(llmsText).toContain("Sodoh Nigeria Limited");
  expect(llmsText).toContain("/products");

  const manifest = await request.get("/manifest.webmanifest");
  expect(manifest.status()).toBe(200);
  expect(await manifest.text()).toContain("Sodoh");
});

test("product detail pages in the sitemap are crawlable with Product schema", async ({ request }) => {
  const sitemapResponse = await request.get("/sitemap.xml");
  expect(sitemapResponse.status()).toBe(200);
  const sitemap = await sitemapResponse.text();
  const productLocs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map((m) => m[1])
    .filter((loc) => /\/products\/[^/<]+/.test(new URL(loc).pathname));

  // Local/dev environments without reviewed products simply have none.
  for (const loc of productLocs) {
    const pathname = new URL(loc).pathname;
    const response = await request.get(pathname);
    expect(response.status()).toBe(200);
    const html = await response.text();
    expect(html).toMatch(/<h1/i);
    expect(html).toContain('"@type":"Product"');
    const canonicalMatch = html.match(/<link rel="canonical" href="([^"]+)"/i);
    expect(canonicalMatch).not.toBeNull();
    expect(new URL(canonicalMatch?.[1] ?? "").toString()).toBe(new URL(loc).toString());
  }
});
