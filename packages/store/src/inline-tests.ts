import type { TransactionSettings } from "./sql.js";

/**
 * Finding the rows that still hold a large test set inline, cheaply
 * (`ContentStore.inlineTests`, `ContentStore.inlineHandsOn`,
 * `PracticeStore.inlineTestProblems`, `ContentStore.testlessPublished`, for
 * content-tests-move.ts).
 *
 * Staging, 2 Dec 2026 (Content import (VM), main 55949277): the import's
 * first page of the move died at the statement timeout. Its WHERE measured
 * each row's tests with jsonb operators (`jsonb_typeof(built->'tests')`,
 * `octet_length((built->'tests')::text)`), and every jsonb operator detoasts
 * the value: each page read and re-serialised every row's built, ~950 rows
 * holding ~1.4 GB (practice_problems ~650 MB of questions).
 *
 * Now no WHERE of the move holds a jsonb operator. Each statement chooses its
 * page first, by key and by what a value takes on disk,
 * `pg_column_size(...)`, which reads the TOAST pointer (or the inline header)
 * and nothing else, above `storedFloor(minBytes)`; jsonb operators then run
 * on that page's rows alone, in Postgres, and only the values the move
 * rewrites leave it. A row that passes the floor and is not over `minBytes`
 * is skipped, never listed, and the page's cursor moves past it all the same.
 */

/**
 * The floor on a value's stored size below which its tests' JSON cannot be
 * over `textBytes`: `textBytes / 2048`, 32 bytes for 64 KiB.
 *
 * No row the move would move falls under it, whatever Postgres did to it.
 * The move moves a set when its canonical JSON (`TestSets.keep`,
 * packages/api/src/test-sets.ts) is over `textBytes`, and that JSON is no
 * longer than the tests' own as JavaScript writes it (the same fields, a
 * built's `group` given up for a shorter `weight: 1`):
 *
 * - JSON text, as JavaScript writes it, against jsonb's binary: a string's
 *   byte is at most 6 bytes of text (`\u001f`), and stored once; a key or a
 *   value costs at least a 4-byte entry in binary against at most 2 bytes of
 *   separator and 2 of quotes in text; a number's text is at most 26 bytes
 *   against at least 7. The tests' text is at most 6 times their binary, and
 *   the tests are inside the value: binary >= text / 6.
 * - Compression: pglz writes at most 273 bytes of input per 3-byte tag, and a
 *   control byte per 8 tags, so at most 87.4 to 1. LZ4 (if a session wrote
 *   with `default_toast_compression = lz4`) at most 255 to 1. Uncompressed,
 *   inline or out of line, the value takes its binary size.
 *
 * So a value whose tests are over `textBytes` of that JSON takes more than
 * `textBytes / (6 x 255)` = `textBytes / 1530` bytes on disk (pglz:
 * `/ 524`), and `/ 2048` keeps a margin below both. The listing measures the
 * text as Postgres writes it (`::text`), which is never shorter: it puts a
 * space after each `,` and `:`, and writes a number in full (1e21 as 22
 * digits). It is a floor, not a filter that saves reading much: nearly every
 * built with tests is over it. What it saves is the WHERE's cost, which is
 * now the heap's tuples alone.
 */
export const storedFloor = (textBytes: number): number => Math.floor(textBytes / 2048);

/**
 * The statement timeout of the move's transactions, and theirs alone
 * (`SET LOCAL`): 60 s.
 *
 * Staging's role has a statement timeout of its own (Supabase, through the
 * pooler), which this code does not set: about 2 min (run 46904131850: the
 * container started at 14:35:17, error 57014 came at 14:37:18). Every
 * statement of the move now reads one page, `pageSize` rows (4) and the
 * values of theirs it measures; on the staging-like local table the slowest
 * page (four builts of 1-8 MB, measured in Postgres and sent) takes about
 * 0.25 s, and staging is slower, a few seconds at most. 60 s is ten times
 * that and more, and half the role's limit: a statement that needs longer is
 * a scan like the ones this replaced coming back, and it fails within a
 * minute, with its name in the error, rather than at the role's limit or,
 * where a role has none, not at all.
 */
export const MOVE_STATEMENT_TIMEOUT = "60s";

/** The setting, for a transaction's settings (`set_config(..., true)` is `SET LOCAL`). */
export const moveTimeout: TransactionSettings = { statement_timeout: MOVE_STATEMENT_TIMEOUT };
