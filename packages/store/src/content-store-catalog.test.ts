import { PGlite } from "@electric-sql/pglite";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { orgId } from "@parikshaa/core";
import { ContentChanged, ContentStore, InvalidCursor, type ContentDraft, type UploadDraft, type UploadItemDraft } from "./content-store.js";
import { migrate } from "./migrate.js";
import { pgliteExecutor, type SqlExecutor } from "./sql.js";

/** The console's content manager (TP1 L6: P17, P26, P29a-lite): the list, the counts, an item's page, the editor's save. As `parikshaa_app`. */

const A = orgId("org-a");
const B = orgId("org-b");
const ME = { id: "staff-1", name: "Asha" };
const HASH = (n: number) => n.toString(16).padStart(64, "0");
const CAPS = { waiting: 3000, uploadsPerHour: 60, since: new Date(0) };

const entry = (slug: string, over: Partial<UploadItemDraft> = {}): UploadItemDraft => ({
  namespace: "problem",
  slug,
  type: "mcq",
  version: 1,
  hash: HASH(1),
  title: `Title of ${slug}`,
  item: { schema: "parikshaa.content/mcq@1", slug },
  status: "pending",
  problems: [],
  warnings: [],
  ...over,
});
const upload = (items: readonly UploadItemDraft[], over: Partial<UploadDraft> = {}): UploadDraft => ({
  bundleId: "apt-batch-01",
  bundleVersion: 1,
  title: "Aptitude, batch 1",
  fileName: "bundle.json",
  bytes: 1234,
  manifest: { bundle_id: "apt-batch-01" },
  problems: [],
  createdBy: ME,
  items,
  ...over,
});

let db: PGlite;
let sql: SqlExecutor;
let store: ContentStore;
let clock: number;
const at = () => new Date((clock += 1000));

beforeEach(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  await migrate(sql);
  await sql.query(`INSERT INTO organisations (id, name) VALUES ('org-a', 'A'), ('org-b', 'B')`);
  await db.exec(`SET ROLE parikshaa_app`);
  store = new ContentStore(sql);
  clock = Date.parse("2026-12-16T10:00:00Z");
});

afterEach(async () => {
  await db.close();
});

/** Upload one item and keep it as its runner would: a draft. */
async function keep(slug: string, over: Partial<UploadItemDraft & { item: unknown }> = {}, org = A): Promise<string> {
  const id = await store.createUpload(org, upload([entry(slug, over)]), at());
  const claim = await store.claimNext(org, 300_000, at());
  if (claim === null) throw new Error("nothing to claim");
  const draft: ContentDraft = {
    namespace: claim.namespace,
    slug: claim.slug,
    type: claim.type as ContentDraft["type"],
    title: over.title ?? `Title of ${slug}`,
    version: claim.version,
    hash: claim.hash,
    item: claim.item,
    built: {},
    uploadId: claim.uploadId,
    warnings: [],
  };
  await store.finishItem(org, claim, { problems: [], warnings: ["a note"], draft }, at());
  return id;
}

async function publish(slug: string) {
  await sql.transaction(
    (tx) => tx.query(`UPDATE content_items SET state = 'published', published_version = version, published_hash = hash, updated_at = $2 WHERE slug = $1`, [slug, at()]),
    { "parikshaa.org_id": A, "parikshaa.actor": "staff", "parikshaa.attempt_id": "", "parikshaa.learner_id": "" },
  );
}

