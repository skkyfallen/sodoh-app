import type { ReactNode } from "react";

type PageHeaderProps = {
  title: string;
  description: string;
  action?: ReactNode;
};

/**
 * Compact page furniture shared by the admin section pages:
 * a page title, a short description, and an optional primary action.
 * Server-safe (no handlers of its own).
 */
export default function PageHeader({ title, description, action }: PageHeaderProps) {
  return (
    <header className="mb-inset-loose border-b border-[var(--admin-border)] pb-inset">
      <div className="flex flex-col gap-inset-relaxed sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <h1 className="display-font text-3xl font-semibold leading-[1.08] tracking-[-0.04em] text-[var(--admin-ink)]">
            {title}
          </h1>
          <p className="mt-stack max-w-[64ch] text-sm leading-6 text-[var(--admin-muted)]">
            {description}
          </p>
        </div>
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>
    </header>
  );
}
