"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { toast } from "sonner";
import { MdClose } from "react-icons/md";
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";

export type FieldDef = {
  key: string;
  label: string;
  type?: "text" | "number" | "textarea" | "checkbox";
};

type Props = {
  tableName: string;
  fields: FieldDef[];
  initialRows: Record<string, unknown>[];
  /** Columns shown in the list table (subset of field keys) */
  listColumns?: string[];
};

export default function CrudManager({ tableName, fields, initialRows, listColumns }: Props) {
  const [rows, setRows] = useState(initialRows);
  const [editing, setEditing] = useState<Record<string, unknown> | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const supabase = createClient();
  const colKeys = listColumns ?? fields.slice(0, 3).map((f) => f.key);
  const dialogOpen = editing !== null;

  const openNew = () => {
    setSaveError(null);
    const blank: Record<string, unknown> = { id: "" };
    for (const f of fields) {
      blank[f.key] = f.type === "number" ? 0 : f.type === "checkbox" ? f.key !== "public_reviewed" : "";
    }
    setEditing(blank);
    setIsNew(true);
  };

  const openEdit = (row: Record<string, unknown>) => {
    setSaveError(null);
    setEditing({ ...row });
    setIsNew(false);
  };

  const close = () => {
    if (saving) return;
    setEditing(null);
    setIsNew(false);
  };

  const handleSave = async () => {
    if (!editing) return;
    setSaving(true);
    setSaveError(null);

    const payload: Record<string, unknown> = {};
    for (const f of fields) {
      payload[f.key] = editing[f.key];
    }

    if (isNew) {
      // The database still requires this legacy column, but it is no longer user-editable.
      if (tableName === "pillars") payload.step = String(rows.length + 1).padStart(2, "0");

      const { data, error } = await supabase
        .from(tableName as never)
        .insert(payload as never)
        .select()
        .single();
      if (error || !data) {
        setSaveError(error?.message ?? "This item could not be saved. Please try again.");
        setSaving(false);
        return;
      }
      setRows((prev) => [...prev, data as Record<string, unknown>]);
    } else {
      const { error } = await supabase
        .from(tableName as never)
        .update(payload as never)
        .eq("id", editing.id as string);
      if (error) {
        setSaveError(`This item could not be saved. ${error.message} Please try again.`);
        setSaving(false);
        return;
      }
      setRows((prev) => prev.map((row) => (row.id as string) === (editing.id as string) ? { ...row, ...payload } : row));
    }

    setSaving(false);
    close();
    toast.success("Item saved.");
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this item?")) return;
    setDeletingId(id);
    try {
      const { error } = await supabase.from(tableName as never).delete().eq("id", id);
      if (error) throw error;
      setRows((prev) => prev.filter((r) => (r.id as string) !== id));
      toast.success("Item deleted.");
    } catch {
      toast.error("This item could not be deleted. Check your connection and try again.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div>
      <Button type="button" onClick={openNew} className="mb-inset-loose">
        <span aria-hidden="true" className="text-lg leading-none">+</span>
        Add item
      </Button>

      <div className="overflow-hidden rounded-[12px] border border-[var(--admin-border)] bg-[var(--admin-surface)]">
        <Table aria-label="Managed items">
          <TableHeader>
            <TableRow>
              {colKeys.map((k) => (
                <TableHead key={k} className="capitalize">
                  {k.replace(/_/g, " ")}
                </TableHead>
              ))}
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.id as string}>
                {colKeys.map((k) =>
                  typeof row[k] === "boolean" ? (
                    <TableCell key={k}>
                      <Badge variant={row[k] ? "success" : "neutral"}>
                        {row[k] ? "Yes" : "No"}
                      </Badge>
                    </TableCell>
                  ) : (
                    <TableCell key={k} className="max-w-[320px] truncate">
                      {String(row[k] ?? "")}
                    </TableCell>
                  )
                )}
                <TableCell className="text-right">
                  <div className="flex flex-wrap justify-end gap-inline-tight">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => openEdit(row)}
                      className="text-[var(--brand)] hover:bg-[var(--surface-soft)] hover:text-[var(--brand-hover)]"
                    >
                      Edit
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(row.id as string)}
                      disabled={deletingId !== null}
                      className="text-[var(--danger)] hover:bg-[#fef2f2] hover:text-[var(--danger)]"
                    >
                      {deletingId === row.id ? "Deleting…" : "Delete"}
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
            {rows.length === 0 && (
              <TableRow>
                <TableCell colSpan={colKeys.length + 1} className="py-inset-relaxed">
                  <Alert variant="info">No items yet. Add one to get started.</Alert>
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
              <DialogTitle id="crud-editor-title">{isNew ? "Add item" : "Edit item"}</DialogTitle>
            </DialogHeader>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={close}
              disabled={saving}
              aria-label="Close editor"
              className="shrink-0 rounded-full"
            >
              <MdClose aria-hidden="true" className="size-5" />
            </Button>
          </div>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              void handleSave();
            }}
          >
            <div className="grid gap-inset-loose px-inset-loose py-inset-xl">
              {fields.map((f, index) => {
                const val = editing?.[f.key];
                const inputId = `crud-field-${f.key}`;
                if (f.type === "checkbox") {
                  return (
                    <CheckboxField
                      key={f.key}
                      id={inputId}
                      label={f.label}
                      description={
                        f.key === "public_reviewed"
                          ? "Unreviewed content is hidden from the public site."
                          : undefined
                      }
                      checked={Boolean(val)}
                      autoFocus={index === 0}
                      onCheckedChange={(checked) =>
                        setEditing((prev) => (prev ? { ...prev, [f.key]: checked } : prev))
                      }
                    />
                  );
                }
                if (f.type === "textarea") {
                  return (
                    <div key={f.key} className="grid gap-stack">
                      <Label htmlFor={inputId}>{f.label}</Label>
                      <Textarea
                        id={inputId}
                        rows={3}
                        value={String(val ?? "")}
                        autoFocus={index === 0}
                        onChange={(e) =>
                          setEditing((prev) => (prev ? { ...prev, [f.key]: e.target.value } : prev))
                        }
                      />
                    </div>
                  );
                }
                return (
                  <div key={f.key} className="grid gap-stack">
                    <Label htmlFor={inputId}>{f.label}</Label>
                    <Input
                      id={inputId}
                      type={f.type === "number" ? "number" : "text"}
                      value={String(val ?? "")}
                      autoFocus={index === 0}
                      onChange={(e) =>
                        setEditing((prev) =>
                          prev
                            ? { ...prev, [f.key]: f.type === "number" ? Number(e.target.value) : e.target.value }
                            : prev
                        )
                      }
                    />
                  </div>
                );
              })}
              {saveError && <Alert variant="error" role="alert">{saveError}</Alert>}
            </div>
            <DialogFooter>
              <Button type="button" variant="ghost" onClick={close} disabled={saving}>
                Cancel
              </Button>
              <Button type="submit" disabled={saving} aria-busy={saving}>
                {saving ? "Saving…" : "Save changes"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
