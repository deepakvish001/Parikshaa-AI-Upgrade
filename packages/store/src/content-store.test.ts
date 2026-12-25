import { PGlite } from "@electric-sql/pglite";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { orgId } from "@parikshaa/core";
import { ContentStore, contentSeo, IntakeFull, liveTextRefusal, seoOf, versionDecision, type ContentDraft, type IntakeCaps, type TestlessProblem, type UploadDraft, type UploadItemDraft } from "./content-store.js";
import { storedFloor } from "./inline-tests.js";
import { migrate } from "./migrate.js";
import { PracticeStore } from "./practice-store.js";
import { PrepStore } from "./prep-store.js";
import { pgliteExecutor, type SqlExecutor, type TransactionSettings } from "./sql.js";
import { jsonTextBytes } from "./testing/json-text.js";

/** Bulk content uploads (migration 0075): the queue, the version rule, drafts and publishing, and who may read them. As `parikshaa_app`. */

const A = orgId("org-a");
const B = orgId("org-b");
const ME = { id: "staff-1", name: "Asha" };
const HASH = (n: number) => n.toString(16).padStart(64, "0");

const item = (slug: string, over: Partial<UploadItemDraft> = {}): UploadItemDraft => ({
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
  manifest: { bundle_id: "apt-batch-01", tracks: [] },
  problems: [],
  createdBy: ME,
  items,
  ...over,
});
const draft = (slug: string, uploadId: string, over: Partial<ContentDraft> = {}): ContentDraft => ({
  namespace: "problem",
  slug,
  type: "mcq",
  title: `Title of ${slug}`,
  version: 1,
  hash: HASH(1),
  item: { slug },
  built: {},
  uploadId,
  warnings: [],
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
  clock = Date.parse("2026-11-17T10:00:00Z");
});

afterEach(async () => {
  await db.close();
});

/** Claim the next item and report it passed, kept as `over` says. */
async function pass(orgIdOf = A, over: Partial<ContentDraft> = {}) {
  const claim = await store.claimNext(orgIdOf, 300_000, at());
  if (claim === null) throw new Error("nothing to claim");
  return store.finishItem(orgIdOf, claim, { problems: [], warnings: [], draft: draft(claim.slug, claim.uploadId, { version: claim.version, hash: claim.hash, ...over }) }, at());
}

describe("the version rule", () => {
  it("creates, replaces, skips and refuses as the owner decided (17 Nov 2026)", () => {
    expect(versionDecision(null, { version: 1, hash: "a" })).toEqual({ action: "create" });
    // A slug the site never had may come in at any version: a launch item raised on its branch before main's copy was imported.
    expect(versionDecision(null, { version: 2, hash: "a" })).toEqual({ action: "create" });
    expect(versionDecision({ version: 1, hash: "a", publishedVersion: null }, { version: 2, hash: "b" })).toEqual({ action: "replace" });
    expect(versionDecision({ version: 1, hash: "a", publishedVersion: null }, { version: 1, hash: "a" })).toEqual({ action: "skip" });
    // The same version, other content: the draft is replaced while that version was never published...
    expect(versionDecision({ version: 1, hash: "a", publishedVersion: null }, { version: 1, hash: "b" })).toEqual({ action: "replace" });
    expect(versionDecision({ version: 2, hash: "a", publishedVersion: 1 }, { version: 2, hash: "b" })).toEqual({ action: "replace" });
    // ...and refused once it was.
    expect(versionDecision({ version: 1, hash: "a", publishedVersion: 1 }, { version: 1, hash: "b" })).toMatchObject({ action: "refuse", reason: expect.stringContaining("Raise the version to 2") });
    expect(versionDecision({ version: 3, hash: "a", publishedVersion: null }, { version: 2, hash: "b" })).toMatchObject({ action: "refuse", reason: expect.stringContaining("older") });
  });
});

