import type { ReactNode } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type SodohCtaVariant = "primary" | "dark" | "outlineLight" | "brandOutline";
export type SodohButtonSize = "sm" | "md" | "lg";

const variantMap = {
  primary: "primary",
  dark: "dark",
  outlineLight: "outlineLight",
  brandOutline: "brandOutline",
} as const;

type SodohCtaButtonProps = {
  href: string;
  variant?: SodohCtaVariant;
  size?: SodohButtonSize;
  fullWidth?: boolean;
  ariaLabel?: string;
  children: ReactNode;
};

/**
 * Sodoh-styled link button for the public site, built on the shadcn Button.
 * Server components can render this directly; the Button uses Radix Slot
 * to style the underlying Next.js link.
 */
export default function SodohCtaButton({
  href,
  variant = "primary",
  size = "lg",
  fullWidth = false,
  ariaLabel,
  children,
}: SodohCtaButtonProps) {
  return (
    <Button
      asChild
      variant={variantMap[variant]}
      size={size}
      className={cn(fullWidth && "w-full")}
    >
      <Link href={href} aria-label={ariaLabel}>
        {children}
      </Link>
    </Button>
  );
}
