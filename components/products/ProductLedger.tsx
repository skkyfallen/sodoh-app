import Image from "next/image";
import Link from "next/link";
import AnimateIn from "@/components/ui/AnimateIn";
import ProductRequestButton from "@/components/products/ProductRequestButton";
import { safeHref } from "@/lib/utils";
import type { Product } from "@/types/content";

type Props = {
  products: Product[];
  showRequest?: boolean;
  compact?: boolean;
};

/**
 * Market-list ledger: full-width rows separated by hairlines.
 * No cards, no grids — reads like a price list at the market.
 * One section-level reveal covers the whole list; rows render plain.
 */
export function ProductLedger({ products, showRequest = false, compact = false }: Props) {
  return (
    <AnimateIn variant="fade-up">
      <div className="border-b border-[var(--border-strong)]/60">
        {products.map((product) => (
          <article
            key={product.id}
            id={`product-${product.slug}`}
            className={`group grid scroll-mt-section-lg grid-cols-[1fr_auto] items-center gap-inset-relaxed border-t border-[var(--border-strong)]/60 md:grid-cols-[1fr_auto_auto] ${compact ? "py-inset-relaxed sm:gap-inset-loose sm:py-inset-loose md:gap-inset-loose" : "py-inset-loose sm:gap-inset-loose sm:py-inset-xl md:gap-inset-xl"}`}
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-baseline gap-x-inset-relaxed gap-y-inline-tight">
                <h3 className={`display-font font-semibold leading-tight tracking-[-0.03em] text-[var(--ink)] transition-colors group-hover:text-[var(--brand)] ${compact ? "text-2xl sm:text-3xl" : "text-[1.65rem] sm:text-4xl"}`}>
                  <Link
                    href={`/products/${product.slug}`}
                    aria-label={`${product.title} — view product details`}
                    className="rounded-md focus-visible:outline-offset-4"
                  >
                    {product.title}
                  </Link>
                </h3>
                {product.region && (
                  <span className={`font-medium text-[var(--ink)] ${compact ? "text-xs sm:text-sm" : "text-sm"}`}>{product.region}</span>
                )}
              </div>
              {product.description && (
                <p className={`max-w-[62ch] text-[var(--body)] ${compact ? "mt-stack-tight text-sm leading-6" : "mt-stack text-[15px] leading-7"}`}>
                  {product.description}
                </p>
              )}
            </div>

            <Link
              href={`/products/${product.slug}`}
              aria-label={`${product.title} — view product details`}
              className={`hidden shrink-0 overflow-hidden rounded-[14px] border border-[var(--border)]/70 bg-[var(--surface-muted)] sm:block ${compact ? "w-32 md:w-40" : "w-36 md:w-48"}`}
            >
              {safeHref(product.image_url, "") ? (
                <span className="media-zoom relative block aspect-[4/3]">
                  <Image
                    src={safeHref(product.image_url, "")}
                    alt={
                      product.image_alt
                        ? product.region
                          ? `${product.image_alt} — ${product.region}`
                          : product.image_alt
                        : product.title
                    }
                    fill
                    sizes="200px"
                    loading="lazy"
                    className="object-cover"
                  />
                </span>
              ) : (
                <span className="flex aspect-[4/3] items-end p-inset text-[13px] leading-5 text-[var(--muted)]">
                  Product image not provided
                </span>
              )}
            </Link>

            <div className={`col-span-2 w-full md:col-span-1 ${compact ? "sm:w-48 md:w-40" : "sm:w-56 md:w-48"}`}>
              {showRequest ? (
                <ProductRequestButton product={product} />
              ) : (
                <Link
                  href={`/products/${product.slug}`}
                  aria-label={`View ${product.title} product details`}
                  className="link-arrow inline-flex min-h-11 items-center gap-inline whitespace-nowrap text-[15px] font-semibold text-[var(--brand)] hover:text-[var(--brand-hover)]"
                >
                  View <span aria-hidden="true" className="arrow">→</span>
                </Link>
              )}
            </div>
          </article>
        ))}
      </div>
    </AnimateIn>
  );
}
