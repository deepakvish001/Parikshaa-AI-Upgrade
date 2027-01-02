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

/**
 * One address and nothing that a mail program reads as more: none of what quotes, comments, routes and lists are written
 * with. `asha+<bob@example.com` has an address's shape, but the letter goes to what follows the `<`, while the account
 * is asha's. Every address someone types for an account or an invitation is held to this.
 *
 * Nor a letter that programs fold in different ways: the dotted capital I, which a database may keep as a plain `i` and a
 * mail server as another domain, or a full-width `a`. An address in Hindi or Tamil letters is as good as any.
 */
export function isPlainEmailAddress(text: string): boolean {
  return isBareEmailAddress(text) && !/[()[\]:\\\u0000-\u001f\u007f]/.test(text) && oneSpelling(text);
}

/** Whether lower case changes only A to Z in `text`, and no letter of it is another's look-alike by Unicode's own table. */
function oneSpelling(text: string): boolean {
  return text.normalize("NFKC") === text.normalize("NFC") && text.toLowerCase() === text.replace(/[A-Z]/g, (c) => c.toLowerCase());
}

/**
 * A name someone typed, for a mail to somebody else: letters, spaces and what names are written with, on one line. A
 * name is any words at all, and a mail program makes a link or a number to call of what looks like one; here it is a
 * name only. `instead` when nothing is left.
 */
export function nameForMail(name: string, instead: string, most = 60): string {
  const plain = name
    .slice(0, 400)
    .replace(/[^\p{L}\p{M}\p{Zs}.'’-]+/gu, " ")
    // "Dr.Sharma" as "Dr. Sharma": a dot between letters reads as a web address.
    .replace(/\.+(?=[\p{L}\p{M}])/gu, ". ")
    .replace(/\s+/g, " ")
    .trim();
  const short = [...plain].slice(0, most).join("").trim();
  return /\p{L}/u.test(short) ? short : instead;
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

/**
 * Where `found` is next at or after a place, for calls that only move on: the text is looked through once, where a
 * pattern such as `\[\[img:([^\]]*)\]\]` looks to its end again from every start that has no end.
 */
export function nextOf(text: string, found: string): (from: number) => number {
  let at = -2;
  return (from) => {
    if (at === -2 || (at !== -1 && at < from)) at = text.indexOf(found, from);
    return at;
  };
}

/** Every `[[<name>…]]` with no `]` inside, in order: what the global pattern `\[\[<name>([^\]]*)\]\]` matched, and its group. */
export function bracketMarkers(text: string, name: string): { readonly marker: string; readonly inner: string; readonly index: number }[] {
  const out: { marker: string; inner: string; index: number }[] = [];
  const open = `[[${name}`;
  const close = nextOf(text, "]");
  let i = text.indexOf(open);
  while (i !== -1) {
    const end = close(i + open.length);
    if (end === -1) break;
    if (text[end + 1] === "]") {
      out.push({ marker: text.slice(i, end + 2), inner: text.slice(i + open.length, end), index: i });
      i = text.indexOf(open, end + 2);
    } else i = text.indexOf(open, i + 1);
  }
  return out;
}

/** Whether one line of Markdown has an image in it, `![…](…)`: what `/!\[[^\]\n]*\]\([^)\n]*\)/` tested. */
export function imageInLine(line: string): boolean {
  const close = nextOf(line, "]");
  const end = nextOf(line, ")");
  for (let i = line.indexOf("!["); i !== -1; i = line.indexOf("![", i + 1)) {
    const at = close(i + 2);
    if (at === -1) return false;
    if (line[at + 1] === "(" && end(at + 2) !== -1) return true;
  }
  return false;
}

/**
 * `md` with each fenced stretch replaced by a space: what `md.replace(/(`{3,})[\s\S]*?\1/g, " ")` gave. A run of R backticks
 * opens with the most of them (three at least) that come again after it: in the run itself, or in a later one.
 */
export function withoutFences(md: string): string {
  const runs = [...md.matchAll(/`+/g)].map((m) => ({ at: m.index, length: m[0].length }));
  // The longest run from each one on.
  const longest = new Array<number>(runs.length + 1).fill(0);
  for (let r = runs.length - 1; r >= 0; r--) longest[r] = Math.max(longest[r + 1]!, runs[r]!.length);
  let out = "";
  let kept = 0;
  for (let r = 0; r < runs.length; ) {
    const { at, length } = runs[r]!;
    const ticks = Math.min(length, Math.max(longest[r + 1]!, length >> 1));
    if (ticks < 3) {
      r++;
      continue;
    }
    // Where the same backticks come again first: right after themselves when the run is long enough, else in a later run.
    let end = at + 2 * ticks;
    let to = r;
    if (length < 2 * ticks) {
      to = r + 1;
      while (runs[to]!.length < ticks) to++;
      end = runs[to]!.at + ticks;
    }
    out += `${md.slice(kept, at)} `;
    kept = end;
    const run = runs[to]!;
    const left = run.at + run.length - end;
    runs[to] = { at: end, length: left };
    r = left > 0 ? to : to + 1;
  }
  return out + md.slice(kept);
}
