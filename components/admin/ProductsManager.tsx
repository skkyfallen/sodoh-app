"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { createClient } from "@/lib/supabase/client";
import type { Tables } from "@/types/database";
import { toast } from "sonner";
import { MdCloudUpload, MdClose } from "react-icons/md";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckboxField } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";

type Product = Tables<"products">;

type Props = {
  initialProducts: Product[];
};

const BUCKET = "product-images";

const emptyProduct: Omit<Product, "id" | "created_at" | "updated_at"> = {
  title: "",
  slug: "",
  region: "",
  description: "",
  image_url: "",
  image_alt: "",
  icon: null,
  display_order: 0,
  is_active: true,
  public_reviewed: false,
};

// Slug is derived from the title on create so the admin never types it.
// Public anchors (#product-{slug}) and request lookups depend on it staying unique.
function uniqueSlug(title: string, taken: string[]): string {
  const base =
    title
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "product";
  const used = new Set(taken.map((s) => s.toLowerCase()));
  let slug = base;
  let n = 2;
  while (used.has(slug)) slug = `${base}-${n++}`;
  return slug;
}

// ─── Image uploader ──────────────────────────────────────────────────────────

type ImageUploaderProps = {
  currentUrl: string;
  onUploaded: (url: string) => void;
};

function ImageUploader({ currentUrl, onUploaded }: ImageUploaderProps) {
  const supabase = createClient();
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      setError("Please select an image file.");
      return;
    }
    if (file.size > 50 * 1024 * 1024) {
      setError("Image must be under 50 MB.");
      return;
    }

    setError(null);
    setUploading(true);

    const ext = file.name.split(".").pop() ?? "jpg";
    const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

    if (path.includes("..")) {
      throw new Error("Invalid path");
    }

    const { error: uploadError } = await supabase.storage
      .from(BUCKET)
      .upload(path, file, { upsert: false, contentType: file.type });

    if (uploadError) {
      setError(uploadError.message);
      setUploading(false);
      return;
    }

    const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);
    onUploaded(data.publicUrl);
    setUploading(false);
  };

  const handleRemove = async () => {
    if (!currentUrl) return;
    // Extract the file path from the public URL
    const path = currentUrl.split(`/${BUCKET}/`)[1];
    if (path) {
      if (path.includes("..")) throw new Error("Invalid path");
      await supabase.storage.from(BUCKET).remove([path]);
    }
    onUploaded("");
  };

  const previewSrc = (() => {
    if (currentUrl.startsWith("/") && !currentUrl.startsWith("//") && !currentUrl.includes("\\")) return currentUrl;
    try {
      const url = new URL(currentUrl);
      return url.protocol === "https:" && url.hostname ? currentUrl : "/images/produce-fields.jpg";
    } catch {
      return "/images/produce-fields.jpg";
    }
  })();

  return (
    <div className="grid gap-stack">
      <Label htmlFor="product-image-input">Product image</Label>

      {currentUrl ? (
        <div className="relative aspect-video w-full overflow-hidden rounded-[12px] border border-[var(--admin-border)] bg-[var(--surface-muted)]">
          <Image
            src={previewSrc}
            alt="Product preview"
            fill
            sizes="(max-width: 768px) 100vw, 500px"
            className="object-cover"
          />
          <div className="absolute inset-0 flex items-end justify-end gap-inline p-inset">
            <Button
              type="button"
              variant="outline"
              onClick={handleRemove}
              disabled={uploading}
              className="rounded-full bg-white/95 text-[var(--danger)] hover:bg-white hover:text-[var(--danger)]"
            >
              Remove
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => inputRef.current?.click()}
              disabled={uploading}
              className="rounded-full bg-white/95 hover:bg-white"
            >
              {uploading ? "Uploading…" : "Replace"}
            </Button>
          </div>
        </div>
      ) : (
        <Button
          type="button"
          variant="outline"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="aspect-video w-full flex-col gap-inline rounded-[12px] border-dashed py-inset-loose text-[var(--admin-muted)] hover:bg-[var(--admin-page)]"
        >
          {uploading ? (
            <span className="text-sm font-semibold">Uploading…</span>
          ) : (
            <>
              <MdCloudUpload aria-hidden="true" className="size-7" />
              <span className="text-sm font-semibold">Click to upload image</span>
              <span className="text-xs font-normal">PNG, JPG, WEBP — max 50 MB</span>
            </>
          )}
        </Button>
      )}

      {uploading && currentUrl && (
        <p role="status" className="text-sm text-[var(--admin-muted)]">
          Uploading replacement image…
        </p>
      )}
      {error && (
        <Alert variant="error" role="alert">
          {error} You can choose another image and try again.
        </Alert>
      )}

      <input
        ref={inputRef}
        id="product-image-input"
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
          e.target.value = "";
        }}
      />
    </div>
  );
}

