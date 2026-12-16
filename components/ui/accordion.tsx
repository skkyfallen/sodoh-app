"use client";

import * as React from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { MdExpandMore } from "react-icons/md";
import { cn } from "@/lib/utils";

const Accordion = AccordionPrimitive.Root;

const AccordionItem = React.forwardRef<
  React.ComponentRef<typeof AccordionPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>
>(({ className, ...props }, ref) => (
  <AccordionPrimitive.Item ref={ref} className={cn("border-b border-[var(--border)]", className)} {...props} />
));
AccordionItem.displayName = "AccordionItem";

const AccordionTrigger = React.forwardRef<
  React.ComponentRef<typeof AccordionPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Header className="flex">
    <AccordionPrimitive.Trigger
      ref={ref}
      className={cn(
        "group flex flex-1 items-center justify-between gap-stack-loose rounded-[8px] py-inset-relaxed text-left text-base font-semibold leading-6 text-[var(--ink)] outline-none transition-colors hover:text-[var(--brand)] focus-visible:ring-2 focus-visible:ring-[var(--focus)] md:text-lg [&[data-state=open]>svg]:rotate-180",
        className
      )}
      {...props}
    >
      {children}
      <MdExpandMore
        aria-hidden="true"
        className="size-5 shrink-0 text-[var(--brand)] transition-transform duration-200"
      />
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
));
AccordionTrigger.displayName = AccordionPrimitive.Trigger.displayName;

const AccordionContent = React.forwardRef<
  React.ComponentRef<typeof AccordionPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content> & {
    contentClassName?: string;
  }
>(({ className, contentClassName, children, ...props }, ref) => (
  <AccordionPrimitive.Content
    ref={ref}
    className={cn("shadcn-accordion-content overflow-hidden text-sm", className)}
    {...props}
  >
    <div
      className={cn(
        "pb-inset-relaxed pr-inset-xl text-sm leading-6 text-[var(--body)] md:text-[15px] md:leading-7",
        contentClassName
      )}
    >
      {children}
    </div>
  </AccordionPrimitive.Content>
));
AccordionContent.displayName = AccordionPrimitive.Content.displayName;

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
