"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { toast } from "sonner";
import type { ProductRequest } from "@/types/content";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type Props = {
  initialRequests: ProductRequest[];
};

const statusVariant = (status: string): "success" | "info" | "neutral" =>
  status === "new" ? "success" : status === "read" ? "info" : "neutral";

export default function ProductRequestsManager({ initialRequests }: Props) {
  const [requests, setRequests] = useState(initialRequests);
  const [selected, setSelected] = useState<ProductRequest | null>(null);
  const [pendingId, setPendingId] = useState<string | null>(null);
  const supabase = createClient();

  const updateStatus = async (id: string, status: "new" | "read" | "archived") => {
    setPendingId(id);
    try {
      const { error } = await supabase
        .from("product_requests")
        .update({ status })
        .eq("id", id);
      if (error) throw error;
      setRequests((prev) =>
        prev.map((r) => (r.id === id ? { ...r, status } : r))
      );
      if (selected?.id === id) {
        setSelected((prev) => (prev ? { ...prev, status } : prev));
      }
    } catch {
      toast.error("This request could not be updated. Check your connection and try again.");
    } finally {
      setPendingId(null);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this request?")) return;
    setPendingId(id);
    try {
      const { error } = await supabase
        .from("product_requests")
        .delete()
        .eq("id", id);
      if (error) throw error;
      setRequests((prev) => prev.filter((r) => r.id !== id));
      if (selected?.id === id) setSelected(null);
      toast.success("Request deleted.");
    } catch {
      toast.error("This request could not be deleted. Check your connection and try again.");
    } finally {
      setPendingId(null);
    }
  };

  return (
    <div className="grid gap-inset-loose lg:grid-cols-2">
      {/* List */}
      <Card className="overflow-hidden border-[var(--admin-border)] shadow-none">
        {requests.length === 0 ? (
          <div className="p-inset-relaxed">
            <Alert variant="info">
              No product requests yet. New quote requests will appear here.
            </Alert>
          </div>
        ) : (
          <ul
            className="max-h-[70vh] divide-y divide-[var(--admin-border)] overflow-y-auto"
            aria-label="Product requests"
          >
            {requests.map((r) => {
              const active = selected?.id === r.id;
              return (
                <li key={r.id}>
                  <button
                    type="button"
                    aria-pressed={active}
                    disabled={pendingId !== null}
                    onClick={() => {
                      setSelected(r);
                      if (r.status === "new") updateStatus(r.id, "read");
                    }}
                    className={cn(
                      "w-full px-inset-loose py-inset-relaxed text-left transition-colors hover:bg-[var(--admin-page)] disabled:opacity-60",
                      active && "bg-[var(--admin-active)] hover:bg-[var(--admin-active)]"
                    )}
                  >
                    <div className="flex items-center justify-between gap-inset-relaxed">
                      <span className="text-sm font-bold text-[var(--admin-ink)]">{r.name}</span>
                      <Badge variant={statusVariant(r.status)}>{r.status}</Badge>
                    </div>
                    <p className="mt-stack-tight truncate text-sm text-[var(--admin-muted)]">
                      Product: {r.product_title}
                    </p>
                    <p className="mt-inline-tight text-sm text-[var(--admin-muted)]">
                      Quantity: {r.quantity_kg} kg
                    </p>
                    <p className="mt-inline-tight text-xs text-[var(--admin-muted)]">
                      {new Date(r.created_at).toLocaleDateString("en-NG", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </p>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </Card>

      {/* Detail */}
      <div>
        {selected ? (
          <Card className="border-[var(--admin-border)] shadow-none">
            <CardContent className="p-inset-loose">
              <div className="mb-inset-relaxed flex items-start justify-between gap-inset-relaxed">
                <div className="min-w-0">
                  <h3 className="display-font text-lg font-bold tracking-[-0.02em] text-[var(--admin-ink)]">
                    {selected.name}
                  </h3>
                  <p className="break-all text-sm text-[var(--admin-muted)]">{selected.email}</p>
                  {selected.phone && (
                    <p className="break-words text-sm text-[var(--admin-muted)]">{selected.phone}</p>
                  )}
                </div>
                <Badge variant={statusVariant(selected.status)}>{selected.status}</Badge>
              </div>

              <div className="mb-inset-loose rounded-[12px] border border-[var(--admin-border)] bg-[var(--admin-page)] p-inset-relaxed">
                <p className="mb-inline-tight text-sm text-[var(--admin-muted)]">Requested product</p>
                <p className="text-base font-bold text-[var(--admin-ink)]">{selected.product_title}</p>
                <p className="mt-inline-tight text-sm text-[var(--admin-muted)]">
                  Quantity:{" "}
                  <span className="font-bold text-[var(--brand)]">{selected.quantity_kg} kg</span>
                </p>
              </div>

              {selected.message && (
                <p className="mb-inset-loose whitespace-pre-wrap text-sm leading-7 text-[var(--admin-muted)]">
                  {selected.message}
                </p>
              )}

              <p className="mb-inset-loose text-xs text-[var(--admin-muted)]">
                {new Date(selected.created_at).toLocaleString("en-NG")}
              </p>

              <div className="flex flex-wrap gap-inline">
                {selected.status !== "new" && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => updateStatus(selected.id, "new")}
                    disabled={pendingId !== null}
                  >
                    Mark New
                  </Button>
                )}
                {selected.status !== "read" && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => updateStatus(selected.id, "read")}
                    disabled={pendingId !== null}
                  >
                    Mark Read
                  </Button>
                )}
                {selected.status !== "archived" && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => updateStatus(selected.id, "archived")}
                    disabled={pendingId !== null}
                  >
                    Archive
                  </Button>
                )}
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => handleDelete(selected.id)}
                  disabled={pendingId !== null}
                  className="text-[var(--danger)] hover:border-[#f3c1c1] hover:bg-[#fef2f2] hover:text-[var(--danger)]"
                >
                  {pendingId === selected.id ? "Updating…" : "Delete"}
                </Button>
              </div>
              {pendingId === selected.id && (
                <p role="status" className="mt-inset-relaxed text-sm text-[var(--admin-muted)]">
                  Updating request…
                </p>
              )}
            </CardContent>
          </Card>
        ) : (
          <Alert variant="info">
            <p className="font-semibold">No request selected</p>
            <p className="mt-stack-tight">Select a request to review its details and update its status.</p>
          </Alert>
        )}
      </div>
    </div>
  );
}
