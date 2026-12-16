"use client";

import { useState, type FormEvent } from "react";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const subjects = [
  "General Inquiry",
  "Partnership Proposal",
  "Technical Support",
  "Press & Media",
];

export default function ContactForm() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "General Inquiry",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const updateField = <K extends keyof FormState>(field: K, value: FormState[K]) => {
    setForm((previous) => ({ ...previous, [field]: value }));
    if (status !== "idle") setStatus("idle");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!response.ok) throw new Error("The contact service returned an error.");
      setStatus("success");
      setForm({ name: "", email: "", subject: "General Inquiry", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <div>
      <h2 className="display-font mb-stack text-3xl font-semibold tracking-[-0.04em] text-[var(--ink)] md:text-4xl">
        Send us a message
      </h2>
      <p className="mb-inset-xl max-w-[52ch] text-[15px] leading-7 text-[var(--body)]">
        Tell us what you are looking for and our team will get back to you. Name, email address, and message are required.
      </p>

      {status === "success" && (
        <Alert variant="success" role="status" className="contact-status-message mb-inset-loose font-semibold">
          Your message was sent. We’ll be in touch as soon as we can.
        </Alert>
      )}
      {status === "error" && (
        <Alert variant="error" role="alert" className="contact-status-message mb-inset-loose font-semibold">
          We couldn’t send your message. Please try again or email us at{" "}
          <a className="underline underline-offset-2" href="mailto:info@sodohnigerialtd.com">info@sodohnigerialtd.com</a>.
        </Alert>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-inset-loose">
        <div className="grid gap-inset-relaxed sm:grid-cols-2">
          <div className="grid gap-stack">
            <Label htmlFor="contact-name">Name</Label>
            <Input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              value={form.name}
              onChange={(event) => updateField("name", event.target.value)}
              placeholder="Your full name"
            />
          </div>
          <div className="grid gap-stack">
            <Label htmlFor="contact-email">Email address</Label>
            <Input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={form.email}
              onChange={(event) => updateField("email", event.target.value)}
              placeholder="you@example.com"
            />
          </div>
        </div>

        <div className="grid gap-stack">
          <Label id="contact-subject-label" htmlFor="contact-subject">
            What is this about?
          </Label>
          <Select
            value={form.subject}
            onValueChange={(value) => updateField("subject", value)}
          >
            <SelectTrigger id="contact-subject" aria-labelledby="contact-subject-label">
              <SelectValue placeholder="Choose a subject" />
            </SelectTrigger>
            <SelectContent>
              {subjects.map((subject) => (
                <SelectItem key={subject} value={subject}>
                  {subject}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="grid gap-stack">
          <Label htmlFor="contact-message">Message</Label>
          <Textarea
            id="contact-message"
            name="message"
            required
            rows={5}
            value={form.message}
            onChange={(event) => updateField("message", event.target.value)}
            placeholder="Tell us about volumes, timing, or partnership details…"
          />
        </div>

        <Button
          type="submit"
          size="lg"
          disabled={status === "loading"}
          aria-busy={status === "loading"}
          className="w-full sm:w-auto sm:self-start"
        >
          {status === "loading" ? "Sending message…" : "Send message →"}
        </Button>
      </form>
    </div>
  );
}