describe("uploads", () => {
  it("records an upload and its items, and counts them by what came of each", async () => {
    const id = await store.createUpload(
      A,
      upload([item("apt-one"), item("apt-two", { status: "failed", problems: [{ gate: "schema", message: "stem: missing" }], item: null }), item("apt-three", { status: "skipped", item: null })]),
      at(),
    );
    const [summary] = await store.uploads(A);
    expect(summary).toMatchObject({ id, bundleId: "apt-batch-01", state: "checking", createdBy: ME, counts: { total: 3, pending: 1, passed: 0, failed: 1, skipped: 1 }, published: 0 });
    const detail = await store.upload(A, id);
    expect(detail?.items.map((i) => [i.slug, i.status, i.problems])).toEqual([
      ["apt-one", "pending", []],
      ["apt-two", "failed", [{ gate: "schema", message: "stem: missing" }]],
      ["apt-three", "skipped", []],
    ]);
    expect(detail?.manifest).toEqual({ bundle_id: "apt-batch-01", tracks: [] });
    expect(await store.upload(A, "nope")).toBeNull();
  });

  it("is done at once when nothing waits for the runner", async () => {
    const id = await store.createUpload(A, upload([item("apt-one", { status: "failed", item: null })]), at());
    expect((await store.upload(A, id))?.state).toBe("done");
    expect((await store.upload(A, id))?.finishedAt).not.toBeNull();
  });

  it("closes an upload whose last two items were reported in the same moment, and only one with nothing left to check", async () => {
    const id = await store.createUpload(A, upload([item("apt-one"), item("apt-two")]), at());
    expect(await store.settleUpload(A, id, at())).toBe(false);
    await store.claimNext(A, 300_000, at());
    expect(await store.settleUpload(A, id, at())).toBe(false);
    expect((await store.upload(A, id))?.state).toBe("checking");
    // What two workers left behind when neither saw the other's item reported (one connection here cannot race itself).
    await sql.query(`RESET ROLE`);
    await sql.query(`UPDATE content_upload_items SET status = 'passed', item = NULL WHERE upload_id = $1`, [id]);
    await sql.query(`SET ROLE parikshaa_app`);
    expect((await store.upload(A, id))?.state).toBe("checking");
    // Another organisation's staff close nothing of it.
    expect(await store.settleUpload(B, id, at())).toBe(false);
    expect(await store.settleUpload(A, id, at())).toBe(true);
    expect(await store.upload(A, id)).toMatchObject({ state: "done", finishedAt: expect.any(String) });
    expect(await store.settleUpload(A, id, at())).toBe(false);
  });

  it("hands each item to one worker at a time, and takes back one whose worker went quiet", async () => {
    await store.createUpload(A, upload([item("apt-one"), item("apt-two")]), at());
    const first = await store.claimNext(A, 300_000, at());
    const second = await store.claimNext(A, 300_000, at());
    expect([first?.slug, second?.slug]).toEqual(["apt-one", "apt-two"]);
    expect(second?.item).toEqual({ schema: "parikshaa.content/mcq@1", slug: "apt-two" });
    expect(await store.claimNext(A, 300_000, at())).toBeNull();
    // Five minutes on, the first worker has said nothing: another takes the item.
    clock += 301_000;
    const again = await store.claimNext(A, 300_000, at());
    expect(again?.slug).toBe("apt-one");
    // The first worker's report comes too late and changes nothing.
    expect(await store.finishItem(A, first!, { problems: [], warnings: [], draft: draft("apt-one", first!.uploadId) }, at())).toBe("lost");
    expect(await store.item(A, "problem", "apt-one")).toBeNull();
  });

  it("keeps an item with the worker that says it is still on it, and the new claim proves it from then on (P16)", async () => {
    await store.createUpload(A, upload([item("apt-one")]), at());
    const claim = (await store.claimNext(A, 300_000, at()))!;
    clock += 240_000;
    const touched = (await store.touchClaim(A, claim, at()))!;
    expect(Date.parse(touched.claimedAt)).toBeGreaterThan(Date.parse(claim.claimedAt));
    expect(touched.slug).toBe("apt-one");
    // Six minutes after the claim, but two after the touch: nobody else takes it.
    clock += 120_000;
    expect(await store.claimNext(A, 300_000, at())).toBeNull();
    // The old claim no longer proves anything: neither a touch nor a report.
    expect(await store.touchClaim(A, claim, at())).toBeNull();
    expect(await store.finishItem(A, claim, { problems: [], warnings: [], draft: null }, at())).toBe("lost");
    // Quiet for five minutes after the touch, it goes to another worker, and the first one's touch finds it gone.
    clock += 301_000;
    const other = await store.claimNext(A, 300_000, at());
    expect(other?.slug).toBe("apt-one");
    expect(await store.touchClaim(A, touched, at())).toBeNull();
    expect(await store.finishItem(A, other!, { problems: [{ gate: "rules", message: "no" }], warnings: [], draft: null }, at())).toBe("failed");
    // An item with its report is nobody's to touch.
    expect(await store.touchClaim(A, other!, at())).toBeNull();
  });

  it("counts what a console upload is held to: every item waiting or on the runner, and the console uploads since a time", async () => {
    const since = new Date(clock);
    await store.createUpload(A, upload([item("apt-one"), item("apt-two"), item("apt-bad", { status: "failed", item: null, problems: [{ gate: "schema", message: "x" }] })]), at());
    await store.createUpload(A, upload([item("apt-three")]), at());
    await store.claimNext(A, 300_000, at());
    await store.createUpload(B, upload([item("apt-one")]), at());
    expect(await store.intake(A, since)).toEqual({ waiting: 3, uploads: 2 });
    expect(await store.intake(A, new Date(clock + 1))).toEqual({ waiting: 3, uploads: 0 });
    expect(await store.intake(B, since)).toEqual({ waiting: 1, uploads: 1 });
    // The repository's import: its items wait on the same runner; its upload is not a console upload.
    await store.createUpload(A, upload([item("apt-four"), item("apt-five")], { source: "repo", gates: "produce" }), at());
    expect(await store.intake(A, since)).toEqual({ waiting: 5, uploads: 2 });
  });

  it("holds a console upload to the caps as it records it, counting under the organisation's lock, and keeps nothing it refuses", async () => {
    const since = new Date(clock);
    const caps = (over: Partial<IntakeCaps> = {}): IntakeCaps => ({ waiting: 3, uploadsPerHour: 2, since, ...over });
    await store.createUpload(A, upload([item("apt-one"), item("apt-two")]), at(), caps());
    // Two wait: two more would be four.
    const full = await store.createUpload(A, upload([item("apt-three"), item("apt-four")]), at(), caps()).catch((e: unknown) => e);
    expect(full).toBeInstanceOf(IntakeFull);
    expect(full).toMatchObject({ reason: "waiting", waiting: 2, uploads: 1 });
    // One more fits; one with nothing to wait for fits whatever waits.
    await store.createUpload(A, upload([item("apt-three")]), at(), caps());
    await store.createUpload(B, upload([item("apt-one"), item("apt-two"), item("apt-three")]), at(), caps());
    // Two console uploads since `since`: a third is refused, even with nothing to wait for.
    const hourly = await store.createUpload(A, upload([item("apt-bad", { status: "failed", item: null, problems: [{ gate: "schema", message: "x" }] })]), at(), caps()).catch((e: unknown) => e);
    expect(hourly).toMatchObject({ name: "IntakeFull", reason: "uploads", waiting: 3, uploads: 2 });
    expect((await store.uploads(A)).length).toBe(2);
    expect(await store.intake(A, since)).toEqual({ waiting: 3, uploads: 2 });
    // Without caps (the repository's import), nothing is held.
    await store.createUpload(A, upload([item("apt-four"), item("apt-five")], { source: "repo" }), at());
    expect(await store.intake(A, since)).toEqual({ waiting: 5, uploads: 2 });
  });

  it("says which of an upload's items a worker is on now, and whether an organisation has one to take", async () => {
    const id = await store.createUpload(A, upload([item("apt-one"), item("apt-two"), item("apt-three")]), at());
    expect(await store.claimable(A, 300_000, at())).toBe(true);
    expect(await store.claimable(B, 300_000, at())).toBe(false);
    const first = (await store.claimNext(A, 300_000, at()))!;
    await store.claimNext(A, 300_000, at());
    await store.claimNext(A, 300_000, at());
    // All three taken, all fresh: none to take, and all three being worked on.
    expect(await store.claimable(A, 300_000, at())).toBe(false);
    expect(await store.claimedSince(A, id, new Date(clock - 300_000))).toEqual([0, 1, 2]);
    // Four minutes on, the first is touched; the other two go quiet past five minutes.
    clock += 240_000;
    await store.touchClaim(A, first, at());
    clock += 70_000;
    expect(await store.claimedSince(A, id, new Date(clock - 300_000))).toEqual([0]);
    expect(await store.claimable(A, 300_000, at())).toBe(true);
    // Another organisation's view of the same upload id is empty.
    expect(await store.claimedSince(B, id, new Date(0))).toEqual([]);
  });

  it("puts an item back to wait when the runner cannot be reached", async () => {
    await store.createUpload(A, upload([item("apt-one")]), at());
    const claim = await store.claimNext(A, 300_000, at());
    await store.releaseItem(A, claim!);
    expect((await store.claimNext(A, 300_000, at()))?.slug).toBe("apt-one");
  });

  it("puts off an item the runner did not take (0089): the items behind it are taken first, and it once its time has come", async () => {
    const id = await store.createUpload(A, upload([item("apt-one"), item("apt-two"), item("apt-three")]), at());
    const first = (await store.claimNext(A, 300_000, at()))!;
    expect(first).toMatchObject({ slug: "apt-one", deferrals: 0 });
    const until = new Date(clock + 60_000);
    expect(await store.deferItem(A, first, until)).toBe(true);
    // A put-off claim is no one's: deferring it again, or reporting on it, finds it gone.
    expect(await store.deferItem(A, first, until)).toBe(false);
    expect(await store.finishItem(A, first, { problems: [], warnings: [], draft: null }, at())).toBe("lost");
    expect(await store.deferred(A, id, at())).toEqual({ count: 1, next: until });
    // Not before its time: the next claims are the items behind it, then none.
    expect((await store.claimNext(A, 300_000, at()))?.slug).toBe("apt-two");
    expect((await store.claimNext(A, 300_000, at()))?.slug).toBe("apt-three");
    expect(await store.claimNext(A, 300_000, at())).toBeNull();
    expect(await store.claimable(A, 300_000, at())).toBe(false);
    // Its time comes: it is taken again, the look counted, and it waits no longer.
    clock = until.getTime();
    expect(await store.claimable(A, 300_000, at())).toBe(true);
    const again = (await store.claimNext(A, 300_000, at()))!;
    expect(again).toMatchObject({ slug: "apt-one", deferrals: 1 });
    expect(await store.deferred(A, id, at())).toEqual({ count: 0, next: null });
    // Put back uncounted (the runner took nothing): no look more, and taken again at once.
    await store.releaseItem(A, again);
    expect(await store.claimNext(A, 300_000, at())).toMatchObject({ slug: "apt-one", deferrals: 1 });
    // The upload is still checking while an item is put off, and counts it as waiting.
    expect((await store.upload(A, id))!.state).toBe("checking");
    expect((await store.intake(A, new Date(0))).waiting).toBe(3);
  });

  it("keeps a look's count and time on an item only as the runner's gates see them: 0089's columns and their check", async () => {
    await store.createUpload(A, upload([item("apt-one")]), at());
    await db.exec("RESET ROLE");
    const [row] = await sql.query<{ deferrals: number; not_before: string | null }>(`SELECT deferrals, not_before FROM content_upload_items`);
    expect(row).toEqual({ deferrals: 0, not_before: null });
    await expect(sql.exec(`UPDATE content_upload_items SET deferrals = -1`)).rejects.toThrow(/content_upload_items_deferrals_check/);
  });

  it("keeps a passed item as a draft, a failed one not at all, and closes the upload with its last item", async () => {
    const id = await store.createUpload(A, upload([item("apt-one"), item("apt-two")]), at());
    expect(await pass()).toBe("passed");
    const claim = await store.claimNext(A, 300_000, at());
    expect(await store.finishItem(A, claim!, { problems: [{ gate: "solver", message: "solver says 12, the key is 14" }], warnings: ["mutation: not checked yet"], draft: null }, at())).toBe("failed");
    const detail = await store.upload(A, id);
    expect(detail).toMatchObject({ state: "done", counts: { passed: 1, failed: 1, pending: 0, checking: 0 } });
    expect(detail?.items[1]).toMatchObject({ status: "failed", warnings: ["mutation: not checked yet"], current: null });
    expect(detail?.items[0]?.current).toMatchObject({ version: 1, state: "draft", publishedVersion: null, publishedHash: null, uploadId: id });
    expect(await store.item(A, "problem", "apt-one")).toMatchObject({ type: "mcq", version: 1, state: "draft", uploadId: id, item: { slug: "apt-one" } });
    expect(await store.item(A, "problem", "apt-two")).toBeNull();
  });

  it("applies the version rule again when a draft is kept, and publishes only the version it was asked to", async () => {
    const first = await store.createUpload(A, upload([item("apt-one")]), at());
    await pass();
    // The same version, other content, never published: the draft is replaced.
    const second = await store.createUpload(A, upload([item("apt-one", { hash: HASH(2) })]), at());
    expect(await pass()).toBe("passed");
    expect(await store.item(A, "problem", "apt-one")).toMatchObject({ hash: HASH(2), uploadId: second });
    // The first upload's version is gone: publishing it is refused.
    expect(await store.markPublished(A, { namespace: "problem", slug: "apt-one", version: 1, hash: HASH(1) }, {}, ME, at())).toBe(false);
    const problem = await new PracticeStore(sql).addProblem(A, {
      slug: "apt-one",
      title: "One",
      question: { id: "q", kind: "mcq", stem: "?", maxScore: 1, rubric: [], options: ["a", "b"], correctIndex: 0 } as never,
      difficulty: "easy",
      tags: [],
      editorial: "",
      fromBank: null,
      position: 0,
      published: true,
    });
    expect(await store.markPublished(A, { namespace: "problem", slug: "apt-one", version: 1, hash: HASH(2) }, { problemId: problem.id }, ME, at())).toBe(true);
    expect(await store.item(A, "problem", "apt-one")).toMatchObject({ state: "published", publishedVersion: 1, publishedHash: HASH(2), problemId: problem.id, publishedBy: ME });
    // Published: the same version with other content is refused, the same content skipped.
    await store.createUpload(A, upload([item("apt-one", { hash: HASH(3) })]), at());
    expect(await pass()).toBe("failed");
    await store.createUpload(A, upload([item("apt-one", { hash: HASH(2) })]), at());
    expect(await pass()).toBe("skipped");
    // A higher version is a new draft beside the published one.
    await store.createUpload(A, upload([item("apt-one", { version: 2, hash: HASH(4) })]), at());
    expect(await pass()).toBe("passed");
    expect(await store.item(A, "problem", "apt-one")).toMatchObject({ version: 2, state: "draft", publishedVersion: 1, problemId: problem.id });
    // A lower one is refused, with the reason in its report.
    const lower = await store.createUpload(A, upload([item("apt-one", { version: 1, hash: HASH(5) })]), at());
    expect(await pass()).toBe("failed");
    expect((await store.upload(A, lower))?.items[0]?.problems).toEqual([{ gate: "version", message: expect.stringContaining("older") }]);
    expect((await store.upload(A, first))?.published).toBe(0);
  });

  it("refuses a slug a problem or lesson made another way already uses", async () => {
    await new PracticeStore(sql).addProblem(A, {
      slug: "apt-one",
      title: "One",
      question: { id: "q", kind: "mcq", stem: "?", maxScore: 1, rubric: [], options: ["a", "b"], correctIndex: 0 } as never,
      difficulty: "easy",
      tags: [],
      editorial: "",
      fromBank: null,
      position: 0,
      published: true,
    });
    const standing = await store.standing(A, [
      { namespace: "problem", slug: "apt-one" },
      { namespace: "lesson", slug: "apt-one" },
    ]);
    expect(standing.get("problem:apt-one")).toEqual({ foreign: expect.stringContaining("not uploaded") });
    expect(standing.has("lesson:apt-one")).toBe(false);
    await store.createUpload(A, upload([item("apt-one")]), at());
    expect(await pass()).toBe("failed");
    expect(await store.item(A, "problem", "apt-one")).toBeNull();
  });

  it("says where each slug stands, for the check made as an upload comes in", async () => {
    await store.createUpload(A, upload([item("apt-one")]), at());
    await pass();
    const standing = await store.standing(A, [
      { namespace: "problem", slug: "apt-one" },
      { namespace: "problem", slug: "apt-two" },
    ]);
    expect(standing.get("problem:apt-one")).toEqual({ version: 1, hash: HASH(1), publishedVersion: null });
    expect(standing.has("problem:apt-two")).toBe(false);
  });

  it("keeps the warnings from intake before the runner's, in the report and the draft", async () => {
    const id = await store.createUpload(A, upload([item("apt-one", { warnings: ["languages: en 120 words, hi-Latn 131 words"] })]), at());
    const claim = await store.claimNext(A, 300_000, at());
    expect(await store.finishItem(A, claim!, { problems: [], warnings: ["mutation: not checked yet"], draft: draft("apt-one", id, { warnings: ["mutation: not checked yet"] }) }, at())).toBe("passed");
    expect((await store.upload(A, id))?.items[0]?.warnings).toEqual(["languages: en 120 words, hi-Latn 131 words", "mutation: not checked yet"]);
    expect((await store.item(A, "problem", "apt-one"))?.warnings).toEqual(["languages: en 120 words, hi-Latn 131 words", "mutation: not checked yet"]);
  });

  it("gives the language rules a published version's languages and text, and each published item's translations (F1-A2, L14)", async () => {
    const practice = new PracticeStore(sql);
    const live = async (slug: string, stem: string) =>
      practice.addProblem(A, { slug, title: `Live ${slug}`, question: { id: slug, kind: "mcq", stem, maxScore: 1, rubric: [], options: ["a", "b"], correctIndex: 0 } as never, difficulty: "easy", tags: [], editorial: "", fromBank: null, position: 0, published: true });
    const bilingual = { slug: "apt-two", text_language: "en", title: "Two", stem: "How many?", translations: { "hi-Latn": { title: "Do", stem: "Kitne hain?" } } };
    await store.createUpload(A, upload([item("apt-one"), item("apt-two")]), at());
    await pass(A, { item: { slug: "apt-one", text_language: "en", title: "One", stem: "What is one?" } });
    await pass(A, { item: bilingual });
    const one = await live("apt-one", "What is one?");
    const two = await live("apt-two", "How many?");
    expect(await store.markPublished(A, { namespace: "problem", slug: "apt-one", version: 1, hash: HASH(1) }, { problemId: one.id }, ME, at())).toBe(true);
    expect(await store.markPublished(A, { namespace: "problem", slug: "apt-two", version: 1, hash: HASH(1) }, { problemId: two.id }, ME, at())).toBe(true);
    const keys = [{ namespace: "problem" as const, slug: "apt-one" }, { namespace: "problem" as const, slug: "apt-two" }, { namespace: "problem" as const, slug: "apt-three" }];
    const texts = await store.publishedTexts(A, keys);
    expect([...texts]).toEqual([
      ["problem:apt-one", { version: 1, languages: ["en"], text: "Live apt-one\nWhat is one?" }],
      ["problem:apt-two", { version: 1, languages: ["en", "hi-Latn"], text: "Live apt-two\nHow many?" }],
    ]);
    expect(await store.translatedTexts(A)).toEqual([{ namespace: "problem", slug: "apt-two", lang: "hi-Latn", text: "Do\nKitne hain?" }]);
    // A newer draft on the live version: that version's item is not kept, so its languages are not known; the draft's are.
    await store.createUpload(A, upload([item("apt-two", { version: 2, hash: HASH(2) })]), at());
    await pass(A, { item: { ...bilingual, translations: {} } });
    expect((await store.publishedTexts(A, keys)).get("problem:apt-two")).toEqual({ version: 1, languages: null, draft: { version: 2, languages: ["en"] }, text: "Live apt-two\nHow many?" });
    // Another organisation's staff see none of it.
    expect((await store.publishedTexts(B, keys)).size).toBe(0);
    expect(await store.translatedTexts(B)).toEqual([]);
  });

  it("is one organisation's staff's alone: another organisation and every learner read nothing", async () => {
    await store.createUpload(A, upload([item("apt-one")]), at());
    await pass();
    expect(await store.uploads(B)).toEqual([]);
    expect(await store.item(B, "problem", "apt-one")).toBeNull();
    expect(await store.claimNext(B, 0, at())).toBeNull();
    const learner = { "parikshaa.org_id": "org-a", "parikshaa.actor": "learner", "parikshaa.learner_id": "l1", "parikshaa.attempt_id": "" };
    for (const table of ["content_uploads", "content_upload_items", "content_items"]) {
      expect(await sql.transaction((tx) => tx.query(`SELECT * FROM ${table}`), learner)).toEqual([]);
    }
    await expect(
      sql.transaction((tx) => tx.query(`INSERT INTO content_uploads (org_id, id, bundle_id, bundle_version, title, file_name, bytes, created_by_id, created_by_name) VALUES ('org-a', 'x', 'b', 1, 't', 'f', 1, 'l1', 'L')`), learner),
    ).rejects.toThrow(/row-level security/);
  });
});

