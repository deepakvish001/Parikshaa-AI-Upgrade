import { CONTENT_LOCALES, type CodeLimits, type Exam, type Question } from "./domain.js";
import { CODE_LANGUAGES, FUNCTION_LANGUAGES, languagesOf } from "./code.js";
import { functionTestProblems, signatureProblems } from "./signature.js";
import { allQuestions } from "./paper.js";

/**
 * Exam validation.
 *
 * An exam is written once and then sat by everyone, so a misconfiguration is
 * not a bug that affects one request — it affects a whole cohort, and usually
 * only becomes visible at grading, by which time the sitting is over. These
 * checks run before an exam is stored.
 */

export interface ExamProblem {
  /** Dotted path to the offending field, e.g. `questions.2.correctIndex`. */
  readonly path: string;
  readonly message: string;
}

export type ExamValidation =
  | { readonly ok: true }
  | { readonly ok: false; readonly problems: readonly ExamProblem[] };

const SHA256 = /^[0-9a-f]{64}$/;
/** At most this many pictures with one stem or passage. */
export const MAX_IMAGES = 6;

function validateImages(images: readonly { readonly media: string; readonly alt: string }[] | undefined, at: string): ExamProblem[] {
  if (images === undefined) return [];
  const problems: ExamProblem[] = [];
  if (images.length > MAX_IMAGES) problems.push({ path: at, message: `At most ${MAX_IMAGES} pictures.` });
  images.forEach((image, i) => {
    if (!SHA256.test(image.media)) problems.push({ path: `${at}.${i}.media`, message: "A picture is named by the SHA-256 it was uploaded under." });
    if (image.alt.trim() === "") {
      problems.push({ path: `${at}.${i}.alt`, message: "Say what the picture shows, for a candidate who cannot see it." });
    }
  });
  return problems;
}

/**
 * A stored set's reference (`CodeQuestion.storedTests`): its name a SHA-256,
 * its counts whole and adding up (every test but the samples hidden), its
 * samples visible, and no inline tests beside it.
 */
function storedTestsProblems(stored: NonNullable<Extract<Question, { kind: "code" }>["storedTests"]>, inline: boolean, at: string): ExamProblem[] {
  const problems: ExamProblem[] = [];
  const whole = (n: unknown, min: number) => typeof n === "number" && Number.isInteger(n) && n >= min;
  if (inline) problems.push({ path: at, message: "A question's tests are kept inline or in storage (storedTests), not both." });
  if (typeof stored.sha256 !== "string" || !SHA256.test(stored.sha256)) problems.push({ path: `${at}.sha256`, message: "Stored tests are named by the SHA-256 of their JSON, 64 lowercase hex." });
  if (!whole(stored.count, 1)) problems.push({ path: `${at}.count`, message: "Stored tests count one test or more." });
  if (!whole(stored.hidden, 0) || (whole(stored.count, 1) && stored.hidden > stored.count)) problems.push({ path: `${at}.hidden`, message: "The hidden count is a whole number, at most the count." });
  if (!whole(stored.bytes, 1)) problems.push({ path: `${at}.bytes`, message: "The stored tests' size is a whole number of bytes." });
  if (!Array.isArray(stored.samples)) problems.push({ path: `${at}.samples`, message: "The samples are a list of the visible tests." });
  else {
    if (stored.samples.some((t) => t.hidden !== false)) problems.push({ path: `${at}.samples`, message: "A sample is a visible test." });
    if (whole(stored.count, 1) && whole(stored.hidden, 0) && stored.samples.length !== stored.count - stored.hidden) {
      problems.push({ path: `${at}.samples`, message: `Every visible test is a sample: ${stored.count - stored.hidden} by the counts, ${stored.samples.length} given.` });
    }
  }
  return problems;
}

