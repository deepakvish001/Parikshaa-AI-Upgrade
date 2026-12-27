import { z } from "zod";
import { CODE_LANGS, DEFAULT_PLAN_ASK, DEFAULT_PLANNER_CONFIG, DEMO_STEPS, PLAN_ASK_LIMITS as A, PLAN_STEPS, PLANNER_LIMITS as L, plannerConfigProblems, SPAN_KINDS, type PlanDraft, type PlannerConfig } from "@parikshaa/core";

/** The planner's shapes as the API checks them (TP3; core learn-planner.ts has what each part means). */

export const slugId = z.string().regex(/^[a-z0-9][a-z0-9+-]{0,39}$/, "An id is small letters, digits and dashes");
export const isoDay = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine((d) => !Number.isNaN(Date.parse(`${d}T00:00:00Z`)), "Not a date");
const text = (max: number) => z.string().trim().max(max);
const words = (max: number) => text(max).min(1);
const difficulty = z.enum(["easy", "medium", "hard"]);
const minutes = z.number().int().min(15).max(720);
const offDays = z.array(z.number().int().min(0).max(6)).max(6).readonly();
const pick = z.strictObject({ subject: slugId, level: slugId });
/** Minutes of each day of the week, Sunday first; 0 is a day off, and one day has some. */
export const dayMinutes = z
  .array(z.union([z.literal(0), minutes]))
  .length(7)
  .refine((days) => days.some((m) => m > 0), "Give at least one day some time")
  .readonly();
export const planSpan = z.strictObject({ from: isoDay, to: isoDay, minutes: z.number().int().min(0).max(720), kind: z.enum(SPAN_KINDS), reason: text(L.reason) }).refine((s) => s.from <= s.to, "The last of these days is before the first");
export const planName = words(L.name);

export const levelSchema = z.strictObject({
  id: slugId,
  label: words(60),
  hint: text(160),
  from: z.number().int().min(1).max(500),
  to: z.number().int().min(1).max(500).nullable(),
  difficulties: z.array(difficulty).max(3).readonly(),
  lessons: z.boolean(),
  perModule: z.number().int().min(1).max(200).nullable(),
  pace: z.number().int().min(50).max(200),
});

export const planAskWords = z.strictObject({
  heading: words(A.heading),
  placeholder: words(A.placeholder),
  examples: z.array(z.strictObject({ title: words(A.exampleTitle), text: words(A.exampleText) })).max(A.examples).readonly(),
});

export const plannerConfigSchema = z.strictObject({
  landing: z.strictObject({ headline: words(120), line: text(300), cta: words(40), demo: z.boolean(), steps: z.array(z.strictObject({ title: words(40), line: text(120) })).length(DEMO_STEPS).readonly() }),
  // A setting saved before the plan page has none: the built-in words.
  ask: planAskWords.default(DEFAULT_PLAN_ASK),
  questions: z.array(z.strictObject({ id: slugId, text: words(160), options: z.array(z.strictObject({ id: slugId, label: words(60) })).min(1).max(L.options).readonly() })).max(L.questions).readonly(),
  codeLangs: z.array(z.enum(CODE_LANGS)).min(1).max(CODE_LANGS.length).readonly(),
  templates: z
    .array(
      z.strictObject({
        id: slugId,
        name: words(80),
        blurb: text(200),
        on: z.boolean(),
        fits: z.array(z.string().max(90)).max(30).readonly(),
        days: z.number().int().min(L.minDays).max(L.maxDays),
        dailyMinutes: minutes,
        weekendMinutes: minutes.nullable(),
        offDays,
        subjects: z.array(pick).min(1).max(L.subjects).readonly(),
      }),
    )
    .max(L.templates)
    .readonly(),
  subjects: z
    .array(
      z.strictObject({
        id: slugId,
        name: words(80),
        blurb: text(200),
        on: z.boolean(),
        recommended: z.boolean(),
        source: z.strictObject({ type: z.enum(["sheet", "track"]), slug: z.string().regex(/^[a-z0-9][a-z0-9-]{0,79}$/, "A source is a sheet's or a track's address") }),
        levels: z.array(levelSchema).min(1).max(L.levels).readonly(),
      }),
    )
    .min(1)
    .max(L.subjects)
    .readonly(),
  note: text(400),
  breaks: z.strictObject({ on: z.boolean(), maxDays: z.number().int().min(1).max(60), perPlan: z.number().int().min(1).max(20) }),
  // Later than the rest: a setting saved without them keeps everything else it says.
  companies: z.strictObject({ on: z.boolean(), max: z.number().int().min(1).max(L.companyProblems) }).default(DEFAULT_PLANNER_CONFIG.companies),
  sprintQuiz: z.boolean().default(DEFAULT_PLANNER_CONFIG.sprintQuiz),
});

export const planDraftSchema = z.strictObject({
  answers: z.record(slugId, slugId).refine((a) => Object.keys(a).length <= L.questions, "Too many answers"),
  template: slugId.nullable(),
  codeLang: z.enum(CODE_LANGS).nullable(),
  deadline: isoDay.nullable(),
  subjects: z.array(pick).max(L.subjects).readonly(),
  dailyMinutes: minutes,
  weekendMinutes: minutes.nullable(),
  offDays,
  removed: z.array(z.string().regex(/^(lesson|problem|module):[a-z0-9][A-Za-z0-9:._+-]{0,180}$/)).max(L.removed).readonly(),
  onlyFits: z.boolean(),
  // Later than the rest: a draft saved without them is whole.
  name: planName.optional(),
  dayMinutes: dayMinutes.optional(),
  spans: z.array(planSpan).max(L.spans).readonly().optional(),
});

export const planStep = z.enum(PLAN_STEPS);

const lines = (error: z.ZodError): string[] => error.issues.slice(0, 10).map((i) => `${i.path.join(".") || "setting"}: ${i.message}`);

/** A setting a person sent: itself, or what is wrong with it. */
export function checkPlannerConfig(input: unknown): { readonly config: PlannerConfig; readonly problems?: never } | { readonly problems: readonly string[]; readonly config?: never } {
  const parsed = plannerConfigSchema.safeParse(input);
  if (!parsed.success) return { problems: lines(parsed.error) };
  const problems = plannerConfigProblems(parsed.data);
  return problems.length > 0 ? { problems } : { config: parsed.data };
}

/** A stored setting; one that no longer fits this shape reads as the built-in default. */
export const readPlannerConfig = (stored: unknown): PlannerConfig => {
  const parsed = plannerConfigSchema.safeParse(stored);
  return parsed.success ? parsed.data : DEFAULT_PLANNER_CONFIG;
};

/** A stored draft; null when it no longer fits this shape (the wizard starts again). */
export const readPlanDraft = (stored: unknown): PlanDraft | null => {
  const parsed = planDraftSchema.safeParse(stored);
  return parsed.success ? parsed.data : null;
};
