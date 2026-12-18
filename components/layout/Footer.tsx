import Link from "next/link";
import { MdCall, MdMail } from "react-icons/md";
import { email, phone, phoneTel } from "@/lib/site";
import { BrandMark } from "./BrandMark";

const links = [
  { label: "About Sodoh Nigeria Limited", href: "/about" },
  { label: "Nigerian agricultural products", href: "/products" },
  { label: "Contact Sodoh Nigeria", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0c2418] px-gutter-sm pb-inset-loose pt-section-sm text-white sm:px-gutter-md md:px-gutter-lg md:pt-section-md lg:px-gutter-xl">
      <div className="mx-auto max-w-[1440px]">
        <Link
          href="/"
          aria-label="Sodoh Nigeria Limited"
          className="block rounded-md leading-none focus-visible:outline-[#a7f3d0]"
        >
          <BrandMark size={96} variant="bare" className="mb-inset-loose" />
          <span className="display-font block text-[clamp(4.5rem,15vw,13rem)] font-bold leading-[0.9] tracking-[-0.05em] text-white">
            Sodoh
          </span>
          <span className="mt-inset-relaxed block text-[13px] font-semibold uppercase tracking-[0.32em] text-[#7be2a6]">
            Nigeria Limited
          </span>
        </Link>

        <div className="mt-inset-xl grid gap-inset-xl border-t border-white/15 pt-inset-xl md:grid-cols-2 md:gap-section-sm">
          <nav aria-label="Footer navigation">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group flex items-center justify-between gap-inset-relaxed border-b border-white/10 py-inset-relaxed first:border-t focus-visible:outline-[#a7f3d0]"
              >
                <span className="display-font text-2xl font-semibold tracking-[-0.02em] text-white/90 transition-colors group-hover:text-white sm:text-3xl">
                  {link.label}
                </span>
                <span
                  aria-hidden="true"
                  className="text-2xl text-white/30 transition-all duration-300 group-hover:translate-x-2 group-hover:text-[#7be2a6]"
                >
                  →
                </span>
              </Link>
            ))}
          </nav>

          <div className="flex flex-col justify-between gap-inset-xl">
            <div>
              <p className="max-w-[40ch] text-[15px] leading-7 text-white/75">
                Sodoh Nigeria Limited (Sodoh Nigeria Ltd) — explore agricultural produce from Nigeria and speak with our Abuja team about your sourcing needs.
              </p>
              <p className="mt-inset-relaxed inline-flex items-center gap-inline rounded-[12px] border border-white/20 px-inset py-inset-tight text-[13px] font-semibold text-white/85">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-[#7be2a6]" />
                Catalogue live · Enquiries open
              </p>
            </div>
            <div className="grid gap-inset-relaxed text-[15px] text-white/80">
              <p>Abuja, Federal Capital Territory, Nigeria</p>
              <a
                href={`tel:${phoneTel}`}
                className="inline-flex min-h-11 items-center gap-inset-relaxed font-semibold text-white transition-colors hover:text-[#7be2a6] focus-visible:rounded-sm focus-visible:outline-[#a7f3d0]"
              >
                <MdCall aria-hidden="true" className="text-[#7be2a6]" />
                {phone}
              </a>
              <a
                href={`mailto:${email}`}
                className="inline-flex min-h-11 items-center gap-inset-relaxed font-semibold text-white transition-colors hover:text-[#7be2a6] focus-visible:rounded-sm focus-visible:outline-[#a7f3d0]"
              >
                <MdMail aria-hidden="true" className="text-[#7be2a6]" />
                {email}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-inset-xl flex flex-col gap-inset-relaxed border-t border-white/15 pt-inset-relaxed text-[13px] text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Sodoh Nigeria Limited. All rights reserved.</p>
          <a
            href="#top"
            className="inline-flex min-h-11 items-center gap-inline self-start font-semibold text-white/75 transition-colors hover:text-white focus-visible:rounded-sm focus-visible:outline-[#a7f3d0] sm:self-auto"
          >
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
