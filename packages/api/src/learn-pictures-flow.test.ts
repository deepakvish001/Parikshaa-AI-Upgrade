import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { strToU8, zipSync, type Zippable } from "fflate";
import sharp from "sharp";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { pgliteExecutor } from "@parikshaa/store";
import type { ContentUploads } from "./content-uploads.js";
import { dsaItem, fakeRunner, lessonItem, MANIFEST, mcqItem } from "./testing/content-fixtures.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * Wave 3 end to end through the routes (STAGING-FINISH §4 wave 3): a ZIP with pictures uploaded and published from the
 * console (lane 3A: intake, the worker's encoder, picture uses behind their locks), then read as Learn reads it
 * (lane 3B: `embeds=1` keeps the markers, `media` lists each picture, the picture routes serve it), in the shape the web
 * reads (lane 3C: packages/web/src/practice/client.ts `LearnMedia`). The server keeps the pictures in the library's
 * rows, as development and CI do (no learn-media bucket; production refuses them until it has one, plan O28).
 */

const L = "/practice/learn";
/** client.ts `LearnMedia`: exactly these fields, no more. */
const CLIENT_FIELDS = ["alt", "caption", "height", "key", "small", "url", "width"];
const ALT = { grid: "A three by three grid with the start in the top left corner.", steps: "The grid again, with the path the answer walks.", chart: "A bar chart of mangoes sold in four months.", stack: "A call stack with main at the bottom." };

let db: PGlite;
let app: FastifyInstance;
let uploads: ContentUploads;
let owner: string;

beforeEach(async () => {
  db = await freshDatabase();
  let identity;
  ({ app, identity, contentUploads: uploads } = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic, runner: { run: fakeRunner().run } }));
  const org = await addOrganisation(identity, "org-a", "Parikshaa");
  await addStaff(identity, org, "owner@parikshaa.test", "owner", "Asha Rao");
  await db.exec(`SET ROLE parikshaa_app`);
  owner = await signIn(app, "owner@parikshaa.test");
  await enrolTotp(app, owner);
  const site = await app.inject({ method: "PUT", url: "/practice-admin/site", headers: bearer(owner), payload: { slug: "learn", title: "Parikshaa Learn", welcome: "", open: true } });
  expect(site.statusCode, site.payload).toBe(200);
});

afterEach(async () => {
  await app.close();
  await db.close();
});

/** A picture of one colour, 1200 px wide: large enough for an 800 px copy. */
const png = (r: number, g: number, b: number) => sharp({ create: { width: 1200, height: 600, channels: 3, background: { r, g, b } } }).png().toBuffer();

/** A DSA problem with a picture in its statement and one in its editorial, an MCQ with a figure, a lesson with one in a section and its first quiz question. */
async function bundle(): Promise<Uint8Array> {
  const dsa = dsaItem({
    statement: `${dsaItem().statement}\n\n[[img:grid]]`,
    editorial: `${dsaItem().editorial}\n\n[[img:steps]]`,
    media: [
      { key: "grid", file: "media/grid.png", alt: ALT.grid },
      { key: "steps", file: "media/steps.png", alt: ALT.steps, caption: "The path, step by step." },
    ],
  });
  const mcq = mcqItem({ images: [{ file: "media/chart.png", alt: ALT.chart }] });
  const base = lessonItem();
  const lesson = lessonItem({
    sections: base.sections.map((s: { body: string }, i: number) => (i === 0 ? { ...s, body: `${s.body}\n\n[[img:stack]]` } : s)),
    quiz: base.quiz.map((q: { stem: string }, i: number) => (i === 0 ? { ...q, stem: `${q.stem}\n\n[[img:stack]]` } : q)),
    media: [{ key: "stack", file: "media/stack.png", alt: ALT.stack }],
  });
  return zipSync({
    "manifest.json": strToU8(JSON.stringify({ schema: "parikshaa.content/bundle@1", manifest: MANIFEST })),
    ...Object.fromEntries([dsa, mcq, lesson].map((item, i) => [`item-${i + 1}.json`, strToU8(JSON.stringify(item))])),
    "media/grid.png": await png(200, 40, 40),
    "media/steps.png": await png(40, 200, 40),
    "media/chart.png": await png(40, 40, 200),
    "media/stack.png": await png(120, 120, 0),
  } as Zippable);
}

