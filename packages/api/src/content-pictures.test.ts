import { createHash } from "node:crypto";
import type { PGlite } from "@electric-sql/pglite";
import { strToU8, zipSync, type Zippable } from "fflate";
import sharp from "sharp";
import { afterEach, describe, expect, it } from "vitest";
import { orgId, type OrgId } from "@parikshaa/core";
import { ContentMediaStore, ContentStore, IdentityStore, pgliteExecutor, PracticeStore, practiceStaff, PrepStore } from "@parikshaa/store";
import { MEDIA_PIPELINE, MediaEncoder, type EncodedPicture } from "./content-media-encode.js";
import { reprojectLive } from "./content-reproject.js";
import { ContentUploads, type UploadMedia } from "./content-uploads.js";
import { dsaItem, fakeRunner, lessonItem, MANIFEST, mcqItem } from "./testing/content-fixtures.js";
import { freshDatabase } from "./testing/harness.js";

/**
 * Pictures in an upload (plan P18, P20b; docs/learn/launch/F3-media.md §3.3, §3.5; lane 3A): a ZIP's pictures are
 * read at intake by their headers only and kept with the upload; the worker phase encodes each (the real encoder, in
 * its child process) into the library once; publishing makes each picture a use of the row its text shows it on,
 * behind that text's lock, and an MCQ's images its question's. The library's bytes go in its rows here (no bucket):
 * development and CI.
 */

const ORG: OrgId = orgId("org-pictures");
const actor = { orgId: ORG, id: "staff-1", name: "Asha Rao" };

let db: PGlite;
let opened: PGlite | undefined;
afterEach(async () => {
  await opened?.close();
  opened = undefined;
});

/** A picture of one colour: a different colour is a different file. */
const png = (r: number, g: number, b: number, width = 320, height = 200) => sharp({ create: { width, height, channels: 3, background: { r, g, b } } }).png().toBuffer();

/** An encoder that makes a small stand-in WebP at once (the real one is a child process a picture): for the timing and the many. */
const quick: UploadMedia["encoder"] = {
  encode: async (_org: string, input: Uint8Array): Promise<EncodedPicture> => {
    const sourceSha256 = createHash("sha256").update(input).digest("hex");
    const bytes = Buffer.concat([Buffer.from("RIFF0000WEBP"), Buffer.from(sourceSha256, "hex")]);
    return { pipeline: MEDIA_PIPELINE, mime: "image/webp", from: "png", large: { width: 320, height: 200, bytes, sha256: createHash("sha256").update(bytes).digest("hex") }, small: null, sourceSha256, warnings: [] };
  },
};

async function setUp(media: "real" | "quick" | "none" = "real", options: { readonly limits?: ConstructorParameters<typeof ContentUploads>[0]["limits"]; readonly log?: (line: string) => void } = {}) {
  db = await freshDatabase();
  opened = db;
  const sql = pgliteExecutor(db);
  await new IdentityStore(sql).createOrganisation(ORG, "Pictures");
  const practice = new PracticeStore(sql);
  await practice.saveSite({ orgId: ORG, slug: "learn", title: "Learn", welcome: "", open: true });
  await db.exec("SET ROLE parikshaa_app");
  const library = new ContentMediaStore(sql);
  const uploads = new ContentUploads({
    store: new ContentStore(sql),
    practice,
    prep: new PrepStore(sql),
    run: fakeRunner().run,
    media: media === "none" ? null : { store: library, blobs: null, encoder: media === "real" ? new MediaEncoder() : quick },
    ...(options.limits === undefined ? {} : { limits: options.limits }),
    ...(options.log === undefined ? {} : { log: options.log }),
  });
  return { uploads, practice, library, content: new ContentStore(sql), prep: new PrepStore(sql) };
}