describe("catalog", () => {
  it("pages every item newest change first, by keyset, without reading the item", async () => {
    for (const slug of ["alpha", "bravo", "charlie", "delta", "echo"]) await keep(slug);
    const first = await store.catalog(A, { limit: 2 });
    expect(first.items.map((i) => i.slug)).toEqual(["echo", "delta"]);
    expect(first.items[0]).toEqual({
      namespace: "problem",
      slug: "echo",
      type: "mcq",
      title: "Title of echo",
      state: "draft",
      languages: ["en"],
      version: 1,
      hash: HASH(1),
      publishedVersion: null,
      updatedAt: expect.any(String),
    });
    expect(first.next).not.toBeNull();
    const second = await store.catalog(A, { limit: 2, after: first.next });
    expect(second.items.map((i) => i.slug)).toEqual(["charlie", "bravo"]);
    const third = await store.catalog(A, { limit: 2, after: second.next });
    expect(third.items.map((i) => i.slug)).toEqual(["alpha"]);
    expect(third.next).toBeNull();
  });

  it("breaks ties in time by namespace and slug, so a page never repeats or skips one", async () => {
    for (const slug of ["b", "a", "c"].map((s) => `same-${s}`)) await keep(slug);
    await sql.transaction((tx) => tx.query(`UPDATE content_items SET updated_at = '2026-12-16T12:00:00.123456Z'`), { "parikshaa.org_id": A, "parikshaa.actor": "staff", "parikshaa.attempt_id": "", "parikshaa.learner_id": "" });
    const seen: string[] = [];
    let after: string | null = null;
    do {
      const page = await store.catalog(A, { limit: 1, after });
      seen.push(...page.items.map((i) => i.slug));
      after = page.next;
    } while (after !== null);
    expect(seen).toEqual(["same-a", "same-b", "same-c"]);
  });

  it("filters by type, state, a missing language and a few letters of the title or slug", async () => {
    await keep("two-sum", { type: "dsa-problem", title: "Two sum" });
    await keep("joins", { type: "sql-problem", title: "Joins" });
    await keep("pointers", { namespace: "lesson", type: "lesson", title: "Pointers, 100% clear", item: { schema: "parikshaa.content/lesson@1", slug: "pointers", translations: { "hi-Latn": { title: "Pointers" } } } });
    await keep("live-one");
    await publish("live-one");
    await keep("changed-one");
    await publish("changed-one");
    await keep("changed-one", { version: 2, hash: HASH(2) });

    const slugs = async (filter: Parameters<ContentStore["catalog"]>[1]) => (await store.catalog(A, filter)).items.map((i) => i.slug).sort();
    expect(await slugs({ limit: 50, types: ["dsa-problem", "sql-problem"] })).toEqual(["joins", "two-sum"]);
    expect(await slugs({ limit: 50, state: "published" })).toEqual(["live-one"]);
    expect(await slugs({ limit: 50, state: "changed" })).toEqual(["changed-one"]);
    expect(await slugs({ limit: 50, state: "draft" })).toEqual(["joins", "pointers", "two-sum"]);
    expect(await slugs({ limit: 50, lacking: "hi-Latn" })).toEqual(["changed-one", "joins", "live-one", "two-sum"]);
    expect(await slugs({ limit: 50, q: "SUM" })).toEqual(["two-sum"]);
    expect(await slugs({ limit: 50, q: "100%" })).toEqual(["pointers"]);
    expect(await slugs({ limit: 50, q: "%" })).toEqual(["pointers"]);
    expect(await slugs({ limit: 50, q: "_" })).toEqual([]);
    const changed = (await store.catalog(A, { limit: 50, state: "changed" })).items[0]!;
    expect(changed).toMatchObject({ version: 2, publishedVersion: 1, state: "changed" });
  });

  it("refuses a cursor it did not make", async () => {
    await expect(store.catalog(A, { limit: 5, after: "not-a-cursor" })).rejects.toBeInstanceOf(InvalidCursor);
    await expect(store.catalog(A, { limit: 5, after: Buffer.from(JSON.stringify(["x", "problem", "a"])).toString("base64url") })).rejects.toBeInstanceOf(InvalidCursor);
  });

  it("keeps each organisation's items to itself", async () => {
    await keep("ours");
    await keep("theirs", {}, B);
    expect((await store.catalog(A, { limit: 10 })).items.map((i) => i.slug)).toEqual(["ours"]);
    expect((await store.summary(B, "hi-Latn")).counts).toEqual([{ type: "mcq", state: "draft", n: 1 }]);
    expect(await store.detail(A, "problem", "theirs")).toBeNull();
  });
});

