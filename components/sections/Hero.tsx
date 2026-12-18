import Link from "next/link";
import Image from "next/image";
import type { HeroContent, AnnouncementContent } from "@/types/content";
import { safeHref } from "@/lib/utils";
import SodohCtaButton from "./SodohCtaButton";

type Props = {
  hero: HeroContent;
  announcement?: AnnouncementContent | null;
};

export default function Hero({ hero, announcement }: Props) {
  return (
    <>
      {announcement && (
        <div className="border-b border-[var(--border)] bg-[var(--surface-soft)] px-gutter-sm py-inset-tight text-center text-sm text-[var(--ink)] sm:px-gutter-md">
          <span>{announcement.text}</span>{" "}
          {announcement.link_text && announcement.link_href && (
            <Link href={safeHref(announcement.link_href, "/products")} className="font-semibold text-[var(--brand)] underline decoration-[var(--brand)] underline-offset-4 hover:text-[var(--brand-hover)]">
              {announcement.link_text}
            </Link>
          )}
        </div>
      )}

      <section className="relative overflow-hidden bg-[#071a10] px-gutter-sm pb-section-md pt-section-sm sm:px-gutter-md md:px-gutter-lg md:pb-section-lg md:pt-section-md lg:px-gutter-xl">
        <div aria-hidden="true" className="absolute inset-0">
          <picture className="absolute inset-0">
            <source type="image/avif" srcSet="/images/farmers-harvest.avif" />
            <Image
              src="/images/farmers-harvest.jpg"
              alt="Bowls of fresh vegetables, carrots and chillies arranged for market"
              fill
              loading="eager"
              fetchPriority="high"
              sizes="100vw"
              className="object-cover object-center"
            />
          </picture>
        </div>
        <div aria-hidden="true" className="absolute inset-0 bg-[#071a10]/80" />
        <div className="relative mx-auto max-w-[1440px]">
          <div className="hero-copy">
            <h1 className="display-font max-w-[20ch] text-[clamp(3.2rem,8.5vw,7.5rem)] font-semibold leading-[0.95] tracking-[-0.05em] text-white [text-wrap:balance]">
              {hero.title}
            </h1>
            <div className="mt-inset-xl flex flex-col gap-inset-xl lg:flex-row lg:items-end lg:justify-between">
              {hero.subtitle && (
                <p className="measure text-base leading-7 text-white/90 md:text-lg md:leading-8">
                  {hero.subtitle}
                </p>
              )}
              <div className="flex shrink-0 flex-wrap items-center gap-inset-relaxed">
                {hero.cta_primary_text && hero.cta_primary_href && (
                  <SodohCtaButton href={safeHref(hero.cta_primary_href, "/products")} variant="primary">
                    {hero.cta_primary_text}
                    <span aria-hidden="true" className="ml-inline">→</span>
                  </SodohCtaButton>
                )}
                {hero.cta_secondary_text && hero.cta_secondary_href && (
                  <SodohCtaButton href={safeHref(hero.cta_secondary_href, "/contact")} variant="outlineLight">
                    {hero.cta_secondary_text}
                  </SodohCtaButton>
                )}
              </div>
            </div>
            <div className="mt-inset-xl flex items-center gap-inset-relaxed border-t border-white/25 pt-inset-relaxed text-[13px] text-white/75">
              <span className="font-semibold text-white">Direct enquiries</span>
              <span aria-hidden="true" className="h-4 w-px bg-white/25" />
              <span>Catalogue-led · No checkout · Team replies</span>
            </div>
          </div>

          <figcaption className="mt-inset-xl inline-flex max-w-xs rounded-full bg-[#071a10]/70 px-inset-relaxed py-inset-tight text-[13px] font-medium leading-5 text-white backdrop-blur-sm">
            Representative agricultural photography
          </figcaption>
        </div>
      </section>
    </>
  );
}
