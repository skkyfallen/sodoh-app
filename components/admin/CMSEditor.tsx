"use client";

import { useState, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import { safeHref } from "@/lib/utils";
import { toast } from "sonner";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { CheckboxField } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  MdSync,
  MdSave,
  MdCheck,
  MdOpenInNew,
  MdHome,
  MdInfo,
  MdShoppingBag,
  MdMail,
} from "react-icons/md";
import type { IconType } from "react-icons";

/* ────────────────────────────────────────────
   Types
   ──────────────────────────────────────────── */

type SectionMap = Record<string, Record<string, unknown>>;
type PagesData = Record<string, SectionMap>;

type Props = {
  pages: PagesData;
};

/* ────────────────────────────────────────────
   Config: pages, section labels, field hints
   ──────────────────────────────────────────── */

type CmsFieldType = "text" | "textarea" | "url" | "array";

interface CmsFieldConfig {
  key: string;
  label: string;
  type?: CmsFieldType;
  itemFields?: Array<{ key: string; label: string; type?: "text" | "textarea" }>;
  addLabel?: string;
  itemLabel?: string;
}

interface SectionConfig {
  label: string;
  description: string;
  fields: CmsFieldConfig[];
}

interface PageConfig {
  label: string;
  icon: IconType;
  href: string;
  sections: Record<string, SectionConfig>;
}

const REVIEWED_FIELD: CmsFieldConfig = {
  key: "public_reviewed",
  label: "Reviewed for public display",
};

const HERO_FIELDS = {
  title: { key: "title", label: "Headline" },
  subtitle: { key: "subtitle", label: "Supporting text", type: "textarea" as const },
  primaryText: { key: "cta_primary_text", label: "Primary button text" },
  primaryHref: { key: "cta_primary_href", label: "Primary button link", type: "url" as const },
  secondaryText: { key: "cta_secondary_text", label: "Secondary button text" },
  secondaryHref: { key: "cta_secondary_href", label: "Secondary button link", type: "url" as const },
};