describe("a draft's tests, out of the row (staging, 2 Dec 2026: built held 1.27 GB)", () => {
  const tests = (n: number, size: number) => Array.from({ length: n }, (_, i) => ({ id: `t-${i}`, group: "g", hidden: i > 0, input: "x".repeat(size), expected: `${i}\n` }));
  const ref = { storedTests: { sha256: "b".repeat(64), count: 3, hidden: 2, bytes: 90_000, samples: [{ id: "t-0", input: "1\n", expected: "1\n", hidden: false, weight: 1 }] } };
  async function kept(slug: string, built: unknown, hash = HASH(1)) {
    await store.createUpload(A, upload([item(slug, { type: "dsa-problem", hash })]), at());
    expect(await pass(A, { type: "dsa-problem", built })).toBe("passed");
  }

  it("drops the bytes at publish: markPublished keeps the slim built given, in the same guarded update", async () => {
    await kept("big-one", { tests: tests(3, 40_000) });
    // Another version's built is never written: the guard is the version and hash.
    expect(await store.markPublished(A, { namespace: "problem", slug: "big-one", version: 1, hash: HASH(9) }, {}, ME, at(), ref)).toBe(false);
    expect(((await store.item(A, "problem", "big-one"))!.built as { tests: unknown[] }).tests).toHaveLength(3);
    expect(await store.markPublished(A, { namespace: "problem", slug: "big-one", version: 1, hash: HASH(1) }, {}, ME, at(), ref)).toBe(true);
    expect(await store.item(A, "problem", "big-one")).toMatchObject({ state: "published", built: ref });
    // Without one, built stays as it was.
    await kept("small-one", { tests: tests(2, 10) });
    expect(await store.markPublished(A, { namespace: "problem", slug: "small-one", version: 1, hash: HASH(1) }, {}, ME, at())).toBe(true);
    expect(((await store.item(A, "problem", "small-one"))!.built as { tests: unknown[] }).tests).toHaveLength(2);
  });

  it("lists the rows still holding inline tests over a size, a page at a time, and slims one only at the version and hash it read", async () => {
    await kept("a-big", { tests: tests(3, 40_000) });
    await kept("b-small", { tests: tests(2, 10) });
    await kept("c-big", { tests: tests(2, 50_000) });
    await kept("d-stored", ref);
    await kept("e-mcq", { values: { s: 1 } });
    const page1 = await store.inlineTests(A, { after: null, limit: 1, minBytes: 64 * 1024, withBuilt: true });
    expect(page1.items.map((r) => [r.slug, r.state, r.version, r.hash])).toEqual([["a-big", "draft", 1, HASH(1)]]);
    expect(page1.next).toEqual({ namespace: "problem", slug: "a-big" });
    expect(page1.items[0]!.textBytes).toBeGreaterThan(120_000);
    expect(page1.items[0]!.storedBytes).toBeGreaterThan(0);
    expect((page1.items[0]!.built as { tests: unknown[] }).tests).toHaveLength(3);
    const page2 = await store.inlineTests(A, { after: page1.next, limit: 10, minBytes: 64 * 1024, withBuilt: false });
    expect(page2.items.map((r) => r.slug)).toEqual(["c-big"]);
    expect(page2.items[0]!.built).toBeUndefined();
    expect(page2.next).toBeNull();
    // Another organisation's rows are not listed.
    expect(await store.inlineTests(B, { after: null, limit: 10, minBytes: 0, withBuilt: false })).toEqual({ items: [], next: null });

    expect(await store.slimBuilt(A, { namespace: "problem", slug: "a-big", version: 1, hash: HASH(2) }, ref)).toBe(false);
    expect(await store.slimBuilt(A, { namespace: "problem", slug: "a-big", version: 1, hash: HASH(1) }, ref)).toBe(true);
    expect((await store.item(A, "problem", "a-big"))!.built).toEqual(ref);
    expect((await store.inlineTests(A, { after: null, limit: 10, minBytes: 64 * 1024, withBuilt: false })).items.map((r) => r.slug)).toEqual(["c-big"]);
  });

  it("finds them by what the built takes on disk alone, measures the tests on the page's rows in Postgres, and passes over the rows not over 64 KiB", async () => {
    // Exactly `bytes` of tests' JSON as Postgres writes it.
    const sized = (bytes: number) => {
      const base = [{ id: "t-0", group: "g", hidden: false, input: "", expected: "1\n" }];
      return [{ ...base[0]!, input: "x".repeat(bytes - jsonTextBytes(base)) }];
    };
    await kept("a-small", { tests: tests(2, 10) });
    await kept("b-over", { tests: sized(64 * 1024 + 1) });
    await kept("c-under", { tests: sized(64 * 1024) });
    await kept("d-slim", ref);
    await kept("e-mcq", { values: { s: 1 } });
    // The worst pglz does for us: a byte JSON writes in six (\u0001), over and over.
    await kept("f-packed", { tests: [{ id: "t-0", group: "g", hidden: true, input: "\u0001".repeat(11_000), expected: "1\n" }] });
    await kept("g-big", { tests: tests(3, 40_000) });
    await kept("h-empty", { tests: [] });
    await kept("i-none", {});
    // Postgres's own sizes, as the old WHERE measured them.
    await db.exec(`RESET ROLE`);
    const own = await sql.query<{ slug: string; text_bytes: number | null; stored_bytes: number }>(
      `SELECT slug, octet_length((built->'tests')::text) AS text_bytes, pg_column_size(built) AS stored_bytes FROM content_items WHERE org_id = $1 ORDER BY slug`,
      [A],
    );
    await db.exec(`SET ROLE parikshaa_app`);
    const pg = new Map(own.map((r) => [r.slug, r]));
    expect(pg.get("i-none")!.stored_bytes).toBeLessThanOrEqual(storedFloor(64 * 1024));

    // One row at a time: a page can list none and still go on.
    const pages: { items: string[]; next: string | null }[] = [];
    for (let after: { namespace: "problem" | "lesson"; slug: string } | null = null; ; ) {
      const page = await store.inlineTests(A, { after, limit: 1, minBytes: 64 * 1024, withBuilt: false });
      pages.push({ items: page.items.map((r) => r.slug), next: page.next?.slug ?? null });
      if (page.next === null) break;
      after = page.next;
    }
    expect(pages[0]).toEqual({ items: [], next: "a-small" });
    expect(pages.flatMap((p) => p.items)).toEqual(["b-over", "f-packed", "g-big"]);
    // Every row whose built is over the floor is read, once, in order; the others are not.
    expect(pages.map((p) => p.next).filter((s) => s !== null)).toEqual(own.filter((r) => r.stored_bytes > storedFloor(64 * 1024)).map((r) => r.slug));

    const all = await store.inlineTests(A, { after: null, limit: 50, minBytes: 64 * 1024, withBuilt: true });
    expect(all.next).toBeNull();
    // A number Postgres writes longer than JavaScript does is measured as Postgres writes it.
    await kept("j-numbers", { tests: [{ ...sized(64 * 1024 - 30)[0]!, weight: 1e21 }] });
    const numbers = (await store.inlineTests(A, { after: { namespace: "problem", slug: "i-none" }, limit: 1, minBytes: 64 * 1024, withBuilt: false })).items;
    expect(numbers.map((r) => [r.slug, r.textBytes])).toEqual([["j-numbers", 64 * 1024 - 30 + `, "weight": 1000000000000000000000`.length]]);
    expect(all.items.map((r) => r.slug)).toEqual(own.filter((r) => (r.text_bytes ?? 0) > 64 * 1024).map((r) => r.slug));
    expect(pg.get("b-over")!.text_bytes).toBe(64 * 1024 + 1);
    expect(pg.get("c-under")!.text_bytes).toBe(64 * 1024);
    for (const row of all.items) expect([row.slug, row.textBytes, row.storedBytes]).toEqual([row.slug, pg.get(row.slug)!.text_bytes, pg.get(row.slug)!.stored_bytes]);
    const packed = all.items.find((r) => r.slug === "f-packed")!;
    expect(packed.textBytes).toBeGreaterThan(64 * 1024);
    // Over a hundred bytes of JSON per byte on disk.
    expect(packed.storedBytes * 100).toBeLessThan(packed.textBytes);
    expect(packed.storedBytes).toBeGreaterThan(storedFloor(64 * 1024));
    expect((all.items.find((r) => r.slug === "b-over")!.built as { tests: unknown[] }).tests).toHaveLength(1);
  });

  /** A lesson kept as a draft, its item holding these hands-on tasks (plan 142o: their tests are the item's own). */
  async function lesson(slug: string, handsOn: unknown) {
    await store.createUpload(A, upload([item(slug, { namespace: "lesson", type: "lesson" })]), at());
    expect(await pass(A, { namespace: "lesson", type: "lesson", item: { schema: "parikshaa.content/lesson@1", slug, ...(handsOn === undefined ? {} : { hands_on: handsOn }) } })).toBe("passed");
  }
  const task = (id: string, taskTests: unknown) => ({ id, title: `Task ${id}`, task: "Print one.", lang: "python", starter: "pass\n", solution: "print(1)\n", tests: taskTests });
  /** A task as a draft keeps it once its tests are in storage: their reference in their place. */
  const storedTask = (id: string) => {
    const { tests: _, ...rest } = task(id, []);
    return { ...rest, storedTests: ref.storedTests };
  };

  it("lists the lessons whose item still holds a hands-on task's tests over a size, a page at a time, and slims one only at the version and hash it read", async () => {
    await lesson("a-big", [task("one", tests(2, 10)), task("two", tests(3, 40_000))]);
    await lesson("b-small", [task("one", tests(3, 10))]);
    await lesson("c-none", undefined);
    await lesson("d-stored", [storedTask("one")]);
    // A problem's built with large tests: the other listing's (inlineTests), not this one's.
    await kept("e-problem", { tests: tests(3, 40_000) });
    await lesson("f-two", [task("one", tests(2, 40_000)), task("two", tests(2, 50_000))]);
    expect(await store.markPublished(A, { namespace: "lesson", slug: "f-two", version: 1, hash: HASH(1) }, {}, ME, at())).toBe(true);

    // One lesson at a time: a page can list none and still go on; every lesson is read, once, in order, and no problem.
    const pages: { items: string[]; next: string | null }[] = [];
    for (let after: string | null = null; ; ) {
      const page = await store.inlineHandsOn(A, { after, limit: 1, minBytes: 64 * 1024, withItem: false });
      pages.push({ items: page.items.map((r) => r.slug), next: page.next });
      if (page.next === null) break;
      after = page.next;
    }
    expect(pages.map((p) => p.next)).toEqual(["a-big", "b-small", "c-none", "d-stored", "f-two", null]);
    expect(pages.flatMap((p) => p.items)).toEqual(["a-big", "f-two"]);

    // Each task's tests measured as Postgres writes them; only the sets over the size are counted.
    const all = await store.inlineHandsOn(A, { after: null, limit: 10, minBytes: 64 * 1024, withItem: true });
    expect(all.next).toBeNull();
    expect(all.items.map((r) => [r.slug, r.state, r.version, r.hash, r.sets, r.textBytes])).toEqual([
      ["a-big", "draft", 1, HASH(1), 1, jsonTextBytes(tests(3, 40_000))],
      ["f-two", "published", 1, HASH(1), 2, jsonTextBytes(tests(2, 40_000)) + jsonTextBytes(tests(2, 50_000))],
    ]);
    expect(all.items.every((r) => r.storedBytes > 0)).toBe(true);
    expect((all.items[0]!.item as { hands_on: unknown[] }).hands_on).toEqual([task("one", tests(2, 10)), task("two", tests(3, 40_000))]);
    // A dry run's pages send no item.
    expect((await store.inlineHandsOn(A, { after: null, limit: 10, minBytes: 64 * 1024, withItem: false })).items.map((r) => r.item)).toEqual([undefined, undefined]);
    // Another organisation's lessons are not listed.
    expect(await store.inlineHandsOn(B, { after: null, limit: 10, minBytes: 0, withItem: false })).toEqual({ items: [], next: null });

    const slim = { schema: "parikshaa.content/lesson@1", slug: "a-big", hands_on: [task("one", tests(2, 10)), storedTask("two")] };
    expect(await store.slimItem(A, { namespace: "lesson", slug: "a-big", version: 1, hash: HASH(2) }, slim)).toBe(false);
    expect(await store.slimItem(A, { namespace: "lesson", slug: "a-big", version: 2, hash: HASH(1) }, slim)).toBe(false);
    expect((await store.item(A, "lesson", "a-big"))!.item).toEqual(all.items[0]!.item);
    expect(await store.slimItem(A, { namespace: "lesson", slug: "a-big", version: 1, hash: HASH(1) }, slim)).toBe(true);
    // The version and hash stay the uploaded item's: the version rule still skips the same content.
    expect(await store.item(A, "lesson", "a-big")).toMatchObject({ version: 1, hash: HASH(1), state: "draft", item: slim });
    expect((await store.inlineHandsOn(A, { after: null, limit: 10, minBytes: 64 * 1024, withItem: false })).items.map((r) => r.slug)).toEqual(["f-two"]);
  });

  it("counts a hands-on set by the JSON the move keeps it as: over 64 KiB with its weight written is listed, though Postgres writes it in less", async () => {
    /** Tests with no weight, their canonical JSON (packages/api/src/test-sets.ts canonicalTests: a weight written, no spaces). */
    const canonical = (t: { id: string; hidden: boolean; input: string; expected: string }[]) =>
      Buffer.byteLength(JSON.stringify(t.map((x) => ({ id: x.id, hidden: x.hidden, weight: 1, input: x.input, expected: x.expected }))));
    /** `n` tests with no weight, their canonical JSON exactly `bytes`: the first one's input made up to it (a byte that JSON escapes, and one UTF-8 writes in two, in it). */
    const atLine = (bytes: number, n = 1) => {
      const base = Array.from({ length: n }, (_, i) => ({ id: `t-${i}`, hidden: i > 0, input: i === 0 ? '"é' : `${i} ${i}\n`, expected: `${i}\n` }));
      return [{ ...base[0]!, input: `${base[0]!.input}${"x".repeat(bytes - canonical(base))}` }, ...base.slice(1)];
    };
    for (const n of [1, 5, 30]) {
      expect(canonical(atLine(64 * 1024 + 1, n))).toBe(64 * 1024 + 1);
      expect(canonical(atLine(64 * 1024, n))).toBe(64 * 1024);
      // Postgres writes the one over the line in less than 64 KiB: 3 bytes a test and 1 under its canonical JSON.
      expect(jsonTextBytes(atLine(64 * 1024 + 1, n))).toBe(64 * 1024 + 1 - (3 * n + 1));
    }
    await lesson("a-over", [task("one", atLine(64 * 1024 + 1))]);
    await lesson("b-at", [task("one", atLine(64 * 1024))]);
    // However many tests a set has: the margin is 3 bytes a test and 1, not a constant.
    await lesson("c-five-over", [task("one", atLine(64 * 1024 + 1, 5))]);
    await lesson("d-five-at", [task("one", atLine(64 * 1024, 5))]);
    await lesson("e-thirty-over", [task("one", atLine(64 * 1024 + 1, 30))]);
    await lesson("f-thirty-at", [task("one", atLine(64 * 1024, 30))]);
    const listed = await store.inlineHandsOn(A, { after: null, limit: 10, minBytes: 64 * 1024, withItem: false });
    expect(listed.items.map((r) => [r.slug, r.sets, r.textBytes])).toEqual([
      ["a-over", 1, 64 * 1024 - 3],
      ["c-five-over", 1, 64 * 1024 + 1 - 16],
      ["e-thirty-over", 1, 64 * 1024 + 1 - 91],
    ]);
  });

  it("sends no item out of Postgres in a dry run, and in a move only the listed lessons'", async () => {
    await lesson("a-big", [task("one", tests(2, 10)), task("two", tests(3, 40_000))]);
    await lesson("b-small", [task("one", tests(3, 10))]);
    await lesson("c-stored", [storedTask("one")]);
    // Every row the listing's statement gives back, as Postgres sends it.
    const sent: Record<string, unknown>[] = [];
    const spy: SqlExecutor = {
      query: <Row>(text: string, params?: readonly unknown[]) => sql.query<Row>(text, params),
      exec: (text: string) => sql.exec(text),
      transaction: <T>(fn: (tx: SqlExecutor) => Promise<T>, settings?: TransactionSettings) =>
        sql.transaction(
          (tx) =>
            fn({
              query: async <Row>(text: string, params?: readonly unknown[]) => {
                const rows = await tx.query<Row>(text, params);
                sent.push(...(rows as Record<string, unknown>[]));
                return rows;
              },
              exec: (text: string) => tx.exec(text),
              transaction: (inner, more) => tx.transaction(inner, more),
            }),
          settings,
        ),
    };
    const watched = new ContentStore(spy);
    expect((await watched.inlineHandsOn(A, { after: null, limit: 10, minBytes: 64 * 1024, withItem: false })).items.map((r) => r.slug)).toEqual(["a-big"]);
    expect(sent.map((r) => [r["slug"], r["item"]])).toEqual([
      ["a-big", null],
      ["b-small", null],
      ["c-stored", null],
    ]);
    sent.length = 0;
    expect((await watched.inlineHandsOn(A, { after: null, limit: 10, minBytes: 64 * 1024, withItem: true })).items.map((r) => r.slug)).toEqual(["a-big"]);
    expect(sent.map((r) => [r["slug"], r["item"] === null ? null : (r["item"] as { slug: string }).slug])).toEqual([
      ["a-big", "a-big"],
      ["b-small", null],
      ["c-stored", null],
    ]);
  });

  it("runs the move's statements under its own statement timeout, and only those", async () => {
    await kept("a-big", { tests: tests(3, 40_000) });
    await lesson("l-big", [task("one", tests(3, 40_000))]);
    const seen: string[] = [];
    const spy: SqlExecutor = {
      query: <Row>(text: string, params?: readonly unknown[]) => sql.query<Row>(text, params),
      exec: (text: string) => sql.exec(text),
      transaction: <T>(fn: (tx: SqlExecutor) => Promise<T>, settings?: TransactionSettings) =>
        sql.transaction(async (tx) => {
          seen.push((await tx.query<{ statement_timeout: string }>(`SHOW statement_timeout`))[0]!.statement_timeout);
          return fn(tx);
        }, settings),
    };
    const watched = new ContentStore(spy);
    await watched.inlineTests(A, { after: null, limit: 4, minBytes: 64 * 1024, withBuilt: false });
    await watched.slimBuilt(A, { namespace: "problem", slug: "a-big", version: 1, hash: HASH(1) }, ref);
    await watched.testlessPublished(A, { after: null, limit: 4 });
    await watched.inlineHandsOn(A, { after: null, limit: 4, minBytes: 64 * 1024, withItem: false });
    await watched.slimItem(A, { namespace: "lesson", slug: "l-big", version: 1, hash: HASH(1) }, { slug: "l-big" });
    // Plan 142p: the live rows' text, read for re-projecting (content-reproject.ts).
    await watched.liveTexts(A, { after: null, limit: 4 });
    await watched.item(A, "problem", "a-big");
    expect(seen).toEqual(["1min", "1min", "1min", "1min", "1min", "1min", "0"]);
  });

  it("finds a published problem an older server left without its tests: its built names stored tests, its practice row has none", async () => {
    const practice = new PracticeStore(sql);
    const code = (over: Record<string, unknown>) => ({ id: "q", kind: "code", stem: "?", maxScore: 10, rubric: [], language: "python", ...over }) as never;
    const add = (slug: string, question: unknown) =>
      practice.addProblem(A, { slug, title: slug, question: question as never, difficulty: "easy", tags: [], editorial: "", fromBank: null, position: 0, published: true });
    /** Every page, one problem at a time: a page can list none and still go on. */
    const testless = async (org: typeof A) => {
      const found: TestlessProblem[] = [];
      const read: string[] = [];
      for (let after: string | null = null; ; ) {
        const page = await store.testlessPublished(org, { after, limit: 1 });
        found.push(...page.items);
        if (page.next === null) break;
        read.push(page.next);
        after = page.next;
      }
      return { found, read };
    };
    await kept("left-bare", ref);
    const bare = await add("left-bare", code({ tests: [] }));
    expect(await store.markPublished(A, { namespace: "problem", slug: "left-bare", version: 1, hash: HASH(1) }, { problemId: bare.id }, ME, at())).toBe(true);
    await kept("judged-well", ref);
    const good = await add("judged-well", code({ storedTests: ref.storedTests }));
    expect(await store.markPublished(A, { namespace: "problem", slug: "judged-well", version: 1, hash: HASH(1) }, { problemId: good.id }, ME, at())).toBe(true);
    // Published with its tests inline, and published with no reference in its built: neither is listed.
    await kept("inline-tests", { tests: tests(2, 10) });
    const inline = await add("inline-tests", code({ tests: [{ id: "t-0", input: "1\n", expected: "1\n", hidden: false, weight: 1 }] }));
    expect(await store.markPublished(A, { namespace: "problem", slug: "inline-tests", version: 1, hash: HASH(1) }, { problemId: inline.id }, ME, at())).toBe(true);
    await kept("no-ref", { tests: [] });
    const noRef = await add("no-ref", code({ tests: [] }));
    expect(await store.markPublished(A, { namespace: "problem", slug: "no-ref", version: 1, hash: HASH(1) }, { problemId: noRef.id }, ME, at())).toBe(true);
    // A draft never published, bare or not, is not read.
    await kept("never-published", ref);

    const { found, read } = await testless(A);
    expect(found.map((f) => [f.slug, f.problemId])).toEqual([["left-bare", bare.id]]);
    expect(found[0]).toMatchObject({ state: "published", version: 1, publishedVersion: 1, storedTests: ref.storedTests, question: { kind: "code", tests: [] } });
    expect(typeof found[0]!.seen).toBe("string");
    // Every published problem is read, once, in order, the ones not listed too; the draft is not.
    expect(read).toEqual(["inline-tests", "judged-well", "left-bare", "no-ref"]);
    expect(await store.testlessPublished(A, { after: null, limit: 10 })).toMatchObject({ items: [{ slug: "left-bare" }], next: null });
    expect(await store.testlessPublished(B, { after: null, limit: 10 })).toEqual({ items: [], next: null });

    // Version 2 comes in as a draft: the item's built is v2's now, v1 is still live, bare. Still found, with no reference.
    await store.createUpload(A, upload([item("left-bare", { type: "dsa-problem", version: 2, hash: HASH(2) })]), at());
    expect(await pass(A, { type: "dsa-problem", built: { storedTests: { ...ref.storedTests, sha256: "c".repeat(64) } } })).toBe("passed");
    expect((await testless(A)).found).toMatchObject([{ slug: "left-bare", problemId: bare.id, state: "draft", version: 2, publishedVersion: 1, storedTests: null }]);
    // A draft of a problem whose live version has its tests is not listed.
    await store.createUpload(A, upload([item("judged-well", { type: "dsa-problem", version: 2, hash: HASH(2) })]), at());
    expect(await pass(A, { type: "dsa-problem", built: ref })).toBe("passed");
    expect((await testless(A)).found.map((f) => f.slug)).toEqual(["left-bare"]);
  });

  it("looks at the practice questions of the page's problems alone, and sends only a bare one's", async () => {
    const practice = new PracticeStore(sql);
    const code = (over: Record<string, unknown>) => ({ id: "q", kind: "code", stem: "?", maxScore: 10, rubric: [], language: "python", ...over }) as never;
    const add = (slug: string, question: unknown) =>
      practice.addProblem(A, { slug, title: slug, question: question as never, difficulty: "easy", tags: [], editorial: "", fromBank: null, position: 0, published: true });
    for (const slug of ["a-full", "b-bare", "c-full"]) {
      await kept(slug, ref);
      const p = await add(slug, slug === "b-bare" ? code({ tests: [] }) : code({ tests: tests(2, 40_000).map((t) => ({ ...t, weight: 1 })) }));
      expect(await store.markPublished(A, { namespace: "problem", slug, version: 1, hash: HASH(1) }, { problemId: p.id }, ME, at())).toBe(true);
    }
    // What leaves Postgres: a page of three, one of them bare.
    const sent: unknown[] = [];
    const spy: SqlExecutor = {
      query: <Row>(text: string, params?: readonly unknown[]) => sql.query<Row>(text, params),
      exec: (text: string) => sql.exec(text),
      transaction: <T>(fn: (tx: SqlExecutor) => Promise<T>, settings?: TransactionSettings) =>
        sql.transaction(
          (tx) =>
            fn({
              ...tx,
              query: async <Row>(text: string, params?: readonly unknown[]) => {
                const rows = await tx.query<Row>(text, params);
                sent.push(...rows);
                return rows;
              },
            }),
          settings,
        ),
    };
    const page = await new ContentStore(spy).testlessPublished(A, { after: null, limit: 3 });
    expect(page.items.map((f) => f.slug)).toEqual(["b-bare"]);
    expect(page.next).toBe("c-full");
    expect(sent).toHaveLength(3);
    expect(sent.map((r) => (r as { question: unknown }).question === null)).toEqual([true, false, true]);
    expect(JSON.stringify(sent).length).toBeLessThan(2_000);
  });
});

