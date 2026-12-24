import type { APIRequestContext } from "@playwright/test";
import { bearer, ok, seed, type Seeded } from "./community-seed.js";

/** A site where Asha has a report the desk answered and a thread Ravi and Meena replied in, neither read yet. */
export async function seedNews(request: APIRequestContext): Promise<Seeded & { readonly report: string; readonly thread: string }> {
  const s = await seed(request, { screens: ["reports", "posts", "account"], features: { reportProblem: true, leaderboard: false } });
  const mine = bearer(s.learners.asha);
  const report = (await ok(request.post(`/api/practice/${s.site}/reports`, { headers: mine, data: { key: "news-report", kind: "problem", slug: s.problem, topic: "tests", body: "The second test looks wrong to me.", device: false } })))["id"] as string;
  await ok(request.post(`/api/practice-admin/reports/${report}/messages`, { headers: bearer(s.staff), data: { body: "You are right, and it is fixed.", internal: false } }));
  const talk = `/api/practice/${s.site}/discussion/problem/${s.problem}`;
  const say = async (who: keyof Seeded["learners"], body: string, parentId?: string) => (await ok(request.post(talk, { headers: bearer(s.learners[who]), data: { body, spoiler: false, clientKey: `${who}-${body.length}-news`, ...(parentId === undefined ? {} : { parentId }) } })))["id"] as string;
  const thread = await say("asha", "Why must the number be read as text first?");
  await say("ravi", "Because the judge compares what you print, not a number.", thread);
  await say("meena", "Then nothing needs changing here at all.", thread);
  return { ...s, report, thread };
}
