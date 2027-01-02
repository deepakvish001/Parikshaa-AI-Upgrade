import { fileURLToPath } from "node:url";
import type { APIRequestContext } from "@playwright/test";
import { hashPassword } from "@parikshaa/api/passwords";
import { orgId, projectLanguagesOf, type ProjectKit, type ProjectLanguage } from "@parikshaa/core";
import { connect, LearnProjectsStore } from "@parikshaa/store";
import { ownerUrl, seedOrganisation } from "../src/database.js";
import { ok } from "./learn-planner-seed.js";
import { turnOnTwoStep } from "./support.js";
import { readItem } from "./web-studio-seed.js";

/** Seat Hold (content/projects), as publishing leaves it. That its answers get their points is the content's own check (scripts/content-validate.mjs). */
export const SEAT_HOLD = readItem(fileURLToPath(new URL("../../../content/projects/seat-hold/item.json", import.meta.url))) as Record<string, any> & ProjectKit;
export const answerOf = (language: ProjectLanguage): string => SEAT_HOLD.languages[language]!.reference[0]!.content;
export const wrongOf = (language: ProjectLanguage, id: string): string => SEAT_HOLD.languages[language]!.wrong[id]![0]!.content;

/** A site with Projects on and Seat Hold in it, and a second project that is only a card; `sahayak`: its helper in the workspace too. */
export async function seedProjects(request: APIRequestContext, site: string, { sahayak = false }: { readonly sahayak?: boolean } = {}): Promise<void> {
  const owner = await seedOrganisation(hashPassword, site, "Nalanda Institute of Technology");
  const staff = (await ok(request, "post", "/auth/login", { email: owner.email, password: owner.password }))["token"] as string;
  await turnOnTwoStep(request, staff, owner.password);
  await ok(request, "put", "/practice-admin/site", { slug: site, title: "Nalanda Practice", welcome: "", open: true }, staff);
  // Its helper is turned on once staff have said what it may spend in a month.
  if (sahayak) await ok(request, "put", "/practice-admin/plus", { tutorCeilingUsd: 25 }, staff);
  const { config, version } = (await (await request.get("/api/practice-admin/learn-config", { headers: { authorization: `Bearer ${staff}` } })).json()) as Record<string, any>;
  const screens = config.screens.map((s: { id: string }) => (["build", "practice"].includes(s.id) ? { ...s, state: "on" } : s));
  await ok(request, "put", "/practice-admin/learn-config", { version, config: { ...config, launch: false, screens, features: { ...config.features, projects: true, projectAgent: sahayak } } }, staff);
  const sql = connect(ownerUrl, { max: 1 });
  try {
    const i = SEAT_HOLD;
    const store = new LearnProjectsStore(sql);
    const draft = {
      id: i["slug"], version: 1, title: i["title"], summary: i["summary"], textLanguage: "en" as const, texts: { "hi-Latn": { title: i["translations"]["hi-Latn"].title, summary: i["translations"]["hi-Latn"].summary } },
      kind: i["kind"], difficulty: i["difficulty"], minutes: i["minutes"], topics: i["tags"].topics, languages: projectLanguagesOf(i), item: i,
    };
    await store.save(orgId(site), draft);
    await store.save(orgId(site), { ...draft, id: "prj-late-bus", title: "Late Bus", summary: "Find why the last bus is always shown an hour late.", kind: "fix", difficulty: "easy", texts: {} });
  } finally {
    await sql.end();
  }
}

/** The run's clock brought to `seconds` from now, as its minutes going by would. */
export async function hurryRun(site: string, run: string, seconds: number): Promise<void> {
  const sql = connect(ownerUrl, { max: 1 });
  try {
    await sql.query(`UPDATE learn_project_runs SET ends_at = now() + make_interval(secs => $3) WHERE org_id = $1 AND id = $2`, [site, run, seconds]);
  } finally {
    await sql.end();
  }
}
