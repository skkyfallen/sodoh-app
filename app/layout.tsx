import type { Metadata, Viewport } from "next";
import { DM_Sans, Outfit } from "next/font/google";
import {
  bingSiteVerification,
  city,
  country,
  googleSiteVerification,
  ogLocale,
  siteDescription,
  siteKeywords,
  siteName,
  siteUrl,
} from "@/lib/site";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const bodyFont = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const displayFont = Outfit({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteName,
    template: "%s | Sodoh Nigeria Limited",
  },
  description: siteDescription,
  keywords: [...siteKeywords],
  category: "Agriculture",
  // Explicit generated 1200x630 preview (app/opengraph-image.tsx):
  // defining openGraph here would otherwise suppress the file
  // convention's automatic og:image tag.
  openGraph: {
    title: siteName,
    description: siteDescription,
    url: siteUrl,
    siteName,
    locale: ogLocale,
    type: "website",
    images: [
      {
        url: `${siteUrl}/opengraph-image`,
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Sodoh Nigeria Limited — Nigerian agricultural produce sourcing, Abuja",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description: siteDescription,
    images: [`${siteUrl}/opengraph-image`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
    // AI-readable site summary, discoverable from every page <head>.
    types: { "text/plain": [{ url: "/llms.txt", title: "Sodoh Nigeria Limited — llms.txt" }] },
  },
  applicationName: siteName,
  manifest: "/manifest.webmanifest",
  authors: [{ name: siteName, url: siteUrl }],
  creator: siteName,
  publisher: siteName,
  formatDetection: { telephone: true, email: true, address: true },
  other: {
    "geo.region": "NG-FC",
    "geo.placename": city,
    "geo.country": country,
  },
  verification: googleSiteVerification
    ? {
        google: googleSiteVerification,
        ...(bingSiteVerification
          ? { other: { "msvalidate.01": bingSiteVerification } }
          : {}),
      }
    : bingSiteVerification
      ? { other: { "msvalidate.01": bingSiteVerification } }
      : undefined,
};

// Light-only rendering: tells the browser (including forced-dark modes
// such as Opera's auto dark mode) to leave the page colors alone.
export const viewport: Viewport = {
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-NG">
      <body className={`${bodyFont.variable} ${displayFont.variable} antialiased`}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
