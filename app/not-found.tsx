import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page flex flex-col items-center gap-4 py-28 text-center">
      <p className="eyebrow">404</p>
      <h1 className="text-3xl font-semibold text-ink-900">We couldn&apos;t find that page</h1>
      <p className="text-ink-600">The link may be wrong, or the page may have moved.</p>
      <Link href="/" className="btn-primary mt-2">Back to home</Link>
    </div>
  );
}
