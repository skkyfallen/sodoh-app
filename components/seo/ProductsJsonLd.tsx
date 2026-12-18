import { siteUrl } from "@/lib/site";
import type { Product } from "@/types/content";
import { productSchema } from "./ProductJsonLd";
import JsonLd from "./JsonLd";

/**
 * ItemList of Product schema for the catalogue page. Deliberately no
 * price/offers/rating data: none is published in the visible catalogue,
 * so none is claimed in structured data.
 */
export default function ProductsJsonLd({ products }: { products: Product[] }) {
  if (products.length === 0) return null;
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        "@id": `${siteUrl}/products#catalogue`,
        name: "Nigerian Agricultural Produce Catalogue",
        url: `${siteUrl}/products`,
        numberOfItems: products.length,
        itemListElement: products.map((product, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: productSchema(product),
        })),
      }}
    />
  );
}
