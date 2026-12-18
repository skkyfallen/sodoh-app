import Link from "next/link";
import AnimateIn from "@/components/ui/AnimateIn";
import type { Pillar } from "@/types/content";

// Step titles link to the action they describe (defaults order:
// browse → catalogue, enquire/discuss → contact).
const pillarHrefs = ["/products", "/contact", "/contact"] as const;

type Props = { pillars: Pillar[] };

export default function CorePillars({ pillars }: Props) {
  const reviewedPillars = pillars.filter((pillar) => pillar.public_reviewed);
  const content = reviewedPillars.length ? reviewedPillars : [
    { id: "browse", title: "Browse products", description: "See the agricultural products currently listed in the catalogue." },
    { id: "enquire", title: "Send an enquiry", description: "Use a product request or contact form to share what you need." },
    { id: "discuss", title: "Discuss the details", description: "Talk with our team about your requirements and the next step." },
  ];

  return (
    <section id="how-we-work" className="bg-[var(--surface)] px-gutter-sm py-section-md sm:px-gutter-md md:px-gutter-lg md:py-section-lg lg:px-gutter-xl">
      <div className="mx-auto grid max-w-[1320px] gap-stack-3xl lg:grid-cols-[0.75fr_1.25fr] lg:gap-section-md">
        <AnimateIn className="max-w-md">
          <h2 className="display-font max-w-[12ch] text-[clamp(2.4rem,4.2vw,4rem)] font-semibold leading-[1.04] tracking-[-0.045em] text-[var(--ink)] [text-wrap:balance]">
            Sourcing starts with a clear conversation.
          </h2>
          <p className="mt-inset-relaxed max-w-[40ch] text-base leading-7 text-[var(--body)]">
            Explore the catalogue, then tell our team what you need. Product and supply details can be discussed before you place an order.
          </p>
        </AnimateIn>

        <div className="border-t border-[var(--border-strong)]/60">
          {content.map((pillar, index) => (
            <AnimateIn key={pillar.id} delay={index * 0.07}>
              <article className="group grid gap-stack border-b border-[var(--border-strong)]/60 py-inset-loose transition-colors duration-300 hover:bg-[var(--surface)]/70 sm:grid-cols-[minmax(10rem,0.65fr)_1fr] sm:gap-inset-xl sm:py-inset-loose sm:px-inset-relaxed sm:-mx-inset-relaxed sm:rounded-2xl sm:hover:border-transparent">
                <h3 className="display-font text-xl font-semibold tracking-[-0.025em] text-[var(--ink)] sm:text-2xl">
                  <Link
                    href={pillarHrefs[Math.min(index, pillarHrefs.length - 1)]}
                    className="underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--brand)]"
                  >
                    {pillar.title}
                  </Link>
                </h3>
                <p className="max-w-[62ch] text-sm leading-6 text-[var(--body)] sm:text-[15px] sm:leading-7">
                  {pillar.description}
                </p>
              </article>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
