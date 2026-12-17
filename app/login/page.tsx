import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthCard, RedirectIfSignedIn } from "@/components/auth-shell";
import { LoginForm } from "@/components/auth-forms";
import { AUTH } from "@/lib/content";

export const metadata: Metadata = { title: "Sign in", robots: { index: false } };

export default function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  return (
    <AuthCard title={AUTH.loginTitle} subtitle={AUTH.loginLead}>
      <Suspense fallback={<div className="h-64 animate-pulse rounded-xl bg-ink-100" aria-hidden="true" />}>
        <RedirectIfSignedIn searchParams={searchParams}>{(next) => <LoginForm next={next} />}</RedirectIfSignedIn>
      </Suspense>
    </AuthCard>
  );
}
