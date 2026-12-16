import type { Metadata } from "next";
import Link from "next/link";
import AdminSidebar from "@/components/admin/AdminSidebar";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

export const metadata: Metadata = {
  title: "Admin Dashboard — Sodoh Nigeria",
  robots: { index: false, follow: false },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider className="admin-shell">
      <AdminSidebar />
      <SidebarInset>
        <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between gap-inset-loose border-b border-[var(--admin-border)] bg-[var(--admin-surface)]/95 px-inset-relaxed backdrop-blur-md sm:px-inset-loose">
          <div className="flex min-w-0 items-center gap-inset">
            <SidebarTrigger className="-ml-inset-tight" />
            <p className="flex items-center gap-inset truncate text-sm font-medium text-[var(--admin-muted)]">
              <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-[var(--brand)]" />
              Content and enquiries
            </p>
          </div>
          <Link
            href="/"
            className="inline-flex min-h-11 shrink-0 items-center gap-inline rounded-[8px] px-inset text-sm font-semibold text-[var(--admin-ink)] underline decoration-[var(--admin-border)] underline-offset-4 transition-colors hover:text-[var(--brand)]"
          >
            View public site
            <span aria-hidden="true">→</span>
          </Link>
        </header>
        <main className="mx-auto w-full max-w-[1440px] flex-1 px-inset-relaxed py-inset-loose md:px-inset-xl md:py-inset-xl">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
