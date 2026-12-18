import Hero from "@/components/sections/Hero";
import { HomeIntro } from "@/components/sections/HomeIntro";
import CorePillars from "@/components/sections/CorePillars";
import FeaturedProduce from "@/components/sections/FeaturedProduce";
import Stats from "@/components/sections/Stats";
import Testimonial from "@/components/sections/Testimonial";
import { EnquiryRoutes } from "@/components/sections/EnquiryRoutes";
import { SiteCta } from "@/components/sections/SiteCta";
import {
  getFAQs,
  getPageContent,
  getProducts,
  getPillars,
  getStats,
  getTestimonials,
} from "@/lib/data";
import type { FAQ, HeroContent, AnnouncementContent } from "@/types/content";
import { buildPageMetadata } from "@/lib/seo";
import FaqJsonLd from "@/components/seo/FaqJsonLd";
import FAQSection from "@/components/sections/FAQ";

const homeTitle = "Sodoh Nigeria Limited | Sourcing Agricultural Produce in Nigeria";
const homeDescription =
  "Sodoh Nigeria Limited (Sodoh Nigeria Ltd) sources Nigerian agricultural produce — sesame, cassava, cocoa, ginger, maize, yam and palm oil — from Abuja for buyers in Nigeria and worldwide.";

export const metadata = buildPageMetadata({
  title: homeTitle,
  description: homeDescription,
  path: "/",
  keywords: [
    "Nigerian agricultural produce exporter",
    "source agricultural produce from Nigeria",
  ],
});

// Visible fallback FAQs when the CMS has none reviewed. Every answer
// restates only facts already stated elsewhere on the site.
const defaultFaqs: FAQ[] = [
  {
    id: "default-source-produce",
    question: "How do I source agricultural produce from Nigeria with Sodoh Nigeria Limited?",
    answer:
      "Browse the current product catalogue on this website, then send an enquiry or quote request specifying the product and quantity you need. The Sodoh Nigeria team in Abuja will discuss availability, specifications and next steps with you directly.",
    display_order: 1,
    is_active: true,
    public_reviewed: true,
  },
  {
    id: "default-products",
    question: "Which Nigerian agricultural products does Sodoh Nigeria Limited list?",
    answer:
      "The live catalogue is on the Products page and changes over time — recent listings include sesame seeds and palm oil. If you need another Nigerian product, such as cassava, cocoa, ginger, maize or yam, ask the team and they can discuss what is available.",
    display_order: 2,
    is_active: true,
    public_reviewed: true,
  },
  {
    id: "default-contact",
    question: "Where is Sodoh Nigeria Limited based, and how do I contact the team?",
    answer:
      "Sodoh Nigeria Limited is based in Abuja, Federal Capital Territory, Nigeria. Contact the team via the enquiry form on the Contact page, by email at info@sodohnigerialtd.com, or by phone on +234 816 992 7344.",
    display_order: 3,
    is_active: true,
    public_reviewed: true,
  },
];

export const revalidate = 60;

export default async function HomePage() {
  const [content, products, pillars, stats, testimonials, faqs] = await Promise.all([
    getPageContent("home"),
    getProducts(),
    getPillars(),
    getStats(),
    getTestimonials(),
    getFAQs(),
  ]);
  const reviewedFaqs = faqs.filter((faq) => faq.public_reviewed);
  const visibleFaqs = reviewedFaqs.length > 0 ? reviewedFaqs : defaultFaqs;

  const storedHero = (content.hero ?? {}) as HeroContent & { public_reviewed?: boolean };
  const safeHero: HeroContent = {
    title: "Sourcing agricultural produce in Nigeria",
    subtitle: "Sodoh Nigeria Limited (Sodoh Nigeria Ltd) is based in Abuja and lists Nigerian agricultural produce for local and international buyers. Browse the catalogue, or contact our team to discuss availability and supply requirements.",
    cta_primary_text: "View products",
    cta_primary_href: "/products",
    cta_secondary_text: "Contact us",
    cta_secondary_href: "/contact",
  };
  const hero = storedHero.public_reviewed
    ? { ...safeHero, ...storedHero, title: storedHero.title || safeHero.title }
    : safeHero;
  const storedAnnouncement = (content.announcement ?? null) as (AnnouncementContent & { public_reviewed?: boolean }) | null;
  const announcement = storedAnnouncement?.public_reviewed ? storedAnnouncement : null;

  return (
    <div className="page-enter">
      <Hero hero={hero} announcement={announcement} />
      <HomeIntro />
      <FeaturedProduce products={products.filter((product) => product.public_reviewed)} />
      <CorePillars pillars={pillars} />
      <Stats stats={stats.filter((stat) => stat.public_reviewed)} />
      <EnquiryRoutes />
      <Testimonial testimonials={testimonials.filter((testimonial) => testimonial.public_reviewed)} />
      <FaqJsonLd faqs={visibleFaqs} />
      <FAQSection faqs={visibleFaqs} />
      <SiteCta
        heading="Looking for a specific product?"
        body="Tell us what you need and our team can help with the next step."
        ctaText="Talk to our team"
        ctaHref="/contact"
      />
    </div>
  );
}