const PAGE_CONFIG: Record<string, PageConfig> = {
  home: {
    label: "Home Page",
    icon: MdHome,
    href: "/",
    sections: {
      hero: {
        label: "Hero Banner",
        description: "Headline, supporting text, and the two hero buttons.",
        fields: [HERO_FIELDS.title, HERO_FIELDS.subtitle, HERO_FIELDS.primaryText, HERO_FIELDS.primaryHref, HERO_FIELDS.secondaryText, HERO_FIELDS.secondaryHref, REVIEWED_FIELD],
      },
      announcement: {
        label: "Announcement Bar",
        description: "Optional message shown above the hero.",
        fields: [
          { key: "text", label: "Announcement text", type: "textarea" },
          { key: "link_text", label: "Link text" },
          { key: "link_href", label: "Link destination", type: "url" },
          REVIEWED_FIELD,
        ],
      },
    },
  },
  about: {
    label: "About Page",
    icon: MdInfo,
    href: "/about",
    sections: {
      hero: {
        label: "Hero Banner",
        description: "Headline, supporting text, and the two hero buttons.",
        fields: [HERO_FIELDS.title, HERO_FIELDS.subtitle, HERO_FIELDS.primaryText, HERO_FIELDS.primaryHref, HERO_FIELDS.secondaryText, HERO_FIELDS.secondaryHref, REVIEWED_FIELD],
      },
      operations: {
        label: "What We Do",
        description: "Section heading and body copy.",
        fields: [{ key: "heading", label: "Section heading" }, { key: "body", label: "Description", type: "textarea" }, REVIEWED_FIELD],
      },
      values: {
        label: "How to Work With Us",
        description: "Heading and the value items shown on the About page.",
        fields: [
          { key: "heading", label: "Section heading" },
          {
            key: "items",
            label: "Value items",
            type: "array",
            itemLabel: "Value",
            addLabel: "Add value",
            itemFields: [
              { key: "title", label: "Value title" },
              { key: "description", label: "Value description", type: "textarea" },
            ],
          },
          REVIEWED_FIELD,
        ],
      },
      timeline: {
        label: "Our Journey",
        description: "Heading and milestones shown on the About page.",
        fields: [
          { key: "heading", label: "Section heading" },
          {
            key: "milestones",
            label: "Milestones",
            type: "array",
            itemLabel: "Milestone",
            addLabel: "Add milestone",
            itemFields: [
              { key: "year", label: "Year" },
              { key: "title", label: "Title" },
              { key: "description", label: "Description", type: "textarea" },
            ],
          },
          REVIEWED_FIELD,
        ],
      },
      people: {
        label: "Our Team",
        description: "Heading and team members shown on the About page.",
        fields: [
          { key: "heading", label: "Section heading" },
          {
            key: "members",
            label: "Team members",
            type: "array",
            itemLabel: "Team member",
            addLabel: "Add team member",
            itemFields: [
              { key: "name", label: "Name" },
              { key: "role", label: "Role" },
              { key: "bio", label: "Bio", type: "textarea" },
            ],
          },
          REVIEWED_FIELD,
        ],
      },
      cta_banner: {
        label: "Call to Action",
        description: "Heading, supporting text, and button shown at the bottom of the About page.",
        fields: [
          { key: "heading", label: "Heading" },
          { key: "subtitle", label: "Supporting text", type: "textarea" },
          { key: "cta_text", label: "Button text" },
          { key: "cta_href", label: "Button link", type: "url" },
          REVIEWED_FIELD,
        ],
      },
    },
  },
  products: {
    label: "Products Page",
    icon: MdShoppingBag,
    href: "/products",
    sections: {
      hero: {
        label: "Hero Banner",
        description: "Headline, supporting text, and the primary button.",
        fields: [HERO_FIELDS.title, HERO_FIELDS.subtitle, HERO_FIELDS.primaryText, HERO_FIELDS.primaryHref, REVIEWED_FIELD],
      },
      grid_heading: {
        label: "Product Grid Heading",
        description: "Heading above the product catalogue.",
        fields: [{ key: "heading", label: "Heading" }],
      },
      cta_banner: {
        label: "Call to Action",
        description: "Heading and button shown below the catalogue.",
        fields: [
          { key: "heading", label: "Heading" },
          { key: "cta_text", label: "Button text" },
          { key: "cta_href", label: "Button link", type: "url" },
          REVIEWED_FIELD,
        ],
      },
    },
  },
  contact: {
    label: "Contact Page",
    icon: MdMail,
    href: "/contact",
    sections: {
      hero: {
        label: "Hero Banner",
        description: "Headline, supporting text, and the button label.",
        fields: [HERO_FIELDS.title, HERO_FIELDS.subtitle, HERO_FIELDS.primaryText, REVIEWED_FIELD],
      },
      info: {
        label: "Contact Details",
        description: "Contact details and the location searched in Google Maps.",
        fields: [
          {
            key: "details",
            label: "Contact details",
            type: "array",
            itemLabel: "Contact",
            addLabel: "Add contact detail",
            itemFields: [
              { key: "icon", label: "Icon name" },
              { key: "label", label: "Contact label" },
              { key: "value", label: "Contact value", type: "textarea" },
            ],
          },
          { key: "map_query", label: "Map search location" },
        ],
      },
    },
  },
};

const URL_FIELD_ERROR = "Enter a valid URL (/, https:, mailto:, or tel:).";

function isValidUrlField(value: unknown): boolean {
  if (value == null || (typeof value === "string" && !value.trim())) return true;
  return typeof value === "string" && safeHref(value, "") !== "";
}

/* ────────────────────────────────────────────
   Helpers
   ──────────────────────────────────────────── */

