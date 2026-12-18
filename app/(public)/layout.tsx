import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import OrganizationJsonLd from "@/components/seo/OrganizationJsonLd";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div id="top" className="relative flex min-h-screen flex-col overflow-x-clip bg-[var(--page)] text-[var(--ink)]">
      {/* Brand entity schema on every public page (not admin). */}
      <OrganizationJsonLd />
      <Header />
      <main className="flex flex-col flex-1">{children}</main>
      <Footer />
    </div>
  );
}
