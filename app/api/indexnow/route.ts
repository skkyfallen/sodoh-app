import { siteUrl } from "@/lib/site";
import { getProducts } from "@/lib/data";

/**
 * IndexNow submission for Bing (which also powers Yahoo Search and
 * Copilot grounding) and other participants. Google does not use
 * IndexNow; this only speeds up discovery of new/changed URLs there.
 *
 * Setup: set INDEXNOW_KEY (8–128 chars, letters/digits/hyphen) in the
 * deployment environment. The key is served at /indexnow-key.txt for
 * protocol verification. Requests must present the same key in the
 * `x-indexnow-key` header so the endpoint cannot be spammed by third
 * parties.
 *
 * POST /api/indexnow            → submits sitemap URLs (core + products)
 * POST /api/indexnow {"urls":[]} → submits only the given same-host URLs
 */
export const dynamic = "force-dynamic";

function authorized(request: Request): boolean {
  const expected = process.env.INDEXNOW_KEY;
  if (!expected) return false;
  return request.headers.get("x-indexnow-key") === expected;
}

async function sitemapUrls(): Promise<string[]> {
  const host = siteUrl;
  const urls = [
    `${host}/`,
    `${host}/products`,
    `${host}/about`,
    `${host}/contact`,
  ];
  try {
    const products = await getProducts();
    for (const product of products) {
      if (product.public_reviewed && product.slug) {
        urls.push(`${host}/products/${product.slug}`);
      }
    }
  } catch {
    // Core URLs still submit.
  }
  return urls;
}

export async function POST(request: Request) {
  if (!process.env.INDEXNOW_KEY) {
    return Response.json(
      { error: "INDEXNOW_KEY is not configured" },
      { status: 503 },
    );
  }
  if (!authorized(request)) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  let urls: string[] | undefined;
  try {
    const body = (await request.json().catch(() => ({}))) as {
      urls?: unknown;
    };
    if (Array.isArray(body.urls)) {
      urls = body.urls.filter(
        (url): url is string =>
          typeof url === "string" && url.startsWith(`${siteUrl}/`),
      );
    }
  } catch {
    urls = undefined;
  }
  urls ??= await sitemapUrls();
  if (urls.length === 0) {
    return Response.json({ error: "No valid URLs" }, { status: 400 });
  }

  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: new URL(siteUrl).host,
      key: process.env.INDEXNOW_KEY,
      keyLocation: `${siteUrl}/indexnow-key.txt`,
      urlList: urls.slice(0, 10000),
    }),
  });

  return Response.json(
    { submitted: Math.min(urls.length, 10000), indexnowStatus: response.status },
    { status: response.ok ? 200 : 502 },
  );
}
