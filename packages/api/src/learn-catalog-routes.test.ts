import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { LAUNCH_CATALOG } from "@parikshaa/core";
import { pgliteExecutor } from "@parikshaa/store";
import { KEYS_UPLOAD_INSTEAD, TWO_FACTOR_MESSAGE } from "./staff-auth.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * Learn's catalog in the console (TP1 lane L1, map-catalog §3.4): the builder's writes under the content roles, the
 * copy of the launch catalog, and Learn serving the site's rows once it has them. As `parikshaa_app`, so row-level
 * security is live.
 */

let clock = Date.parse("2026-10-05T04:00:00Z");
const S = "/practice/nit-practice";
const mcq = (stem: string) => ({ kind: "mcq", stem, maxScore: 1, rubric: [], options: ["one", "two", "three"], correctIndex: 1 });

let db: PGlite;
let app: FastifyInstance;
let owner: string;
let editor: string;
let reviewer: string;
let viewer: string;

type Method = "GET" | "POST" | "PUT" | "DELETE";
function call(method: Method, token: string | null, url: string, payload?: object) {
  const headers = token === null ? {} : bearer(token);
  return payload === undefined ? app.inject({ method, url, headers }) : app.inject({ method, url, headers, payload });
}
async function ok(method: Method, token: string | null, url: string, payload?: object, status = method === "POST" ? 201 : 200) {
  const res = await call(method, token, url, payload);
  expect(res.statusCode, `${method} ${url}: ${res.payload}`).toBe(status);
  return res.payload === "" ? null : res.json();
}
async function refused(method: Method, token: string | null, url: string, payload: object | undefined, status: number) {
  const res = await call(method, token, url, payload);
  expect(res.statusCode, `${method} ${url}: ${res.payload}`).toBe(status);
  return res.json() as { error: string; message?: string };
}

const course = (over: object = {}) => ({ kind: "course", slug: "python", textLanguage: "en", title: "Python from zero", subtitle: "Your first language", meta: { codeLang: "python", group: "lang", tone: "teal" }, source: { type: "track", track: "dsa-cp", from: "S0", to: "S3" }, ...over });

beforeEach(async () => {
  clock = Date.parse("2026-10-05T04:00:00Z");
  db = await freshDatabase();
  let identity;
  ({ app, identity } = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic, now: () => clock }));
  const org = await addOrganisation(identity, "org-a", "NIT Trichy");
  await addStaff(identity, org, "owner@nit.test", "owner", "Ravi Kumar");
  await addStaff(identity, org, "editor@nit.test", "content_editor", "Meera");
  await addStaff(identity, org, "reviewer@nit.test", "content_reviewer", "Arjun");
  await addStaff(identity, org, "viewer@nit.test", "viewer");
  await db.exec(`SET ROLE parikshaa_app`);
  owner = await signIn(app, "owner@nit.test");
  await enrolTotp(app, owner, clock);
  editor = await signIn(app, "editor@nit.test");
  reviewer = await signIn(app, "reviewer@nit.test");
  viewer = await signIn(app, "viewer@nit.test");
  await ok("PUT", owner, "/practice-admin/site", { slug: "nit-practice", title: "NIT Practice", welcome: "", open: true }, 200);
});

afterEach(async () => {
  await app.close();
  await db.close();
});

/** The site's rows: the launch catalog copied in by the owner. */
const seeded = () => ok("POST", owner, "/practice-admin/catalog/seed", { template: "dsa-cp-launch" }, 200);
const auditLog = async () => JSON.stringify(await ok("GET", owner, "/audit"));

describe("copying the launch catalog in", () => {
  it("is a publisher's, idempotent, and Learn then serves the rows, the same as before", async () => {
    const before = await ok("GET", null, `${S}/catalog`);
    expect((await ok("GET", owner, "/practice-admin/catalog")).builtIn).toBe(true);
    // One draft node would swap the launch catalog for itself: the console copies it first.
    expect((await refused("POST", owner, "/practice-admin/catalog/nodes", course(), 409)).error).toBe("not_configured");
    expect((await refused("POST", editor, "/practice-admin/catalog/seed", { template: "dsa-cp-launch" }, 403)).error).toBe("forbidden");
    const tree = await seeded();
    expect(tree.builtIn).toBe(false);
    expect(tree.nodes).toHaveLength(LAUNCH_CATALOG.nodes.length);
    expect(tree.nodes.find((n: { id: string }) => n.id === "course-cpp")).toMatchObject({ slug: "cpp", published: true, version: 1, updatedBy: "Ravi Kumar" });
    expect(tree.cards).toHaveLength(LAUNCH_CATALOG.cards.length);
    expect((await seeded()).nodes).toHaveLength(LAUNCH_CATALOG.nodes.length);
    expect(await ok("GET", null, `${S}/catalog`)).toEqual(before);
    expect(await auditLog()).toContain("learn.catalog_seeded");
  });
});

