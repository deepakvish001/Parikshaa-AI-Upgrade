/**
 * Text checks on what a caller or a request gives, each in one pass: time in proportion to the text, where the patterns
 * they replace backtracked (CodeQL js/polynomial-redos, PR #137). `/\/+$/` is quadratic on a long run of slashes, and
 * `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` on a long run of `x.` after an `@`.
 */

/** `text` without its trailing slashes: what `text.replace(/\/+$/, "")` gave. */
export function withoutTrailingSlashes(text: string): string {
  let end = text.length;
  while (end > 0 && text[end - 1] === "/") end--;
  return text.slice(0, end);
}

const SPACE = /\s/;

/**
 * Whether `text` has the shape of an email address, exactly as `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` tested it: no space
 * anywhere, one `@` with something before it, and after it a `.` with something on both sides.
 */
export function isEmailAddress(text: string): boolean {
  if (SPACE.test(text)) return false;
  const at = text.indexOf("@");
  if (at < 1 || text.includes("@", at + 1)) return false;
  return text.slice(at + 2, -1).includes(".");
}