// ─── Products manager ────────────────────────────────────────────────────────

export default function ProductsManager({ initialProducts }: Props) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [editing, setEditing] = useState<Product | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [justSaved, setJustSaved] = useState(false);
  const [savedSnapshot, setSavedSnapshot] = useState<{
    title: string;
    is_active: boolean;
    public_reviewed: boolean;
  } | null>(null);
  const editorHeadingRef = useRef<HTMLHeadingElement>(null);
  const dialogContentRef = useRef<HTMLDivElement>(null);
  const dialogOpen = editing !== null;

  const supabase = createClient();

  const focusFirstField = () => {
    dialogContentRef.current?.querySelector<HTMLElement>("input:not([type=checkbox]), textarea, button")?.focus();
  };

  const openNew = () => {
    setSaveError(null);
    setJustSaved(false);
    setSavedSnapshot(null);
    setEditing({
      ...emptyProduct,
      id: "",
      display_order: products.length + 1,
      created_at: "",
      updated_at: "",
    } as Product);
    setIsNew(true);
  };

  const openEdit = (p: Product) => {
    setSaveError(null);
    setJustSaved(false);
    setSavedSnapshot(null);
    setEditing({ ...p });
    setIsNew(false);
  };

  const close = () => {
    if (saving) return;
    setEditing(null);
    setIsNew(false);
    setJustSaved(false);
    setSavedSnapshot(null);
  };

  const backToForm = () => {
    setJustSaved(false);
    setSavedSnapshot(null);
    window.requestAnimationFrame(focusFirstField);
  };

  const addAnother = () => {
    setSaveError(null);
    setJustSaved(false);
    setSavedSnapshot(null);
    setEditing({
      ...emptyProduct,
      id: "",
      display_order: products.length + 1,
      created_at: "",
      updated_at: "",
    } as Product);
    setIsNew(true);
    window.requestAnimationFrame(focusFirstField);
  };

  const handleSave = async () => {
    if (!editing) return;
    if (!editing.title.trim()) {
      setSaveError("Add a product name before saving.");
      return;
    }
    setSaving(true);
    setSaveError(null);

    if (isNew) {
      const { id: _id, created_at: _c, updated_at: _u, ...rest } = editing;
      void _id; void _c; void _u;
      const slug = uniqueSlug(rest.title, products.map((p) => p.slug));
      const { data, error } = await supabase
        .from("products")
        .insert({ ...rest, slug, icon: null } as never)
        .select()
        .single();
      if (error || !data) {
        setSaveError(error?.message ?? "The product could not be saved. Please try again.");
        setSaving(false);
        return;
      }
      const saved = data as Product;
      setProducts((prev) => [...prev, saved]);
      setSavedSnapshot({
        title: saved.title,
        is_active: saved.is_active ?? true,
        public_reviewed: saved.public_reviewed ?? false,
      });
      toast.success(`Product added: ${saved.title}`);
    } else {
      const { created_at: _c, updated_at: _u, ...rest } = editing;
      void _c; void _u;
      const { error } = await supabase
        .from("products")
        .update(rest)
        .eq("id", editing.id);
      if (error) {
        setSaveError(`Could not update this product. ${error.message} Please try again.`);
        setSaving(false);
        return;
      }
      setProducts((prev) => prev.map((p) => (p.id === editing.id ? { ...p, ...rest } : p)));
      setSavedSnapshot({
        title: editing.title,
        is_active: editing.is_active ?? true,
        public_reviewed: editing.public_reviewed ?? false,
      });
      toast.success(`Changes saved: ${editing.title}`);
    }

    setSaving(false);
    setJustSaved(true);
    window.requestAnimationFrame(() => editorHeadingRef.current?.focus());
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this product?")) return;
    setPendingId(id);
    try {
      const { error } = await supabase.from("products").delete().eq("id", id);
      if (error) throw error;
      setProducts((prev) => prev.filter((p) => p.id !== id));
      toast.success("Product deleted.");
    } catch {
      toast.error("This product could not be deleted. Check your connection and try again.");
    } finally {
      setPendingId(null);
    }
  };

  const handleToggle = async (id: string, current: boolean) => {
    setPendingId(id);
    try {
      const { error } = await supabase
        .from("products")
        .update({ is_active: !current })
        .eq("id", id);
      if (error) throw error;
      setProducts((prev) =>
        prev.map((p) => (p.id === id ? { ...p, is_active: !current } : p))
      );
      const toggled = products.find((p) => p.id === id);
      toast.success(
        !current
          ? `Product shown: ${toggled?.title ?? ""}`.trim()
          : `Product hidden: ${toggled?.title ?? ""}`.trim()
      );
    } catch {
      toast.error("This product could not be updated. Check your connection and try again.");
    } finally {
      setPendingId(null);
    }
  };

  return (
    <div>
      <Button type="button" onClick={openNew} className="mb-inset-loose">
        <span aria-hidden="true" className="text-lg leading-none">+</span>
        Add product
      </Button>

      <div className="overflow-hidden rounded-[12px] border border-[var(--admin-border)] bg-[var(--admin-surface)]">
        <Table aria-label="Products">
          <TableHeader>
            <TableRow>
              <TableHead>Order</TableHead>
              <TableHead>Product</TableHead>
              <TableHead>Region</TableHead>
              <TableHead>Active</TableHead>
              <TableHead>Review</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((p) => {
              const pending = pendingId === p.id;
              return (
                <TableRow key={p.id}>
                  <TableCell className="tabular-nums text-[var(--admin-muted)]">
                    {p.display_order}
                  </TableCell>
                  <TableCell className="break-words font-semibold">{p.title}</TableCell>
                  <TableCell className="break-words text-[var(--admin-muted)]">{p.region}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-inline">
                      <Switch
                        checked={p.is_active ?? true}
                        onCheckedChange={() => handleToggle(p.id, p.is_active ?? true)}
                        disabled={pendingId !== null}
                        aria-label={`${p.is_active ? "Hide" : "Show"} ${p.title}`}
                      />
                      <span
                        className="text-xs font-semibold"
                        role={pending ? "status" : undefined}
                      >
                        {pending ? "Updating…" : p.is_active ? "Active" : "Hidden"}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={p.public_reviewed ? "success" : "neutral"}>
                      {p.public_reviewed ? "Approved" : "Needs review"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex flex-wrap justify-end gap-inline-tight">
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => openEdit(p)}
                        disabled={pendingId !== null}
                        className="text-[var(--brand)] hover:bg-[var(--surface-soft)] hover:text-[var(--brand-hover)]"
                      >
                        Edit
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(p.id)}
                        disabled={pendingId !== null}
                        className="text-[var(--danger)] hover:bg-[#fef2f2] hover:text-[var(--danger)]"
                      >
                        {pending ? "Deleting…" : "Delete"}
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
            {products.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="py-inset-relaxed">
                  <Alert variant="info">
                    No products yet. Add a product to start building the catalogue.
                  </Alert>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <Dialog
        open={dialogOpen}
        onOpenChange={(nextOpen) => {
          if (!nextOpen) close();
        }}
      >
        <DialogContent showCloseButton={false} className="max-w-[560px] gap-0 p-0" aria-describedby={undefined}>
          <div className="flex items-start justify-between gap-inset-relaxed px-inset-loose pt-inset-loose">
            <DialogHeader>
              <DialogTitle
                id="product-editor-title"
                ref={editorHeadingRef}
                tabIndex={-1}
                className="outline-none"
              >
                {justSaved
                  ? isNew
                    ? "Product added"
                    : "Changes saved"
                  : isNew
                    ? "Add product"
                    : "Edit product"}
              </DialogTitle>
            </DialogHeader>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={close}
              disabled={saving}
              aria-label="Close product editor"
              className="shrink-0 rounded-full"
            >
              <MdClose aria-hidden="true" className="size-5" />
            </Button>
          </div>

          {justSaved && savedSnapshot ? (
            <>
              <div className="grid gap-inset-relaxed px-inset-loose py-inset-xl" role="status">
                <p className="text-sm text-[var(--admin-muted)]">
                  {isNew ? "The product was added to the catalogue list." : "Your changes were saved."}
                </p>
                <div className="rounded-[12px] border border-[var(--admin-border)] bg-[var(--surface)] p-inset-relaxed">
                  <p className="text-base font-bold text-[var(--admin-ink)]">
                    {savedSnapshot.title}
                  </p>
                  <div className="mt-inset flex flex-wrap gap-inline">
                    <Badge variant={savedSnapshot.is_active ? "success" : "neutral"}>
                      {savedSnapshot.is_active ? "Active" : "Hidden"}
                    </Badge>
                    <Badge variant={savedSnapshot.public_reviewed ? "success" : "neutral"}>
                      {savedSnapshot.public_reviewed ? "Reviewed" : "Needs review"}
                    </Badge>
                  </div>
                </div>
              </div>
              <DialogFooter>
                {isNew ? (
                  <>
                    <Button type="button" variant="ghost" onClick={close}>
                      Done
                    </Button>
                    <Button type="button" onClick={addAnother}>
                      Add another product
                    </Button>
                  </>
                ) : (
                  <>
                    <Button type="button" variant="ghost" onClick={backToForm}>
                      Keep editing
                    </Button>
                    <Button type="button" onClick={close} autoFocus>
                      Done
                    </Button>
                  </>
                )}
              </DialogFooter>
            </>
          ) : (
            <form
              onSubmit={(event) => {
                event.preventDefault();
                void handleSave();
              }}
            >
              <div ref={dialogContentRef} className="grid gap-inset-loose px-inset-loose py-inset-xl">
                <div className="grid gap-stack">
                  <Label htmlFor="product-field-title">Title</Label>
                  <Input
                    id="product-field-title"
                    required
                    autoFocus
                    value={String(editing?.title ?? "")}
                    onChange={(e) => setEditing((prev) => (prev ? { ...prev, title: e.target.value } : prev))}
                  />
                </div>
                <div className="grid gap-stack">
                  <Label htmlFor="product-field-region">Region</Label>
                  <Input
                    id="product-field-region"
                    value={String(editing?.region ?? "")}
                    onChange={(e) => setEditing((prev) => (prev ? { ...prev, region: e.target.value } : prev))}
                  />
                </div>
                <div className="grid gap-stack">
                  <Label htmlFor="product-field-display_order">Display Order</Label>
                  <Input
                    id="product-field-display_order"
                    type="number"
                    value={String(editing?.display_order ?? "")}
                    onChange={(e) => setEditing((prev) => (prev ? { ...prev, display_order: Number(e.target.value) } : prev))}
                  />
                </div>
                <ImageUploader
                  currentUrl={editing?.image_url ?? ""}
                  onUploaded={(url) => setEditing((prev) => (prev ? { ...prev, image_url: url } : prev))}
                />
                <div className="grid gap-stack">
                  <Label htmlFor="product-field-image_alt">Image Alt Text</Label>
                  <Input
                    id="product-field-image_alt"
                    value={String(editing?.image_alt ?? "")}
                    onChange={(e) => setEditing((prev) => (prev ? { ...prev, image_alt: e.target.value } : prev))}
                  />
                </div>
                <div className="grid gap-stack">
                  <Label htmlFor="product-field-description">Description</Label>
                  <Textarea
                    id="product-field-description"
                    rows={3}
                    value={String(editing?.description ?? "")}
                    onChange={(e) => setEditing((prev) => (prev ? { ...prev, description: e.target.value } : prev))}
                  />
                </div>
                <CheckboxField
                  id="product-active"
                  label="Show on the public site"
                  checked={editing?.is_active ?? true}
                  onCheckedChange={(checked) =>
                    setEditing((prev) => (prev ? { ...prev, is_active: checked } : prev))
                  }
                />
                <CheckboxField
                  id="product-reviewed"
                  label="Reviewed for public display"
                  description="Only approved products appear in the public catalogue."
                  checked={editing?.public_reviewed ?? false}
                  onCheckedChange={(checked) =>
                    setEditing((prev) => (prev ? { ...prev, public_reviewed: checked } : prev))
                  }
                />
                {saveError && <Alert variant="error" role="alert">{saveError}</Alert>}
              </div>
              <DialogFooter>
                <Button type="button" variant="ghost" onClick={close} disabled={saving}>
                  Cancel
                </Button>
                <Button type="submit" disabled={saving} aria-busy={saving}>
                  {saving ? "Saving…" : "Save product"}
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
