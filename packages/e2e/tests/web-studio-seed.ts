import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { expect, type APIRequestContext } from "@playwright/test";
import { hashPassword } from "@parikshaa/api/passwords";
import { seedPrepOrganisation } from "../src/database.js";
import { turnOnTwoStep } from "./support.js";

/**
 * A practice site with the pilot web problems of content/launch/W0 to W3 on it, as staff put them there: uploaded,
 * checked on the web judge (Chromium, in the e2e server's process), published, and the switch `webStudio` turned on.
 */
const LAUNCH = fileURLToPath(new URL("../../../content/launch/", import.meta.url));

/** An item with its `$file` references read in, as the repository import reads it. */
export function readItem(path: string): Record<string, any> {
  const dir = dirname(path);
  const fill = (value: unknown): unknown => {
    if (Array.isArray(value)) return value.map(fill);
    if (typeof value !== "object" || value === null) return value;
    const file = (value as { $file?: unknown }).$file;
    if (typeof file === "string") return readFileSync(join(dir, file), "utf8");
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, fill(v)]));
  };
  return fill(JSON.parse(readFileSync(path, "utf8"))) as Record<string, any>;
}

export const itemsOf = (stage: string): Record<string, any>[] =>
  readdirSync(join(LAUNCH, stage), { recursive: true, encoding: "utf8" })
    .filter((p) => p.endsWith("item.json"))
    .sort()
    .map((p) => readItem(join(LAUNCH, stage, p)));

export interface WebSite {
  readonly site: string;
  readonly token: string;
  readonly learner: { readonly authorization: string };
  /** Turns the switch, as the console does. */
  readonly turn: (request: APIRequestContext, on: boolean, node?: boolean) => Promise<void>;
}

/** `own`: items of a test's own, uploaded with the first stage's manifest. */
export async function seedWebSite(request: APIRequestContext, stages: readonly string[], only: readonly string[], own: readonly Record<string, any>[] = []): Promise<WebSite> {
  const owner = await seedPrepOrganisation(hashPassword);
  const ok = async (response: Awaited<ReturnType<APIRequestContext["get"]>>) => {
    expect(response.ok(), `${response.url()} ${response.status()} ${await response.text()}`).toBe(true);
    return (await response.json()) as Record<string, any>;
  };
  const signed = await ok(await request.post("/api/auth/login", { data: { email: owner.email, password: owner.password } }));
  const headers = { authorization: `Bearer ${signed.token as string}` };
  const site = `web-${Math.random().toString(36).slice(2, 8)}`;
  await ok(await request.put("/api/practice-admin/site", { headers, data: { slug: site, title: "Web College", welcome: "", open: true } }));
  await turnOnTwoStep(request, signed.token as string, owner.password);

  let found = 0;
  for (const [i, stage] of stages.entries()) {
    const manifest = readItem(join(LAUNCH, stage, "manifest.json"));
    const items = itemsOf(stage).filter((it) => only.includes(it["slug"] as string));
    found += items.length;
    if (i === 0) items.push(...own);
    const { id } = await ok(
      await request.post("/api/practice-admin/content/uploads", { headers, data: { name: "web.json", file: Buffer.from(JSON.stringify({ ...manifest, items })).toString("base64") } }),
    );
    let upload: Record<string, any> = {};
    await expect
      .poll(async () => (upload = await ok(await request.get(`/api/practice-admin/content/uploads/${id}`, { headers })))["state"], { timeout: 120_000, intervals: [1_000] })
      .toBe("done");
    expect(upload["items"].map((i: any) => [i.slug, i.status, i.problems])).toEqual(items.map((i) => [i["slug"], "passed", []]));
    await ok(await request.post("/api/practice-admin/content/publish", { headers, data: { upload: id } }));
  }
  expect(found).toBe(only.length);

  const turn = async (request: APIRequestContext, on: boolean, node = false) => {
    const { config, version } = await ok(await request.get("/api/practice-admin/learn-config", { headers }));
    const screens = config.screens.map((s: { id: string }) => (["practice", "web"].includes(s.id) ? { ...s, state: "on" } : s));
    await ok(await request.put("/api/practice-admin/learn-config", { headers, data: { version, config: { ...config, launch: false, screens, features: { ...config.features, webStudio: on, serverStudio: node } } } }));
  };
  const signup = await ok(await request.post(`/api/practice/${site}/signup`, { data: { name: "Asha Verma", email: `asha.${site}@learners.e2e.test`, password: "a long enough password" } }));
  return { site, token: signup.token as string, learner: { authorization: `Bearer ${signup.token as string}` }, turn };
}