const get = (url: string) => app.inject({ method: "GET", url });
async function json(url: string) {
  const res = await get(url);
  expect(res.statusCode, `${url}: ${res.payload}`).toBe(200);
  return res.json();
}
/** A listed picture's both copies, from the address the page gave: served, as WebP. */
async function served(media: { url: string; small: { url: string } | null }) {
  for (const url of [media.url, ...(media.small === null ? [] : [media.small.url])]) {
    const res = await get(url);
    expect(res.statusCode, `${url}: ${res.payload}`).toBe(200);
    expect(res.headers["content-type"]).toBe("image/webp");
    expect(res.rawPayload.subarray(8, 12).toString("latin1")).toBe("WEBP");
  }
}

describe("pictures from a console upload to Learn's page (lanes 3A, 3B, 3C)", () => {
  it("publishes an upload's pictures and serves each with its page, behind its lock, in the web's shape", async () => {
    const sent = await app.inject({ method: "POST", url: "/practice-admin/content/uploads", headers: bearer(owner), payload: { name: "bundle.zip", file: Buffer.from(await bundle()).toString("base64") } });
    expect(sent.statusCode, sent.payload).toBe(201);
    await uploads.idle("org-a" as never);
    const checked = (await app.inject({ method: "GET", url: `/practice-admin/content/uploads/${sent.json().id}`, headers: bearer(owner) })).json();
    expect(checked.items.map((i: { slug: string; status: string; problems: unknown[] }) => [i.slug, i.status, i.problems])).toEqual([
      ["list-total", "passed", []],
      ["apt-quant-two-numbers", "passed", []],
      ["os-what-a-process-is", "passed", []],
    ]);
    const published = await app.inject({ method: "POST", url: "/practice-admin/content/publish", headers: bearer(owner), payload: { upload: sent.json().id } });
    expect(published.statusCode, published.payload).toBe(200);
    expect(published.json().refused).toEqual([]);

    // The DSA problem, signed out: the statement's picture, open, its marker kept; the editorial's not (locked).
    const problem = await json(`${L}/problems/list-total?embeds=1`);
    expect(problem.question.stem).toContain("[[img:grid]]");
    expect(problem.media.map((m: { key: string }) => m.key)).toEqual(["grid"]);
    const grid = problem.media[0];
    expect(Object.keys(grid).sort()).toEqual(CLIENT_FIELDS);
    expect(grid).toMatchObject({ key: "grid", url: expect.stringMatching(/^\/api\/learn-media\/[0-9a-f]{64}\.webp$/), width: 1200, height: 600, alt: ALT.grid, caption: null });
    expect(grid.small).toEqual({ url: grid.url.replace(".webp", "-800.webp"), width: 800, height: 400 });
    await served(grid);
    // Without embeds (any reader but Learn): the alt in the marker's place, never a marker.
    const plain = await json(`${L}/problems/list-total`);
    expect(plain.question.stem).not.toContain("[[img:");
    expect(plain.question.stem).toContain(ALT.grid);

    // The MCQ's figure under its stem, no marker: listed as stem-1, open.
    const mcq = await json(`${L}/problems/apt-quant-two-numbers?embeds=1`);
    expect(mcq.media).toEqual([{ key: "stem-1", url: expect.stringMatching(/^\/api\/learn-media\/[0-9a-f]{64}\.webp$/), width: 1200, height: 600, small: expect.objectContaining({ width: 800 }), alt: ALT.chart, caption: null }]);
    await served(mcq.media[0]);

    // The lesson, signed out: its picture and its quiz question's own, each signed, the markers kept.
    const lesson = await json(`${L}/lessons/os-what-a-process-is?embeds=1`);
    expect(lesson.body).toContain("[[img:stack]]");
    expect(lesson.media.map((m: { key: string }) => m.key)).toEqual(["stack"]);
    expect(Object.keys(lesson.media[0]).sort()).toEqual(CLIENT_FIELDS);
    expect(lesson.media[0].url).toMatch(/^\/api\/learn-media\/s\/[0-9a-f]{64}\.webp\?/);
    await served(lesson.media[0]);
    expect(lesson.quiz[0].question.stem).toContain("[[img:stack]]");
    expect(lesson.quiz[0].media.map((m: { key: string; alt: string }) => [m.key, m.alt])).toEqual([["stack", ALT.stack]]);
    expect(Object.keys(lesson.quiz[0].media[0]).sort()).toEqual(CLIENT_FIELDS);
    await served(lesson.quiz[0].media[0]);
    for (const q of lesson.quiz.slice(1)) expect(q.media).toEqual([]);
  }, 60_000);
});
