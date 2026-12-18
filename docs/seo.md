# SEO runbook — Sodoh Nigeria Limited

Canonical domain: **https://sodohnigerialtd.com** (`NEXT_PUBLIC_SITE_URL`).
Brand names search engines should associate with the business:
**Sodoh Nigeria Limited** (main), **Sodoh Nigeria Ltd**, **Sodoh Nigeria**.
Target phrases: "sourcing agricultural produce in Nigeria",
"Nigerian agricultural produce" / "for export", and the brand names above.

## What is implemented (no action needed)

- **Per-page titles, descriptions, canonicals, Open Graph/Twitter cards**
  for `/`, `/products`, `/products/<slug>`, `/about`, `/contact`
  (`lib/seo.ts` `buildPageMetadata`). A generated 1200×630 social image is
  served at `/opengraph-image` (product pages use the product photo).
- **Structured data (JSON-LD)** on every public page: Organization +
  WebSite with `alternateName` brand variants, Abuja address, phone,
  geo coordinates and topics; BreadcrumbList on sub-pages; FAQPage where
  FAQs are visible; Product + ItemList on the catalogue/product pages.
  No prices, ratings, certifications or founding dates are claimed —
  the site does not publish them.
- **Product detail pages** at `/products/<slug>` for every
  `public_reviewed` product, linked from the catalogue and included in
  the sitemap. Product title, description, region and image alt text in
  the CMS feed each page's title/meta/schema — keep them accurate.
- **`robots.txt`** explicitly allows search engines (Googlebot, bingbot —
  which also powers Yahoo Search — DuckDuckBot, YandexBot, Applebot…)
  **and AI crawlers** (OAI-SearchBot, ChatGPT-User, Claude-SearchBot,
  Claude-User, PerplexityBot/User, GPTBot, ClaudeBot, Google-Extended,
  CCBot, Meta-ExternalAgent, Amazonbot). Only `/admin` and `/api` are
  disallowed. `Content-Signal: ai-train=yes, search=yes, ai-input=yes`
  states that permission explicitly (this is a draft IETF/Cloudflare
  signal, not an RFC — crawlers may ignore it; the Allow rules are what
  matter).
- **`/llms.txt`** — a plain-text summary for AI agents. Note: llms.txt is
  a non-standard proposal; Google has said it neither helps nor hurts
  ranking. It is kept as a harmless, accurate summary — the real ranking
  signals are the pages themselves.
- **`/sitemap.xml`** — the four core pages plus every published product.
  Regenerates automatically (60s revalidate).
- **`/manifest.webmanifest`** with the brand name/description.
- `/admin/*` responses carry `X-Robots-Tag: noindex, nofollow` and are
  disallowed in robots.txt.
- **IndexNow endpoint** (`POST /api/indexnow`) — see setup below.

## One-time setup (needs your accounts/keys)

1. **Google Search Console** — add the property, verify, and submit
   `https://sodohnigerialtd.com/sitemap.xml`.
   Set env `GOOGLE_SITE_VERIFICATION` to the token from the
   "HTML tag" verification method (already wired in `app/layout.tsx`),
   redeploy.
2. **Bing Webmaster Tools** — same with `BING_SITE_VERIFICATION`.
   Bing powers Yahoo Search, so this covers Yahoo. Submit the sitemap
   there too (Bing can import it from Search Console).
3. **IndexNow** (instant indexing handoff to Bing/Yandex/DuckDuckGo —
   *not* Google): set env `INDEXNOW_KEY` to a random 8–128 character
   alphanumeric/hyphen string. The key is then served at
   `/indexnow-key.txt`. After publishing products/pages, submit with:
   `curl -X POST https://sodohnigerialtd.com/api/indexnow -H "x-indexnow-key: <KEY>" -H "Content-Type: application/json" -d '{}'`
   (empty body = submit all sitemap URLs; or `{"urls": ["https://…"]}`).
   IndexNow speeds up discovery; it does not guarantee ranking.

## CMS habits that affect SEO

- Live copy is CMS-driven: reviewed hero/page content overrides the code
  fallbacks. Review the published wording on each page — search engines
  rank what is actually live.
- Only `public_reviewed` products/FAQs/testimonials/stats appear
  publicly (and in schema/sitemap). Publish deliberately.
- Fix the **"Seseme Seeds"** product title typo in the admin (and its
  slug `product-seseme-seeds` if you also want the URL cleaned —
  changing a slug changes the URL, so the sitemap/old links follow the
  new slug automatically; add a redirect if the old URL was ever shared).
- Give each product a real description and image alt text mentioning the
  product and region (e.g. "Sesame seeds, Jigawa") — they become the
  page title/meta/Product schema.
- Add a Google Business Profile for "Sodoh Nigeria Limited" in Abuja
  with the same name/address/phone — the strongest lever for brand-name
  searches ("Sodoh Nigeria Ltd") alongside this site's entity schema.

## Honest expectations

This work makes the site fully crawlable, understandable to search and
AI engines, and eligible to rank for the target phrases. No code change
can guarantee a #1 ranking: results also depend on competition, backlinks,
reviews and time. If brand searches don't show the site first after
indexing, the usual next steps are a Google Business Profile, citations
with consistent name/address/phone, and links from directories/partners.

## Known trade-off

Unknown `/products/<slug>` URLs render the 404 page content with HTTP 200
(soft 404) because the public segment's `loading.tsx` streams the shell
before `notFound()` resolves. Real products are unaffected, and unknown
URLs are never linked or sitemapped. `dynamicParams=false` would fix the
status code but would 404 newly published CMS products until a rebuild
(Next does not re-run `generateStaticParams` during ISR), so on-demand
generation is kept deliberately.

## Verification

`tests/e2e/seo.spec.ts` covers: robots groups/signals for 8 crawler
user-agents, titles/canonicals/descriptions/`og:image`/JSON-LD per page,
llms.txt + manifest, and sitemap product pages with Product schema.
Run: `npx playwright test tests/e2e/seo.spec.ts` (needs Supabase env vars
set, as in CI — the dummy-env local run exercises everything except real
product pages).
