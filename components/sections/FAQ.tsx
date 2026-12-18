import Link from "next/link";
import AnimateIn from "@/components/ui/AnimateIn";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { FAQ as FAQType } from "@/types/content";

type Props = { faqs: FAQType[] };

export default function FAQ({ faqs }: Props) {
  if (!faqs.length) return null;

  return (
    <section className="bg-[var(--surface)] px-gutter-sm py-section-md sm:px-gutter-md md:px-gutter-lg md:py-section-lg lg:px-gutter-xl">
      <div className="mx-auto grid max-w-[1320px] gap-stack-2xl lg:grid-cols-[0.65fr_1.35fr] lg:gap-inset-xl">
        <AnimateIn>
          <h2 className="display-font max-w-[11ch] text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-[var(--ink)] md:text-5xl [text-wrap:balance]">
            Questions about sourcing from Sodoh Nigeria Limited
          </h2>
          <p className="mt-inset-relaxed max-w-[38ch] text-[15px] leading-7 text-[var(--body)]">
            If you need something else, browse the catalogue or send a note to our team.
          </p>
          <Link
            href="/products"
            className="link-arrow mt-inset-relaxed inline-flex min-h-11 items-center font-semibold text-[var(--brand)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--brand-hover)]"
          >
            Browse Nigerian agricultural produce <span aria-hidden="true" className="arrow">→</span>
          </Link>
        </AnimateIn>
        <AnimateIn delay={0.1}>
          <Accordion type="single" collapsible className="border-y border-[var(--border)]">
            {faqs.map((faq) => (
              <AccordionItem
                key={faq.id}
                value={faq.id}
                className="border-b border-[var(--border)] last:border-b-0"
              >
                <AccordionTrigger className="min-h-16 py-inset-relaxed text-base md:text-lg">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="max-w-[70ch]">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </AnimateIn>
      </div>
    </section>
  );
}