describe("the live rows' texts in other languages (plan H3)", () => {
  const code = (over: Record<string, unknown>) => ({ id: "q", kind: "code", stem: "Add them.", maxScore: 10, rubric: [], language: "python", ...over }) as never;
  const mcq = { id: "q", kind: "mcq", stem: "Which?", maxScore: 1, rubric: [], options: ["a", "b"], correctIndex: 1 } as never;
  const visible = [
    { id: "samples-1", group: "samples", hidden: false, input: "1 2\n", expected: "3\n", explanation: "1 + 2 = 3." },
    { id: "edge-1", group: "edge", hidden: true, input: "SECRET-IN\n", expected: "SECRET-OUT\n" },
    { id: "samples-2", group: "samples", hidden: false, input: "5 5\n", expected: "10\n" },
  ];
  const HI = { title: "Do numbers", stem: "Inhe jodo.", editorial: "Hal.", hint: "" };
  const problem = (slug: string, question: unknown) => {
    const practice = new PracticeStore(sql);
    return practice.addProblem(A, { slug, title: slug, question: question as never, difficulty: "easy", tags: [], editorial: `Editorial of ${slug}.`, fromBank: null, position: 0, published: true });
  };
  /** Kept as a draft, then its row made (a row of the slug made first is another's: the version rule refuses it), then published to it. */
  async function published(slug: string, over: Partial<ContentDraft>, row: () => Promise<{ problemId?: string; lessonId?: string; children?: Record<string, string> }>) {
    await store.createUpload(A, upload([item(slug, { type: over.type ?? "dsa-problem", namespace: over.namespace ?? "problem" })]), at());
    expect(await pass(A, { type: "dsa-problem", ...over })).toBe("passed");
    expect(await store.markPublished(A, { namespace: over.namespace ?? "problem", slug, version: 1, hash: HASH(1) }, await row(), ME, at())).toBe(true);
  }
  const all = async (org = A) => {
    const found = [];
    for (let after: { namespace: "problem" | "lesson"; slug: string } | null = null; ; ) {
      const page = await store.liveTexts(org, { after, limit: 1 });
      found.push(...page.items);
      if (page.next === null) break;
      after = page.next;
    }
    return found;
  };

  it("keeps each upload item's languages, a report final at intake too, and gives them with the report", async () => {
    const id = await store.createUpload(
      A,
      upload([
        item("apt-one", { item: { schema: "parikshaa.content/mcq@1", slug: "apt-one", text_language: "en", translations: { "hi-Latn": {} } } }),
        item("apt-two", { status: "failed", item: null, problems: [{ gate: "schema", message: "x" }], languages: ["en", "hi-Latn"] }),
        item("apt-three", { status: "skipped", item: null }),
      ]),
      at(),
    );
    // A pending item's from the item it keeps (migration 0079's trigger); a final one's as given, none when not given.
    expect((await store.upload(A, id))!.items.map((i) => [i.slug, i.languages])).toEqual([
      ["apt-one", ["en", "hi-Latn"]],
      ["apt-two", ["en", "hi-Latn"]],
      ["apt-three", []],
    ]);
  });

  it("reads what a problem's text needs of its built, never a hidden test nor a visible one's input or output, and a lesson's children's rows", async () => {
    let dsa: { id: string } = { id: "" };
    await published("p-dsa", { built: { tests: visible } }, async () => ({ problemId: (dsa = await problem("p-dsa", code({ tests: visible.map((t) => ({ ...t, weight: 1 })) }))).id }));
    const ref = { sha256: "b".repeat(64), count: 3, hidden: 2, bytes: 90_000, samples: [{ id: "samples-1", input: "1\n", expected: "1\n", hidden: false, weight: 1 }] };
    await published("p-stored", { built: { storedTests: ref } }, async () => ({ problemId: (await problem("p-stored", code({ storedTests: ref }))).id }));
    await published("p-mcq", { type: "mcq", built: { values: { s: 42 } } }, async () => ({ problemId: (await problem("p-mcq", mcq)).id }));
    let q1: { id: string } = { id: "" };
    const prep = new PrepStore(sql);
    await published("l-one", { namespace: "lesson", type: "lesson", item: { slug: "l-one" } }, async () => {
      q1 = await problem("l-one-q1", mcq);
      const lesson = (await prep.saveLesson(A, null, { slug: "l-one", title: "One", body: "Body.", videoUrl: "", estMinutes: 5, published: true }))!;
      return { lessonId: lesson.id, children: { "l-one-q1": q1.id, "l-one-gone": "no-such-row" } };
    });

    const items = await all();
    expect(items.map((i) => [i.namespace, i.slug])).toEqual([
      ["lesson", "l-one"],
      ["problem", "p-dsa"],
      ["problem", "p-mcq"],
      ["problem", "p-stored"],
    ]);
    const [l, d, m, s] = items;
    expect(d!.built).toEqual({ tests: visible.filter((t) => !t.hidden).map(({ input: _, expected: __, ...t }) => t) });
    expect(JSON.stringify(items)).not.toContain("SECRET");
    expect(s!.built).toEqual({ storedTests: ref });
    expect([m!.built, m!.values]).toEqual([{ values: { s: 42 } }, { s: 42 }]);
    expect(d!.row).toMatchObject({ id: dsa.id, text: "Editorial of p-dsa.", textLanguage: "en", translations: {} });
    // What of each row's question its texts in other languages must fit: the ids of the tests shown (inline, else the
    // stored samples), an MCQ's number of options; never a test. None for a lesson.
    expect([d, s, m, l].map((x) => x!.row!.fit)).toEqual([{ shown: ["samples-1", "samples-2"], options: 0 }, { shown: ["samples-1"], options: 0 }, { shown: [], options: 2 }, null]);
    // A child whose row is gone is not listed.
    expect(l!.children).toEqual([
      { slug: "l-one-q1", id: q1.id, title: "l-one-q1", stem: "Which?", editorial: "Editorial of l-one-q1.", textLanguage: "en", translations: {}, fit: { shown: [], options: 2 }, media: [], seen: expect.any(String) },
    ]);
    expect([d, m, s].map((x) => x!.children)).toEqual([[], [], []]);

    // A dry run that traces a visible test: that test's input and output come with it (its doc's inputs), no other's.
    await published("p-traced", { built: { tests: visible }, item: { slug: "p-traced", visuals: [{ id: "walk", data: { input: { test: "samples-2" } } }, { id: "typed", data: { input: { stdin: "9 9\n" } } }] } }, async () => ({
      problemId: (await problem("p-traced", code({ tests: visible.map((t) => ({ ...t, weight: 1 })) }))).id,
    }));
    const traced = (await all()).find((i) => i.slug === "p-traced")!;
    expect(traced.built).toEqual({ tests: [{ id: "samples-1", group: "samples", hidden: false, explanation: "1 + 2 = 3." }, visible[2]] });
    expect(JSON.stringify(traced)).not.toContain("SECRET");
    expect(await all(B)).toEqual([]);
  });

  it("writes a row's text and texts in other languages in one write, only as it was read, and only what fits", async () => {
    let dsa: { id: string } = { id: "" };
    await published("p-dsa", { built: { tests: visible } }, async () => ({ problemId: (dsa = await problem("p-dsa", code({ tests: visible.map((t) => ({ ...t, weight: 1 })) }))).id }));
    const read = async () => (await all())[0]!.row!;
    const first = await read();
    const write = (over: Record<string, unknown>) => store.setLiveText(A, { namespace: "problem", id: dsa.id, seen: first.seen, translations: { "hi-Latn": HI }, ...over });
    // What does not fit is refused before anything is written: a hidden test's explanation, a key no overlay has, the row's own language.
    await expect(write({ translations: { "hi-Latn": { ...HI, tests: { "edge-1": "Chhupa." } } } })).rejects.toThrow(/edge-1: not a test the learner is shown/);
    await expect(write({ translations: { "hi-Latn": { ...HI, expected: "3\n" } } })).rejects.toThrow();
    await expect(write({ translations: { en: HI } })).rejects.toThrow(/its own language/);
    await expect(write({ translations: { "hi-Latn": { ...HI, options: ["a"] } } })).rejects.toThrow(/options: 1 of them, the question has 0/);
    expect(await read()).toEqual(first);
    // The same refusals from the row as read, before any write: what a dry run names (content-reproject.ts).
    const refusal = (translations: Record<string, unknown>) => liveTextRefusal({ namespace: "problem", textLanguage: first.textLanguage, fit: first.fit }, translations as never);
    expect(refusal({ "hi-Latn": { ...HI, tests: { "edge-1": "Chhupa." } } })).toBe("translations.hi-Latn.tests.edge-1: not a test the learner is shown");
    expect(refusal({ "hi-Latn": { ...HI, expected: "3\n" } })).toMatch(/^translations: hi-Latn: /);
    expect(refusal({ en: HI })).toBe("a text in its own language (en)");
    expect(refusal({ "hi-Latn": { ...HI, options: ["a"] } })).toBe("translations.hi-Latn.options: 1 of them, the question has 0");
    expect(refusal({ "hi-Latn": { ...HI, tests: { "samples-1": "1 + 2 = 3.", "samples-2": "5 + 5 = 10." } } })).toBeNull();
    expect(liveTextRefusal({ namespace: "lesson", textLanguage: "en", fit: null }, { "hi-Latn": { title: "Ek", body: "B", stem: "x" } } as never)).toMatch(/^translations: /);

    expect(await write({ text: "New editorial.", translations: { "hi-Latn": { ...HI, tests: { "samples-1": "1 + 2 = 3." } } } })).toBe(true);
    const second = await read();
    expect(second).toMatchObject({ text: "New editorial.", translations: { "hi-Latn": { ...HI, tests: { "samples-1": "1 + 2 = 3." } } } });
    expect(second.seen).not.toBe(first.seen);
    // Read before that write: left, nothing changed.
    expect(await write({ text: "Stale." })).toBe(false);
    // Without a text, the text stays.
    expect(await store.setLiveText(A, { namespace: "problem", id: dsa.id, seen: second.seen, translations: {} })).toBe(true);
    expect(await read()).toMatchObject({ text: "New editorial.", translations: {} });
    // Another organisation's row: not found.
    expect(await store.setLiveText(B, { namespace: "problem", id: dsa.id, seen: (await read()).seen, translations: {} })).toBe(false);

    // A lesson: its body and its overlay, as strict.
    const prep = new PrepStore(sql);
    let lesson: { id: string } = { id: "" };
    await published("l-one", { namespace: "lesson", type: "lesson", item: { slug: "l-one" } }, async () => {
      lesson = (await prep.saveLesson(A, null, { slug: "l-one", title: "One", body: "Body.", videoUrl: "", estMinutes: 5, published: true }))!;
      return { lessonId: lesson.id };
    });
    const row = (await all())[0]!.row!;
    await expect(store.setLiveText(A, { namespace: "lesson", id: lesson.id, seen: row.seen, translations: { "hi-Latn": { title: "Ek", body: "B", stem: "x" } as never } })).rejects.toThrow();
    expect(await store.setLiveText(A, { namespace: "lesson", id: lesson.id, seen: row.seen, text: "New body.", translations: { "hi-Latn": { title: "Ek", body: "Naya body." } } })).toBe(true);
    expect(await prep.lessonBySlug({ orgId: A, actor: "staff" }, "l-one", { withTranslations: true })).toMatchObject({ body: "New body.", translations: { "hi-Latn": { title: "Ek", body: "Naya body." } } });
  });

  it("reads every track with its texts, writes a track's and its modules' only as it was read, and gives each bundle's latest manifest", async () => {
    const prep = new PrepStore(sql);
    const one = await problem("p-one", mcq);
    const trackId = (await prep.saveTrack(A, null, { slug: "dsa-cp", title: "DSA", description: "From the start.", position: 0, published: true, modules: [{ title: "Loops", items: [{ problemId: one.id }] }, { title: "Arrays", items: [] }] }))!;
    const [track] = await store.liveTracks(A);
    expect(track).toMatchObject({ id: trackId, slug: "dsa-cp", title: "DSA", textLanguage: "en", translations: {}, modules: [{ title: "Loops", translations: {} }, { title: "Arrays", translations: {} }] });
    const loops = track!.modules[0]!.id;
    const write = (over: Record<string, unknown>) => store.setTrackTexts(A, { id: trackId, seen: track!.seen, modules: [{ id: loops, translations: { "hi-Latn": { title: "Loops (baar-baar)" } } }], ...over });
    await expect(write({ translations: { en: { title: "DSA", description: "x" } } })).rejects.toThrow(/own language/);
    await expect(write({ translations: { "hi-Latn": { title: "DSA" } } })).rejects.toThrow();
    expect(await write({ translations: { "hi-Latn": { title: "DSA", description: "Shuru se." } } })).toBe(true);
    const [after] = await store.liveTracks(A);
    expect(after).toMatchObject({ translations: { "hi-Latn": { title: "DSA", description: "Shuru se." } }, modules: [{ title: "Loops", translations: { "hi-Latn": { title: "Loops (baar-baar)" } } }, { title: "Arrays", translations: {} }] });
    // Read before: left. Without the track's own, they stay.
    expect(await write({})).toBe(false);
    expect(await store.setTrackTexts(A, { id: trackId, seen: after!.seen, modules: [] })).toBe(true);
    expect((await store.liveTracks(A))[0]!.translations).toEqual({ "hi-Latn": { title: "DSA", description: "Shuru se." } });
    expect(await store.liveTracks(B)).toEqual([]);

    // Manifests: each bundle's latest the checks took, newest first.
    await store.createUpload(A, upload([], { bundleId: "s0", manifest: { bundle_id: "s0", v: 1 } }), at());
    await store.createUpload(A, upload([], { bundleId: "s1", manifest: { bundle_id: "s1", v: 1 } }), at());
    await store.createUpload(A, upload([], { bundleId: "s0", manifest: { bundle_id: "s0", v: 2 } }), at());
    await store.createUpload(A, upload([], { bundleId: "s1", manifest: { bundle_id: "s1", v: 3 }, problems: [{ gate: "manifest", message: "x" }] }), at());
    expect(await store.latestManifests(A)).toEqual([
      { bundle_id: "s0", v: 2 },
      { bundle_id: "s1", v: 1 },
    ]);
    expect(await store.latestManifests(B)).toEqual([]);
  });
});

