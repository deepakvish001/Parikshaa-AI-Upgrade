import { questionId, type Question } from "@parikshaa/core";
import type { LibraryDraft } from "@parikshaa/store";
import { APTITUDE_PACK } from "./content/library/aptitude.js";
import { LINUX_PACK } from "./content/library/linux.js";
import { PYTHON_PACK } from "./content/library/python.js";
import { WEB_PACK } from "./content/library/web.js";
import { REASONING_PACK } from "./content/library/reasoning.js";
import { TESTING_PACK } from "./content/library/testing.js";
import { VERBAL_PACK } from "./content/library/verbal.js";
import type { Amount, Choice, QuestionPack } from "./content/library/pack.js";

/**
 * The packs of questions written for companies' tests (Hire,
 * docs/hire/lanes/L7.md), and which of them the Library has.
 *
 * A pack waits here until the owner has read it: the server files only what
 * `builtInLibrary` returns, and that takes the packs in READ alone. To put one
 * in the Library, move it from WAITING to READ, after the owner's yes.
 * `docs/hire/questions/` has each as a page to read (scripts/library-pages.mjs).
 */
export const READ_PACKS: readonly QuestionPack[] = [];
export const WAITING_PACKS: readonly QuestionPack[] = [APTITUDE_PACK, PYTHON_PACK, LINUX_PACK, WEB_PACK, REASONING_PACK, TESTING_PACK, VERBAL_PACK];

const isChoice = (q: Choice | Amount): q is Choice => "options" in q;

/** Why the answer is right and each other is not, as the Library keeps it. */
export function reasons(q: Choice | Amount): string {
  if (!isChoice(q)) return q.why;
  const [answer, why] = q.options[q.right]!;
  return [`**${answer}** is right. ${why}`, "", "Why not the others:", "", ...q.options.filter((_, i) => i !== q.right).map(([option, wrong]) => `- **${option}**: ${wrong}`)].join("\n");
}

/** A pack's questions as the Library files them. */
export function packDrafts(pack: QuestionPack): LibraryDraft[] {
  return pack.questions.map((q): LibraryDraft => {
    const common = { id: questionId(q.id), stem: q.ask, maxScore: 1, rubric: [] };
    return {
      id: q.id,
      section: pack.section,
      topic: q.topic,
      difficulty: q.level,
      tags: [...new Set([...pack.tags, q.topic.toLowerCase()])],
      question: (isChoice(q) ? { ...common, kind: "mcq", options: q.options.map(([option]) => option), correctIndex: q.right } : { ...common, kind: "numeric", expected: q.answer, tolerance: q.tolerance ?? 0 }) as Question,
      explanation: reasons(q),
      // The repository is public, so none of these can be called unseen.
      tier: "open",
      source: `parikshaa:${pack.name}`,
    };
  });
}