function formatFieldLabel(key: string): string {
  return key
    .replace(/_/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

/* ────────────────────────────────────────────
   Field Renderer
   ──────────────────────────────────────────── */

function FieldInput({
  inputId,
  definition,
  value,
  urlError,
  onChange,
}: {
  inputId: string;
  definition: CmsFieldConfig;
  value: unknown;
  urlError?: string;
  onChange: (val: unknown) => void;
}) {
  if (typeof value === "boolean") {
    return (
      <CheckboxField
        id={inputId}
        label={definition.label}
        description={
          definition.key === "public_reviewed"
            ? "Unreviewed content is hidden from the public site."
            : undefined
        }
        checked={value}
        onCheckedChange={(checked) => onChange(checked)}
      />
    );
  }

  if (definition.type === "array") {
    const items = Array.isArray(value) ? value : [];
    return (
      <fieldset className="m-0 min-w-0 border-0 p-0">
        <legend className="mb-inset-relaxed p-0 text-sm font-semibold text-[var(--admin-ink)]">
          {definition.label}
        </legend>
        <div className="grid gap-inset-relaxed">
          {items.map((item, index) => {
            const record = item && typeof item === "object" && !Array.isArray(item)
              ? item as Record<string, unknown>
              : {};
            return (
              <div
                key={`${inputId}-${index}`}
                className="rounded-[12px] border border-[var(--admin-border)] bg-[var(--admin-surface)] p-inset-relaxed"
              >
                <div className="mb-inset-relaxed flex items-center justify-between gap-inset-relaxed">
                  <p className="text-sm font-semibold text-[var(--admin-ink)]">
                    {definition.itemLabel ?? definition.label} {index + 1}
                  </p>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => onChange(items.filter((_, itemIndex) => itemIndex !== index))}
                    className="text-[var(--danger)] hover:bg-[#fef2f2] hover:text-[var(--danger)]"
                  >
                    Remove
                  </Button>
                </div>
                <div className="grid gap-inset-relaxed">
                  {definition.itemFields?.map((itemField) => {
                    const itemInputId = `${inputId}-${index}-${itemField.key}`;
                    const itemValue = String(record[itemField.key] ?? "");
                    return (
                      <div key={itemField.key} className="grid gap-stack">
                        <Label htmlFor={itemInputId}>{itemField.label}</Label>
                        {itemField.type === "textarea" ? (
                          <Textarea
                            id={itemInputId}
                            rows={3}
                            value={itemValue}
                            onChange={(event) =>
                              onChange(
                                items.map((current, itemIndex) =>
                                  itemIndex === index
                                    ? { ...record, [itemField.key]: event.target.value }
                                    : current
                                )
                              )
                            }
                          />
                        ) : (
                          <Input
                            id={itemInputId}
                            value={itemValue}
                            onChange={(event) =>
                              onChange(
                                items.map((current, itemIndex) =>
                                  itemIndex === index
                                    ? { ...record, [itemField.key]: event.target.value }
                                    : current
                                )
                              )
                            }
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
          <Button
            type="button"
            variant="outline"
            onClick={() =>
              onChange([
                ...items,
                Object.fromEntries((definition.itemFields ?? []).map(({ key }) => [key, ""])),
              ])
            }
            className="justify-self-start"
          >
            {definition.addLabel ?? "Add item"}
          </Button>
        </div>
      </fieldset>
    );
  }

  const strVal = String(value ?? "");
  const describedBy = urlError ? `${inputId}-error` : undefined;
  const isUrl = definition.type === "url";

  return (
    <div className="grid gap-stack">
      <Label htmlFor={inputId} className="flex items-center gap-inline-tight">
        {definition.label}
        {isUrl && <MdOpenInNew aria-hidden="true" className="size-4 text-[var(--muted)]" />}
      </Label>
      {definition.type === "textarea" ? (
        <Textarea
          id={inputId}
          rows={Math.min(12, strVal.split("\n").length + 1)}
          value={strVal}
          onChange={(event) => onChange(event.target.value)}
        />
      ) : (
        <Input
          id={inputId}
          type={isUrl ? "url" : "text"}
          value={strVal}
          aria-invalid={Boolean(urlError)}
          aria-describedby={describedBy}
          onChange={(event) => onChange(event.target.value)}
        />
      )}
      {urlError && (
        <Alert variant="error" id={`${inputId}-error`}>
          {URL_FIELD_ERROR}
        </Alert>
      )}
    </div>
  );
}

/* ────────────────────────────────────────────
   Section Accordion
   ──────────────────────────────────────────── */

function SectionCard({
  page,
  section,
  sectionConfig,
  fields,
  onFieldChange,
  onSave,
  saving,
  saved,
}: {
  page: string;
  section: string;
  sectionConfig: SectionConfig;
  fields: Record<string, unknown>;
  onFieldChange: (key: string, val: unknown) => void;
  onSave: () => void;
  saving: boolean;
  saved: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [urlErrors, setUrlErrors] = useState<Record<string, boolean>>({});
  const fieldEntries = sectionConfig.fields.map((definition) => [
    definition,
    fields[definition.key],
  ] as const);
  const panelId = `cms-section-${page}-${section}`.replace(/[^a-z0-9-]/gi, "-");

  return (
    <Accordion
      type="single"
      collapsible
      value={open ? section : ""}
      onValueChange={(value) => setOpen(value === section)}
      className="rounded-[12px] border border-[var(--admin-border)] bg-[var(--admin-surface)]"
    >
      <AccordionItem value={section} className="border-b-0">
        <AccordionTrigger className="min-h-16 gap-inset-loose px-inset-loose py-inset-relaxed text-left hover:text-[var(--admin-ink)]">
          <span className="grid min-w-0 gap-inline-tight text-left">
            <span className="text-sm font-semibold text-[var(--admin-ink)]">
              {sectionConfig.label}
            </span>
            {sectionConfig.description && (
              <span className="truncate text-[13px] font-normal text-[var(--admin-muted)]">
                {sectionConfig.description}
              </span>
            )}
          </span>
          <span className="ml-auto mr-inset shrink-0 text-[13px] font-medium normal-case text-[var(--admin-muted)]">
            {fieldEntries.length} field{fieldEntries.length !== 1 ? "s" : ""}
          </span>
        </AccordionTrigger>
        <AccordionContent
          id={panelId}
          contentClassName="border-t border-[var(--admin-border)] bg-[#fbfcf9] px-inset-loose py-inset-loose"
        >
          <div className="grid gap-inset-loose">
            {fieldEntries.map(([definition, val]) => {
              const key = definition.key;
              const inputId = `${panelId}-${key}`;
              return (
                <FieldInput
                  key={key}
                  inputId={inputId}
                  definition={definition}
                  value={val}
                  urlError={urlErrors[key] ? URL_FIELD_ERROR : undefined}
                  onChange={(nextValue) => {
                    onFieldChange(key, nextValue);
                    if (definition.type === "url") {
                      setUrlErrors((prev) => ({ ...prev, [key]: !isValidUrlField(nextValue) }));
                    }
                  }}
                />
              );
            })}

            {/* Section-level save */}
            <div className="flex flex-wrap items-center gap-inset-relaxed pt-inset-tight">
              <Button
                type="button"
                onClick={() => {
                  const invalidFields = fieldEntries
                    .filter(([definition]) => definition.type === "url")
                    .filter(([, value]) => !isValidUrlField(value));
                  if (invalidFields.length) {
                    setUrlErrors(
                      Object.fromEntries(invalidFields.map(([definition]) => [definition.key, true]))
                    );
                    return;
                  }
                  setUrlErrors({});
                  onSave();
                }}
                disabled={saving}
              >
                {saving ? (
                  <MdSync aria-hidden="true" className="animate-spin" />
                ) : (
                  <MdSave aria-hidden="true" />
                )}
                {saving ? "Saving…" : "Save Section"}
              </Button>
              {saved && (
                <span role="status" className="inline-flex items-center gap-inline-tight text-sm font-semibold text-[#15803d]">
                  <MdCheck aria-hidden="true" className="size-4" />
                  Saved
                </span>
              )}
            </div>
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

/* ────────────────────────────────────────────
   Page Group
   ──────────────────────────────────────────── */

function PageGroup({
  page,
  data,
  onFieldChange,
  onSaveSection,
  savingState,
  savedState,
}: {
  page: string;
  data: SectionMap;
  onFieldChange: (section: string, key: string, val: unknown) => void;
  onSaveSection: (section: string) => void;
  savingState: Record<string, boolean>;
  savedState: Record<string, boolean>;
}) {
  const config = PAGE_CONFIG[page];
  const Icon = config?.icon ?? MdHome;

  // Only expose sections whose fields are deliberately mapped to public output.
  const sectionKeys = Object.keys(config.sections);

  return (
    <Accordion
      type="single"
      collapsible
      defaultValue={page}
      className="rounded-[16px] border border-[var(--admin-border)] bg-[var(--admin-surface)] px-inset-loose"
    >
      <AccordionItem value={page} className="border-b-0">
        <AccordionTrigger className="min-h-18 gap-inset-relaxed border-b border-[#dce4dc] px-0 py-inset-relaxed hover:text-[var(--admin-ink)]">
          <span className="flex items-center gap-inset-relaxed">
            <Icon aria-hidden="true" className="size-5 shrink-0 text-[var(--brand)]" />
            <span className="grid gap-inline-tight text-left">
              <span className="display-font text-lg font-semibold text-[var(--admin-ink)]">
                {config?.label ?? formatFieldLabel(page)}
              </span>
              <span className="text-sm font-normal text-[var(--admin-muted)]">
                {sectionKeys.length} editable section{sectionKeys.length !== 1 ? "s" : ""}
              </span>
            </span>
          </span>
        </AccordionTrigger>
        <AccordionContent contentClassName="px-0 py-inset-relaxed md:pl-inset-xl">
          <div className="grid gap-inset-relaxed">
            {sectionKeys.map((section) => (
              <SectionCard
                key={section}
                page={page}
                section={section}
                sectionConfig={config.sections[section]}
                fields={(data[section] ?? {}) as Record<string, unknown>}
                onFieldChange={(key, val) => onFieldChange(section, key, val)}
                onSave={() => onSaveSection(section)}
                saving={savingState[section] ?? false}
                saved={savedState[section] ?? false}
              />
            ))}
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

/* ────────────────────────────────────────────
   Main CMS Editor
   ──────────────────────────────────────────── */

export default function CMSEditor({ pages }: Props) {
  const [data, setData] = useState<PagesData>(() =>
    Object.fromEntries(
      Object.entries(PAGE_CONFIG)
        .filter(([page]) => pages[page])
        .map(([page, pageConfig]) => [
          page,
          Object.fromEntries(
            Object.entries(pageConfig.sections).map(([section, sectionConfig]) => {
              const existingFields = pages[page][section] ?? {};
              const fields = { ...existingFields };
              for (const definition of sectionConfig.fields) {
                if (definition.key === "public_reviewed") {
                  fields[definition.key] = existingFields[definition.key] === true;
                } else if (!(definition.key in fields)) {
                  fields[definition.key] = definition.type === "array" ? [] : "";
                } else if (definition.type === "array" && !Array.isArray(fields[definition.key])) {
                  fields[definition.key] = [];
                }
              }
              return [section, fields];
            })
          ),
        ])
    )
  );
  const [saving, setSaving] = useState<Record<string, Record<string, boolean>>>({});
  const [saved, setSaved] = useState<Record<string, Record<string, boolean>>>({});

  const handleFieldChange = useCallback(
    (page: string, section: string, key: string, val: unknown) => {
      setData((prev) => ({
        ...prev,
        [page]: {
          ...prev[page],
          [section]: {
            ...prev[page]?.[section],
            [key]: val,
          },
        },
      }));
      // Clear saved state when editing
      setSaved((prev) => ({
        ...prev,
        [page]: { ...prev[page], [section]: false },
      }));
    },
    []
  );

  const handleSaveSection = useCallback(
    async (page: string, section: string) => {
      // Set saving state
      setSaving((prev) => ({
        ...prev,
        [page]: { ...prev[page], [section]: true },
      }));

      const supabase = createClient();
      const content = data[page]?.[section];
      let didSave = false;

      if (content) {
        const { error } = await supabase
          .from("site_content")
          .upsert(
            { page, section, content: content as unknown as import("@/types/database").Json },
            { onConflict: "page,section" }
          );

        if (error) {
          console.error("[CMS] Save failed.");
          toast.error("Save failed", { description: error.message });
        } else {
          didSave = true;
          // Revalidate the public page
          try {
            const pagePath = PAGE_CONFIG[page]?.href ?? `/${page}`;
            await fetch("/api/revalidate", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ paths: [pagePath] }),
            });
          } catch {
            // Revalidation failure is non-fatal
          }
        }
      }

      setSaving((prev) => ({
        ...prev,
        [page]: { ...prev[page], [section]: false },
      }));
      setSaved((prev) => ({
        ...prev,
        [page]: { ...prev[page], [section]: didSave },
      }));

      if (didSave) {
        toast.success("Section saved");
        // Clear saved indicator after 3s
        setTimeout(() => {
          setSaved((prev) => ({
            ...prev,
            [page]: { ...prev[page], [section]: false },
          }));
        }, 3000);
      }
    },
    [data]
  );

  const pageOrder = ["home", "about", "products", "contact"];
  const orderedPages = pageOrder.filter((p) => data[p]);

  return (
    <div className="grid gap-inset-loose">
      {orderedPages.map((page) => (
        <PageGroup
          key={page}
          page={page}
          data={data[page]}
          onFieldChange={(section, key, val) =>
            handleFieldChange(page, section, key, val)
          }
          onSaveSection={(section) => handleSaveSection(page, section)}
          savingState={saving[page] ?? {}}
          savedState={saved[page] ?? {}}
        />
      ))}

      {orderedPages.length === 0 && (
        <Alert variant="info">
          No content found. Run the seed SQL to populate initial content.
        </Alert>
      )}
    </div>
  );
}