describe("a page's search fields (migration 0090)", () => {
  const SEO = {
    title: "Two pointers: walk a sorted array from both ends",
    description: "Learn the two pointers pattern on a sorted array: move the left or the right end by what the sum says, and solve pair problems in one pass in C++ and Java.",
    keywords: ["two pointers", "sorted array", "pair sum", "c++ two pointers"],
  };
  const mcq = { id: "q", kind: "mcq", stem: "Which?", maxScore: 1, rubric: [], options: ["a", "b"], correctIndex: 1 } as never;
  const problem = (slug: string, published = true) =>
    new PracticeStore(sql).addProblem(A, { slug, title: slug, question: mcq, difficulty: "easy", tags: [], editorial: "", fromBank: null, position: 0, published });

  it("checks the fields as the item's schema has them, and reads a row's back only in that shape", () => {
    expect(seoOf(SEO)).toEqual(SEO);
    expect(seoOf(null)).toBeNull();
    expect(seoOf({ ...SEO, canonical: "x" })).toBeNull();
    expect(seoOf({ ...SEO, title: "Short" })).toBeNull();
    expect(seoOf({ ...SEO, description: "Too short." })).toBeNull();
    expect(seoOf({ ...SEO, keywords: ["one", "two", "three"] })).toBeNull();
    expect(seoOf({ ...SEO, keywords: [...SEO.keywords, "Two Pointers"] })).toBeNull();
    expect(seoOf({ ...SEO, keywords: [...SEO.keywords.slice(1), "two, pointers"] })).toBeNull();
    expect(contentSeo.safeParse({ ...SEO, keywords: Array.from({ length: 9 }, (_, i) => `keyword ${i}`) }).success).toBe(false);
  });

  it("writes a row's seo, only what fits, leaves its updated_at, and serves a scope only the pages it may read", async () => {
    const p = await problem("two-pointers");
    const hidden = await problem("not-yet", false);
    const lesson = (await new PrepStore(sql).saveLesson(A, null, { slug: "call-stack", title: "The call stack", body: "Body.", videoUrl: "", estMinutes: 5, published: true }))!;
    const stamp = async () => (await new PracticeStore(sql).problemBySlug({ orgId: A, actor: "staff" }, "two-pointers"))!.updatedAt;
    const before = await stamp();

    expect(await store.setSeo(A, { namespace: "problem", id: p.id, seo: SEO })).toBe(true);
    expect(await store.setSeo(A, { namespace: "problem", id: hidden.id, seo: SEO })).toBe(true);
    expect(await store.setSeo(A, { namespace: "lesson", id: lesson.id, seo: { ...SEO, title: "The call stack, frame by frame" } })).toBe(true);
    await expect(store.setSeo(A, { namespace: "problem", id: p.id, seo: { ...SEO, title: "x" } })).rejects.toThrow();
    expect(await stamp()).toBe(before);
    // Another organisation's row, or none: false, nothing written.
    expect(await store.setSeo(B, { namespace: "problem", id: p.id, seo: null })).toBe(false);
    expect(await store.setSeo(A, { namespace: "lesson", id: p.id, seo: null })).toBe(false);

    const staff = { orgId: A, actor: "staff" as const };
    expect(await store.pageSeo(staff, "problem", ["two-pointers", "not-yet", "no-such"])).toEqual(new Map([["two-pointers", SEO], ["not-yet", SEO]]));
    // A learner, signed in or not: the published ones alone.
    for (const learnerId of [null, "learner-1"]) {
      expect(await store.pageSeo({ orgId: A, actor: "learner", learnerId }, "problem", ["two-pointers", "not-yet"])).toEqual(new Map([["two-pointers", SEO]]));
      expect(await store.pageSeo({ orgId: A, actor: "learner", learnerId }, "lesson", ["call-stack", "two-pointers"])).toEqual(new Map([["call-stack", { ...SEO, title: "The call stack, frame by frame" }]]));
    }
    expect(await store.pageSeo({ orgId: B, actor: "learner", learnerId: null }, "problem", ["two-pointers"])).toEqual(new Map());
    expect(await store.pageSeo(staff, "problem", [])).toEqual(new Map());

    // Cleared with null.
    expect(await store.setSeo(A, { namespace: "problem", id: p.id, seo: null })).toBe(true);
    expect(await store.pageSeo(staff, "problem", ["two-pointers"])).toEqual(new Map());
  });
});