/** Problems with one question, reported under `at` (e.g. `questions.2`). */
export function validateQuestion(question: Question, at: string): ExamProblem[] {
  const problems: ExamProblem[] = [];

  if (question.stem.trim() === "") {
    problems.push({ path: `${at}.stem`, message: "A question needs a stem." });
  }
  if (!Number.isFinite(question.maxScore) || question.maxScore <= 0) {
    problems.push({
      path: `${at}.maxScore`,
      message: "Marks must be greater than zero; a question worth nothing is never probed and never scored.",
    });
  }

  if (question.aiRule !== undefined && !["off", "limited", "allowed"].includes(question.aiRule)) {
    problems.push({ path: `${at}.aiRule`, message: "AI on a question is off, limited or allowed." });
  } else if (question.aiRule === "off" && question.kind === "code" && question.aiAssist === true) {
    problems.push({ path: `${at}.aiRule`, message: "This question offers the AI assistant: say AI is limited or allowed, or take the assistant away." });
  }

  const weights = question.rubric.map((c) => c.weight);
  if (weights.some((w) => !Number.isFinite(w) || w <= 0)) {
    problems.push({ path: `${at}.rubric`, message: "Every rubric criterion needs a weight greater than zero." });
  }
  const criterionIds = new Set(question.rubric.map((c) => c.id));
  if (criterionIds.size !== question.rubric.length) {
    problems.push({ path: `${at}.rubric`, message: "Rubric criterion ids must be unique." });
  }

  for (const [locale, t] of Object.entries(question.translations ?? {})) {
    const where = `${at}.translations.${locale}`;
    if (!(CONTENT_LOCALES as readonly string[]).includes(locale)) {
      problems.push({ path: where, message: `Not a language questions can be translated into: ${locale}.` });
      continue;
    }
    if (t === undefined) continue;
    if (t.stem.trim() === "") problems.push({ path: `${where}.stem`, message: "A translation needs its stem." });
    if (question.kind === "mcq") {
      if (t.options === undefined || t.options.length !== question.options.length) {
        problems.push({
          path: `${where}.options`,
          message: "A translated mcq needs every option, in the original's order: the answer is recorded by position.",
        });
      } else if (t.options.some((o) => o.trim() === "")) {
        problems.push({ path: `${where}.options`, message: "A translated option cannot be empty." });
      }
    } else if (t.options !== undefined) {
      problems.push({ path: `${where}.options`, message: "Only an mcq has options to translate." });
    }
  }

  problems.push(...validateImages(question.images, `${at}.images`));
  if (question.passage !== undefined) {
    if (question.passage.id.trim() === "") problems.push({ path: `${at}.passage.id`, message: "A passage needs an id, shared by its questions." });
    if (question.passage.text.trim() === "") problems.push({ path: `${at}.passage.text`, message: "A passage needs its text." });
    problems.push(...validateImages(question.passage.images, `${at}.passage.images`));
  }
  if ((question.kind === "mcq" || question.kind === "numeric") && question.negativeMarks !== undefined) {
    if (!Number.isFinite(question.negativeMarks) || question.negativeMarks < 0 || question.negativeMarks > question.maxScore) {
      problems.push({
        path: `${at}.negativeMarks`,
        message: "Negative marks are what a wrong answer loses: zero or more, and no more than the question is worth.",
      });
    }
  }

  switch (question.kind) {
    case "mcq": {
      if (question.options.length < 2) {
        problems.push({ path: `${at}.options`, message: "An mcq needs at least two options." });
      }
      if (question.correctIndices !== undefined && question.correctIndices.length > 0) {
        const all = question.correctIndices;
        if (all.some((i) => !Number.isInteger(i) || i < 0 || i >= question.options.length) || new Set(all).size !== all.length) {
          problems.push({ path: `${at}.correctIndices`, message: "Every right option must be one of the options, named once." });
        } else if (!all.includes(question.correctIndex)) {
          problems.push({ path: `${at}.correctIndex`, message: "With several right options, the correct index must be one of them." });
        }
      } else if (question.partialCredit === true) {
        problems.push({ path: `${at}.partialCredit`, message: "Partial credit needs more than one right option." });
      }
      if (
        !Number.isInteger(question.correctIndex) ||
        question.correctIndex < 0 ||
        question.correctIndex >= question.options.length
      ) {
        problems.push({
          path: `${at}.correctIndex`,
          message: "The correct answer must be one of the options.",
        });
      }
      break;
    }
    case "numeric": {
      if (!Number.isFinite(question.expected)) {
        problems.push({ path: `${at}.expected`, message: "A numeric question needs an expected value." });
      }
      if (!Number.isFinite(question.tolerance) || question.tolerance < 0) {
        problems.push({ path: `${at}.tolerance`, message: "Tolerance must be zero or greater." });
      }
      break;
    }
    case "short": {
      // Rubric-graded, so a rubric is what the grader has to work from.
      if (question.rubric.length === 0) {
        problems.push({
          path: `${at}.rubric`,
          message: "A short answer is graded against its rubric, so it needs at least one criterion.",
        });
      }
      break;
    }
    case "code": {
      const stored = question.storedTests;
      // Kept in storage (a content item's large set): the row's samples stand for the tests the checks below can see.
      const tests = stored === undefined ? (question.tests ?? []) : stored.samples;
      if (stored !== undefined) problems.push(...storedTestsProblems(stored, (question.tests ?? []).length > 0, `${at}.storedTests`));
      for (const language of languagesOf(question)) {
        if (!(CODE_LANGUAGES as readonly string[]).includes(language)) {
          problems.push({
            path: `${at}.language`,
            message: `"${language}" cannot be run; offer one of ${CODE_LANGUAGES.join(", ")}.`,
          });
        }
      }
      if (question.languages !== undefined && question.languages.length > 0 && !question.languages.includes(question.language)) {
        problems.push({ path: `${at}.languages`, message: "The default language must be one of those offered." });
      }
      // Scored by its tests if it has any; otherwise a grader needs a rubric.
      if (tests.length === 0 && stored === undefined && question.rubric.length === 0) {
        problems.push({
          path: `${at}.rubric`,
          message: "A code question is scored by its tests, or by a rubric if it has none; it needs one or the other.",
        });
      }
      if (new Set(tests.map((t) => t.id)).size !== tests.length) {
        problems.push({ path: `${at}.tests`, message: "Test ids must be unique within a question." });
      }
      tests.forEach((test, j) => {
        if (!Number.isFinite(test.weight) || test.weight <= 0) {
          problems.push({ path: `${at}.tests.${j}.weight`, message: "Every test needs a weight greater than zero." });
        }
      });
      if (stored === undefined ? tests.length > 0 && tests.every((t) => !t.hidden) : Number.isInteger(stored.hidden) && stored.hidden === 0 && stored.count > 0) {
        problems.push({
          path: `${at}.tests`,
          message: "At least one test must be hidden; a candidate who has seen every test can print the answers.",
        });
      }
      if (question.signature !== undefined) {
        if (languagesOf(question).some((l) => !(FUNCTION_LANGUAGES as readonly string[]).includes(l))) {
          problems.push({ path: `${at}.languages`, message: `A function question is answered in ${FUNCTION_LANGUAGES.join(", ")}; SQL is answered with a query over tables.` });
        }
        for (const message of signatureProblems(question.signature)) problems.push({ path: `${at}.signature`, message });
        if (signatureProblems(question.signature).length === 0) {
          tests.forEach((test, j) => {
            for (const message of functionTestProblems(question.signature!, test.input, test.expected)) {
              problems.push({ path: `${at}.tests.${j}`, message: `Test ${j + 1}: ${message}` });
            }
          });
        }
        if (question.checker !== undefined && question.checker.kind !== "custom") {
          problems.push({
            path: `${at}.checker`,
            message: "A function question's answers are compared as values; set its tolerance and order on the function, or give it a checker program.",
          });
        }
      }
      const checker = question.checker;
      if (checker?.kind === "numbers" && !(checker.tolerance > 0 && checker.tolerance <= 1)) {
        problems.push({ path: `${at}.checker.tolerance`, message: "A tolerance is more than 0 and at most 1, such as 0.000001." });
      }
      if (checker?.kind === "custom" && (checker.source.trim() === "" || checker.source.length > 64 * 1024)) {
        problems.push({ path: `${at}.checker.source`, message: "A checker program is Python 3, up to 64 KB." });
      }
      for (const [language, starter] of Object.entries(question.starters ?? {})) {
        if (!(CODE_LANGUAGES as readonly string[]).includes(language)) {
          problems.push({ path: `${at}.starters.${language}`, message: `"${language}" is not a language a question can offer.` });
        } else if (starter.length > 64 * 1024) {
          problems.push({ path: `${at}.starters.${language}`, message: "Starter code is at most 64 KB." });
        }
      }
      for (const field of ["inputFormat", "outputFormat", "constraints"] as const) {
        if ((question[field] ?? "").length > 20_000) problems.push({ path: `${at}.${field}`, message: "Keep each part of the statement under 20,000 characters." });
      }
      problems.push(...codeLimitsProblems(question.limits, languagesOf(question), `${at}.limits`));
      break;
    }
  }

  return problems;
}