/** As owner, outside the row policies. */
async function asOwner<T>(text: string, params: unknown[] = []): Promise<T[]> {
  await db.exec(`RESET ROLE`);
  const out = await db.query<T>(text, params);
  await db.exec(`SET ROLE parikshaa_app`);
  return out.rows;
}

/** A ZIP of the items (one JSON file each), the manifest and the pictures. */
const zip = (items: readonly unknown[], pictures: Readonly<Record<string, Uint8Array>>) =>
  zipSync({
    "manifest.json": strToU8(JSON.stringify({ schema: "parikshaa.content/bundle@1", manifest: MANIFEST })),
    ...Object.fromEntries(items.map((item, i) => [`item-${i + 1}.json`, strToU8(JSON.stringify(item))])),
    ...pictures,
  } as Zippable);

const ALT = { grid: "A three by three grid with the start in the top left corner.", steps: "The grid again, with the path the answer walks drawn on it.", chart: "A bar chart of mangoes sold in four months.", stack: "A call stack with main at the bottom and fib on top." };

/** A DSA problem whose statement shows one picture and whose editorial shows another; an MCQ with a picture by its stem; a lesson that shows one in a section and in its first quiz question. */
function pictured(version = 1) {
  const dsa = dsaItem({
    version,
    statement: `${dsaItem().statement}\n\n[[img:grid]]`,
    editorial: `${dsaItem().editorial}\n\n[[img:steps]]`,
    media: [
      { key: "grid", file: "media/grid.png", alt: ALT.grid },
      { key: "steps", file: "media/steps.png", alt: ALT.steps, caption: "The path, step by step." },
    ],
  });
  const mcq = mcqItem({ version, images: [{ file: "media/chart.png", alt: ALT.chart }] });
  const base = lessonItem();
  const lesson = lessonItem({
    version,
    sections: base.sections.map((s, i) => (i === 0 ? { ...s, body: `${s.body}\n\n[[img:stack]]` } : s)),
    quiz: base.quiz.map((q, i) => (i === 0 ? { ...q, stem: `${q.stem}\n\n[[img:stack]]` } : q)),
    media: [{ key: "stack", file: "media/stack.png", alt: ALT.stack }],
  });
  return [dsa, mcq, lesson];
}

async function pictures() {
  return { "media/grid.png": await png(200, 40, 40), "media/steps.png": await png(40, 200, 40), "media/chart.png": await png(40, 40, 200), "media/stack.png": await png(120, 120, 0) };
}

async function check(uploads: ContentUploads, bytes: Uint8Array) {
  const up = await uploads.upload(actor, { name: "bundle.zip", bytes });
  await uploads.idle(ORG);
  return (await uploads.detail(ORG, up.id)).items;
}

const uses = () =>
  asOwner<{ owner: string; ref_key: string; locked_with: string; tier: string; alt: unknown; caption: unknown; item_version: number }>(
    `SELECT coalesce(p.slug, l.slug) AS owner, u.ref_key, u.locked_with, u.tier, u.alt, u.caption, u.item_version
       FROM content_media_uses u LEFT JOIN practice_problems p ON p.org_id = u.org_id AND p.id = u.problem_id LEFT JOIN prep_lessons l ON l.org_id = u.org_id AND l.id = u.lesson_id
      ORDER BY 1, 2`,
  );

