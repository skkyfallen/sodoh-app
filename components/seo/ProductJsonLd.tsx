import { siteName, siteUrl } from "@/lib/site";
import type { Product } from "@/types/content";
import JsonLd from "./JsonLd";

export function productSchema(product: Product) {
  const url = `${siteUrl}/products/${product.slug}`;
  return {
    "@type": "Product",
    "@id": `${url}#product`,
    name: product.title,
    ...(product.description ? { description: product.description } : {}),
    ...(product.image_url
      ? { image: product.image_url }
      : {}),
    url,
    category: "Agricultural produce",
    brand: { "@type": "Brand", name: siteName },
    ...(product.region
      ? {
          additionalProperty: [
            {
              "@type": "PropertyValue",
              name: "Region of origin",
              value: product.region,
            },
          ],
        }
      : {}),
  };
}

export default function ProductJsonLd({ product }: { product: Product }) {
  return (
    <JsonLd data={{ "@context": "https://schema.org", ...productSchema(product) }} />
  );
}
