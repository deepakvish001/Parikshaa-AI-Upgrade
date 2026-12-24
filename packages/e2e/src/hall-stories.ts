import { HALL_CONSENT } from "@parikshaa/core";
import type { APIRequestContext } from "@playwright/test";

const STORIES = [
  { name: "Asha V", company: "Acme", role: "SDE" },
  { name: "Ravi", company: "Globex International Services", role: "Associate software engineer, payments" },
  { name: "Lakshmi Narayanan Venkataraman", company: "Initech", role: "Analyst" },
] as const;

/**
 * Three made-up stories in a test site's hall of fame, each by the site's own steps: a learner tells it, staff publish
 * it, its learner agrees to the open web, staff show it. `headers`: a signed-in owner's. The screen must be on.
 */
export async function hallStories(request: APIRequestContext, slug: string, headers: Readonly<Record<string, string>>): Promise<void> {
  const did = async (answer: Promise<{ ok(): boolean; status(): number; text(): Promise<string> }>) => {
    const res = await answer;
    if (!res.ok()) throw new Error(`hall-stories: ${res.status()} ${await res.text()}`);
    return (await res.text()) || "{}";
  };
  for (const [i, { name, company, role }] of STORIES.entries()) {
    const { token } = JSON.parse(await did(request.post(`/api/practice/${slug}/signup`, { data: { name, email: `story${i}.${slug}@learners.e2e.test`, password: "a long enough password" } }))) as { token: string };
    const learner = { authorization: `Bearer ${token}` };
    await did(request.post(`/api/practice/${slug}/stories`, { headers: learner, data: { company, role, story: "I solved two problems a day for four months, then revised them on Sundays.", anonymous: false } }));
    const { mine } = JSON.parse(await did(request.get(`/api/practice/${slug}/hall-of-fame`, { headers: learner }))) as { mine: { storyId: string }[] };
    const id = mine[0]!.storyId;
    await did(request.post(`/api/practice-admin/stories/${id}/decision`, { headers, data: { status: "published" } }));
    await did(request.put(`/api/practice/${slug}/hall-of-fame/${id}`, { headers: learner, data: { agreed: true, name, consentVersion: HALL_CONSENT.version } }));
    const { entries } = JSON.parse(await did(request.get("/api/practice-admin/hall-of-fame", { headers }))) as { entries: { storyId: string; shownName: string; consentAt: string }[] };
    const { shownName, consentAt } = entries.find((e) => e.storyId === id)!;
    await did(request.put(`/api/practice-admin/hall-of-fame/${id}`, { headers, data: { status: "shown", position: i, seen: { shownName, consentAt } } }));
  }
}