describe("pictures in an upload (P18)", () => {
  it("reads a ZIP's pictures at intake, encodes each in the worker phase into the library once, and keeps a draft's by hash", async () => {
    const { uploads, library, content } = await setUp("real");
    const items = await check(uploads, zip(pictured(), await pictures()));
    expect(items.map((i) => [i.slug, i.status, i.problems])).toEqual([
      ["list-total", "passed", []],
      ["apt-quant-two-numbers", "passed", []],
      ["os-what-a-process-is", "passed", []],
    ]);
    // Four pictures, each once, as WebP; their files gone from the upload once its items were checked.
    const kept = (await library.library(ORG)).entries;
    expect(kept).toHaveLength(4);
    for (const k of kept) expect(k).toMatchObject({ mime: "image/webp", width: 320, height: 200, stored: "inline", pipeline: MEDIA_PIPELINE });
    expect(await asOwner(`SELECT count(*)::int AS n FROM content_upload_files`)).toEqual([{ n: 0 }]);
    // The draft names them by hash, and so does its built, by key.
    const dsa = (await content.item(ORG, "problem", "list-total"))!;
    const built = (dsa.built as { media: Record<string, { sha256: string }> }).media;
    expect(Object.keys(built).sort()).toEqual(["grid", "steps"]);
    expect((await asOwner<{ media: string[] }>(`SELECT media FROM content_items WHERE slug = 'list-total'`))[0]!.media.map((m) => m.trim()).sort()).toEqual([built.grid!.sha256, built.steps!.sha256].sort());
    // The same files again: nothing encoded again, nothing new in the library.
    const again = await check(uploads, zip(pictured(2), await pictures()));
    expect(again.map((i) => i.status)).toEqual(["passed", "passed", "passed"]);
    expect((await library.library(ORG)).entries).toHaveLength(4);
  });

  it("publishes each picture as a use behind its text's lock: the statement's open, the editorial's with it, the lesson's and its quiz's with the lesson; an MCQ's images are its question's", async () => {
    const { uploads, practice } = await setUp("real");
    const up = await uploads.upload(actor, { name: "bundle.zip", bytes: zip(pictured(), await pictures()) });
    await uploads.idle(ORG);
    expect((await uploads.publish(actor, up.id)).refused).toEqual([]);
    expect(await uses()).toEqual([
      { owner: "apt-quant-two-numbers", ref_key: "stem-1", locked_with: "statement", tier: "public", alt: { en: ALT.chart }, caption: {}, item_version: 1 },
      { owner: "list-total", ref_key: "grid", locked_with: "statement", tier: "public", alt: { en: ALT.grid }, caption: {}, item_version: 1 },
      { owner: "list-total", ref_key: "steps", locked_with: "editorial", tier: "public", alt: { en: ALT.steps }, caption: { en: "The path, step by step." }, item_version: 1 },
      { owner: "os-what-a-process-is", ref_key: "stack", locked_with: "lesson", tier: "public", alt: { en: ALT.stack }, caption: {}, item_version: 1 },
      { owner: "os-what-a-process-is-q1", ref_key: "stack", locked_with: "lesson", tier: "public", alt: { en: ALT.stack }, caption: {}, item_version: 1 },
    ]);
    // The markers stay in the text; the MCQ's question names its picture by hash.
    const problem = (await practice.problemBySlug(practiceStaff(ORG), "list-total"))!;
    expect(problem.question.stem).toContain("[[img:grid]]");
    expect(problem.editorial).toContain("[[img:steps]]");
    const mcq = (await practice.problemBySlug(practiceStaff(ORG), "apt-quant-two-numbers"))!;
    const chart = (await asOwner<{ sha256: string }>(`SELECT u.sha256 FROM content_media_uses u WHERE u.ref_key = 'stem-1'`))[0]!.sha256;
    expect(mcq.question.images).toEqual([{ media: chart, alt: ALT.chart }]);

    // A new version without the statement's picture: its use goes, and the picture is released for the sweep.
    const [dsa] = pictured(2);
    const without = { ...dsa, statement: dsaItem().statement, media: (dsa as unknown as { media: { key: string }[] }).media.filter((m) => m.key !== "grid") };
    const next = await uploads.upload(actor, { name: "v2.zip", bytes: zip([without], { "media/steps.png": (await pictures())["media/steps.png"] }) });
    await uploads.idle(ORG);
    expect((await uploads.publish(actor, next.id)).refused).toEqual([]);
    expect((await uses()).filter((u) => u.owner === "list-total").map((u) => [u.ref_key, u.item_version])).toEqual([["steps", 2]]);
    const released = await asOwner<{ name: string; released: boolean }>(`SELECT name, released_at IS NOT NULL AS released FROM content_media ORDER BY name`);
    expect(released).toContainEqual({ name: "grid", released: true });
    expect(released).toContainEqual({ name: "steps", released: false });
    // Re-projecting finds every use as publishing writes it: the problem's, the MCQ's, the lesson's and its quiz's.
    const dry = await reprojectLive({ content: new ContentStore(pgliteExecutor(db)), orgId: ORG, dryRun: true });
    expect([dry.problems.rows, dry.problems.differ, dry.lessons.rows, dry.lessons.differ, dry.children.differ, dry.failed]).toEqual([2, 0, 1, 0, 0, 0]);
  });

  it("fails only the item whose picture is refused: not a picture, a file taken down (M2b), a library picture it does not have (M10)", async () => {
    const { uploads, library } = await setUp("quick");
    const file = await png(10, 20, 30);
    // A picture taken down: its source is on the blocklist.
    const first = await check(uploads, zip([dsaItem({ statement: `${dsaItem().statement}\n\n[[img:grid]]`, media: [{ key: "grid", file: "media/grid.png", alt: ALT.grid }] })], { "media/grid.png": file }));
    expect(first[0]!.status).toBe("passed");
    const [kept] = (await library.library(ORG)).entries;
    await library.block(ORG, kept!.sha256, { id: "staff-1", name: "Asha Rao" }, { reason: "Not ours to use" });

    const takenDown = dsaItem({ slug: "taken-down", title: "Taken down", version: 1, statement: `${dsaItem().statement}\n\n[[img:grid]]`, media: [{ key: "grid", file: "media/grid.png", alt: ALT.grid }] });
    const notAPicture = mcqItem({ slug: "not-a-picture", title: "Not a picture", images: [{ file: "media/fake.png", alt: ALT.chart }] });
    const missing = mcqItem({ slug: "library-gone", title: "A library picture it does not have", images: [{ media: "f".repeat(64), alt: ALT.chart }] });
    const fine = lessonItem();
    const items = await check(uploads, zip([takenDown, notAPicture, missing, fine], { "media/grid.png": file, "media/fake.png": strToU8("<svg xmlns='http://www.w3.org/2000/svg'/>") }));
    const by = (slug: string) => items.find((i) => i.slug === slug)!;
    expect(by("taken-down")).toMatchObject({ status: "failed", problems: [{ gate: "media", message: "media[grid]: media/grid.png was taken down; it cannot be used again" }] });
    expect(by("not-a-picture").status).toBe("failed");
    expect(by("not-a-picture").problems.map((p) => p.message).join("\n")).toMatch(/images\[0\]: media\/fake\.png is an SVG/);
    expect(by("library-gone")).toMatchObject({ status: "failed", problems: [{ gate: "media", message: "images[0]: no picture with that hash in the library; include the file" }] });
    expect(by(fine.slug).status).toBe("passed");
  });

  it("hashes each picture file into its item: the same JSON with another picture is new content, the same one is skipped", async () => {
    const { uploads, library } = await setUp("quick");
    const files = async (c: number) => ({ "media/stack.png": await png(c, 99, 99) });
    const [, , lesson] = pictured();
    const first = await check(uploads, zip([lesson], await files(10)));
    expect(first.map((i) => i.status)).toEqual(["passed"]);
    expect((await check(uploads, zip([lesson], await files(10)))).map((i) => i.status)).toEqual(["skipped"]);
    const redrawn = await check(uploads, zip([lesson], await files(200)));
    expect(redrawn.map((i) => i.status)).toEqual(["passed"]);
    expect(redrawn[0]!.hash).not.toBe(first[0]!.hash);
    expect((await library.library(ORG)).entries).toHaveLength(2);
  });

  it("refuses an item with a picture where the server keeps none (no bucket in production), and takes the rest", async () => {
    const { uploads } = await setUp("none");
    const items = await check(uploads, zip(pictured(), await pictures()));
    for (const i of items) expect(i).toMatchObject({ status: "failed", problems: [{ gate: "media", message: expect.stringContaining("this server keeps no pictures yet") }] });
    const plain = await check(uploads, zip([dsaItem({ slug: "no-pictures", title: "No pictures" })], {}));
    expect(plain[0]!.status).toBe("passed");
  });

  it("answers a ZIP of 60 pictures in under 2 s, and fills the report in later (F3-A8)", async () => {
    const { uploads, library } = await setUp("quick");
    const files: Record<string, Uint8Array> = {};
    // Twenty in each of a problem's statement, a question's stem and a lesson's first section.
    const sets = await Promise.all(
      [0, 1, 2].map(async (n) => {
        const media = [];
        for (let k = 0; k < 20; k++) {
          files[`media/p-${n}-${k}.png`] = await png(n * 40 + 10, k * 10, 99, 64, 48);
          media.push({ key: `p-${k}`, file: `media/p-${n}-${k}.png`, alt: `Picture ${k} of the set ${n}, a plain coloured block.` });
        }
        return { media, markers: media.map((m) => `[[img:${m.key}]]`).join("\n\n") };
      }),
    );
    const [a, b, c] = sets as [(typeof sets)[0], (typeof sets)[0], (typeof sets)[0]];
    const lesson = lessonItem();
    const items = [
      dsaItem({ statement: `${dsaItem().statement}\n\n${a.markers}`, media: a.media }),
      mcqItem({ stem: `${mcqItem().stem}\n\n${b.markers}`, media: b.media }),
      lessonItem({ sections: lesson.sections.map((s, i) => (i === 0 ? { ...s, body: `${s.body}\n\n${c.markers}` } : s)), media: c.media }),
    ];
    const bytes = zip(items, files);
    const started = Date.now();
    const up = await uploads.upload(actor, { name: "many.zip", bytes });
    expect(Date.now() - started).toBeLessThan(2000);
    // Waiting for the worker (the first may be taken already), none refused.
    expect(up.items.map((i) => [["pending", "checking"].includes(i.status), i.problems])).toEqual([[true, []], [true, []], [true, []]]);
    await uploads.idle(ORG);
    expect((await uploads.detail(ORG, up.id)).items.map((i) => i.status)).toEqual(["passed", "passed", "passed"]);
    expect((await library.library(ORG, { limit: 100 })).entries).toHaveLength(60);
  });
});

