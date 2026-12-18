import type { MetadataRoute } from "next";
import { getProducts } from "@/lib/data";
import { siteUrl } from "@/lib/site";

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/products`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
  ];

  // One crawlable URL per published product. getProducts() already
  // restricts to active products and degrades to [] on DB errors, so
  // a catalogue outage simply yields the four core pages.
  try {
    const products = await getProducts();
    for (const product of products) {
      if (!product.public_reviewed || !product.slug) continue;
      entries.push({
        url: `${siteUrl}/products/${product.slug}`,
        lastModified: product.updated_at
          ? new Date(product.updated_at)
          : now,
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }
  } catch {
    // Keep the core sitemap; product URLs will follow on revalidation.
  }

  return entries;
}
