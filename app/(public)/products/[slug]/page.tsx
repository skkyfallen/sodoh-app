import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProducts } from "@/lib/data";
import { buildPageMetadata } from "@/lib/seo";
import { safeHref } from "@/lib/utils";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import ProductJsonLd from "@/components/seo/ProductJsonLd";
import ProductRequestButton from "@/components/products/ProductRequestButton";
import SodohCtaButton from "@/components/sections/SodohCtaButton";
import type { Product } from "@/types/content";

export const revalidate = 60;

type PageProps = { params: Promise<{ slug: string }> };

async function findPublicProduct(slug: string): Promise<Product | undefined> {
  const products = await getProducts();
  return products.find(
    (product) => product.slug === slug && product.public_reviewed,
  );
}

export async function generateStaticParams() {
  const products = await getProducts();
  return products
    .filter((product) => product.public_reviewed && product.slug)
    .map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await findPublicProduct(slug);
  // notFound() here as well as in the page: without it the metadata
  // resolves first and the response streams as a soft-404 HTTP 200.
  if (!product) notFound();

  const title = `${product.title} from Nigeria | Sodoh Nigeria Limited`;
  const baseDescription = (product.description ?? "").replace(/\s+/g, " ").trim();
  const sourcingSentence =
    "Source it with Sodoh Nigeria Limited (Sodoh Nigeria Ltd), Abuja. Request a quote on availability, specifications and supply requirements.";
  const description = `${baseDescription} ${sourcingSentence}`.slice(0, 320);
  const imageUrl = safeHref(product.image_url, "");
  return buildPageMetadata({
    title,
    description,
    path: `/products/${product.slug}`,
    keywords: [
      `${product.title} Nigeria`,
      `${product.title} supplier Nigeria`,
      product.region
        ? `${product.title} ${product.region}`
        : "Nigerian agricultural produce",
    ],
    ...(imageUrl
      ? { image: { url: imageUrl, alt: product.image_alt || product.title } }
      : {}),
  });
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const [product, products] = await Promise.all([
    findPublicProduct(slug),
    getProducts(),
  ]);
  if (!product) notFound();

  const related = products
    .filter((item) => item.public_reviewed && item.slug !== product.slug)
    .slice(0, 3);
  const imageUrl = safeHref(product.image_url, "");

  return (
    <div className="page-enter">
      <ProductJsonLd product={product} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Nigerian Agricultural Produce", path: "/products" },
          { name: product.title, path: `/products/${product.slug}` },
        ]}
      />

      <section className="bg-[var(--surface)] px-gutter-sm py-section-md sm:px-gutter-md md:px-gutter-lg md:py-section-lg lg:px-gutter-xl">
        <div className="mx-auto max-w-[1320px]">
          <nav aria-label="Breadcrumb" className="mb-inset-xl text-sm text-[var(--muted)]">
            <ol className="flex flex-wrap items-center gap-inline">
              <li>
                <Link href="/" className="font-semibold underline decoration-[var(--border-strong)] underline-offset-4">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">→</li>
              <li>
                <Link href="/products" className="font-semibold underline decoration-[var(--border-strong)] underline-offset-4">
                  Nigerian Agricultural Produce
                </Link>
              </li>
              <li aria-hidden="true">→</li>
              <li aria-current="page" className="font-semibold text-[var(--ink)]">
                {product.title}
              </li>
            </ol>
          </nav>

          <article className="grid items-start gap-inset-xl lg:grid-cols-[1.05fr_0.95fr] lg:gap-section-md">
            <div>
              <h1 className="display-font max-w-[18ch] text-[clamp(2.6rem,6vw,5rem)] font-semibold leading-[1.0] tracking-[-0.045em] text-[var(--ink)] [text-wrap:balance]">
                {product.title}
              </h1>
              {product.region && (
                <p className="mt-inset-relaxed text-sm font-semibold uppercase tracking-[0.14em] text-[var(--brand)]">
                  {product.region}, Nigeria
                </p>
              )}
              {product.description && (
                <p className="mt-inset-relaxed max-w-[62ch] text-base leading-7 text-[var(--body)] md:text-lg md:leading-8">
                  {product.description}
                </p>
              )}
              <p className="mt-inset-relaxed max-w-[62ch] text-base leading-7 text-[var(--body)]">
                Sodoh Nigeria Limited (Sodoh Nigeria Ltd) lists this product for
                buyers sourcing agricultural produce in Nigeria. Send a quote
                request with your quantity, or contact our Abuja team to discuss
                availability, specifications and supply requirements.
              </p>
              <div className="mt-inset-xl flex flex-wrap items-center gap-inset-relaxed">
                <div className="w-full max-w-xs">
                  <ProductRequestButton product={product} />
                </div>
                <SodohCtaButton href="/contact" variant="brandOutline">
                  Make a general enquiry
                </SodohCtaButton>
              </div>
              <p className="mt-inset-relaxed text-sm leading-6 text-[var(--muted)]">
                Prefer to talk first? Browse{" "}
                <Link href="/products" className="font-semibold text-[var(--brand)] underline decoration-[var(--border-strong)] underline-offset-4">
                  the full Nigerian agricultural produce catalogue
                </Link>{" "}
                or call Sodoh Nigeria Limited on{" "}
                <a href="tel:+2348169927344" className="font-semibold underline decoration-[var(--border-strong)] underline-offset-4">
                  +234 816 992 7344
                </a>
                .
              </p>
            </div>

            {imageUrl && (
              <figure className="overflow-hidden rounded-[18px] border border-[var(--border)] bg-[var(--surface-muted)]">
                <span className="relative block aspect-[4/3]">
                  <Image
                    src={imageUrl}
                    alt={product.image_alt || product.title}
                    fill
                    priority
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                </span>
                <figcaption className="px-inset-relaxed py-inset-tight text-sm text-[var(--muted)]">
                  {product.image_alt || product.title}
                  {product.region ? ` — ${product.region}, Nigeria` : ""}
                </figcaption>
              </figure>
            )}
          </article>

          {related.length > 0 && (
            <section aria-labelledby="related-products" className="mt-section-md border-t border-[var(--border)] pt-section-sm">
              <h2 id="related-products" className="display-font text-3xl font-semibold leading-[1.05] tracking-[-0.04em] text-[var(--ink)] md:text-4xl">
                More Nigerian agricultural produce
              </h2>
              <ul className="mt-inset-xl grid gap-inset-xl sm:grid-cols-2 lg:grid-cols-3">
                {related.map((item) => (
                  <li key={item.id} className="border-t border-[var(--border-strong)]/60 pt-inset-relaxed">
                    <h3 className="display-font text-xl font-semibold tracking-[-0.025em] text-[var(--ink)]">
                      <Link href={`/products/${item.slug}`} className="underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--brand)]">
                        {item.title}
                      </Link>
                    </h3>
                    {item.description && (
                      <p className="mt-stack-tight text-sm leading-6 text-[var(--body)]">{item.description}</p>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </section>
    </div>
  );
}
