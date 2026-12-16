"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { MdMenu } from "react-icons/md";
import HeaderMenu from "./HeaderMenu";
import { BrandMark } from "./BrandMark";
import SodohCtaButton from "@/components/sections/SodohCtaButton";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
];

function Wordmark({ tone = "ink" }: { tone?: "ink" | "paper" }) {
  return (
    <Link
      href="/"
      aria-label="Sodoh Nigeria Limited"
      className="group flex min-h-11 items-center gap-inset-relaxed rounded-[8px] focus-visible:outline-offset-4"
    >
      <BrandMark
        size={62}
        variant="tile"
        priority
        className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-6 group-hover:scale-[1.04]"
      />
      <span className="leading-none">
        <span
          className={cn(
            "display-font block text-[1.9rem] font-bold leading-none tracking-[-0.05em] sm:text-[2.4rem]",
            tone === "ink" ? "text-[var(--ink)]" : "text-white"
          )}
        >
          Sodoh
        </span>
        <span
          className={cn(
            "mt-inline-tight block text-[10px] font-semibold uppercase tracking-[0.28em]",
            tone === "ink" ? "text-[var(--muted)]" : "text-white/60"
          )}
        >
          Nigeria Limited
        </span>
      </span>
    </Link>
  );
}

function navLinkClass(active: boolean, compact = false) {
  return cn(
    buttonVariants({ variant: active ? "primary" : "ghost", size: compact ? "sm" : "md" }),
    "rounded-[10px] shadow-none hover:translate-y-0 hover:shadow-none",
    compact ? "text-sm" : "min-h-11 px-inset-relaxed text-[17px]",
    !active && "text-[var(--body)]"
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [pastMasthead, setPastMasthead] = useState(false);
  const pathname = usePathname();
  const pastMastheadRef = useRef(false);

  const openMenu = () => setMenuOpen(true);

  // Reset pattern: close the menu when the route changes, adjusted during
  // render instead of in an effect.
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    let frame: number | null = null;
    const updatePastMasthead = () => {
      frame = null;
      const nextPastMasthead = window.scrollY > 420;
      if (pastMastheadRef.current === nextPastMasthead) return;

      pastMastheadRef.current = nextPastMasthead;
      setPastMasthead(nextPastMasthead);
    };
    const onScroll = () => {
      if (frame !== null) return;
      frame = window.requestAnimationFrame(updatePastMasthead);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);

  const slimVisible = pastMasthead && !menuOpen;

  return (
    <>
      {/* Utility strip — market info, full bleed */}
      <div className="bg-[#0c2418] text-white">
        <div className="mx-auto flex h-10 max-w-[1440px] items-center justify-between gap-inset-loose px-gutter-sm text-[13px] sm:px-gutter-md md:px-gutter-lg lg:px-gutter-xl">
          <p className="hidden truncate text-white/70 md:block">
            Abuja, Federal Capital Territory, Nigeria
          </p>
          <p className="truncate text-white/70 md:hidden">Abuja, Nigeria</p>
          <div className="flex shrink-0 items-center gap-inset-relaxed">
            <a
              href="mailto:info@sodohnigerialtd.com"
              className="hidden font-medium text-white/85 transition-colors hover:text-white sm:block"
            >
              info@sodohnigerialtd.com
            </a>
            <span aria-hidden="true" className="hidden h-3 w-px bg-white/25 sm:block" />
            <p className="flex items-center gap-inline font-semibold text-[#7be2a6]">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#7be2a6] opacity-70" />
                <span className="relative inline-flex size-1.5 rounded-full bg-[#7be2a6]" />
              </span>
              Catalogue live · Enquiries open
            </p>
          </div>
        </div>
      </div>

      {/* Masthead — static, oversized, editorial */}
      <div className="border-b border-[var(--border)] bg-[var(--page)]">
        <div className="mx-auto flex max-w-[1440px] items-end justify-between gap-inset-loose px-gutter-sm py-inset-loose sm:px-gutter-md md:px-gutter-lg md:py-inset-xl lg:px-gutter-xl">
          <Wordmark />
          <nav aria-label="Main navigation" className="hidden items-center gap-inline md:flex">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={navLinkClass(active)}
                >
                  {link.label}
                </Link>
              );
            })}
            <span className="ml-inset-relaxed inline-flex">
              <SodohCtaButton href="/contact" variant="dark">
                Contact us
              </SodohCtaButton>
            </span>
          </nav>
          <Button
            type="button"
            onClick={openMenu}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-haspopup="dialog"
            variant="outline"
            size="lg"
            className="rounded-[12px] border-[var(--border-strong)] text-[15px] md:hidden"
          >
            <MdMenu aria-hidden="true" />
            Menu
          </Button>
        </div>
      </div>

      {/* Slim bar — appears only after scrolling past the masthead */}
      <header
        aria-hidden={!slimVisible}
        className={cn(
          "fixed inset-x-0 top-0 z-40 border-b border-[var(--border)] backdrop-blur-md transition-[opacity,transform,visibility] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
          slimVisible
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-full opacity-0 pointer-events-none"
        )}
        style={{ backgroundColor: "color-mix(in srgb, var(--page) 95%, transparent)" }}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-inset-loose px-gutter-sm sm:px-gutter-md md:px-gutter-lg lg:px-gutter-xl">
          <Link
            href="/"
            aria-label="Sodoh Nigeria Limited"
            className="flex items-center gap-inset rounded-[8px] focus-visible:outline-offset-4"
          >
            <BrandMark size={42} variant="tile" />
            <span className="display-font text-xl font-bold tracking-[-0.04em] text-[var(--ink)]">
              Sodoh
            </span>
          </Link>
          <div className="flex items-center gap-inline">
            <nav aria-label="Quick navigation" className="hidden items-center gap-inline-tight md:flex">
              {navLinks.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={navLinkClass(active, true)}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
            <SodohCtaButton href="/contact" variant="dark" size="sm">
              Contact us
            </SodohCtaButton>
            <Button
              type="button"
              onClick={openMenu}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-haspopup="dialog"
              variant="outline"
              size="icon"
              className="rounded-[12px] md:hidden"
            >
              <MdMenu aria-hidden="true" className="size-5" />
            </Button>
          </div>
        </div>
      </header>

      <HeaderMenu open={menuOpen} pathname={pathname} onClose={() => setMenuOpen(false)} />
    </>
  );
}
