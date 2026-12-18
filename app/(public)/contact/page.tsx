import Link from "next/link";
import AnimateIn from "@/components/ui/AnimateIn";
import { Card, CardContent } from "@/components/ui/card";
import ContactForm from "@/components/sections/ContactForm";
import SodohCtaButton from "@/components/sections/SodohCtaButton";
import FAQ from "@/components/sections/FAQ";
import { MdLocationOn, MdCall, MdMail } from "react-icons/md";
import { getPageContent, getFAQs } from "@/lib/data";
import { safeHref } from "@/lib/utils";
import type { HeroContent } from "@/types/content";
import { email, phone, phoneTel } from "@/lib/site";
import { buildPageMetadata } from "@/lib/seo";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import FaqJsonLd from "@/components/seo/FaqJsonLd";

const contactTitle = "Contact Sodoh Nigeria Limited | Agricultural Produce Sourcing in Abuja";
const contactDescription =
  "Contact Sodoh Nigeria Limited (Sodoh Nigeria Ltd) in Abuja to source Nigerian agricultural produce. Enquire about listed products, availability and supply requirements by form, email or phone.";

export const metadata = buildPageMetadata({
  title: contactTitle,
  description: contactDescription,
  path: "/contact",
  keywords: [
    "contact Sodoh Nigeria",
    "source agricultural produce Nigeria contact",
    "Nigerian produce exporter contact Abuja",
  ],
});

export const revalidate = 60;

const iconComponents = { MdLocationOn, MdCall, MdMail };

