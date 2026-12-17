import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthCard, RedirectIfSignedIn } from "@/components/auth-shell";
import { RegisterForm } from "@/components/auth-forms";
import { AUTH } from "@/lib/content";

export const metadata: Metadata = { title: "Create business account", robots: { index: false } };

export default function RegisterPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  return (
    <AuthCard title={AUTH.registerTitle} subtitle={AUTH.registerLead}>
      <Suspense fallback={<div className="h-96 animate-pulse rounded-xl bg-ink-100" aria-hidden="true" />}>
        <RedirectIfSignedIn searchParams={searchParams}>{(next) => <RegisterForm next={next} />}</RedirectIfSignedIn>
      </Suspense>
    </AuthCard>
  );
}
