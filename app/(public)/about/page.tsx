import type { Metadata } from "next";
import Image from "next/image";
import AnimateIn from "@/components/ui/AnimateIn";
import { SiteCta } from "@/components/sections/SiteCta";
import SodohCtaButton from "@/components/sections/SodohCtaButton";
import { getPageContent } from "@/lib/data";
import { safeHref } from "@/lib/utils";
import { ogImagePath, ogLocale } from "@/lib/site";
import type { HeroContent } from "@/types/content";

export const revalidate = 60;

export const metadata: Metadata = {
  title: { absolute: "About Sodoh Nigeria | Nigerian Agricultural Export Company" },
  description: "Learn about Sodoh Nigeria Limited, a Nigerian agricultural export company, and browse the products currently listed in our catalogue.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Sodoh Nigeria | Nigerian Agricultural Export Company",
    description: "Learn about Sodoh Nigeria Limited, a Nigerian agricultural export company, and browse the products currently listed in our catalogue.",
    url: "/about",
    siteName: "Sodoh Nigeria Limited",
    images: [{ url: ogImagePath, width: 256, height: 161, alt: "Sodoh Nigeria Limited" }],
    locale: ogLocale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Sodoh Nigeria | Nigerian Agricultural Export Company",
    description: "Learn about Sodoh Nigeria Limited, a Nigerian agricultural export company, and browse the products currently listed in our catalogue.",
    images: [ogImagePath],
  },
};

const DEFAULT_HERO: HeroContent = {
  title: "About Sodoh Nigeria",
  subtitle: "Sodoh Nigeria Limited is an agricultural company. Explore the product catalogue and contact our team to discuss what you are looking for.",
  cta_primary_text: "View products",
  cta_primary_href: "/products",
  cta_secondary_text: "Contact us",
  cta_secondary_href: "/contact",
};

const DEFAULT_OPERATIONS = {
  heading: "A place to begin",
  body: "Browse the products currently listed on our site, then contact our team with questions about availability, volumes, or partnership enquiries. Our team can discuss the details with you before you make a decision.",
};

const DEFAULT_VALUES = {
  heading: "How to work with us",
  items: [
    { title: "Browse products", description: "See the agricultural products currently listed in our catalogue." },
    { title: "Share your needs", description: "Tell our team which products, volumes, or partnership details you want to discuss." },
    { title: "Talk through the details", description: "Ask questions about the listed product and agree on next steps directly with our team." },
  ],
};

const DEFAULT_CTA = {
  heading: "Have a question for our team?",
  subtitle: "Get in touch about a product or partnership enquiry.",
  cta_text: "Contact us",
  cta_href: "/contact",
};

type Milestone = { year: string; title: string; description: string };
type Person = { name: string; role: string; bio: string };

function parseObj<T extends Record<string, unknown>>(value: unknown, fallback: T): T {
  if (value && typeof value === "object" && !Array.isArray(value)) return value as T;
  return fallback;
}

function parseArray<T>(value: unknown, fallback: T[]): T[] {
  return Array.isArray(value) ? value as T[] : fallback;
}

