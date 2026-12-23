import { expect, type APIRequestContext } from "@playwright/test";
import { DEFAULT_LEARN_CONFIG, type LearnFeatureId, type LearnScreenId } from "@parikshaa/core";
import { connect } from "@parikshaa/store";
import { ownerUrl } from "../src/database.js";
import { seedLearnDay, type LearnDay } from "./learn-day.js";

/**
 * A learner's day (learn-day.ts) with lane D's screens open as staff would open them (TP4, migration 0110): lists and
 * smart lists, companies, interview experiences, my posts and the profile, public profiles included; two published
 * write-ups by others, and one of the learner's own that waits.
 */
const SCREENS: readonly LearnScreenId[] = ["aaj", "practice", "lists", "notes", "companies", "experiences", "posts", "profile"];
const FEATURES: readonly LearnFeatureId[] = ["smartLists", "publicProfile"];

export interface LearnSpaceSeed extends LearnDay {
  readonly org: string;
  /** A published write-up, and the learner's own that waits. */
  readonly story: string;
  readonly waiting: string;
}

export async function seedLearnSpace(request: APIRequestContext, input: { readonly org: string; readonly site: string; readonly learner: { readonly name: string; readonly email: string } }): Promise<LearnSpaceSeed> {
  const day = await seedLearnDay(request, { ...input, mine: true, code: true });
  const sql = connect(ownerUrl, { max: 1 });
  const id = (n: number) => `${input.site}-story-${n}`;
  try {
    const config = {
      ...DEFAULT_LEARN_CONFIG,
      screens: DEFAULT_LEARN_CONFIG.screens.map((s) => (SCREENS.includes(s.id) ? { ...s, state: "on" } : s)),
      features: { ...DEFAULT_LEARN_CONFIG.features, ...Object.fromEntries(FEATURES.map((f) => [f, true])) },
    };
    // Through the API, as staff do: the server forgets the settings it kept.
    const saved = await request.put("/api/practice-admin/learn-config", { headers: day.staff, data: { config, version: 0 } });
    expect(saved.status(), await saved.text()).toBe(200);
    await sql.query(`INSERT INTO learners (org_id, id, email, name, password_hash) VALUES ($1, $2, $3, 'Another learner', '!')`, [input.org, `${input.site}-other`, `other@${input.site}.test`]);
    const [company] = await sql.query<{ id: string }>(`SELECT id FROM prep_companies WHERE org_id = $1 LIMIT 1`, [input.org]);
    const [learner] = await sql.query<{ id: string }>(`SELECT id FROM learners WHERE org_id = $1 AND email = $2`, [input.org, input.learner.email]);
    const rounds = JSON.stringify([
      { kind: "Online test", asked: "Two coding problems in an hour: one on **two pointers**, one on hashing.", problemSlugs: day.code === null ? [] : [day.code.slug] },
      { kind: "HR", asked: "Why this company, and where in India you would work.", problemSlugs: [] },
    ]);
    for (const [n, who, role, verdict, status] of [
      [1, `${input.site}-other`, "Systems engineer", "offer", "published"],
      [2, `${input.site}-other`, "Data analyst", "reject", "published"],
      [3, learner!.id, "SDE intern", "waiting", "pending"],
    ] as const) {
      await sql.query(
        `INSERT INTO prep_experiences (org_id, id, learner_id, company_id, role, interviewed, verdict, rounds, tips, author_name, status, created_at, published_at)
         VALUES ($1, $2, $3, $4, $5, '2026-09', $6, $7::jsonb, 'Talk through your idea before you write it.', 'Anonymous', $8, now() - $9::int * interval '1 hour', CASE WHEN $8 = 'published' THEN now() - $9::int * interval '1 hour' END)`,
        [input.org, id(n), who, company!.id, role, verdict, rounds, status, n],
      );
    }
  } finally {
    await sql.end();
  }
  return { ...day, org: input.org, story: id(1), waiting: id(3) };
}

/** Staff publish a write-up (their page is prep.spec.ts's). */
export async function publishStories(org: string): Promise<void> {
  const sql = connect(ownerUrl, { max: 1 });
  try {
    await sql.query(`UPDATE prep_experiences SET status = 'published', published_at = now() WHERE org_id = $1 AND status = 'pending'`, [org]);
  } finally {
    await sql.end();
  }
}
