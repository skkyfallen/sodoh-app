import { getAdminPageContent } from "@/lib/data-admin";
import CMSEditor from "@/components/admin/CMSEditor";
import PageHeader from "@/components/admin/PageHeader";
import { Card, CardContent } from "@/components/ui/card";

const MANAGED_IN_CODE = [
  "Home intro — HomeIntro",
  "Enquiry routes — EnquiryRoutes",
  "Home call to action — SiteCta",
  "Products grid explanatory copy",
  "Contact form",
  "Header and footer",
  "Product request dialog",
];

export default async function ContentPage() {
  const [homeContent, aboutContent, productsContent, contactContent] =
    await Promise.all([
      getAdminPageContent("home"),
      getAdminPageContent("about"),
      getAdminPageContent("products"),
      getAdminPageContent("contact"),
    ]);

  return (
    <>
      <PageHeader
        title="Site Content"
        description="Edit copy, links, and structured content across the public site. Mark a section reviewed only after its claims are checked."
      />

      <Card className="mb-inset-loose shadow-none">
        <CardContent className="p-inset-loose">
          <h2
            id="managed-in-code-heading"
            className="text-sm font-bold text-[var(--admin-ink)]"
          >
            Managed in code
          </h2>
          <ul className="mt-inset-relaxed grid gap-inline-tight" aria-labelledby="managed-in-code-heading">
            {MANAGED_IN_CODE.map((item) => (
              <li key={item} className="text-sm leading-6 text-[var(--admin-muted)]">
                {item}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <CMSEditor
        pages={{
          home: homeContent,
          about: aboutContent,
          products: productsContent,
          contact: contactContent,
        }}
      />
    </>
  );
}
