import { readFileSync } from "node:fs";
import { join } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ConsoleClient } from "./api.ts";
import { LearnAdminApi } from "./learn-admin-api.ts";

/**
 * The console's TP1 calls (LearnAdminApi) (S0b: catalog, content manager, peer solutions, problem-of-the-day fill, pictures) against
 * the published contract (docs/openapi.json): each is a staff route there, by the same method, with the body it takes.
 */

const ROOT = join(__dirname, "../../..");
const spec = JSON.parse(readFileSync(join(ROOT, "docs/openapi.json"), "utf8")) as {
  paths: Record<string, Record<string, { readonly tags?: readonly string[]; readonly security?: readonly Record<string, unknown>[]; readonly requestBody?: unknown }>>;
};

const seen: { method: string; url: string; body: unknown }[] = [];

afterEach(() => {
  seen.length = 0;
  vi.unstubAllGlobals();
});

function answer(body: unknown = {}) {
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string, init: RequestInit = {}) => {
      seen.push({ method: init.method ?? "GET", url, body: typeof init.body === "string" ? (JSON.parse(init.body) as unknown) : undefined });
      return new Response(JSON.stringify(body), { status: 200, headers: { "content-type": "application/json" } });
    }),
  );
}

/** The contract's path for a request's URL: each `{param}` matches one segment. */
function contractPath(url: string): string | undefined {
  const path = new URL(url, "http://localhost").pathname.replace(/^\/api/, "");
  const parts = path.split("/");
  const candidates = Object.keys(spec.paths).filter((p) => {
    const q = p.split("/");
    return q.length === parts.length && q.every((seg, i) => (seg.startsWith("{") ? parts[i] !== "" : seg === decodeURIComponent(parts[i]!)));
  });
  // A literal segment beats a parameter.
  return candidates.sort((a, b) => (b.match(/\{/g)?.length ?? 0) - (a.match(/\{/g)?.length ?? 0)).at(-1);
}

describe("the console's TP1 calls", () => {
  it("are each a staff route of the contract, by its method", async () => {
    answer({ solutions: [], pictures: [] });
    const client = new LearnAdminApi(new ConsoleClient("token"));
    const draft = { kind: "course", parentId: null, slug: "python", textLanguage: "en", title: "Python", subtitle: "", body: "", translations: {}, meta: {}, source: null } as const;
    await client.catalog();
    await client.createCatalogNode(draft);
    await client.saveCatalogNode("course-python", draft, 2);
    await client.publishCatalogNode("course-python", true, 3);
    await client.publishCatalogNode("course-python", false, 4);
    await client.orderCatalogChildren("hub-learn", ["a", "b"], 1);
    await client.moveCatalogNode("course-python", "hub-learn", 0, 1);
    await client.setStepCards("step-1", [{ targetId: "course-python" }, { widget: { type: "companies" } }]);
    await client.setCatalogItems("sec-1", [{ problemId: "p-1", tier: 2 }]);
    await client.deleteCatalogNode("course-python");
    await client.seedCatalog();
    await client.contentItems({ type: "dsa", lang: "missing-hi-Latn", limit: 50 });
    await client.contentItemSummary();
    await client.contentItem("problem", "two-sum");
    await client.checkContentItem({});
    await client.createContentItem({});
    await client.saveContentDraft("lesson", "arrays", {}, { version: 2, hash: "h" });
    await client.peerSolutions("p-1");
    await client.moderatePeerSolution("share-1", true, "Copied from a public site.");
    await client.fillPotd("2026-12-20", 7, ["p-1", "p-2"]);
    await client.pictures();
    await client.addPicture("aGk=", { en: "A tree" });
    await client.deletePicture("pic-1");
    expect(seen).toHaveLength(23);
    for (const call of seen) {
      const path = contractPath(call.url);
      expect(path, `${call.method} ${call.url}`).toBeDefined();
      const operation = spec.paths[path!]![call.method.toLowerCase()];
      expect(operation, `${call.method} ${path}`).toBeDefined();
      expect(operation!.tags).toEqual(["Practice (staff)"]);
      expect(operation!.security).toEqual([{ staffAuth: [] }]);
      expect(operation!.requestBody === undefined, `${call.method} ${path} body`).toBe(call.body === undefined);
    }
    expect(seen[1]).toMatchObject({ method: "POST", url: "/api/practice-admin/catalog/nodes", body: draft });
    expect(seen[3]!.url).toBe("/api/practice-admin/catalog/nodes/course-python/publish");
    expect(seen[4]!.url).toBe("/api/practice-admin/catalog/nodes/course-python/unpublish");
    expect(seen[11]!.url).toBe("/api/practice-admin/content/items?type=dsa&lang=missing-hi-Latn&limit=50");
    expect(seen[16]).toMatchObject({ method: "PUT", body: { item: {}, expect: { version: 2, hash: "h" } } });
  });
});