/** Grey noise, PNG at no compression: a 1200 x 1200 picture of about 4.3 MB, under a file's 5 MB, every one its own. */
const noise = () => sharp({ create: { width: 1200, height: 1200, channels: 3, background: { r: 0, g: 0, b: 0 }, noise: { type: "gaussian", mean: 128, sigma: 60 } } }).png({ compressionLevel: 0 }).toBuffer();

/** A stage folder as the repository's import reads it (content-import.ts readFolder): items below their chapter folders, each file by its path. */
const stage = (items: readonly { readonly file: string; readonly item: unknown }[], assets: Readonly<Record<string, Uint8Array>>): Parameters<ContentUploads["importBundle"]>[1] => ({
  manifest: MANIFEST,
  problems: [],
  items: items.map((i) => ({ ...i, problems: [] })),
  assets: new Map(Object.entries(assets)),
});

describe("pictures in the repository's import (a stage folder)", () => {
  it("holds it to the bundle's picture limits a chapter at a time: a chapter over them fails alone", async () => {
    const { uploads } = await setUp("quick");
    const keys = ["n1", "n2", "n3", "n4", "n5"];
    const heavy = dsaItem({
      slug: "pic-heavy",
      title: "Heavy pictures",
      statement: `${dsaItem().statement}\n\n${keys.map((k) => `[[img:${k}]]`).join("\n\n")}`,
      media: keys.map((k) => ({ key: k, file: `media/${k}.png`, alt: `Grey noise, picture ${k} of five, dots all over.` })),
    });
    const [, , lesson] = pictured();
    const files: Record<string, Uint8Array> = { "ch-b/lessons/os/media/stack.png": await png(120, 120, 0) };
    for (const k of keys) files[`ch-a/problems/pic-heavy/media/${k}.png`] = await noise();
    // Five pictures of about 4.3 MB: over a bundle's 18 MB in the one chapter, which a console ZIP would refuse whole.
    const up = await uploads.importBundle(actor, stage([{ file: "ch-a/problems/pic-heavy/item.json", item: heavy }, { file: "ch-b/lessons/os/item.json", item: lesson }], files), { name: "S9", bytes: 1 }, { gates: "full" });
    expect(up.problems).toEqual([]);
    await uploads.idle(ORG);
    const items = (await uploads.detail(ORG, up.id)).items;
    expect(items.find((i) => i.slug === "pic-heavy")).toMatchObject({ status: "failed", problems: [{ gate: "media", message: expect.stringMatching(/^the chapter ch-a: the bundle's pictures are [\d.]+ MB together; at most 18\.0 MB/) }] });
    expect(items.find((i) => i.slug === "os-what-a-process-is")?.status).toBe("passed");
    // Only the waiting item's file was kept for the worker, and gone once it was encoded.
    expect(await asOwner(`SELECT count(*)::int AS n FROM content_upload_files`)).toEqual([{ n: 0 }]);
  });

  it("keeps at most its own limit of new picture files in one import: over it, the import is refused whole and says how to bring them", async () => {
    const { uploads } = await setUp("quick", { limits: { repoPictureBytes: 100 } });
    const [dsa, , lesson] = pictured();
    const files: Readonly<Record<string, Uint8Array>> = await pictures();
    const at = (dir: string, names: readonly string[]) => Object.fromEntries(names.map((n) => [`${dir}/media/${n}`, files[`media/${n}`]!]));
    const up = await uploads.importBundle(
      actor,
      stage([{ file: "ch-a/problems/list-total/item.json", item: dsa }, { file: "ch-b/lessons/os/item.json", item: lesson }], { ...at("ch-a/problems/list-total", ["grid.png", "steps.png"]), ...at("ch-b/lessons/os", ["stack.png"]) }),
      { name: "S9", bytes: 1 },
      { gates: "full" },
    );
    expect(up.problems).toEqual([{ gate: "media", message: expect.stringMatching(/^the folder's new pictures are [\d.]+ MiB together; one import keeps at most 0\.0 MiB until they are encoded: upload its chapters from the console/) }]);
    expect(up.items.map((i) => i.status)).toEqual(["failed", "failed"]);
    expect(await asOwner(`SELECT count(*)::int AS n FROM content_upload_files`)).toEqual([{ n: 0 }]);
  });
});

describe("publishing pictures (P20b)", () => {
  it("refuses an item whose picture was taken down since its check, before anything of it is written; the rest go live", async () => {
    const { uploads, library, content, practice } = await setUp("quick");
    const up = await uploads.upload(actor, { name: "bundle.zip", bytes: zip(pictured(), await pictures()) });
    await uploads.idle(ORG);
    const grid = ((await content.item(ORG, "problem", "list-total"))!.built as { media: Record<string, { sha256: string }> }).media.grid!.sha256;
    await library.block(ORG, grid, { id: "staff-1", name: "Asha Rao" }, { reason: "Not ours to use" });
    const result = await uploads.publish(actor, up.id);
    expect(result.refused).toEqual([{ namespace: "problem", slug: "list-total", message: "Its pictures cannot be shown (the picture grid was taken down since its check); upload a new version without that picture, or with another one" }]);
    expect(result.published.map((p) => p.slug).sort()).toEqual(["apt-quant-two-numbers", "os-what-a-process-is"]);
    expect(await practice.problemBySlug(practiceStaff(ORG), "list-total")).toBeNull();
    expect((await uses()).map((u) => u.owner)).not.toContain("list-total");
  });

  it("writes a row's pictures apart from its dry runs: a picture write that fails costs the lesson nothing else, and re-projecting writes it", async () => {
    const lines: string[] = [];
    const { uploads, content, practice, prep } = await setUp("quick", { log: (line) => lines.push(line) });
    const run = {
      id: "fib-stack",
      kind: "dry-run",
      alt: "The call stack while fib(2) runs.",
      data: {
        schema: "parikshaa.visual/frames@1",
        layers: [{ id: "stack", layer: "array", label: "call stack (bottom to top)" }],
        frames: [
          { step: "call", caption: "main calls fib(2). Its frame goes on the stack.", state: { stack: { cells: ["fib(2)"], active: 0 } } },
          { step: "return", caption: "fib(2) returns 1.", state: { stack: { cells: ["fib(2)"], active: 0 } } },
        ],
      },
    };
    const [, , pictureLesson] = pictured();
    const lesson = { ...(pictureLesson as { sections: { visual?: unknown }[] }), sections: (pictureLesson as { sections: { visual?: unknown }[] }).sections.map((s, i) => (i === 1 ? { ...s, visual: run } : s)) };
    const up = await uploads.upload(actor, { name: "lesson.zip", bytes: zip([lesson], { "media/stack.png": (await pictures())["media/stack.png"] }) });
    await uploads.idle(ORG);
    await asOwner(`REVOKE INSERT ON content_media_uses FROM parikshaa_app`);
    expect((await uploads.publish(actor, up.id)).refused).toEqual([]);
    // The dry run is drawn: its marker and its row. The pictures' markers stay, without their uses (a reader gets their alt).
    const body = (await prep.lessonBySlug(practiceStaff(ORG), "os-what-a-process-is"))!.body;
    expect(body).toContain("\n\n[[visual:fib-stack]]\n\n");
    expect(body).toContain("[[img:stack]]");
    expect(await asOwner(`SELECT visual_key FROM content_visuals`)).toEqual([{ visual_key: "fib-stack" }]);
    expect(await uses()).toEqual([]);
    expect(lines.filter((l) => l.includes("could not be written"))).toEqual([
      expect.stringMatching(/^org-pictures: lesson os-what-a-process-is v1: its 1 pictures could not be written \(.+\); published with each as its alt text: re-projecting writes them/),
      expect.stringMatching(/^org-pictures: problem os-what-a-process-is-q1 v1: its 1 pictures could not be written/),
    ]);

    // Re-projecting writes them, the lesson's and its quiz problem's, and then nothing.
    await asOwner(`GRANT INSERT ON content_media_uses TO parikshaa_app`);
    const stores = { content, practice, prep, orgId: ORG };
    const dry = await reprojectLive({ ...stores, dryRun: true });
    expect([dry.lessons, dry.children]).toMatchObject([
      { differ: 1, media: 1, text: 0, visuals: 0, edited: 0 },
      { differ: 1, media: 1, translations: 0, edited: 0 },
    ]);
    const wrote = await reprojectLive({ ...stores, dryRun: false });
    expect([wrote.lessons.rewritten, wrote.children.rewritten, wrote.failed]).toEqual([1, 1, 0]);
    expect((await uses()).map((u) => [u.owner, u.ref_key, u.locked_with, u.item_version])).toEqual([
      ["os-what-a-process-is", "stack", "lesson", 1],
      ["os-what-a-process-is-q1", "stack", "lesson", 1],
    ]);
    const again = await reprojectLive({ ...stores, dryRun: true });
    expect([again.lessons.differ, again.children.differ]).toEqual([0, 0]);
  });
});

