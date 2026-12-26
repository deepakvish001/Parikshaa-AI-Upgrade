/**
 * The Parikshaa mark on its tile (docs/learn/DESIGN-SYSTEM.md §0): a white P
 * that is a terminal's prompt, its shoulder turned like `>` and a green cursor
 * at its foot, on blue. Its colours are the logo's own and do not change with
 * the theme. Decorative wherever it appears beside the name, so it is
 * hidden from screen readers; the name is the text next to it.
 */
export function LogoMark({ size = 28, className }: { readonly size?: number; readonly className?: string }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <rect width="100" height="100" rx="24" fill="#1F57F5" />
      <g transform="translate(17.45 19) scale(.62)">
        <path fill="#FFFFFF" d="M10 2H61L95 38 61 74H38L71 38 55 21H31V98H10Z" />
        <path fill="#4BE3A0" d="M39 82H73V98H39Z" />
      </g>
    </svg>
  );
}

/**
 * Learn's mark (DESIGN-SYSTEM §2; owner, 26 Dec 2026): a P that is a terminal's
 * prompt. Its shoulder turns like `>` and a green cursor sits at its foot.
 * Drawn on a 100 grid, square corners, two flat colours
 * (learn-look.css; kit.css draws them).
 */
export function MarkP({ size }: { readonly size?: number }) {
  return (
    <svg className="lg-p" viewBox="0 0 100 100" aria-hidden="true" focusable="false" {...(size === undefined ? {} : { width: size, height: size })}>
      <path className="lg-p-1" d="M10 2H61L95 38 61 74H38L71 38 55 21H31V98H10Z" />
      <path className="lg-p-2" d="M39 82H73V98H39Z" />
    </svg>
  );
}

/** The mark and the name together, as it appears in a header. */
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