export function validateExam(exam: Exam): ExamValidation {
  const problems: ExamProblem[] = [];

  if (exam.title.trim() === "") {
    problems.push({ path: "title", message: "An exam needs a title." });
  }
  const sections = exam.sections ?? [];
  if (exam.questions.length === 0 && sections.length === 0) {
    problems.push({ path: "questions", message: "An exam needs at least one question." });
  }

  const everything = allQuestions(exam);
  const ids = new Set(everything.map((q) => q.id));
  if (ids.size !== everything.length) {
    problems.push({
      path: "questions",
      message: "Question ids must be unique within an exam, across its fixed questions and every section's pool.",
    });
  }

  const sectionIds = new Set(sections.map((s) => s.id));
  if (sectionIds.size !== sections.length) {
    problems.push({ path: "sections", message: "Section ids must be unique within an exam." });
  }
  sections.forEach((section, index) => {
    const at = `sections.${index}`;
    if (section.title.trim() === "") problems.push({ path: `${at}.title`, message: "A section needs a title." });
    if (section.pool.length === 0) {
      problems.push({ path: `${at}.pool`, message: "A section needs at least one question to draw from." });
    } else if (!Number.isInteger(section.pick) || section.pick < 1 || section.pick > section.pool.length) {
      problems.push({
        path: `${at}.pick`,
        message: `Each candidate draws between 1 and ${section.pool.length} questions from this pool.`,
      });
    }
    // Candidates draw different questions, so a pool whose questions carry
    // different marks would give neighbours papers worth different totals.
    if (new Set(section.pool.map((q) => q.maxScore)).size > 1) {
      problems.push({
        path: `${at}.pool`,
        message: "Every question in a pool must carry the same marks, so every candidate's paper is worth the same.",
      });
    }
    section.pool.forEach((question, j) => problems.push(...validateQuestion(question, `${at}.pool.${j}`)));
    if (section.durationMs !== undefined && (!Number.isFinite(section.durationMs) || section.durationMs < 60_000)) {
      problems.push({ path: `${at}.durationMs`, message: "A section's own time must be at least a minute." });
    }
  });

  const { durationMs, vivaTriggerRatio } = exam.policy;
  if (!Number.isFinite(durationMs) || durationMs <= 0) {
    problems.push({ path: "policy.durationMs", message: "Duration must be greater than zero." });
  }
  if (!Number.isFinite(vivaTriggerRatio) || vivaTriggerRatio < 0 || vivaTriggerRatio > 1) {
    problems.push({
      path: "policy.vivaTriggerRatio",
      message: "The viva trigger ratio is a fraction of a question's marks, so it must be between 0 and 1.",
    });
  }
  const { restAfter } = exam.policy;
  if (restAfter !== undefined && (!Number.isInteger(restAfter) || restAfter < 1 || restAfter > 100_000)) {
    problems.push({ path: "policy.restAfter", message: "A question rests after a whole number of people have seen it, from 1 to 100,000." });
  }
  const cutoff = exam.policy.cutoff;
  if (cutoff !== undefined) {
    const fair = (n: number) => Number.isFinite(n) && n >= 0 && n <= 100;
    if (!fair(cutoff.percent)) problems.push({ path: "policy.cutoff.percent", message: "The qualifying mark is a percentage, from 0 to 100." });
    const known = new Set(["", ...(exam.sections ?? []).map((s) => s.id)]);
    for (const [id, percent] of Object.entries(cutoff.sections ?? {})) {
      if (!known.has(id)) problems.push({ path: `policy.cutoff.sections.${id}`, message: "There is no such section." });
      else if (!fair(percent)) problems.push({ path: `policy.cutoff.sections.${id}`, message: "A section's qualifying mark is a percentage, from 0 to 100." });
    }
  }
  const every = exam.policy.proctoring?.snapshotEverySeconds;
  if (every !== undefined && every !== null && (!Number.isInteger(every) || every < 15 || every > 900)) {
    problems.push({
      path: "policy.proctoring.snapshotEverySeconds",
      message: "Webcam photos are taken between every 15 seconds and every 15 minutes.",
    });
  }

  exam.questions.forEach((question, index) => {
    problems.push(...validateQuestion(question, `questions.${index}`));
  });

  return problems.length === 0 ? { ok: true } : { ok: false, problems };
}

