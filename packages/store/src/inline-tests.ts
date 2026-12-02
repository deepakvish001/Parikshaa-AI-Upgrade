import type { TransactionSettings } from "./sql.js";

/**
 * Finding the rows that still hold a large test set inline, cheaply
 * (`ContentStore.inlineTests`, `PracticeStore.inlineTestProblems`, for
 * content-tests-move.ts).
 *
 * Staging, 2 Dec 2026 (Content import (VM), main 55949277): the import's
 * first page of the move died at the statement timeout. Its WHERE measured
 * each row's tests with jsonb operators (`jsonb_typeof(built->'tests')`,
 * `octet_length((built->'tests')::text)`), and every jsonb operator detoasts
 * the value: each page read and re-serialised every row's built, ~950 rows
 * holding ~1.4 GB (practice_problems ~650 MB of questions).
 *
 * Now the WHERE holds no jsonb operator. It keeps a row by what its value
 * takes on disk, `pg_column_size(...)`, which reads the TOAST pointer (or the
 * inline header) and nothing else, above `storedFloor(minBytes)`; the rows of
 * the page are then loaded, and their tests measured here, in JS
 * (`jsonTextBytes`). A row that passes the floor and is not over `minBytes`
 * is skipped, never listed, and the page's cursor moves past it all the same.
 */

/**
 * The floor on a value's stored size below which its tests' JSON cannot be
 * over `textBytes`: `textBytes / 2048`, 32 bytes for 64 KiB.
 *
 * No row over `textBytes` falls under it, whatever Postgres did to it:
 *
 * - JSON text against jsonb's binary: a string's byte is at most 6 bytes of
 *   text (`\u001f`), and stored once; a key or a value costs at least a 4-byte
 *   entry in binary against at most 2 bytes of separator and 2 of quotes in
 *   text; a number's text, as JavaScript writes it, is at most 26 bytes
 *   against at least 7. The tests' text is at most 6 times their binary, and
 *   the tests are inside the value: binary >= text / 6.
 * - Compression: pglz writes at most 273 bytes of input per 3-byte tag, and a
 *   control byte per 8 tags, so at most 87.4 to 1. LZ4 (if a session wrote
 *   with `default_toast_compression = lz4`) at most 255 to 1. Uncompressed,
 *   inline or out of line, the value takes its binary size.
 *
 * So a value whose tests are over `textBytes` of JSON takes more than
 * `textBytes / (6 x 255)` = `textBytes / 1530` bytes on disk (pglz:
 * `/ 524`), and `/ 2048` keeps a margin below both. It is a floor, not a
 * filter that saves reading much: nearly every built with tests is over it.
 * What it saves is the WHERE's cost, which is now the heap's tuples alone.
 */
export const storedFloor = (textBytes: number): number => Math.floor(textBytes / 2048);

/**
 * The bytes of `value` as JSON the way Postgres writes jsonb (`value::text`):
 * JSON.stringify's, and the space Postgres puts after each `,` and `:`
 * between items. Exact for strings, booleans, null and integers; another
 * number as JavaScript writes it (what came back through JSON.parse).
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

/**
 * The statement timeout of the move's transactions, and theirs alone
 * (`SET LOCAL`): 60 s.
 *
 * Staging's role has a statement timeout of its own (Supabase, through the
 * pooler), which this code neither sets nor knows; the move should not hang
 * on it, nor on none. Its slowest statement now reads one page: up to four
 * builts of up to ~10 MB on disk each (~40 MB of JSON), sent to the VM; on
 * the staging-like local table a page of four 10 MB rows takes well under a
 * second, and staging's disk and network are slower, a few seconds. 60 s is
 * ten times that and more. A statement that needs longer is a scan like the
 * one this replaced coming back (that page took the whole table's built):
 * it should fail within a minute, with its name in the error, rather than
 * hold a pooler connection for as long as the role allows.
 */
export const MOVE_STATEMENT_TIMEOUT = "60s";

/** The setting, for a transaction's settings (`set_config(..., true)` is `SET LOCAL`). */
export const moveTimeout: TransactionSettings = { statement_timeout: MOVE_STATEMENT_TIMEOUT };