describe("summary", () => {
  it("counts items by type and state, and those without Hinglish", async () => {
    await keep("a1");
    await keep("a2");
    await publish("a2");
    await keep("l1", { namespace: "lesson", type: "lesson", item: { slug: "l1", translations: { "hi-Latn": { title: "L" } } } });
    expect(await store.summary(A, "hi-Latn")).toEqual({
      counts: [
        { type: "lesson", state: "draft", n: 1 },
        { type: "mcq", state: "draft", n: 1 },
        { type: "mcq", state: "published", n: 1 },
      ],
      lacking: 2,
    });
  });
});

describe("detail", () => {
  it("gives the item, its languages and its slug's latest report", async () => {
    const id = await keep("q1", { item: { slug: "q1", translations: { "hi-Latn": { stem: "Kya" } } } });
    const d = await store.detail(A, "problem", "q1");
    expect(d).toMatchObject({ slug: "q1", version: 1, languages: ["en", "hi-Latn"], uploadId: id, item: { slug: "q1" }, manifest: { bundle_id: "apt-batch-01" } });
    expect(d?.report).toEqual({ uploadId: id, version: 1, hash: HASH(1), status: "passed", problems: [], warnings: ["a note"], checkedAt: expect.any(String) });

    // A later save that failed its checks: the item stays as it was, and its page shows what failed.
    const failed = await store.createUpload(A, upload([entry("q1", { version: 2, hash: HASH(2), status: "failed", item: null, problems: [{ gate: "schema", message: "stem: missing" }] })]), at());
    const after = await store.detail(A, "problem", "q1");
    expect(after).toMatchObject({ version: 1, uploadId: id });
    expect(after?.report).toMatchObject({ uploadId: failed, version: 2, status: "failed", problems: [{ gate: "schema", message: "stem: missing" }] });
  });

  it("is null for a slug nothing is kept under", async () => {
    expect(await store.detail(A, "lesson", "nothing")).toBeNull();
  });
});

describe("createUpload with expect (the editor's save)", () => {
  it("records the save when the item is as it was read", async () => {
    await keep("q1");
    const id = await store.createUpload(A, upload([entry("q1", { version: 2, hash: HASH(2) })], { expect: { namespace: "problem", slug: "q1", current: { version: 1, hash: HASH(1) } } }), at(), CAPS);
    expect((await store.upload(A, id))?.items[0]).toMatchObject({ slug: "q1", status: "pending", version: 2 });
  });

  it("refuses, keeping nothing, when someone saved since", async () => {
    await keep("q1");
    const before = (await store.uploads(A)).length;
    const save = store.createUpload(A, upload([entry("q1", { version: 2, hash: HASH(3) })], { expect: { namespace: "problem", slug: "q1", current: { version: 1, hash: HASH(9) } } }), at(), CAPS);
    await expect(save).rejects.toMatchObject({ reason: "changed" });
    await expect(save).rejects.toBeInstanceOf(ContentChanged);
    expect((await store.uploads(A)).length).toBe(before);
  });

  it("refuses a new item whose slug is kept already, and a missing one expected to be there", async () => {
    await keep("q1");
    await expect(store.createUpload(A, upload([entry("q1")], { expect: { namespace: "problem", slug: "q1", current: null } }), at(), CAPS)).rejects.toMatchObject({ reason: "taken" });
    await expect(store.createUpload(A, upload([entry("q2")], { expect: { namespace: "problem", slug: "q2", current: { version: 1, hash: HASH(1) } } }), at(), CAPS)).rejects.toMatchObject({ reason: "changed" });
    const id = await store.createUpload(A, upload([entry("q2")], { expect: { namespace: "problem", slug: "q2", current: null } }), at(), CAPS);
    expect(id).toBeTruthy();
  });

  it("refuses while another save of the slug still waits for its checks", async () => {
    await store.createUpload(A, upload([entry("q1")]), at());
    await expect(store.createUpload(A, upload([entry("q1", { hash: HASH(2) })], { expect: { namespace: "problem", slug: "q1", current: null } }), at(), CAPS)).rejects.toMatchObject({ reason: "checking" });
  });
});
