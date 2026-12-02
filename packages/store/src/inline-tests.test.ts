import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { MOVE_STATEMENT_TIMEOUT, storedFloor } from "./inline-tests.js";
import { pgliteExecutor, type SqlExecutor } from "./sql.js";
import { jsonTextBytes } from "./testing/json-text.js";

/** Measuring tests in JS as Postgres writes them, and the floor the move's WHERE keeps rows by (inline-tests.ts). */

let db: PGlite;
let sql: SqlExecutor;

beforeAll(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
});

afterAll(async () => {
  await db.close();
});

/** What Postgres writes for this value as jsonb, read back through the driver as the store reads a row. */
async function roundTrip(value: unknown): Promise<{ readonly text: number; readonly back: unknown }> {
  const [row] = await sql.query<{ text: number; back: unknown }>(`SELECT octet_length($1::jsonb::text) AS text, $1::jsonb AS back`, [JSON.stringify(value)]);
  return row!;
}

describe("a test set's JSON, measured in JS", () => {
  it("is the size Postgres writes it at (`::text`), separators, escapes and UTF-8 included", async () => {
    const values: unknown[] = [
      [],
      {},
      [[], {}, [{}]],
      null,
      true,
      "",
      "plain",
      'quote " and backslash \\',
      "line\nfeed\ttab\rreturn\bback\fform",
      "control \u0001\u001f",
      "हिंदी और emoji 🙂",
      [1, -2, 0, 1000000, 3.5],
      { b: 1, a: [true, false, null], "a key with spaces": { nested: ["x", { deep: "y" }] } },
      [{ id: "t-0", group: "g", hidden: false, input: "1 2 3\n", expected: "6\n", weight: 1, explanation: "adds them" }],
    ];
    for (const value of values) {
      const { text, back } = await roundTrip(value);
      expect([value, jsonTextBytes(back)]).toEqual([value, text]);
    }
  });

  it("is short of Postgres's for a number Postgres writes in full, and never over it", async () => {
    // Postgres writes 1e21 as 22 digits, keeps 1.50's zero and writes 1e-7 as 0.0000001; JavaScript writes 1e+21, 1.5, 1e-7.
    const [row] = await sql.query<{ text: number; back: unknown }>(`SELECT octet_length(v::text) AS text, v AS back FROM (SELECT '[1e21, 1.50, 1e-7, 123456789012345678901234]'::jsonb AS v) x`);
    expect(row!.text).toBe(67);
    expect(jsonTextBytes(row!.back)).toBe(42);
  });

  it("keeps the floor under any set over 64 KiB, even one pglz packs as tight as it can", async () => {
    expect(storedFloor(64 * 1024)).toBe(32);
    expect(MOVE_STATEMENT_TIMEOUT).toBe("60s");
    // Six bytes of JSON per byte stored (\u0001), and nothing but repeats: about the most JSON a byte on disk can be.
    await sql.exec(`CREATE TABLE packed (v jsonb)`);
    const tests = [{ id: "t-0", hidden: true, input: "\u0001".repeat(11_000), expected: "1\n" }];
    await sql.query(`INSERT INTO packed VALUES ($1)`, [JSON.stringify({ tests })]);
    const [row] = await sql.query<{ stored: number; text: number }>(`SELECT pg_column_size(v) AS stored, octet_length((v->'tests')::text) AS text FROM packed`);
    expect(row!.text).toBeGreaterThan(64 * 1024);
    expect(row!.text).toBe(jsonTextBytes(tests));
    // pglz's bound is 87 to 1 on the binary, and the binary is a sixth of this text: ~125 bytes at the least, 32 the floor. It does about half as well.
    expect(row!.stored * 200).toBeLessThan(row!.text);
    expect(row!.stored).toBeGreaterThan(storedFloor(64 * 1024));
  });
});
