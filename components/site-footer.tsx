import Link from "next/link";
import { cacheLife } from "next/cache";
import { Logo } from "./logo";
import { SITE } from "@/lib/site";

async function Year() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

const LINK = "block text-ink-600 transition hover:text-brand-700";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-ink-200 bg-white">
      <div className="container-page grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="space-y-3">
          <Logo />
          <p className="max-w-xs text-sm text-ink-600">{SITE.tagline}. Grown on our own farm, packed to order.</p>
        </div>
        <nav aria-label="Footer" className="contents text-sm">
          <div className="space-y-2.5">
            <p className="font-semibold text-ink-900">Products</p>
            <Link href="/products" className={LINK}>All products</Link>
            <Link href="/products/mushroom" className={LINK}>Mushrooms</Link>
            <Link href="/products/green-peas" className={LINK}>Green peas</Link>
          </div>
          <div className="space-y-2.5">
            <p className="font-semibold text-ink-900">Account</p>
            <Link href="/orders" className={LINK}>Orders</Link>
            <Link href="/login" className={LINK}>Sign in</Link>
            <Link href="/register" className={LINK}>Create account</Link>
          </div>
        </nav>
        <div className="space-y-2.5 text-sm text-ink-600">
          <p className="font-semibold text-ink-900">Ordering</p>
          <p>Minimum order quantities apply per product.</p>
          <p>Payment on delivery.</p>
          {SITE.email && <p><a className="hover:text-brand-700" href={`mailto:${SITE.email}`}>{SITE.email}</a></p>}
          {SITE.phone && <p><a className="hover:text-brand-700" href={`tel:${SITE.phone}`}>{SITE.phone}</a></p>}
        </div>
      </div>
      <div className="border-t border-ink-200 py-5 text-center text-xs text-ink-500">
        © <Year /> {SITE.name}. All rights reserved.
      </div>
    </footer>
  );
}
