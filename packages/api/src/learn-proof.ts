import type { Proof } from "@parikshaa/core";
import type { Learner } from "@parikshaa/store";
import { CodeQuestions, type CodeQuestionEngine } from "./code-questions.js";
import type { LaneBase, LaneService } from "./learn-lane-base.js";

/** "Verified" solves and the Pramaan Score (docs/learn/PROOF-BUILD.md, P2; core proof.ts). Off with the feature `verified`. */
export class LearnProof implements LaneService {
  readonly name = "proof";
  /** For contests too (P3): `lanes.proof.questions.make(…)`. */
  readonly questions: CodeQuestionEngine;
  readonly #base: LaneBase;

  constructor(base: LaneBase) {
    this.#base = base;
    this.questions = new CodeQuestions({ run: (request) => base.practice.judgeRun(request, "proof") });
  }

  /**
   * A learner's proof, for their own pages, their public profile and its card: null while the site has the feature off,
   * and before their score has moved once (show nothing then). The caller decides who may see it: a company only when
   * `companies` is true.
   */
  async proofOf(learner: Pick<Learner, "orgId" | "id">): Promise<Proof | null> {
    if (!(await this.#base.settings(learner.orgId)).features.verified) return null;
    return null;
  }
}