const TIME_LIMIT = "A time limit is 100 to 10,000 milliseconds per test.";
const isTimeLimit = (ms: unknown): boolean => typeof ms === "number" && Number.isInteger(ms) && ms >= 100 && ms <= 10_000;

/**
 * What is wrong with a code question's limits (`at`, their path), for a question offering `languages`: a time limit
 * of 100 to 10,000 ms per test, its own for each language too (`timeMsByLanguage`, only languages the question
 * offers), and a memory limit of 32 to 1024 MB. The store checks a live row's limits with it before writing them
 * (content-store.ts setLiveText).
 */
export function codeLimitsProblems(limits: CodeLimits | undefined, languages: readonly string[], at: string): ExamProblem[] {
  const problems: ExamProblem[] = [];
  const { timeMs, memoryMb, timeMsByLanguage } = limits ?? {};
  if (timeMs !== undefined && !isTimeLimit(timeMs)) problems.push({ path: `${at}.timeMs`, message: TIME_LIMIT });
  if (memoryMb !== undefined && (!Number.isInteger(memoryMb) || memoryMb < 32 || memoryMb > 1024)) {
    problems.push({ path: `${at}.memoryMb`, message: "A memory limit is 32 to 1024 megabytes." });
  }
  if (timeMsByLanguage !== undefined) {
    if (typeof timeMsByLanguage !== "object" || timeMsByLanguage === null || Array.isArray(timeMsByLanguage)) {
      problems.push({ path: `${at}.timeMsByLanguage`, message: "Each language's time limit, by the language's name." });
    } else {
      for (const [language, ms] of Object.entries(timeMsByLanguage)) {
        if (!languages.includes(language)) problems.push({ path: `${at}.timeMsByLanguage.${language}`, message: `"${language}" is not one of the question's languages.` });
        else if (!isTimeLimit(ms)) problems.push({ path: `${at}.timeMsByLanguage.${language}`, message: TIME_LIMIT });
      }
    }
  }
  return problems;
}
