"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { MdClose } from "react-icons/md";
import { BrandMark } from "./BrandMark";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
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
      className="flex items-center gap-inset-relaxed rounded-[8px] focus-visible:outline-offset-4"
      aria-label="Sodoh Nigeria Limited"
    >
      {tone === "paper" ? (
        <BrandMark size={46} variant="bare" />
      ) : (
        <BrandMark size={40} variant="tile" />
      )}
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

type HeaderMenuProps = {
  open: boolean;
  pathname: string;
  onClose: () => void;
};

export default function HeaderMenu({ open, pathname, onClose }: HeaderMenuProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const frame = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [open]);

  return (
    <Sheet
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose();
      }}
    >
      <SheetContent
        side="top"
        showCloseButton={false}
        className="h-dvh max-h-dvh border-0 bg-[#0c2418] p-0 text-white"
      >
        <SheetHeader className="sr-only">
          <SheetTitle>Site menu</SheetTitle>
          <SheetDescription>Navigate the Sodoh Nigeria website.</SheetDescription>
        </SheetHeader>
        <div className="flex h-full flex-col bg-[#0c2418] text-white">
          <div className="mx-auto flex h-20 w-full max-w-[1440px] shrink-0 items-center justify-between px-gutter-sm sm:px-gutter-md">
            <Wordmark tone="paper" />
            <Button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              variant="outlineLight"
              size="lg"
              aria-label="Close navigation menu"
              className="rounded-[14px] text-[15px]"
            >
              <MdClose aria-hidden="true" />
              Close
            </Button>
          </div>
          <nav
            aria-label="Menu"
            className="mx-auto flex min-h-0 w-full max-w-[1440px] flex-1 flex-col justify-center gap-inset-tight overflow-y-auto overscroll-contain px-gutter-sm py-inset-relaxed sm:px-gutter-md"
          >
            {[...navLinks, { label: "Contact", href: "/contact" }].map((link, index) => (
              <div
                key={link.href}
                className="site-menu-link"
                style={{ animationDelay: `${0.1 + index * 0.07}s` }}
              >
                <Link
                  href={link.href}
                  aria-current={pathname === link.href ? "page" : undefined}
                  onClick={onClose}
                  className={cn(
                    "display-font group flex items-baseline gap-inset-loose border-b border-white/10 py-inset-relaxed text-[clamp(2.4rem,9vw,4rem)] font-semibold leading-none tracking-[-0.04em] transition-colors",
                    pathname === link.href ? "text-[#7be2a6]" : "text-white hover:text-[#7be2a6]"
                  )}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className="text-2xl text-white/30 transition-all duration-300 group-hover:translate-x-2 group-hover:text-[#7be2a6]"
                  >
                    →
                  </span>
                </Link>
              </div>
            ))}
          </nav>
          <div className="mx-auto w-full max-w-[1440px] shrink-0 px-gutter-sm pb-inset-xl sm:px-gutter-md">
            <div className="flex flex-col gap-inline-tight border-t border-white/10 pt-inset-relaxed text-sm text-white/70 sm:flex-row sm:items-center sm:justify-between">
              <p>Abuja, Federal Capital Territory, Nigeria</p>
              <a
                href="mailto:info@sodohnigerialtd.com"
                className="font-semibold text-white/85 hover:text-white"
              >
                info@sodohnigerialtd.com
              </a>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