export default async function AboutPage() {
  const content = await getPageContent("about");
  const heroContent = parseObj(content.hero, DEFAULT_HERO as Record<string, unknown>) as HeroContent & { public_reviewed?: boolean };
  const hero = heroContent.public_reviewed
    ? { ...DEFAULT_HERO, ...heroContent, title: heroContent.title || DEFAULT_HERO.title }
    : DEFAULT_HERO;

  const operationsContent = parseObj(content.operations, DEFAULT_OPERATIONS as Record<string, unknown>) as typeof DEFAULT_OPERATIONS & { public_reviewed?: boolean };
  const operations = operationsContent.public_reviewed ? operationsContent : DEFAULT_OPERATIONS;
  const valuesContent = parseObj(content.values, DEFAULT_VALUES as Record<string, unknown>) as Record<string, unknown> & { public_reviewed?: boolean };
  const values = valuesContent.public_reviewed ? valuesContent : DEFAULT_VALUES;
  const valuesHeading = typeof values.heading === "string" ? values.heading : DEFAULT_VALUES.heading;
  const valueItems = parseArray(values.items, DEFAULT_VALUES.items) as typeof DEFAULT_VALUES.items;
  const ctaContent = parseObj(content.cta_banner, DEFAULT_CTA as Record<string, unknown>) as typeof DEFAULT_CTA & { public_reviewed?: boolean };
  const cta = ctaContent.public_reviewed ? ctaContent : DEFAULT_CTA;
  const timelineContent = parseObj(content.timeline, { heading: "Our journey", milestones: [] } as Record<string, unknown> & { public_reviewed?: boolean });
  const milestones = timelineContent.public_reviewed
    ? parseArray(timelineContent.milestones, [] as Milestone[]).filter((item) => item.year && item.title && item.description)
    : [];
  const peopleContent = parseObj(content.people, { heading: "Our team", members: [] } as Record<string, unknown> & { public_reviewed?: boolean });
  const people = peopleContent.public_reviewed
    ? parseArray(peopleContent.members, [] as Person[]).filter((person) => person.name && person.role && person.bio)
    : [];
  const operationsHeading = typeof operations.heading === "string" ? operations.heading : DEFAULT_OPERATIONS.heading;
  const paragraphs = typeof operations.body === "string" ? operations.body.split("\n\n").filter(Boolean) : [DEFAULT_OPERATIONS.body];

  return (
    <div className="page-enter">
      <section className="relative overflow-hidden bg-[#071a10] px-gutter-sm pb-section-md pt-section-sm sm:px-gutter-md md:px-gutter-lg md:pb-section-lg md:pt-section-md lg:px-gutter-xl">
        <div aria-hidden="true" className="hero-bg absolute inset-0">
          <Image src="/images/produce-fields.jpg" alt="Fresh produce arranged for market" fill priority sizes="100vw" className="object-cover object-center" />
        </div>
        <div aria-hidden="true" className="absolute inset-0 bg-[#071a10]/80" />
        <div className="relative mx-auto max-w-[1440px]">
          <div className="hero-copy">
            <h1 className="display-font max-w-[18ch] text-[clamp(3.2rem,8.5vw,7.5rem)] font-semibold leading-[0.95] tracking-[-0.05em] text-white [text-wrap:balance]">{hero.title}</h1>
            <div className="mt-inset-xl flex flex-col gap-inset-xl lg:flex-row lg:items-end lg:justify-between">
              {hero.subtitle && <p className="measure text-base leading-7 text-white/90 md:text-lg md:leading-8">{hero.subtitle}</p>}
              <div className="flex shrink-0 flex-wrap gap-inset-relaxed">
                {hero.cta_primary_text && hero.cta_primary_href && <SodohCtaButton href={safeHref(hero.cta_primary_href, "/products")} variant="primary">{hero.cta_primary_text} <span aria-hidden="true" className="ml-inline">→</span></SodohCtaButton>}
                {hero.cta_secondary_text && hero.cta_secondary_href && <SodohCtaButton href={safeHref(hero.cta_secondary_href, "/contact")} variant="outlineLight">{hero.cta_secondary_text}</SodohCtaButton>}
              </div>
            </div>
          </div>
          <figcaption className="mt-inset-xl inline-flex max-w-xs rounded-full bg-[#071a10]/70 px-inset-relaxed py-inset-tight text-[13px] font-medium leading-5 text-white backdrop-blur-sm">Representative agricultural photography</figcaption>
        </div>
      </section>

      <section className="bg-[var(--surface)] px-gutter-sm py-section-md sm:px-gutter-md md:px-gutter-lg md:py-section-lg lg:px-gutter-xl">
        <div className="mx-auto grid max-w-[1320px] gap-inset-xl lg:grid-cols-[0.65fr_1.35fr] lg:gap-section-md">
          <AnimateIn>
            <h2 className="display-font max-w-[12ch] text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-[var(--ink)] md:text-5xl [text-wrap:balance]">{operationsHeading}</h2>
          </AnimateIn>
          <div className="grid max-w-[70ch] gap-stack-xl">
            {paragraphs.map((paragraph, index) => <p key={index} className="text-base leading-7 text-[var(--body)] md:text-lg md:leading-8">{paragraph}</p>)}
          </div>
        </div>
      </section>

      {milestones.length > 0 && (
        <section className="bg-[var(--surface)] px-gutter-sm py-section-md sm:px-gutter-md md:px-gutter-lg md:py-section-lg lg:px-gutter-xl">
          <div className="mx-auto max-w-[1320px]">
            <AnimateIn>
              <h2 className="display-font mb-inset-xl max-w-[14ch] text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-[var(--ink)] md:text-5xl [text-wrap:balance]">{typeof timelineContent.heading === "string" ? timelineContent.heading : "Our journey"}</h2>
            </AnimateIn>
            <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {milestones.map((milestone, index) => (
                <AnimateIn key={`${milestone.year}-${milestone.title}`} delay={Math.min(index * 0.06, 0.3)}>
                  <article className="grid gap-stack py-inset-relaxed sm:grid-cols-[7rem_0.7fr_1.3fr] sm:gap-inset-xl sm:py-inset-loose">
                    <p className="display-font text-2xl font-semibold tracking-[-0.03em] text-[var(--brand)]">{milestone.year}</p>
                    <h3 className="text-base font-semibold text-[var(--ink)]">{milestone.title}</h3>
                    <p className="max-w-[64ch] text-sm leading-6 text-[var(--body)]">{milestone.description}</p>
                  </article>
                </AnimateIn>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-[var(--surface)] px-gutter-sm py-section-md sm:px-gutter-md md:px-gutter-lg md:py-section-lg lg:px-gutter-xl">
        <div className="mx-auto grid max-w-[1320px] gap-inset-xl lg:grid-cols-[0.65fr_1.35fr] lg:gap-section-md">
          <AnimateIn>
            <h2 className="display-font max-w-[11ch] text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-[var(--ink)] md:text-5xl [text-wrap:balance]">{valuesHeading}</h2>
          </AnimateIn>
          <div className="grid gap-x-inset-xl sm:grid-cols-2">
            {valueItems.map((item, index) => (
              <AnimateIn key={item.title} delay={index * 0.07}>
                <article className="border-t border-[var(--border-strong)]/60 py-inset-relaxed sm:py-inset-loose">
                  <h3 className="display-font text-xl font-semibold tracking-[-0.025em] text-[var(--ink)]">{item.title}</h3>
                  <p className="mt-stack max-w-[42ch] text-sm leading-6 text-[var(--body)]">{item.description}</p>
                </article>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {people.length > 0 && (
        <section className="bg-[var(--surface)] px-gutter-sm py-section-md sm:px-gutter-md md:px-gutter-lg md:py-section-lg lg:px-gutter-xl">
          <div className="mx-auto grid max-w-[1320px] gap-inset-xl lg:grid-cols-[0.65fr_1.35fr] lg:gap-section-md">
            <h2 className="display-font max-w-[11ch] text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-[var(--ink)] md:text-5xl [text-wrap:balance]">{typeof peopleContent.heading === "string" ? peopleContent.heading : "Our team"}</h2>
            <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {people.map((person) => (
                <article key={person.name} className="grid gap-stack py-inset-relaxed sm:grid-cols-[0.7fr_1.3fr] sm:gap-inset-xl sm:py-inset-loose">
                  <div>
                    <h3 className="text-base font-semibold text-[var(--ink)]">{person.name}</h3>
                    <p className="mt-stack-tight text-sm leading-5 text-[var(--muted)]">{person.role}</p>
                  </div>
                  <p className="max-w-[64ch] text-sm leading-6 text-[var(--body)]">{person.bio}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <SiteCta
        heading={typeof cta.heading === "string" ? cta.heading : DEFAULT_CTA.heading}
        body={typeof cta.subtitle === "string" ? cta.subtitle : DEFAULT_CTA.subtitle}
        ctaText={typeof cta.cta_text === "string" ? cta.cta_text : DEFAULT_CTA.cta_text}
        ctaHref={safeHref(cta.cta_href, DEFAULT_CTA.cta_href)}
      />
    </div>
  );
}
