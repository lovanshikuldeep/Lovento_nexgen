import Link from "next/link";
import { Suspense } from "react";
import { Logo } from "./logo";
import { CartLink } from "./cart-link";
import { UserMenu, UserMenuSkeleton } from "./user-menu";
import { NAV } from "@/lib/content";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink-200 bg-white/85 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-10">
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className="rounded-md px-3 py-2 text-sm font-medium text-ink-600 transition hover:bg-ink-100 hover:text-ink-900"
              >
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <CartLink />
          <Suspense fallback={<UserMenuSkeleton />}>
            <UserMenu />
          </Suspense>
        </div>
      </div>
      {/* Mobile nav: simple scrollable row, no JS needed */}
      <nav aria-label="Main mobile" className="container-page flex gap-1 overflow-x-auto pb-2 md:hidden">
        {NAV.map((n) => (
          <Link key={n.href} href={n.href} className="whitespace-nowrap rounded-md bg-ink-100 px-3 py-1.5 text-sm font-medium text-ink-700">
            {n.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
