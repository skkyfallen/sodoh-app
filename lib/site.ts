// Canonical public address. The workers.dev hostname is kept only as a
// fallback for previews; search engines should only ever see this domain.
const configuredSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://sodohnigerialtd.com";

export const siteUrl = configuredSiteUrl.replace(/\/+$/, "");
export const siteName = "Sodoh Nigeria Limited";
// Every common written form of the brand. Search engines and AI answer
// engines match entities by these variants, so they are declared once
// here and reused in metadata, Organization schema and llms.txt copy.
export const siteAlternateNames = [
  "Sodoh Nigeria",
  "Sodoh Nigeria Ltd",
  "Sodoh Nigeria Ltd.",
  "Sodoh Nigeria Limited",
] as const;
export const siteDescription =
  "Sodoh Nigeria Limited (Sodoh Nigeria Ltd) sources and supplies Nigerian agricultural produce — including sesame seeds, cassava, cocoa, ginger, maize, yam and palm oil — for buyers in Nigeria and internationally. Based in Abuja, Nigeria.";
export const siteKeywords = [
  "Sodoh Nigeria Limited",
  "Sodoh Nigeria Ltd",
  "Sodoh Nigeria",
  "sourcing agricultural produce in Nigeria",
  "agricultural produce Nigeria",
  "Nigerian agricultural produce exporter",
  "Nigerian farm produce supplier",
  "buy agricultural produce from Nigeria",
  "sesame seeds Nigeria supplier",
  "cassava Nigeria supplier",
  "cocoa Nigeria exporter",
  "ginger Nigeria exporter",
  "maize Nigeria supplier",
  "yam Nigeria exporter",
  "palm oil Nigeria supplier",
  "Abuja agricultural produce company",
] as const;
// Topics the organisation is presented as knowing about. Mirrors the
// catalogue categories already declared in OrganizationJsonLd.
export const knownTopics = [
  "Agricultural produce sourcing in Nigeria",
  "Nigerian agricultural produce export",
  "Sesame seeds",
  "Cassava",
  "Cocoa",
  "Ginger",
  "Maize",
  "Yam",
  "Palm oil",
] as const;
// Optional: Google Search Console HTML-tag verification token (public value).
export const googleSiteVerification = process.env.GOOGLE_SITE_VERIFICATION;
// Optional: Bing Webmaster (also powers Yahoo + DuckDuckGo) HTML-tag verification token.
export const bingSiteVerification = process.env.BING_SITE_VERIFICATION;
export const defaultLocale = "en_NG";
// Open Graph locale must be language_TERRITORY in OG format.
export const ogLocale = "en_NG";
// Shared social preview image (absolute path resolved via metadataBase).
// The generated 1200x630 image at /opengraph-image is preferred where the
// file convention applies; this asset remains the declared fallback.
export const ogImagePath = "/brand/sodoh-mark.png";
export const ogImageWidth = 256;
export const ogImageHeight = 161;
export const ogImageAlt =
  "Sodoh Nigeria Limited — Nigerian agricultural produce sourcing company in Abuja";

export const phone = "+234 816 992 7344";
export const phoneTel = "+2348169927344";
export const email = "info@sodohnigerialtd.com";
export const city = "Abuja";
export const country = "Nigeria";
// Abuja, Federal Capital Territory — city-level coordinates for geo signals.
export const geo = { latitude: 9.0765, longitude: 7.3986 } as const;