describe("the builder's writes under the content roles", () => {
  beforeEach(async () => {
    await seeded();
  });

  it("lets an editor make and change drafts, and only a reviewer with two-step sign-in publish and change what is live", async () => {
    const made = await ok("POST", editor, "/practice-admin/catalog/nodes", course());
    expect(made).toMatchObject({ kind: "course", slug: "python", published: false, version: 1, updatedBy: "Meera", meta: { codeLang: "python", group: "lang", tone: "teal", motif: "grid" } });
    const changed = await ok("PUT", editor, `/practice-admin/catalog/nodes/${made.id}`, { ...course({ title: "Python, from zero" }), version: 1 }, 200);
    expect(changed).toMatchObject({ title: "Python, from zero", version: 2 });
    expect((await refused("PUT", editor, `/practice-admin/catalog/nodes/${made.id}`, { ...course(), version: 1 }, 409)).error).toBe("stale");
    // Publishing: never an editor's; a reviewer's with this sign-in's second factor.
    expect((await refused("POST", editor, `/practice-admin/catalog/nodes/${made.id}/publish`, { version: 2 }, 403)).error).toBe("forbidden");
    expect(await refused("POST", reviewer, `/practice-admin/catalog/nodes/${made.id}/publish`, { version: 2 }, 403)).toEqual({ error: "two_factor_required", message: TWO_FACTOR_MESSAGE });
    await enrolTotp(app, reviewer, clock);
    expect(await ok("POST", reviewer, `/practice-admin/catalog/nodes/${made.id}/publish`, { version: 2 }, 200)).toMatchObject({ published: true, version: 3 });
    // Live now: the editor may no longer change it; the reviewer (who has no content:edit) may.
    expect((await refused("PUT", editor, `/practice-admin/catalog/nodes/${made.id}`, { ...course(), version: 3 }, 403)).error).toBe("forbidden");
    expect(await ok("PUT", reviewer, `/practice-admin/catalog/nodes/${made.id}`, { ...course({ subtitle: "Start here" }), version: 3 }, 200)).toMatchObject({ subtitle: "Start here", version: 4 });
    // A reviewer has no content:edit of their own, and still makes and changes drafts.
    const draft = await ok("POST", reviewer, "/practice-admin/catalog/nodes", course({ slug: "go", meta: { group: "lang" } }));
    expect(await ok("PUT", reviewer, `/practice-admin/catalog/nodes/${draft.id}`, { ...course({ slug: "go", title: "Go", meta: {} }), version: 1 }, 200)).toMatchObject({ title: "Go", published: false });
    // Deleting: content:delete.
    expect((await refused("DELETE", editor, `/practice-admin/catalog/nodes/${made.id}`, undefined, 403)).error).toBe("forbidden");
    await ok("DELETE", reviewer, `/practice-admin/catalog/nodes/${made.id}`, undefined, 204);
    expect((await refused("DELETE", reviewer, `/practice-admin/catalog/nodes/${made.id}`, undefined, 404)).error).toBe("not_found");
    const audit = await auditLog();
    for (const action of ["learn.catalog_node_created", "learn.catalog_node_changed", "learn.catalog_node_published", "learn.catalog_node_deleted"]) expect(audit).toContain(action);
  });

  it("refuses API keys, people without content rights, and nobody", async () => {
    const made = await call("POST", owner, "/api-keys", { name: "Uploader", role: "content_editor" });
    const key = (made.json() as { secret: string }).secret;
    expect((await refused("GET", key, "/practice-admin/catalog", undefined, 403)).error).toBe("forbidden");
    expect(await refused("POST", key, "/practice-admin/catalog/nodes", course(), 403)).toEqual(KEYS_UPLOAD_INSTEAD);
    expect((await refused("POST", viewer, "/practice-admin/catalog/nodes", course(), 403)).error).toBe("forbidden");
    expect((await refused("PUT", viewer, "/practice-admin/catalog/order", { kind: "course", order: [], was: [] }, 403)).error).toBe("forbidden");
    expect((await call("POST", null, "/practice-admin/catalog/nodes", course())).statusCode).toBe(401);
  });

  it("names every problem of a node in one 422, and keeps slugs and the default course unique", async () => {
    const bad = await refused("POST", owner, "/practice-admin/catalog/nodes", { kind: "course", slug: "Bad Slug", textLanguage: "en", title: "", meta: { tone: "red" } }, 422);
    expect(bad.error).toBe("invalid");
    expect(bad.message).toContain("slug:");
    expect(bad.message).toContain("title:");
    expect(bad.message).toContain("meta.tone:");
    // A slug ending in a language must say that language (Learn reads it from the address before the catalog).
    expect((await refused("POST", owner, "/practice-admin/catalog/nodes", course({ slug: "dsa-python", meta: { codeLang: "cpp" } }), 422)).message).toContain("meta.codeLang: python");
    expect((await refused("POST", owner, "/practice-admin/catalog/nodes", course({ slug: "cpp", meta: { codeLang: "cpp" } }), 409)).error).toBe("slug_taken");
    expect((await refused("POST", owner, "/practice-admin/catalog/nodes", course({ meta: { codeLang: "python", default: true } }), 422)).message).toContain("track-cpp is the default now");
    // Hinglish only as a translation, never the node's own language twice.
    expect((await refused("POST", owner, "/practice-admin/catalog/nodes", course({ translations: { "hi-Latn": { title: "x" }, en: { title: "y" } } }), 422)).message).toContain("translations.en: the node's own language");
    expect((await refused("POST", owner, "/practice-admin/catalog/nodes", { kind: "section", parentId: "hub-learn", textLanguage: "en", title: "Arrays" }, 422)).message).toContain("parentId: a section goes under a course or sheet");
  });

  it("reorders, moves, and sets cards and items, each at its own permission", async () => {
    await enrolTotp(app, reviewer, clock);
    const steps = LAUNCH_CATALOG.nodes.filter((n) => n.parentId === "roadmap-dsa-cp").map((n) => n.id);
    // Under a published roadmap: a publisher's.
    expect((await refused("PUT", editor, "/practice-admin/catalog/nodes/roadmap-dsa-cp/children", { order: [...steps].reverse(), version: 1 }, 403)).error).toBe("forbidden");
    expect(await ok("PUT", reviewer, "/practice-admin/catalog/nodes/roadmap-dsa-cp/children", { order: [...steps].reverse(), version: 1 }, 200)).toMatchObject({ version: 2 });
    expect((await refused("PUT", reviewer, "/practice-admin/catalog/nodes/roadmap-dsa-cp/children", { order: steps.slice(1), version: 2 }, 422)).error).toBe("invalid");
    // A draft sheet the editor builds by hand: sections, a sub-section, items.
    const sheet = await ok("POST", editor, "/practice-admin/catalog/nodes", { kind: "sheet", slug: "top-interview", textLanguage: "en", title: "Top interview problems" });
    const arrays = await ok("POST", editor, "/practice-admin/catalog/nodes", { kind: "section", parentId: sheet.id, textLanguage: "en", title: "Arrays" });
    const graphs = await ok("POST", editor, "/practice-admin/catalog/nodes", { kind: "section", parentId: sheet.id, textLanguage: "en", title: "Graphs" });
    const sub = await ok("POST", editor, "/practice-admin/catalog/nodes", { kind: "subsection", parentId: graphs.id, textLanguage: "en", title: "BFS" });
    expect(await ok("PUT", editor, `/practice-admin/catalog/nodes/${sheet.id}/children`, { order: [graphs.id, arrays.id], version: 1 }, 200)).toMatchObject({ version: 2 });
    // A sub-section goes under a section only, and never under itself.
    expect((await refused("POST", editor, `/practice-admin/catalog/nodes/${sub.id}/move`, { parentId: sheet.id, position: 0, version: 1 }, 422)).message).toContain("a subsection goes under a section");
    expect(await ok("POST", editor, `/practice-admin/catalog/nodes/${sub.id}/move`, { parentId: arrays.id, position: 0, version: 1 }, 200)).toMatchObject({ parentId: arrays.id, version: 2 });
    const q = await ok("POST", owner, "/bank", { question: mcq("Arrays are stored how"), difficulty: "hard" });
    const problem = await ok("POST", owner, "/practice-admin/problems", { bankQuestionId: q.id });
    const items = await ok("PUT", editor, `/practice-admin/catalog/nodes/${sub.id}/items`, { items: [{ problemId: problem.id, tier: 1, extras: { links: [{ href: "https://example.com/notes", label: "Notes" }] } }] }, 200);
    expect(items).toEqual([{ nodeId: sub.id, position: 0, problemId: problem.id, lessonId: null, tier: 1, extras: { video: null, links: [{ href: "https://example.com/notes", label: "Notes" }] } }]);
    expect((await refused("PUT", editor, `/practice-admin/catalog/nodes/${sub.id}/items`, { items: [{ problemId: "nope" }] }, 422)).error).toBe("invalid");
    expect((await refused("PUT", editor, `/practice-admin/catalog/nodes/${sub.id}/items`, { items: [{ problemId: problem.id, extras: { links: [{ href: "javascript:alert(1)", label: "x" }] } }] }, 422)).message).toContain("items[0].extras.links[0]");
    // A track-bound section takes its items from its track.
    expect((await refused("PUT", reviewer, "/practice-admin/catalog/nodes/course-cpp-s0/items", { items: [] }, 422)).message).toContain("filled from its track");
    // Only what Learn shows: no hand-picked course, no section filled from a module, no stage under a hand-picked sheet,
    // and no items under a track-bound sheet (Learn lays that one out from its track).
    expect((await refused("POST", editor, "/practice-admin/catalog/nodes", course({ slug: "by-hand", source: null }), 422)).message).toContain("a course is filled from a track");
    expect((await refused("POST", editor, "/practice-admin/catalog/nodes", { kind: "section", parentId: sheet.id, textLanguage: "en", title: "Trees", source: { module: "trees-basics" } }, 422)).message).toContain("a curriculum module does not fill");
    expect((await refused("POST", editor, "/practice-admin/catalog/nodes", { kind: "section", parentId: sheet.id, textLanguage: "en", title: "Trees", source: { stage: "S6" } }, 422)).message).toContain("this sheet is picked by hand");
    expect((await refused("PUT", editor, `/practice-admin/catalog/nodes/${sub.id}`, { kind: "subsection", textLanguage: "en", title: "BFS", source: { module: "bfs" }, version: 2 }, 422)).message).toContain("a curriculum module does not fill");
    const bound = await ok("POST", editor, "/practice-admin/catalog/nodes", { kind: "sheet", slug: "bound", textLanguage: "en", title: "Bound sheet", source: { type: "track", track: "dsa-cp", from: null, to: null } });
    const loose = await ok("POST", editor, "/practice-admin/catalog/nodes", { kind: "section", parentId: bound.id, textLanguage: "en", title: "Extra" });
    expect((await refused("PUT", editor, `/practice-admin/catalog/nodes/${loose.id}/items`, { items: [{ problemId: problem.id }] }, 422)).message).toContain("make the sheet hand-picked first");
    // Cards: a published step is a publisher's; a card is a course, a sheet or a widget.
    expect((await refused("PUT", editor, "/practice-admin/catalog/steps/step-dsa-cp-1/cards", { cards: [{ targetId: sheet.id }] }, 403)).error).toBe("forbidden");
    expect((await refused("PUT", reviewer, "/practice-admin/catalog/steps/step-dsa-cp-1/cards", { cards: [{ targetId: arrays.id }] }, 422)).message).toContain("cards[0]: a course or a sheet");
    expect(await ok("PUT", reviewer, "/practice-admin/catalog/steps/step-dsa-cp-1/cards", { cards: [{ targetId: "course-cpp" }, { targetId: sheet.id }, { widget: { type: "companies" } }] }, 200)).toHaveLength(3);
    expect(await auditLog()).toContain("learn.catalog_node_reordered");
  });
});

