/**
 * How large an item of a content bundle may be, asked before anything else reads it (docs/content/CONTENT-FORMAT.md §3):
 * the schemas say what an item holds, not how much, and every gate, hash and page built from it costs in proportion to
 * it at least. The limits stand far over what our content has (measured 1 Jan 2027 over the 11,837 items in the
 * repository: 11,301 values in the largest, 21,000 characters in the longest text, a table of 42 cells), so an item
 * over one is a mistake or an attack, never a long lesson.
 */
export const ITEM_LIMITS = {
  /** Values in an item: every string, number, list and object. */
  values: 100_000,
  depth: 40,
  /** One text a learner reads. */
  text: 100_000,
  /** Every such text together, in every language. */
  texts: 1_000_000,
  /** One program, table of data, or test: the runner's own limit (1 MiB) is checked later, with the test's name. */
  data: 8 * 1024 * 1024,
  /** A table visual's cells, head × rows, and a dry run's, steps × variables: each is written out in full. */
  cells: 20_000,
  /** Characters a variant set's values may add to the item where `{{name}}` stands. */
  filled: 2_000_000,
  /**
   * Characters an item's own programs may print for the gates (its tests' inputs and expected outputs, a validator's
   * word on each): all are held in this process at once. The largest problem we have is some 13 MB of tests.
   */
  made: 64 * 1024 * 1024,
  /** Variant sets: the schema's own limit is lower; this one is for an item it has not read yet. */
  sets: 100,
} as const;

/** What holds code, tests or rows of data, not words: these may be long. */
const DATA = new Set([
  "src", "starters", "starter", "solution", "solutions", "solver", "source", "generators", "validator", "checker", "schema_sql", "rows_sql", "reference", "alternatives",
  "wrong", "gen", "input", "expected", "stdin", "expected_output", "content", "files", "solution_files", "other",
]);

const isObject = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value);
const size = (value: unknown) => (Array.isArray(value) ? value.length : 0);
const thousands = (n: number) => n.toLocaleString("en-US");

/** A path short enough for a message, whatever the item calls its fields. */
export const shortPath = (at: string): string => (at.length <= 120 ? at : `${at.slice(0, 117)}…`);

interface Seen {
  values: number;
  texts: number;
  /** How often each `{{name}}` stands in the item, for what its variants fill in. */
  readonly names: Map<string, number>;
}

/** The cells a visual's data would be written out as, when it is a table or a dry run. */
function cellsOf(value: Record<string, unknown>): number {
  const table = Array.isArray(value.headers) ? size(value.headers) * size(value.rows) : 0;
  if (!Array.isArray(value.frames)) return table;
  const vars = new Set<string>();
  for (const f of value.frames) if (isObject(f) && isObject(f.vars)) for (const k of Object.keys(f.vars)) vars.add(k);
  return Math.max(table, value.frames.length * vars.size);
}

function look(value: unknown, at: string, depth: number, data: boolean, seen: Seen): string | null {
  if (++seen.values > ITEM_LIMITS.values) return `the item has more than ${thousands(ITEM_LIMITS.values)} values: split it`;
  if (depth > ITEM_LIMITS.depth) return `${shortPath(at)}: nested more than ${ITEM_LIMITS.depth} deep`;
  if (typeof value === "string") {
    if (data) return value.length <= ITEM_LIMITS.data ? null : `${shortPath(at)}: ${thousands(value.length)} characters; at most ${thousands(ITEM_LIMITS.data)}`;
    if (value.length > ITEM_LIMITS.text) return `${shortPath(at)}: ${thousands(value.length)} characters; a text may have at most ${thousands(ITEM_LIMITS.text)}`;
    seen.texts += value.length;
    if (seen.texts > ITEM_LIMITS.texts) return `the item's texts have more than ${thousands(ITEM_LIMITS.texts)} characters together: split it`;
    for (const [, name] of value.matchAll(/\{\{([a-z][a-z0-9_]{0,30})\}\}/g)) seen.names.set(name!, (seen.names.get(name!) ?? 0) + 1);
    return null;
  }
  if (Array.isArray(value)) {
    for (const [i, v] of value.entries()) {
      const wrong = look(v, `${at}[${i}]`, depth + 1, data, seen);
      if (wrong !== null) return wrong;
    }
    return null;
  }
  if (!isObject(value)) return null;
  const cells = cellsOf(value);
  if (cells > ITEM_LIMITS.cells) return `${shortPath(at) || "(item)"}: a table of ${thousands(cells)} cells; at most ${thousands(ITEM_LIMITS.cells)}`;
  for (const [k, v] of Object.entries(value)) {
    if (k.length > ITEM_LIMITS.text) return `${shortPath(at) || "(item)"}: a field's name has ${thousands(k.length)} characters`;
    const wrong = look(v, at === "" ? k : `${shortPath(at)}.${shortPath(k)}`, depth + 1, data || DATA.has(k), seen);
    if (wrong !== null) return wrong;
  }
  return null;
}

/** What filling `names` from `values` would add, in characters. */
function added(names: ReadonlyMap<string, number>, values: Readonly<Record<string, unknown>>): number {
  let total = 0;
  for (const [name, times] of names) if (Object.hasOwn(values, name)) total += times * String(values[name]).length;
  return total;
}

/** Whether filling `texts` from what a solver printed stays within what a page can hold. */
export function fillsWithin(texts: readonly string[], values: Readonly<Record<string, unknown>>): boolean {
  const names = new Map<string, number>();
  for (const text of texts) for (const [, name] of text.matchAll(/\{\{([a-z][a-z0-9_]{0,30})\}\}/g)) names.set(name!, (names.get(name!) ?? 0) + 1);
  return added(names, values) <= ITEM_LIMITS.filled;
}

/** Why this item is too large to read at all, or null. One pass over it that stops at the first limit passed. */
export function tooMuch(item: unknown): string | null {
  const seen: Seen = { values: 0, texts: 0, names: new Map() };
  const wrong = look(item, "", 0, false, seen);
  if (wrong !== null) return wrong;
  const sets = isObject(item) && isObject(item.variants) && Array.isArray(item.variants.sets) ? item.variants.sets : [];
  if (sets.length > ITEM_LIMITS.sets) return `variants.sets: ${thousands(sets.length)} sets; at most ${ITEM_LIMITS.sets}`;
  for (const [i, set] of sets.entries()) {
    if (isObject(set) && added(seen.names, set) > ITEM_LIMITS.filled) return `variants.sets[${i}]: its values would add more than ${thousands(ITEM_LIMITS.filled)} characters to the item`;
  }
  return null;
}
