/**
 * The bytes of `value` as JSON the way Postgres writes jsonb (`value::text`),
 * worked out in JavaScript, for tests that need a test set of an exact size:
 * JSON.stringify's, and the space Postgres puts after each `,` and `:`
 * between items. Exact for strings, booleans, null and integers under 1e21;
 * other numbers as JavaScript writes them, which Postgres may write longer
 * (it writes 1e21 as 1000000000000000000000, 1.50 as 1.50, 1e-7 as
 * 0.0000001). The move itself measures in Postgres (inline-tests.ts).
 */
export function jsonTextBytes(value: unknown): number {
  return Buffer.byteLength(JSON.stringify(value) ?? "") + spaces(value);
}

function spaces(value: unknown): number {
  if (Array.isArray(value)) {
    let n = Math.max(0, value.length - 1);
    for (const v of value) n += spaces(v);
    return n;
  }
  if (typeof value === "object" && value !== null) {
    const values = Object.values(value);
    let n = Math.max(0, 2 * values.length - 1);
    for (const v of values) n += spaces(v);
    return n;
  }
  return 0;
}
