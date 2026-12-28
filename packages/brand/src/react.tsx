/**
 * The Parikshaa mark on its tile (docs/learn/DESIGN-SYSTEM.md §0): a white P
 * whose foot is a green tick, on blue. Its colours are the
 * logo's own and do not change with
 * the theme. Decorative wherever it appears beside the name, so it is
 * hidden from screen readers; the name is the text next to it.
 */
export function LogoMark({ size = 28, className }: { readonly size?: number; readonly className?: string }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <rect width="100" height="100" rx="23" fill="#2F66FF" />
      <g transform="translate(16.5 15) scale(.7)">
        <path fill="#FFFFFF" d="M12 4H59A23 23 0 0 1 59 50H46V35H59A8 8 0 0 0 59 19H27V58.4L12 43.4Z" />
        <path fill="#7DF0B4" d="M23.3 61.7 36 74.4 55.7 54.7 66.3 65.3 36 95.6 12.7 72.3Z" />
      </g>
    </svg>
  );
}

/**
 * Learn's mark (DESIGN-SYSTEM §0; owner, 27 Dec 2026): a P whose foot is a
 * tick, for an answer accepted. Drawn on a 100 grid, two flat colours
 * (look.css; kit.css draws them).
 */
export function MarkP({ size }: { readonly size?: number }) {
  return (
    <svg className="lg-p" viewBox="0 0 100 100" aria-hidden="true" focusable="false" {...(size === undefined ? {} : { width: size, height: size })}>
      <path className="lg-p-1" d="M12 4H59A23 23 0 0 1 59 50H46V35H59A8 8 0 0 0 59 19H27V58.4L12 43.4Z" />
      <path className="lg-p-2" d="M23.3 61.7 36 74.4 55.7 54.7 66.3 65.3 36 95.6 12.7 72.3Z" />
    </svg>
  );
}

/** The mark in the first letter's place and the name as it is written (look.css), for a page in the v7 look. */
export function BrandName({ product, className }: { /** After the name, such as "Console". */ readonly product?: string; readonly className?: string }) {
  return (
    <span className={`brand-mark brand-name${className === undefined ? "" : ` ${className}`}`}>
      <MarkP />
      <span>
        Parikshaa{product === undefined ? null : <span className="brand-product"> {product}</span>}
      </span>
    </span>
  );
}

/** The mark on its tile and the name together, on the older practice pages. */
export function Wordmark({
  size = 28,
  product,
  className,
}: {
  readonly size?: number;
  /** A product name after the brand, such as "Console". */
  readonly product?: string;
  readonly className?: string;
}) {
  return (
    <span className={`brand-mark${className === undefined ? "" : ` ${className}`}`}>
      <LogoMark size={size} />
      <span>
        Parikshaa
        {product === undefined ? null : <span className="brand-product"> {product}</span>}
      </span>
    </span>
  );
}

/** Two letters for a person or organisation, for an avatar. */
export function initialsOf(name: string): string {
  const words = name.trim().split(/\s+/).filter((w) => w !== "");
  const letters = words.length > 1 ? [words[0]![0], words[words.length - 1]![0]] : [...(words[0] ?? "?").slice(0, 2)];
  return letters.join("").toUpperCase();
}

export function Avatar({ name, size = 32 }: { readonly name: string; readonly size?: number }) {
  return (
    <span className="avatar" aria-hidden="true" style={{ width: size, height: size, fontSize: size * 0.38 }}>
      {initialsOf(name)}
    </span>
  );
}