export default async function ContactPage() {
  const [content, faqs] = await Promise.all([
    getPageContent("contact"),
    getFAQs(),
  ]);

  const storedHero = (content.hero ?? {}) as HeroContent & { public_reviewed?: boolean };
  const safeHero: HeroContent = {
    title: "Contact Sodoh Nigeria Limited",
    subtitle: "Tell us what Nigerian agricultural produce you are looking for and our team will help direct your enquiry. You can also browse the product catalogue first.",
    cta_primary_text: "Send a message",
    cta_primary_href: "#contact-form",
  };
  const hero = storedHero.public_reviewed
    ? { ...safeHero, ...storedHero, title: storedHero.title || safeHero.title }
    : safeHero;
  const info = content.info as Record<string, unknown> | undefined;
  const contactDetails = Array.isArray(info?.details)
    ? info.details as Array<{ icon: string; label: string; value: string }>
    : [];
  const hasPublicPhone = contactDetails.some(
    (item) => item.label.toLowerCase().includes("phone") && item.value.replace(/\D/g, "").endsWith("8169927344"),
  );
  const hasPublicEmail = contactDetails.some(
    (item) => item.value.trim().toLowerCase() === email,
  );
  const mapQuery = typeof info?.map_query === "string" ? info.map_query : "Abuja, Nigeria";
  const mapUrl = safeHref(`https://maps.google.com/?q=${encodeURIComponent(mapQuery)}`, "https://maps.google.com/");
  const visibleFaqs = faqs.filter((faq) => faq.public_reviewed);

  return (
    <div className="page-enter">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Contact Sodoh Nigeria Limited", path: "/contact" },
        ]}
      />
      <FaqJsonLd faqs={visibleFaqs} />
      <section className="field-paper px-gutter-sm pb-section-md pt-section-sm sm:px-gutter-md md:px-gutter-lg md:pb-section-md md:pt-section-md lg:px-gutter-xl">
        <div className="hero-copy mx-auto max-w-[1440px]">
          <div>
            <h1 className="display-font max-w-[18ch] text-[clamp(3.2rem,8.5vw,7.5rem)] font-semibold leading-[0.95] tracking-[-0.05em] text-[var(--ink)] [text-wrap:balance]">{hero.title}</h1>
            <div className="mt-inset-xl flex flex-col gap-inset-xl lg:flex-row lg:items-end lg:justify-between">
              {hero.subtitle && <p className="measure text-base leading-7 text-[var(--body)] md:text-lg md:leading-8">{hero.subtitle}</p>}
              <span className="inline-flex shrink-0">
                <SodohCtaButton href="#contact-form" variant="primary">
                  {hero.cta_primary_text ?? "Send a message"}
                </SodohCtaButton>
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[var(--page)] px-gutter-sm py-section-sm sm:px-gutter-md md:px-gutter-lg md:py-section-md lg:px-gutter-xl">
        <div className="mx-auto grid max-w-[1320px] gap-stack-3xl lg:grid-cols-[1.05fr_0.95fr] lg:gap-section-sm">
          <AnimateIn variant="fade-right">
            <Card className="shadow-[var(--shadow-card)]">
              <CardContent className="p-inset-loose sm:p-inset-xl">
                <div id="contact-form" className="scroll-mt-section-lg">
                  <ContactForm />
                </div>
              </CardContent>
            </Card>
          </AnimateIn>

          <AnimateIn variant="fade-left" delay={0.12} className="flex flex-col gap-inset-loose">
            <div>
              <h2 className="display-font text-3xl font-semibold tracking-[-0.04em] text-[var(--ink)] md:text-4xl">Contact information</h2>
              <p className="mt-stack-tight text-sm leading-6 text-[var(--body)]">
                Looking for a specific item?{" "}
                <Link href="/products" className="font-semibold text-[var(--brand)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--brand-hover)]">
                  Browse the Nigerian agricultural produce catalogue
                </Link>{" "}
                before you enquire.
              </p>
              <div className="mt-inset-relaxed divide-y divide-[var(--border)] border-y border-[var(--border)]">
                {contactDetails.length ? contactDetails.map((item) => {
                  const Icon = iconComponents[item.icon as keyof typeof iconComponents] ?? MdMail;
                  return (
                    <div key={item.label} className="flex items-start gap-inset-loose py-inset-relaxed">
                      <span className="mt-inline-tight flex size-10 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-soft)]">
                        <Icon aria-hidden="true" className="text-lg text-[var(--brand)]" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-[var(--ink)]">{item.label}</p>
                        {item.label.toLowerCase().includes("email") && item.value.includes("@") ? (
                          <a href={safeHref(`mailto:${item.value.trim()}`, "mailto:info@sodohnigerialtd.com")} className="mt-stack-tight inline-block text-sm leading-6 text-[var(--body)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--brand)]">{item.value}</a>
                        ) : item.label.toLowerCase().includes("phone") ? (
                          <a href={safeHref(`tel:${item.value.replace(/[^+\d]/g, "")}`, "/contact")} className="mt-stack-tight inline-block whitespace-pre-line text-sm leading-6 text-[var(--body)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--brand)]">{item.value}</a>
                        ) : (
                          <p className="mt-stack-tight whitespace-pre-line text-sm leading-6 text-[var(--body)]">{item.value}</p>
                        )}
                      </div>
                    </div>
                  );
                }) : (
                  <>
                    <div className="flex items-start gap-inset-loose py-inset-relaxed">
                      <span className="mt-inline-tight flex size-10 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-soft)]">
                        <MdLocationOn aria-hidden="true" className="text-lg text-[var(--brand)]" />
                      </span>
                      <div><p className="text-sm font-semibold text-[var(--ink)]">Location</p><p className="mt-stack-tight text-sm leading-6 text-[var(--body)]">Abuja, Federal Capital Territory, Nigeria</p></div>
                    </div>
                    <div className="flex items-start gap-inset-loose py-inset-relaxed">
                      <span className="mt-inline-tight flex size-10 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-soft)]">
                        <MdMail aria-hidden="true" className="text-lg text-[var(--brand)]" />
                      </span>
                      <div><p className="text-sm font-semibold text-[var(--ink)]">Email</p><a href={`mailto:${email}`} className="mt-stack-tight text-sm leading-6 text-[var(--body)] underline decoration-[var(--border-strong)] underline-offset-4">{email}</a></div>
                    </div>
                  </>
                )}
                {!hasPublicPhone && (
                  <div className="flex items-start gap-inset-loose py-inset-relaxed">
                    <span className="mt-inline-tight flex size-10 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-soft)]">
                      <MdCall aria-hidden="true" className="text-lg text-[var(--brand)]" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[var(--ink)]">Phone</p>
                      <a href={`tel:${phoneTel}`} className="mt-stack-tight inline-block text-sm leading-6 text-[var(--body)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--brand)]">{phone}</a>
                    </div>
                  </div>
                )}
                {!hasPublicEmail && contactDetails.length > 0 && (
                  <div className="flex items-start gap-inset-loose py-inset-relaxed">
                    <span className="mt-inline-tight flex size-10 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-soft)]">
                      <MdMail aria-hidden="true" className="text-lg text-[var(--brand)]" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[var(--ink)]">Email</p>
                      <a href={`mailto:${email}`} className="mt-stack-tight inline-block text-sm leading-6 text-[var(--body)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--brand)]">{email}</a>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              title={`Map showing ${mapQuery}`}
              aria-label={`Map showing ${mapQuery}`}
              className="media-zoom relative block min-h-[250px] overflow-hidden rounded-[18px] border border-[var(--border)] bg-[var(--surface-muted)] shadow-[var(--shadow-card)] sm:min-h-[320px]"
            >
              <p className="absolute left-inset-relaxed top-inset-relaxed max-w-[calc(100%-32px)] rounded-full bg-white/95 px-inset-relaxed py-inset-tight text-xs font-semibold text-[#10291c] shadow-[0_3px_12px_rgba(10,42,26,0.15)]">
                Map location: {mapQuery}
              </p>
              <span className="pressable absolute bottom-inset-relaxed left-inset-relaxed inline-flex min-h-11 items-center rounded-full bg-white px-inset-relaxed text-sm font-semibold text-[#10291c] shadow-[0_4px_16px_rgba(10,42,26,0.2)] hover:text-[#016936]">
                Open in Google Maps
              </span>
            </a>
          </AnimateIn>
        </div>
      </section>

      <FAQ faqs={visibleFaqs} />
    </div>
  );
}
