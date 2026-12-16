"use client";

import { useId, useState, type FormEvent } from "react";
import { MdClose } from "react-icons/md";
import type { Product } from "@/types/content";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type Props = {
  product: Product;
  open: boolean;
  onClose: () => void;
};

export default function ProductRequestDialog({ product, open, onClose }: Props) {
  const [quantity, setQuantity] = useState("1");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const dialogId = useId();

  const reset = () => {
    setQuantity("1");
    setName("");
    setEmail("");
    setPhone("");
    setMessage("");
    setError(null);
    setSuccess(false);
  };

  const close = () => {
    if (submitting) return;
    reset();
    onClose();
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const response = await fetch("/api/product-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          product_id: product.id,
          product_title: product.title,
          quantity_kg: Number(quantity),
          name,
          email,
          phone,
          message,
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.success) {
        setError(`${data.error ?? "We couldn’t send your request."} Please check your details and try again.`);
      } else {
        setSuccess(true);
      }
    } catch {
      setError("We couldn’t send your request. Check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) close();
      }}
    >
      <DialogContent
        showCloseButton={false}
        className="max-w-[560px] gap-0 p-0"
        aria-describedby={success ? undefined : `${dialogId}-description`}
      >
        <div className="flex items-start justify-between gap-inset-relaxed px-inset-loose pt-inset-loose">
          <DialogHeader className="gap-stack">
            <DialogTitle>Request {product.title}</DialogTitle>
            {!success && (
              <DialogDescription id={`${dialogId}-description`}>
                Share your requirements and contact details with our team.
              </DialogDescription>
            )}
          </DialogHeader>
          <Button
            type="button"
            onClick={close}
            disabled={submitting}
            aria-label="Close quote request"
            variant="ghost"
            size="icon"
            className="shrink-0 rounded-full"
          >
            <MdClose aria-hidden="true" className="size-5" />
          </Button>
        </div>

        {success ? (
          <>
            <div role="status" aria-live="polite" className="grid gap-stack px-inset-loose py-inset-xl">
              <h3 className="display-font text-2xl font-semibold tracking-[-0.025em] text-[var(--ink)]">
                Request sent
              </h3>
              <p className="text-sm leading-6 text-[var(--body)]">
                Your enquiry for {quantity} kg of {product.title} was sent. Our team will follow up using the contact details you provided.
              </p>
            </div>
            <DialogFooter>
              <Button type="button" onClick={close}>
                Close
              </Button>
            </DialogFooter>
          </>
        ) : (
          <form onSubmit={submit}>
            <div className="grid gap-inset-loose px-inset-loose py-inset-xl">
              <div className="grid gap-inset-relaxed sm:grid-cols-[0.6fr_1.4fr]">
                <div className="grid gap-stack">
                  <Label htmlFor={`${dialogId}-quantity`}>Quantity (kg)</Label>
                  <Input
                    id={`${dialogId}-quantity`}
                    type="number"
                    min={0.5}
                    step={0.5}
                    value={quantity}
                    onChange={(event) => setQuantity(event.target.value)}
                    required
                  />
                </div>
                <div className="grid gap-stack">
                  <Label htmlFor={`${dialogId}-name`}>Full name</Label>
                  <Input
                    id={`${dialogId}-name`}
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    required
                    placeholder="Your full name"
                  />
                </div>
              </div>
              <div className="grid gap-inset-relaxed sm:grid-cols-2">
                <div className="grid gap-stack">
                  <Label htmlFor={`${dialogId}-email`}>Email address</Label>
                  <Input
                    id={`${dialogId}-email`}
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                    placeholder="you@example.com"
                  />
                </div>
                <div className="grid gap-stack">
                  <Label htmlFor={`${dialogId}-phone`}>Phone (optional)</Label>
                  <Input
                    id={`${dialogId}-phone`}
                    type="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    placeholder="+234 …"
                  />
                </div>
              </div>
              <div className="grid gap-stack">
                <Label htmlFor={`${dialogId}-message`}>Notes (optional)</Label>
                <Textarea
                  id={`${dialogId}-message`}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  rows={3}
                  placeholder="Volumes, timing, delivery notes…"
                />
              </div>
              {error && (
                <Alert variant="error" role="alert" className="font-semibold">
                  {error}
                </Alert>
              )}
            </div>
            <DialogFooter>
              <Button type="button" onClick={close} disabled={submitting} variant="ghost" size="md">
                Cancel
              </Button>
              <Button type="submit" disabled={submitting} aria-busy={submitting} size="md">
                {submitting ? "Sending request…" : "Send quote request"}
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
