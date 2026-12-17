"use client";

import Link from "next/link";
import { useActionState } from "react";
import { login, register } from "@/app/actions/auth";
import { Field, SubmitButton } from "./form-bits";
import { useActionToast } from "./toast";

export function LoginForm({ next }: { next?: string }) {
  const [state, action] = useActionState(login, {});
  useActionToast(state);
  return (
    <form action={action} className="space-y-5">
      <input type="hidden" name="next" value={next ?? ""} />
      <Field label="Work email" name="email">
        {(p) => <input {...p} name="email" type="email" required autoComplete="email" defaultValue={state.values?.email} className="input" />}
      </Field>
      <Field label="Password" name="password">
        {(p) => <input {...p} name="password" type="password" required autoComplete="current-password" className="input" />}
      </Field>
      <SubmitButton className="btn-primary w-full" pendingText="Signing in…">Sign in</SubmitButton>
      <p className="text-center text-sm text-ink-600">
        New here?{" "}
        <Link href={next ? `/register?next=${encodeURIComponent(next)}` : "/register"} className="font-semibold text-brand-700 underline underline-offset-4">
          Create an account
        </Link>
      </p>
    </form>
  );
}

export function RegisterForm({ next }: { next?: string }) {
  const [state, action] = useActionState(register, {});
  useActionToast(state, { inlineFieldErrors: true });
  const fe = state.fieldErrors ?? {};
  const v = state.values ?? {};
  return (
    <form action={action} className="space-y-5">
      <input type="hidden" name="next" value={next ?? ""} />
      <Field label="Contact name" name="name" error={fe.name}>
        {(p) => <input {...p} name="name" required autoComplete="name" defaultValue={v.name} className="input" />}
      </Field>
      <Field label="Work email" name="email" error={fe.email}>
        {(p) => <input {...p} name="email" type="email" required autoComplete="email" defaultValue={v.email} className="input" />}
      </Field>
      <Field label="Phone (optional)" name="phone" error={fe.phone}>
        {(p) => <input {...p} name="phone" type="tel" autoComplete="tel" inputMode="tel" defaultValue={v.phone} className="input" />}
      </Field>
      <Field label="Password" name="password" error={fe.password} hint="At least 8 characters">
        {(p) => <input {...p} name="password" type="password" required minLength={8} maxLength={72} autoComplete="new-password" className="input" />}
      </Field>
      <Field label="Confirm password" name="confirm_password" error={fe.confirm_password}>
        {(p) => <input {...p} name="confirm_password" type="password" required minLength={8} autoComplete="new-password" className="input" />}
      </Field>
      <SubmitButton className="btn-primary w-full" pendingText="Creating account…">Create account</SubmitButton>
      <p className="text-center text-sm text-ink-600">
        Already have an account?{" "}
        <Link href={next ? `/login?next=${encodeURIComponent(next)}` : "/login"} className="font-semibold text-brand-700 underline underline-offset-4">
          Sign in
        </Link>
      </p>
    </form>
  );
}
