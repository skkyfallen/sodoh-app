import {
  city,
  country,
  defaultLocale,
  email,
  geo,
  knownTopics,
  ogImageAlt,
  ogImageHeight,
  ogImagePath,
  ogImageWidth,
  phoneTel,
  siteAlternateNames,
  siteDescription,
  siteName,
  siteUrl,
} from "@/lib/site";
import JsonLd from "./JsonLd";

const organizationId = `${siteUrl}/#organization`;
const alternateNames = siteAlternateNames.filter((name) => name !== siteName);

const website = {
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  url: `${siteUrl}/`,
  name: siteName,
  alternateName: [...alternateNames],
  description: siteDescription,
  inLanguage: defaultLocale.replace("_", "-"),
  publisher: { "@id": organizationId },
};

const organization = {
  "@type": "Organization",
  "@id": organizationId,
  name: siteName,
  alternateName: [...alternateNames],
  url: `${siteUrl}/`,
  description: siteDescription,
  slogan: "Nigerian agricultural produce for local and international buyers",
  logo: {
    "@type": "ImageObject",
    url: `${siteUrl}${ogImagePath}`,
    width: ogImageWidth,
    height: ogImageHeight,
    caption: ogImageAlt,
  },
  image: `${siteUrl}${ogImagePath}`,
  email,
  telephone: phoneTel,
  address: {
    "@type": "PostalAddress",
    addressLocality: city,
    addressRegion: "Federal Capital Territory",
    addressCountry: "NG",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: geo.latitude,
    longitude: geo.longitude,
  },
  areaServed: { "@type": "Country", name: country },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    telephone: phoneTel,
    email,
    url: `${siteUrl}/contact`,
    areaServed: { "@type": "Country", name: country },
    availableLanguage: ["en-NG", "English"],
  },
  knowsAbout: [...knownTopics],
};

export default function OrganizationJsonLd() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [organization, website],
      }}
    />
  );
}
