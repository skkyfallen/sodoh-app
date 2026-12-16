import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { MdCheckCircleOutline, MdErrorOutline, MdInfoOutline, MdWarningAmber } from "react-icons/md";
import { cn } from "@/lib/utils";

const alertVariants = cva(
  "relative flex w-full items-start gap-inline rounded-[12px] border px-inset-relaxed py-inset text-sm leading-5",
  {
    variants: {
      variant: {
        info: "border-[#c4d9ec] bg-[#eef5fb] text-[#1f4462]",
        success: "border-[var(--border)] bg-[var(--brand-soft)] text-[var(--ink)]",
        warning: "border-[#f0dfb8] bg-[#faf6ea] text-[#6b5010]",
        error: "border-[#f3c1c1] bg-[#fef2f2] text-[#991b1b]",
      },
    },
    defaultVariants: { variant: "info" },
  }
);

const iconMap = {
  info: MdInfoOutline,
  success: MdCheckCircleOutline,
  warning: MdWarningAmber,
  error: MdErrorOutline,
} as const;

const iconTone: Record<NonNullable<VariantProps<typeof alertVariants>["variant"]>, string> = {
  info: "text-[#356f9c]",
  success: "text-[var(--brand)]",
  warning: "text-[#a16207]",
  error: "text-[#b42323]",
};

export interface AlertProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof alertVariants> {}

const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  ({ className, variant = "info", children, ...props }, ref) => {
    const Icon = iconMap[variant ?? "info"];
    return (
      <div
        ref={ref}
        className={cn(alertVariants({ variant }), className)}
        {...props}
      >
        <Icon aria-hidden="true" className={cn("mt-inline-tight size-4 shrink-0", iconTone[variant ?? "info"])} />
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    );
  }
);
Alert.displayName = "Alert";

const AlertTitle = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p ref={ref} className={cn("mb-stack-tight font-semibold leading-5", className)} {...props} />
  )
);
AlertTitle.displayName = "AlertTitle";

const AlertDescription = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("text-sm leading-6 opacity-90", className)} {...props} />
  )
);
AlertDescription.displayName = "AlertDescription";

export { Alert, AlertTitle, AlertDescription };
