import { createHash } from "node:crypto";
import { PGlite } from "@electric-sql/pglite";
import { orgId } from "@parikshaa/core";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { MemoryBlobs } from "./blobs.js";
import { ContentMediaStore, mediaBytesMatch, MediaInUse, mediaObjectKey, type NewContentMedia } from "./media-store.js";
import { migrate } from "./migrate.js";
import { pgliteExecutor, type SqlExecutor } from "./sql.js";

/**
 * The picture library (migration 0082, plan P11; F3-media.md §3.4, F3-A1, A2, A4, A7, A12): kept once by hash, in the
 * bucket or the row; uses written in the publish's transaction; release bookkeeping, sweep and trash; takedown. As
 * `parikshaa_app`, as the API runs it.
 */

const A = orgId("org-a");
const B = orgId("org-b");
const ME = { id: "staff-1", name: "Asha" };
const sha = (b: Uint8Array) => createHash("sha256").update(b).digest("hex");
const bytes = (n: number, size = 32) => new Uint8Array(size).fill(n);
const SRC = (n: number) => sha(bytes(200 + n));

const picture = (n: number, over: Partial<NewContentMedia> = {}): NewContentMedia => ({
  sourceSha256: SRC(n),
  pipeline: 1,
  large: { width: 1600, height: 900, bytes: bytes(n) },
  small: { width: 800, height: 450, bytes: bytes(n, 16) },
  name: `figure-${n}.png`,
  by: ME,
  ...over,
});

let db: PGlite;
let sql: SqlExecutor;
let store: ContentMediaStore;
let ids: number;
let clock: number;
const at = () => new Date((clock += 1000));
const DAY = 86_400_000;

beforeEach(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  await migrate(sql);
  await sql.exec(`
    INSERT INTO organisations (id, name) VALUES ('org-a', 'A'), ('org-b', 'B');
    INSERT INTO practice_problems (org_id, id, slug, title, question, difficulty, published) VALUES
      ('org-a', 'p-1', 'grid-walk', 'Grid walk', '{"kind": "code"}', 'easy', true),
      ('org-a', 'p-2', 'prefix-sums', 'Prefix sums', '{"kind": "code"}', 'easy', true);
    INSERT INTO prep_lessons (org_id, id, slug, title, body) VALUES ('org-a', 'l-1', 'call-stack', 'The call stack', '');
    INSERT INTO content_uploads (org_id, id, bundle_id, bundle_version, title, file_name, bytes, created_by_id, created_by_name)
      VALUES ('org-a', 'u-1', 's1', 1, 'S1', 's1.zip', 10, 'staff-1', 'Asha');
    INSERT INTO content_items (org_id, namespace, slug, type, title, version, hash, item, upload_id)
      VALUES ('org-a', 'problem', 'grid-walk', 'dsa-problem', 'Grid walk', 1, '${"9".repeat(64)}', '{}', 'u-1');
  `);
  await sql.exec(`SET ROLE parikshaa_app`);
  ids = 0;
  clock = Date.parse("2026-12-01T00:00:00Z");
  store = new ContentMediaStore(sql, { newId: () => `use-${++ids}` });
});

afterEach(async () => {
  await db.close();
});

