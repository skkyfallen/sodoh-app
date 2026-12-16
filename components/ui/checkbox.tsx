"use client";

import * as React from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { MdCheck } from "react-icons/md";
import { cn } from "@/lib/utils";

const Checkbox = React.forwardRef<
  React.ComponentRef<typeof CheckboxPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>
>(({ className, ...props }, ref) => (
  <CheckboxPrimitive.Root
    ref={ref}
    className={cn(
      "peer size-5 shrink-0 rounded-[4px] border border-[var(--border-strong)] bg-[var(--surface)] text-white outline-none transition-colors duration-200 hover:border-[var(--brand)] focus-visible:ring-2 focus-visible:ring-[var(--focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--page)] disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:border-[var(--brand)] data-[state=checked]:bg-[var(--brand)]",
      className
    )}
    {...props}
  >
    <CheckboxPrimitive.Indicator className="flex items-center justify-center">
      <MdCheck aria-hidden="true" className="size-4" />
    </CheckboxPrimitive.Indicator>
  </CheckboxPrimitive.Root>
));
Checkbox.displayName = CheckboxPrimitive.Root.displayName;

type CheckboxFieldProps = {
  id: string;
  label: string;
  description?: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
  autoFocus?: boolean;
  className?: string;
};

function CheckboxField({
  id,
  label,
  description,
  checked,
  onCheckedChange,
  disabled,
  autoFocus,
  className,
}: CheckboxFieldProps) {
  const descriptionId = description ? `${id}-description` : undefined;
  return (
    <div className={cn("grid gap-stack-tight", className)}>
      <div className="flex items-start gap-inline">
        <Checkbox
          id={id}
          checked={checked}
          onCheckedChange={(value) => onCheckedChange(value === true)}
          disabled={disabled}
          autoFocus={autoFocus}
          aria-describedby={descriptionId}
        />
        <label htmlFor={id} className="cursor-pointer text-sm font-medium leading-5 text-[var(--ink)]">
          {label}
        </label>
      </div>
      {description && (
        <p id={descriptionId} className="pl-inset-xl text-[13px] leading-5 text-[var(--muted)]">
          {description}
        </p>
      )}
    </div>
  );
}

export { Checkbox, CheckboxField };
