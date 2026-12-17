import Link from "next/link";
import { SITE } from "@/lib/site";

export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect width="40" height="40" rx="10" fill="var(--color-brand-600)" />
      <path d="M8 21c0-6.6 5.4-11 12-11s12 4.4 12 11c0 1.1-.9 2-2 2H10c-1.1 0-2-.9-2-2Z" fill="#fff" />
      <circle cx="15" cy="17" r="1.8" fill="var(--color-brand-200)" />
      <circle cx="22" cy="15" r="1.4" fill="var(--color-brand-200)" />
      <circle cx="25.5" cy="19" r="1.2" fill="var(--color-brand-200)" />
      <path d="M17 23h6v5.5a3 3 0 0 1-6 0V23Z" fill="var(--color-brand-100)" />
    </svg>
  );
}

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label={`${SITE.name} home`}>
      <LogoMark />
      <span className="text-lg font-semibold tracking-tight text-ink-900">{SITE.name}</span>
    </Link>
  );
}