describe("Learn reading the site's rows", () => {
  beforeEach(async () => {
    await seeded();
  });

  it("reflects a rename in Hinglish, an order, and what is published", async () => {
    const tree = await ok("GET", owner, "/practice-admin/catalog");
    const cpp = tree.nodes.find((n: { id: string }) => n.id === "course-cpp");
    await ok("PUT", owner, "/practice-admin/catalog/nodes/course-cpp", { kind: "course", textLanguage: "en", slug: "cpp", title: "C++ from zero", subtitle: cpp.subtitle, meta: cpp.meta, source: cpp.source, translations: { "hi-Latn": { title: "C++ bilkul shuru se" } }, version: 1 }, 200);
    expect((await ok("GET", null, `${S}/catalog?textLang=hi-Latn`)).courses.find((c: { slug: string }) => c.slug === "cpp")).toMatchObject({ title: "C++ bilkul shuru se", textLanguage: "hi-Latn" });
    expect((await ok("GET", null, `${S}/catalog`)).courses.find((c: { slug: string }) => c.slug === "cpp")).toMatchObject({ title: "C++ from zero", textLanguages: ["en", "hi-Latn"] });
    // The Courses page's order.
    const courses = tree.nodes.filter((n: { kind: string }) => n.kind === "course").map((n: { id: string }) => n.id);
    await ok("PUT", owner, "/practice-admin/catalog/order", { kind: "course", order: [...courses].reverse(), was: courses }, 200);
    expect((await ok("GET", null, `${S}/catalog`)).courses.map((c: { slug: string }) => c.slug)).toEqual(LAUNCH_CATALOG.nodes.filter((n) => n.kind === "course").map((n) => n.slug).reverse());
    expect((await refused("PUT", owner, "/practice-admin/catalog/order", { kind: "course", order: courses.slice(1), was: [...courses].reverse() }, 422)).error).toBe("invalid");
    // A screen still showing the old order: 409, and the newer order stays.
    expect((await refused("PUT", owner, "/practice-admin/catalog/order", { kind: "course", order: courses, was: courses }, 409)).error).toBe("stale");
    expect((await ok("GET", null, `${S}/catalog`)).courses.map((c: { slug: string }) => c.slug)).toEqual(LAUNCH_CATALOG.nodes.filter((n) => n.kind === "course").map((n) => n.slug).reverse());
    // Unpublished: gone from Learn, its page not found.
    await ok("POST", owner, "/practice-admin/catalog/nodes/course-cpp/unpublish", { version: 2 }, 200);
    expect((await ok("GET", null, `${S}/catalog`)).courses.map((c: { slug: string }) => c.slug)).not.toContain("cpp");
    expect((await call("GET", null, `${S}/catalog/courses/cpp`)).statusCode).toBe(404);
    expect(await auditLog()).toContain("learn.catalog_node_unpublished");
  });

  it("serves a hand-picked sheet with its levels, resources and counts through the floor", async () => {
    const q = await ok("POST", owner, "/bank", { question: mcq("BFS uses which structure"), difficulty: "medium" });
    const problem = await ok("POST", owner, "/practice-admin/problems", { bankQuestionId: q.id });
    const sheet = await ok("POST", owner, "/practice-admin/catalog/nodes", { kind: "sheet", slug: "graphs", textLanguage: "en", title: "Graphs sheet", meta: { levels: [{ tier: 1, label: "Warm-up", difficulties: ["easy", "medium"] }, { tier: 2, label: "Stretch", difficulties: ["hard"] }] } });
    const section = await ok("POST", owner, "/practice-admin/catalog/nodes", { kind: "section", parentId: sheet.id, textLanguage: "en", title: "BFS" });
    await ok("PUT", owner, `/practice-admin/catalog/nodes/${section.id}/items`, { items: [{ problemId: problem.id, extras: { video: { url: "https://www.youtube-nocookie.com/embed/abc" } } }] }, 200);
    // Unpublished: not there for learners.
    expect((await call("GET", null, `${S}/catalog/sheets/graphs`)).statusCode).toBe(404);
    await ok("POST", owner, `/practice-admin/catalog/nodes/${sheet.id}/publish`, { version: 1 }, 200);
    // Its section is still a draft: the sheet shows, empty.
    expect((await ok("GET", null, `${S}/catalog/sheets/graphs`)).sections).toEqual([]);
    await ok("POST", owner, `/practice-admin/catalog/nodes/${section.id}/publish`, { version: 1 }, 200);
    const view = await ok("GET", null, `${S}/catalog/sheets/graphs`);
    // The one item is an MCQ: it shows and can be done, but is a quiz, so no level or section counts it (owner, 17 Dec 2026).
    expect(view).toMatchObject({ slug: "graphs", track: null, live: true, online: null, levels: [{ tier: 1, label: "Warm-up", done: 0, total: 0 }, { tier: 2, label: "Stretch", done: 0, total: 0 }] });
    expect(view.sections).toEqual([
      {
        id: section.id,
        title: "BFS",
        done: 0,
        total: 0,
        subsections: [{ id: section.id, title: "BFS", done: 0, total: 0, items: [expect.objectContaining({ kind: "problem", slug: problem.slug, difficulty: "medium", tier: 1, extras: { video: { url: "https://www.youtube-nocookie.com/embed/abc" }, links: [] } })] }],
      },
    ]);
    expect((await ok("GET", null, `${S}/catalog`)).sheets.find((s: { slug: string }) => s.slug === "graphs")).toMatchObject({ stats: { sections: 1, modules: 1, problems: 0, quizzes: 1, lessons: 0, minutes: 40 } });
    // A site this small shows no headline numbers (the floor is 50).
    expect((await ok("GET", null, `${S}/catalog/hubs/learn`)).counts).toEqual({ learners: null, problems: null, lessons: null });
  });
});
