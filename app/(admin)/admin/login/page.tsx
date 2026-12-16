"use client";

import { Suspense, useId, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Alert } from "@/components/ui/alert";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const errorId = useId();
  const hasNotAuthorisedError = searchParams.get("error") === "not-authorised";
  const rawRedirect = searchParams.get("redirectTo") ?? "";
  let redirectTo = "/admin/dashboard/overview";
  try {
    const parsed = new URL(rawRedirect, "http://localhost");
    const safeAdminPath = parsed.pathname === "/admin" || parsed.pathname.startsWith("/admin/");
    if (parsed.origin === "http://localhost" && safeAdminPath) {
      redirectTo = parsed.pathname + parsed.search;
    }
  } catch {
    // Keep the safe default when a redirect URL cannot be parsed.
  }

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(
    hasNotAuthorisedError
      ? "We couldn’t sign you in. Check your email and password, then try again."
      : null
  );
  const [loading, setLoading] = useState(false);

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const supabase = createClient();
      const { error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (authError) {
        setError("We couldn’t sign you in. Check your email and password, then try again.");
        return;
      }

      router.push(redirectTo);
      router.refresh();
    } catch {
      setError("We couldn’t reach the sign-in service. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-dvh bg-[var(--admin-page)] text-[var(--admin-ink)]">
      <header className="border-b border-[var(--admin-border)] bg-[var(--admin-surface)]">
        <div className="mx-auto flex h-20 max-w-[1152px] items-center justify-between gap-inset-relaxed px-gutter-sm sm:px-gutter-md">
          <Link
            href="/"
            aria-label="Sodoh Nigeria home"
            className="rounded-[8px] text-inherit no-underline focus-visible:outline-offset-4"
          >
            <span className="display-font block text-xl font-semibold leading-tight tracking-[-0.04em]">
              Sodoh
            </span>
            <span className="block text-xs font-medium uppercase tracking-[0.14em] text-[var(--admin-muted)]">
              Nigeria Limited
            </span>
          </Link>
          <Link
            href="/"
            className={cn(
              buttonVariants({ variant: "ghost", size: "md" }),
              "font-semibold underline decoration-[var(--admin-border)] underline-offset-4"
            )}
          >
            View public site
          </Link>
        </div>
      </header>

      <main className="mx-auto grid min-h-[calc(100dvh-80px)] max-w-[1152px] content-start items-center gap-inset-xl px-gutter-sm py-section-sm sm:px-gutter-md md:py-section-md lg:grid-cols-[1fr_0.9fr]">
        <section className="relative min-h-[260px] overflow-hidden rounded-[16px] border border-[var(--admin-border)] bg-[#0c2418] text-white sm:min-h-[320px] lg:min-h-[480px]">
          <Image
            src="/images/nigerian-growing-fields.jpg"
            alt="Growing fields in Nigeria"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(to_top,rgba(7,26,16,0.85),rgba(7,26,16,0.25),transparent)]"
          />
          <div className="absolute inset-x-0 bottom-0 p-inset-loose sm:p-inset-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7be2a6]">
              Admin workspace
            </p>
            <p className="display-font mt-inset-tight max-w-[22ch] text-2xl font-semibold leading-[1.15] tracking-[-0.03em] text-white">
              Keep the catalogue and enquiries current.
            </p>
          </div>
        </section>

        <section
          aria-labelledby="login-heading"
          className="w-full rounded-[16px] border border-[var(--admin-border)] bg-[var(--admin-surface)] p-inset-loose shadow-[0_16px_44px_rgba(10,42,26,0.08)] sm:p-inset-xl"
        >
          <h1
            id="login-heading"
            className="display-font text-3xl font-semibold tracking-[-0.035em] text-[var(--admin-ink)]"
          >
            Sign in to your workspace
          </h1>
          <p className="mt-stack text-sm leading-7 text-[var(--admin-muted)]">
            Manage the Sodoh Nigeria site content, product listings, and enquiries. Use your staff account to continue.
          </p>

          {error && (
            <Alert variant="error" id={errorId} role="alert" className="mt-inset-loose">
              {error}
            </Alert>
          )}

          <form onSubmit={handleLogin} className="mt-inset-xl grid gap-inset-loose">
            <div className="grid gap-stack">
              <Label htmlFor="admin-email">Email address</Label>
              <Input
                id="admin-email"
                name="email"
                type="email"
                required
                autoComplete="username"
                autoCapitalize="none"
                spellCheck={false}
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setError(null);
                }}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? errorId : undefined}
                placeholder="staff@sodoh.com"
              />
            </div>

            <div className="grid gap-stack">
              <Label htmlFor="admin-password">Password</Label>
              <Input
                id="admin-password"
                name="password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setError(null);
                }}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? errorId : undefined}
                placeholder="••••••••"
              />
            </div>

            <Button
              type="submit"
              size="lg"
              disabled={loading}
              aria-busy={loading}
              className="w-full"
            >
              {loading ? "Signing in…" : "Sign in →"}
            </Button>
          </form>
        </section>
      </main>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <>
      <meta name="robots" content="noindex, nofollow" />
      <Suspense
        fallback={
          <div
            role="status"
            className="grid min-h-dvh place-items-center bg-[var(--admin-page)] px-gutter-sm text-[var(--admin-muted)]"
          >
            Loading sign-in form…
          </div>
        }
      >
        <LoginForm />
      </Suspense>
    </>
  );
}
