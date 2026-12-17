import { DSA_STARTER } from "./content/dsa-starter.js";
import type { ContestService } from "./contest.js";
import { CONTEST_MCQ_PICTURES, CONTEST_MCQ_SEED } from "./content/contest-mcqs.js";
import type { ContestMcqService } from "./contest-mcq.js";
import type { Actor } from "./staff-auth.js";

/**
 * A contest made in one go from practice problems the site already has (the owner's first test contest on staging,
 * 15 Dec 2026): an unrated draft (published problems are allowed then, and no reviewers are needed), its problems added
 * by their practice address as letters A, B, ..., and each checked against its reference solution. It stops at the
 * draft: scheduling is a person's step with two-step sign-in (content:publish), in the console, and is never done here.
 */
export interface SeedPlan {
  readonly slug: string;
  readonly title: string;
  readonly description?: string;
  readonly startsAt: string;
  readonly endsAt: string;
  /** Practice problems by address, in letter order. Coding problems only. */
  readonly problems: readonly string[];
  readonly languages: readonly string[];
  readonly preset: "standard" | "strict";
  /** The list of addresses who alone may take it (they are invited when it is scheduled); absent: open to the site. */
  readonly emails?: readonly string[];
  readonly points?: number;
  /** contest CB: add the 15 seed MCQs (content/contest-mcqs.ts) after the problems; then problems may be none. */
  readonly mcqs?: boolean;
}

export interface SeedDeps {
  /** The site's practice problems: id, address and question kind. */
  readonly problems: () => Promise<readonly { readonly id: string; readonly slug: string; readonly question: { readonly kind: string } }[]>;
  readonly contests: Pick<ContestService, "create" | "addProblems" | "checkProblem">;
  /** A reference solution for a problem by its address; null when there is none (the problem stays unchecked). */
  readonly reference?: (slug: string) => { readonly language: string; readonly source: string } | null;
  /** contest CB: the MCQs' service, and where a picture is uploaded (its SHA-256 back). Needed with `plan.mcqs`. */
  readonly mcqs?: Pick<ContestMcqService, "replace">;
  readonly upload?: (png: Buffer) => Promise<string>;
}

export interface SeedResult {
  readonly id: string;
  readonly slug: string;
  readonly problems: readonly { readonly letter: string; readonly slug: string; readonly checked: boolean; readonly passed: number; readonly total: number; readonly note?: string }[];
  /** contest CB: how many MCQs were added. */
  readonly mcqs?: number;
}

/** The dsa-starter pack's own Python references, by address (packs.ts): the five suggested problems have one each. */
export const dsaStarterReference = (slug: string): { language: string; source: string } | null => {
  const problem = DSA_STARTER.problems.find((p) => p.slug === slug);
  return problem === undefined ? null : { language: "python", source: problem.reference };
};

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

export async function seedContest(actor: Actor, deps: SeedDeps, plan: SeedPlan): Promise<SeedResult> {
  if ((plan.problems.length === 0 && plan.mcqs !== true) || plan.problems.length > 26) throw new Error("Give between 1 and 26 problems");
  const bank = new Map((await deps.problems()).map((p) => [p.slug, p]));
  const chosen = plan.problems.map((slug) => {
    const found = bank.get(slug);
    if (found === undefined) throw new Error(`No practice problem ${slug} on this site`);
    if (found.question.kind !== "code") throw new Error(`${slug} is not a coding problem`);
    return found;
  });
  const draft = await deps.contests.create(actor, {
    slug: plan.slug,
    title: plan.title,
    description: plan.description ?? "",
    startsAt: plan.startsAt,
    endsAt: plan.endsAt,
    rated: false,
    visibility: plan.emails === undefined ? "listed" : "unlisted",
    preset: plan.preset,
    languages: [...plan.languages],
    ...(plan.emails === undefined ? {} : { eligibility: { kind: "list" as const, emails: [...plan.emails] } }),
  });
  if (chosen.length > 0) {
    await deps.contests.addProblems(
      actor,
      draft.id,
      chosen.map((p, i) => ({ problemId: p.id, letter: LETTERS[i]!, points: plan.points ?? 100 })),
    );
  }
  const problems: SeedResult["problems"][number][] = [];
  for (const [i, p] of chosen.entries()) {
    const letter = LETTERS[i]!;
    const reference = (deps.reference ?? dsaStarterReference)(p.slug);
    if (reference === null) {
      problems.push({ letter, slug: p.slug, checked: false, passed: 0, total: 0, note: "No reference here: check it in the console" });
      continue;
    }
    const check = await deps.contests.checkProblem(actor, draft.id, letter, reference);
    problems.push({ letter, slug: p.slug, checked: check.checkedAt !== null, passed: check.passed, total: check.total });
  }
  let mcqs: number | undefined;
  if (plan.mcqs === true) {
    if (deps.mcqs === undefined || deps.upload === undefined) throw new Error("This build cannot add MCQs");
    const items = [];
    for (const [i, draftMcq] of CONTEST_MCQ_SEED.entries()) {
      const picture = CONTEST_MCQ_PICTURES[i];
      items.push({ draft: picture === undefined ? draftMcq : { ...draftMcq, images: [{ media: await deps.upload(picture.png()), alt: picture.alt }] } });
    }
    mcqs = (await deps.mcqs.replace(actor, draft.id, items)).mcqs.length;
  }
  return { id: draft.id, slug: plan.slug, problems, ...(mcqs === undefined ? {} : { mcqs }) };
}
