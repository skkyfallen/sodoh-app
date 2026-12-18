import { siteUrl } from "@/lib/site";
import JsonLd from "./JsonLd";

type BreadcrumbItem = { name: string; path: string };

export default function BreadcrumbJsonLd({ items }: { items: BreadcrumbItem[] }) {
  if (items.length === 0) return null;
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.name,
          item: item.path.startsWith("http")
            ? item.path
            : `${siteUrl}${item.path === "/" ? "/" : item.path}`,
        })),
      }}
    />
  );
}
