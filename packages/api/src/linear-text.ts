/**
 * Text checks on what a caller or a request gives, each in one pass: time in proportion to the text, where the patterns
 * they replace backtracked (CodeQL js/polynomial-redos, PR #137). `/\/+$/` is quadratic on a long run of slashes,
 * `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` on a long run of `x.` after an `@`, and `\s*\n\s*` (global) on a long run of spaces
 * with no line break in it.
 */

/** `text` without the `char`s it ends with: what `text.replace(/<char>+$/, "")` gave. */
export function withoutTrailing(text: string, char: string): string {
  let end = text.length;
  while (end > 0 && text[end - 1] === char) end--;
  return text.slice(0, end);
}

/** `text` without its trailing slashes: what `text.replace(/\/+$/, "")` gave. */
export function withoutTrailingSlashes(text: string): string {
  return withoutTrailing(text, "/");
}

const SPACE = /\s/;
const SPACE_OR_LIST_MARK = /[\s,;"<>]/;

/** An address's shape, no character `forbidden` matches anywhere: one `@` with something before it, and after it a `.` with something on both sides. */
function hasEmailShape(text: string, forbidden: RegExp): boolean {
  if (forbidden.test(text)) return false;
  const at = text.indexOf("@");
  if (at < 1 || text.includes("@", at + 1)) return false;
  return text.slice(at + 2, -1).includes(".");
}

/**
 * Whether `text` has the shape of an email address, exactly as `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` tested it: no space
 * anywhere, one `@` with something before it, and after it a `.` with something on both sides.
 */
export function isEmailAddress(text: string): boolean {
  return hasEmailShape(text, SPACE);
}

/**
 * The same, with no comma, semicolon, quote or angle bracket either: one address on its own, not a list of them or a
 * `Name <address>`. Exactly as `/^[^\s@,;"<>]+@[^\s@,;"<>]+\.[^\s@,;"<>]+$/` tested it.
 */
export function isBareEmailAddress(text: string): boolean {
  return hasEmailShape(text, SPACE_OR_LIST_MARK);
}

/** Whether `text` has the shape of an https link to a name with a dot in it: what `/^https:\/\/[^\s/]+\.[^\s]+$/` tested. */
export function isHttpsLink(text: string): boolean {
  if (!text.startsWith("https://") || /\s/.test(text)) return false;
  const rest = text.slice("https://".length);
  const dot = rest.indexOf(".", 1);
  return dot > 0 && dot < rest.length - 1 && !rest.slice(0, dot).includes("/");
}

/**
 * `text` on one line: each run of white space that holds a line break becomes one space, and any other run stays as it
 * is. What replacing the global pattern `\s*\n\s*` with `" "` gave: that pattern is tried from each space of a long run
 * without a line break, and takes the rest of the run back each time. `\s+` takes a run once, and never gives it back.
 */
export function newlinesAsSpaces(text: string): string {
  return text.replace(/\s+/g, (run) => (run.includes("\n") ? " " : run));
}
