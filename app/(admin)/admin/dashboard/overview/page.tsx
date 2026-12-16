import Link from "next/link";
import {
  getAdminFAQs,
  getAdminPillars,
  getAdminProducts,
  getAdminStats,
  getAdminTestimonials,
  getContactSubmissionCounts,
} from "@/lib/data-admin";
import { MdShoppingBag, MdBarChart, MdViewColumn, MdQuestionAnswer, MdStar } from "react-icons/md";
import { cn } from "@/lib/utils";

export default async function OverviewPage() {
  const [counts, products, stats, pillars, faqs, testimonials] = await Promise.all([
    getContactSubmissionCounts(), getAdminProducts(), getAdminStats(), getAdminPillars(), getAdminFAQs(), getAdminTestimonials(),
  ]);

  const sections = [
    { label: "Products", value: products.length, Icon: MdShoppingBag, href: "/admin/dashboard/products" },
    { label: "Statistics", value: stats.length, Icon: MdBarChart, href: "/admin/dashboard/stats" },
    { label: "Quality pillars", value: pillars.length, Icon: MdViewColumn, href: "/admin/dashboard/pillars" },
    { label: "FAQs", value: faqs.length, Icon: MdQuestionAnswer, href: "/admin/dashboard/faqs" },
    { label: "Testimonials", value: testimonials.length, Icon: MdStar, href: "/admin/dashboard/testimonials" },
  ];

  return (
    <div>
      <header className="mb-inset-loose">
        <h1 className="display-font text-3xl font-semibold leading-[1.08] tracking-[-0.04em] text-[var(--admin-ink)]">
          Your workspace at a glance
        </h1>
        <p className="mt-stack max-w-[64ch] text-sm leading-6 text-[var(--admin-muted)]">
          Review new messages and keep the public site content current.
        </p>
      </header>

      <section
        aria-labelledby="inbox-heading"
        className="overflow-hidden rounded-[16px] bg-[#102b20] text-white shadow-[var(--shadow-card)]"
      >
        <div className="flex flex-col md:flex-row">
          <div className="flex flex-col items-start justify-between gap-inset-loose p-inset-loose sm:p-inset-xl md:basis-[42%]">
            <div>
              <h2
                id="inbox-heading"
                className="display-font text-xl font-semibold tracking-[-0.03em] text-white"
              >
                Messages to review
              </h2>
              <p className="display-font mt-inset-relaxed text-6xl font-semibold leading-none tracking-[-0.05em] text-white">
                {counts.new}
              </p>
              <p className="mt-inline-tight text-sm text-white/85">
                new message{counts.new === 1 ? "" : "s"}
              </p>
            </div>
            <Link
              href="/admin/dashboard/messages"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#d7f6e7] px-inset-relaxed text-sm font-semibold text-[#064e3b] transition-colors hover:bg-white"
            >
              Open messages
            </Link>
          </div>

          <dl className="m-0 grid flex-1 grid-cols-3 border-t border-white/20 md:border-l md:border-t-0">
            {[
              { label: "Read", value: counts.read },
              { label: "Archived", value: counts.archived },
              { label: "Content items", value: sections.reduce((sum, item) => sum + item.value, 0) },
            ].map((item, index) => (
              <div
                key={item.label}
                className={cn(
                  "p-inset-relaxed sm:p-inset-xl",
                  index < 2 && "border-r border-white/20"
                )}
              >
                <dt className="text-sm text-white/80">{item.label}</dt>
                <dd className="display-font mt-inline-tight text-xl font-semibold text-white">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="content-heading" className="mt-inset-xl">
        <div className="flex flex-wrap items-center justify-between gap-inset-relaxed border-b border-[var(--admin-border)] pb-inset">
          <h2
            id="content-heading"
            className="display-font text-xl font-semibold tracking-[-0.03em] text-[var(--admin-ink)]"
          >
            Published content
          </h2>
          <Link
            href="/admin/dashboard/content"
            className="link-arrow inline-flex min-h-11 items-center text-sm font-semibold text-[var(--brand)] underline decoration-[var(--admin-border)] underline-offset-4 hover:text-[var(--brand-hover)]"
          >
            Edit page text <span aria-hidden="true" className="arrow">→</span>
          </Link>
        </div>
        <ul className="divide-y divide-[var(--admin-border)] border-b border-[var(--admin-border)]">
          {sections.map(({ label, value, Icon, href }) => (
            <li key={label}>
              <Link
                href={href}
                className="flex min-h-14 items-center gap-inset-relaxed px-inset py-inset text-sm transition-colors hover:bg-[var(--admin-surface)]"
              >
                <Icon aria-hidden="true" className="size-5 shrink-0 text-[var(--brand)]" />
                <span className="flex-1 font-semibold text-[var(--admin-ink)]">{label}</span>
                <span className="font-semibold tabular-nums text-[var(--admin-muted)]">{value}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
