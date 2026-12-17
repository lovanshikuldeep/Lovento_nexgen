/**
 * Illustrated placeholders shown until an admin uploads a real photo.
 */
export function ProductArt({ name, className = "" }: { name: string; className?: string }) {
  const n = name.toLowerCase();
  const isMushroom = n.includes("mushroom");
  const isPeas = n.includes("pea");

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${
        isMushroom ? "bg-gradient-to-br from-clay-100 to-ink-100" : "bg-gradient-to-br from-brand-100 to-brand-50"
      } ${className}`}
      role="img"
      aria-label={`${name} illustration`}
    >
      <svg viewBox="0 0 200 200" className="h-3/4 w-3/4 drop-shadow-sm" aria-hidden="true">
        {isMushroom ? (
          <>
            <ellipse cx="100" cy="176" rx="62" ry="8" fill="#000" opacity=".07" />
            <path d="M84 100h32l6 62a22 22 0 0 1-44 0l6-62Z" fill="#f8efe0" />
            <path d="M24 100C24 56 58 28 100 28s76 28 76 72c0 6-4 10-10 10H34c-6 0-10-4-10-10Z" fill="#c0814a" />
            <path d="M24 100C24 56 58 28 100 28s76 28 76 72" fill="none" stroke="#fff" strokeOpacity=".25" strokeWidth="4" />
            <circle cx="70" cy="70" r="7" fill="#f6e6d4" opacity=".9" />
            <circle cx="112" cy="54" r="5" fill="#f6e6d4" opacity=".9" />
            <circle cx="136" cy="82" r="6" fill="#f6e6d4" opacity=".9" />
            <circle cx="94" cy="88" r="4" fill="#f6e6d4" opacity=".9" />
          </>
        ) : isPeas ? (
          <>
            <ellipse cx="100" cy="176" rx="70" ry="8" fill="#000" opacity=".07" />
            <path d="M24 112c0-34 28-64 72-64 36 0 70 20 80 56 2 8-4 14-12 14-30 0-54 8-84 8-34 0-56-4-56-14Z" fill="#3d8a47" transform="rotate(-8 100 100)" />
            <path d="M34 108c20 10 100 8 132-12" fill="none" stroke="#5ea564" strokeWidth="5" strokeLinecap="round" />
            {[52, 82, 112, 142].map((cx, i) => (
              <circle key={cx} cx={cx} cy={92 - (i % 2) * 6 + (i > 1 ? -4 : 2)} r="15" fill="#bcdcbd" stroke="#8fc392" strokeWidth="3" />
            ))}
            <path d="M168 62c10-14 22-18 28-16" fill="none" stroke="#2d6e38" strokeWidth="5" strokeLinecap="round" />
          </>
        ) : (
          <>
            <ellipse cx="100" cy="176" rx="60" ry="8" fill="#000" opacity=".07" />
            <path d="M100 168V80" stroke="#2d6e38" strokeWidth="6" strokeLinecap="round" />
            <path d="M100 110C70 110 50 90 52 60c30 0 48 20 48 50Z" fill="#5ea564" />
            <path d="M100 90c28 0 48-18 48-46-28 0-48 18-48 46Z" fill="#3d8a47" />
          </>
        )}
      </svg>
    </div>
  );
}
