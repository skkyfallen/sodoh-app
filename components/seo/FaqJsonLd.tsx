import type { FAQ } from "@/types/content";
import JsonLd from "./JsonLd";

/**
 * FAQPage schema. Only render alongside FAQs that are visibly rendered
 * on the same page (search engines require schema to match visible
 * content), so callers must pass exactly the FAQs they display.
 */
export default function FaqJsonLd({ faqs }: { faqs: Pick<FAQ, "question" | "answer">[] }) {
  const visible = faqs.filter((faq) => faq.question?.trim() && faq.answer?.trim());
  if (visible.length === 0) return null;
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: visible.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      }}
    />
  );
}
