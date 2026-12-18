import type { Metadata } from "next";
import { ogLocale, siteKeywords, siteName, siteUrl } from "@/lib/site";

/**
 * Generated 1200x630 preview served by app/opengraph-image.tsx.
 * Referenced explicitly: when a layout/page defines its own openGraph
 * block, Next does not inject the file-convention image, so routes
 * without a product photo point here instead.
 */
const generatedOgImage = {
  url: `${siteUrl}/opengraph-image`,
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "Sodoh Nigeria Limited — Nigerian agricultural produce sourcing, Abuja",
};

type PageMetadataInput = {
  /** Absolute page title. Should contain the target query + brand. */
  title: string;
  description: string;
  /** Canonical path, e.g. "/products" or "/products/sesame-seeds". */
  path: string;
  /** Extra keywords appended to the shared site keyword set. */
  keywords?: readonly string[];
  /** Explicit social image. Omit to use the generated /opengraph-image. */
  image?: { url: string; alt: string };
};

/**
 * Single builder for public-page metadata so every route gets a
 * consistent canonical, Open Graph and Twitter block. Titles and
 * descriptions are passed in absolute form (no template suffix) so
 * each page targets its own search intent.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  image,
}: PageMetadataInput): Metadata {
  return {
    title: { absolute: title },
    description,
    keywords: keywords ? [...siteKeywords, ...keywords] : [...siteKeywords],
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName,
      locale: ogLocale,
      type: "website",
      images: [
        image ? { url: image.url, alt: image.alt } : generatedOgImage,
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image ? image.url : generatedOgImage.url],
    },
  };
}

/** Absolute URL helper for schema.org @id / url values. */
export function absoluteUrl(pathname: string, siteUrl: string): string {
  return pathname === "/" ? `${siteUrl}/` : `${siteUrl}${pathname}`;
}