describe("ContentMediaStore", () => {
  it("keeps a picture once, by the hash of its bytes, in the bucket under the organisation and the hash, the row after the objects", async () => {
    const blobs = new MemoryBlobs();
    const first = await store.add(A, picture(1), blobs);
    expect(first.created).toBe(true);
    expect(first.record).toMatchObject({ sha256: sha(bytes(1)), sourceSha256: SRC(1), width: 1600, height: 900, bytes: 32, stored: "bucket", small: { sha256: sha(bytes(1, 16)), width: 800 } });
    expect([...blobs.objects.keys()].sort()).toEqual([mediaObjectKey(A, sha(bytes(1))), mediaObjectKey(A, sha(bytes(1)), true)].sort());
    expect(first.record.releasedAt).not.toBeNull(); // nothing uses it yet

    // The same bytes again, or the same source and pipeline: nothing new.
    expect((await store.add(A, picture(1), blobs)).created).toBe(false);
    expect((await store.add(A, picture(1, { large: { width: 10, height: 10, bytes: bytes(7) } }), blobs)).record.sha256).toBe(sha(bytes(1)));
    expect(blobs.objects.size).toBe(2);
    expect(await store.bySource(A, SRC(1), 1)).toMatchObject({ sha256: sha(bytes(1)) });
    expect(await store.bySource(A, SRC(1), 2)).toBeNull();
    // Another organisation's library is its own.
    expect(await store.get(B, sha(bytes(1)))).toBeNull();
  });

  it("keeps the bytes in the row without a bucket, and refuses a picture over 600 KB", async () => {
    const { record } = await store.add(A, picture(2, { small: null, large: { width: 600, height: 400, bytes: bytes(2) } }), null);
    expect(record).toMatchObject({ stored: "inline", small: null });
    await expect(store.add(A, picture(3, { large: { width: 1600, height: 900, bytes: new Uint8Array(614_401) } }), null)).rejects.toThrow(/at most 614400 bytes/);
  });

  it("writes uses in the caller's transaction, keeps ids and hidden state, and does the release bookkeeping", async () => {
    const one = (await store.add(A, picture(1), null)).record.sha256;
    const two = (await store.add(A, picture(2), null)).record.sha256;
    const alt = { en: "A five by five grid with a path drawn on it.", "hi-Latn": "Paanch guna paanch ka grid, us par ek raasta." };
    const first = await store.replaceUses(sql, A, { kind: "problem", id: "p-1" }, { slug: "grid-walk", version: 1 }, [
      { key: "grid", sha256: one, lockedWith: "statement", tier: "public", alt },
      { key: "path", sha256: two, lockedWith: "editorial", tier: "public", alt, caption: { en: "The path." } },
    ], at());
    expect(first).toEqual({ written: ["grid", "path"], removed: [], unchanged: [] });
    expect((await store.get(A, one))!.releasedAt).toBeNull();

    const [grid] = await store.usesFor(A, { kind: "problem", id: "p-1" });
    await store.setHidden(A, grid!.id, true, ME, "Looks wrong on phones", at());
    // The same set again writes nothing; dropping "path" releases picture two.
    const again = await store.replaceUses(sql, A, { kind: "problem", id: "p-1" }, { slug: "grid-walk", version: 1 }, [{ key: "grid", sha256: one, lockedWith: "statement", tier: "public", alt }], at());
    expect(again).toEqual({ written: [], removed: ["path"], unchanged: ["grid"] });
    const uses = await store.usesFor(A, { kind: "problem", id: "p-1" });
    expect(uses).toHaveLength(1);
    expect(uses[0]).toMatchObject({ id: grid!.id, hidden: { reason: "Looks wrong on phones" } });
    expect((await store.get(A, two))!.releasedAt).not.toBeNull();
    expect((await store.get(A, one))!.releasedAt).toBeNull();

    // A failure in the publish's transaction leaves the previous uses.
    await expect(
      sql.transaction(async (tx) => {
        await store.replaceUses(tx, A, { kind: "problem", id: "p-1" }, { slug: "grid-walk", version: 2 }, [], at());
        throw new Error("publish failed later");
      }),
    ).rejects.toThrow(/publish failed later/);
    expect(await store.usesFor(A, { kind: "problem", id: "p-1" })).toHaveLength(1);
  });

  it("refuses a lesson's use that is not lesson-locked, a key twice, and a picture not in the library or taken down", async () => {
    const one = (await store.add(A, picture(1), null)).record.sha256;
    const alt = { en: "The call stack, three frames high." };
    await expect(store.replaceUses(sql, A, { kind: "lesson", id: "l-1" }, { slug: "call-stack", version: 1 }, [{ key: "frames", sha256: one, lockedWith: "statement", tier: "public", alt }])).rejects.toThrow(
      /opens with the lesson/,
    );
    await expect(
      store.replaceUses(sql, A, { kind: "problem", id: "p-1" }, { slug: "grid-walk", version: 1 }, [
        { key: "a", sha256: one, lockedWith: "statement", tier: "public", alt },
        { key: "a", sha256: one, lockedWith: "statement", tier: "public", alt },
      ]),
    ).rejects.toThrow(/twice/);
    await expect(store.replaceUses(sql, A, { kind: "problem", id: "p-1" }, { slug: "grid-walk", version: 1 }, [{ key: "a", sha256: "f".repeat(64), lockedWith: "statement", tier: "public", alt }])).rejects.toThrow(
      /not in the library/,
    );
    await store.block(A, one, ME, { reason: "Copied from a book" });
    await expect(store.replaceUses(sql, A, { kind: "problem", id: "p-1" }, { slug: "grid-walk", version: 1 }, [{ key: "a", sha256: one, lockedWith: "statement", tier: "public", alt }])).rejects.toThrow(
      /taken down/,
    );
  });

  it("serves openly only a public statement picture, signed any not taken down, and never bytes that are not what their hash says", async () => {
    const one = (await store.add(A, picture(1), null)).record.sha256;
    const two = (await store.add(A, picture(2), null)).record.sha256;
    const alt = { en: "A five by five grid with a path drawn on it." };
    await store.replaceUses(sql, A, { kind: "problem", id: "p-1" }, { slug: "grid-walk", version: 1 }, [
      { key: "grid", sha256: one, lockedWith: "statement", tier: "public", alt },
      { key: "path", sha256: two, lockedWith: "editorial", tier: "public", alt },
    ]);
    const served = await store.open(one);
    expect(served).toMatchObject({ sha256: one, mime: "image/webp", objectKey: null });
    expect(mediaBytesMatch(one, served!.inline!)).toBe(true);
    expect((await store.open(one, true))!.sha256).toBe(sha(bytes(1, 16)));
    expect(await store.open(two)).toBeNull();
    expect((await store.signed(two))!.sha256).toBe(two);
    expect(await store.open("not-a-hash")).toBeNull();

    // A tampered row (bytes that are not its hash) is never served.
    await sql.exec(`RESET ROLE; UPDATE content_media SET inline_bytes = '\\x${"00".repeat(32)}' WHERE sha256 = '${two}'; SET ROLE parikshaa_app`);
    expect(await store.signed(two)).toBeNull();

    // Taken down: served to no one, every use hidden and staying hidden, the source on the blocklist.
    await store.block(A, one, ME, { approvalId: "appr-1", reason: "Copied from a book" });
    expect(await store.open(one)).toBeNull();
    expect(await store.signed(one)).toBeNull();
    const [grid] = await store.usesFor(A, { kind: "problem", id: "p-1" });
    expect(grid!.hidden).toMatchObject({ reason: "Copied from a book" });
    expect(await store.setHidden(A, grid!.id, false, ME)).toBeNull();
    expect(await store.blockedSource(A, SRC(1))).toMatchObject({ reason: "Copied from a book" });
    expect(await store.blockedSource(B, SRC(1))).toBeNull();
  });

  it("names a draft's pictures, refuses removing a picture in use, and lists the library newest first with counts", async () => {
    const one = (await store.add(A, picture(1), null)).record.sha256;
    const two = (await store.add(A, picture(2), null)).record.sha256;
    expect(await store.setItemMedia(sql, A, "problem", "grid-walk", [one, one])).toBe(true);
    expect(await store.setItemMedia(sql, A, "problem", "missing", [one])).toBe(false);
    expect((await store.get(A, one))!.releasedAt).toBeNull();
    await expect(store.remove(A, one)).rejects.toBeInstanceOf(MediaInUse);
    expect((await store.detail(A, one))!.items).toEqual([{ namespace: "problem", slug: "grid-walk", version: 1, state: "draft" }]);

    const page = await store.library(A, { limit: 1 });
    expect(page.entries.map((e) => [e.sha256, e.items])).toEqual([[two, 0]]);
    const rest = await store.library(A, { limit: 1, after: page.next! });
    expect(rest.entries.map((e) => [e.sha256, e.items])).toEqual([[one, 1]]);
    expect(rest.next).toBeNull();
    expect((await store.library(A, { query: "FIGURE-2" })).entries.map((e) => e.sha256)).toEqual([two]);

    // Pages keep the microsecond Postgres keeps: three pictures made in the same millisecond all come back, once each. Far
    // ahead, so they stay newer than the two just added whatever the day is.
    const three = (await store.add(A, picture(3), null)).record.sha256;
    const four = (await store.add(A, picture(4), null)).record.sha256;
    const five = (await store.add(A, picture(5), null)).record.sha256;
    await sql.exec(`RESET ROLE`);
    for (const [s, t] of [[three, "10:00:00.123100"], [four, "10:00:00.123200"], [five, "10:00:00.123300"]]) {
      await sql.query(`UPDATE content_media SET created_at = $2 WHERE org_id = 'org-a' AND sha256 = $1`, [s, `2100-01-01 ${t}+00`]);
    }
    await sql.exec(`SET ROLE parikshaa_app`);
    const seen: string[] = [];
    let after: string | undefined;
    for (let pages = 0; pages < 10; pages++) {
      const p = await store.library(A, { limit: 1, ...(after === undefined ? {} : { after }) });
      seen.push(...p.entries.map((e) => e.sha256));
      if (p.next === null) break;
      after = p.next;
    }
    expect(seen).toEqual([five, four, three, two, one]);
    const firstTwo = await store.library(A, { limit: 2 });
    expect(firstTwo.next).toMatch(/^2100-01-01T10:00:00\.123200Z\|[0-9a-f]{64}$/);
    const nextTwo = await store.library(A, { limit: 2, after: firstTwo.next! });
    expect([...firstTwo.entries, ...nextTwo.entries].map((e) => e.sha256)).toEqual([five, four, three, two]);
    // A cursor that is not one starts from the top.
    expect((await store.library(A, { limit: 1, after: "2027-01-01|x" })).entries.map((e) => e.sha256)).toEqual([five]);

    await store.rename(A, two, { name: "Grid, five by five", defaultAlt: { en: "A five by five grid." } });
    expect(await store.retire(A, two, true, ME)).toMatchObject({ name: "Grid, five by five", retired: { by: ME } });
    // Unused: removed now, its objects to the trash.
    expect(await store.remove(A, two)).toBe(true);
    expect(await store.get(A, two)).toBeNull();
  });

  it("sweeps a picture 30 days after its last use went, never one a draft or a published item holds, and empties the trash after a recheck", async () => {
    const blobs = new MemoryBlobs();
    const t0 = new Date("2026-12-01T00:00:00Z");
    const one = (await store.add(A, picture(1), blobs)).record.sha256;
    const two = (await store.add(A, picture(2), blobs)).record.sha256;
    await store.setItemMedia(sql, A, "problem", "grid-walk", [two], t0);
    expect(await store.sweep(A, new Date(t0.getTime() + 10 * DAY))).toEqual([]);
    expect(await store.sweep(A, new Date(Date.now() + 31 * DAY))).toEqual([one]);
    expect(await store.get(A, two)).not.toBeNull();
    expect(blobs.objects.size).toBe(4);

    // The same picture comes back before the trash is emptied: its objects stay.
    await store.add(A, picture(1), blobs);
    expect(await store.emptyTrash(A, blobs)).toEqual([]);
    expect(blobs.objects.size).toBe(4);
    await store.remove(A, one);
    expect([...(await store.emptyTrash(A, blobs))].sort()).toEqual([mediaObjectKey(A, one), mediaObjectKey(A, one, true)].sort());
    expect([...blobs.objects.keys()].sort()).toEqual([mediaObjectKey(A, two), mediaObjectKey(A, two, true)].sort());
  });

  it("moves pictures kept in their rows to the bucket", async () => {
    const one = (await store.add(A, picture(1), null)).record.sha256;
    const blobs = new MemoryBlobs();
    expect(await store.moveToBlobs(A, blobs)).toEqual([one]);
    expect(await store.get(A, one)).toMatchObject({ stored: "bucket" });
    expect(mediaBytesMatch(one, (await blobs.get(mediaObjectKey(A, one)))!)).toBe(true);
    expect(await store.signed(one)).toMatchObject({ objectKey: mediaObjectKey(A, one), inline: null });
    expect(await store.moveToBlobs(A, blobs)).toEqual([]);
  });
});
