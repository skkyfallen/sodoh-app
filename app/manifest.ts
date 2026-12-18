import type { MetadataRoute } from "next";
import { ogImagePath, siteDescription, siteName } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteName,
    short_name: "Sodoh Nigeria",
    description: siteDescription,
    id: "/",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#071a10",
    theme_color: "#071a10",
    lang: "en-NG",
    categories: ["business", "productivity"],
    icons: [
      {
        src: ogImagePath,
        sizes: `${256}x161`,
        type: "image/png",
        purpose: "any",
      },
    ],
    shortcuts: [
      {
        name: "Products — Nigerian agricultural produce",
        url: "/products",
        description: "Browse the current Nigerian agricultural produce catalogue",
      },
      {
        name: "Contact Sodoh Nigeria Limited",
        url: "/contact",
        description: "Enquire about sourcing agricultural produce from Nigeria",
      },
    ],
    // `related_applications` intentionally omitted: no app to promote.
    // `id`/`start_url` anchor the web app identity for installability.
    dir: "ltr",
  };
}
