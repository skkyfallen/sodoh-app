import Link from "next/link";
import AnimateIn from "@/components/ui/AnimateIn";
import { EmptyState } from "@/components/ui/empty-state";
import { ProductLedger } from "@/components/products/ProductLedger";
import SodohCtaButton from "./SodohCtaButton";
import type { Product } from "@/types/content";

type Props = { products: Product[] };

export default function FeaturedProduce({ products }: Props) {
  const listed = products.slice(0, 3);

  return (
    <section className="bg-[var(--surface)] px-gutter-sm py-section-md sm:px-gutter-md md:px-gutter-lg md:py-section-lg lg:px-gutter-xl">
      <div className="mx-auto max-w-[1320px]">
        <AnimateIn className="mb-inset-xl flex flex-col gap-inset-loose sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="display-font max-w-[16ch] text-[clamp(2.2rem,4.5vw,3.8rem)] font-semibold leading-[1.0] tracking-[-0.045em] text-[var(--ink)] [text-wrap:balance]">
              Browse the current produce catalogue.
            </h2>
            <p className="mt-inset-relaxed max-w-[55ch] text-[15px] leading-7 text-[var(--body)]">
              See what is listed, then ask our team about availability and supply details.
            </p>
          </div>
          <Link href="/products" className="link-arrow inline-flex min-h-11 shrink-0 items-center text-[15px] font-semibold text-[var(--brand)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--brand-hover)]">
            View all products <span aria-hidden="true" className="arrow">→</span>
          </Link>
        </AnimateIn>

        {listed.length ? (
          <ProductLedger products={listed} />
        ) : (
          <EmptyState
            title="The catalogue is being updated"
            body="Contact our team to discuss what you are looking for."
            action={
              <SodohCtaButton href="/contact" variant="primary" size="md">
                Contact us
              </SodohCtaButton>
            }
          />
        )}
      </div>
    </section>
  );
}
