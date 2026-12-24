import { IDE_STARTERS, readToolSettings, type IdeLanguage, type OrgId } from "@parikshaa/core";
import { LearnAptitudeStore, LearnIdeStore, type FileDraft, type Learner } from "@parikshaa/store";
import type { LaneBase, LaneService } from "./learn-lane-base.js";
import { OWN_CODE_LIMITS, PracticeError } from "./practice.js";
import { RateLimiter } from "./rate-limit.js";

/**
 * The IDE and saved code (TP7). Lane G's own file (docs/learn/launch/tp-all/SEAM.md): built once in learn-lanes.ts, its routes in
 * learn-ide-routes.ts, its rows in store learn-ide-store.ts (migration 0108).
 *
 * A run is practice's own (`PracticeService.runOwn`): the same runner, lane, limits and rate as a lesson's code and a
 * problem's Run, one bucket for all three; nothing is recorded. Saved code is read by its owner and nobody else.
 */
export class LearnIde implements LaneService {
  readonly name = "ide";
  readonly base: LaneBase;
  readonly store: LearnIdeStore;
  readonly #settings: LearnAptitudeStore;
  readonly #saves = new RateLimiter({ perSecond: 0.5, burst: 30 });

  constructor(base: LaneBase) {
    this.base = base;
    this.store = new LearnIdeStore(base.sql);
    this.#settings = new LearnAptitudeStore(base.sql);
  }

  /** What the IDE offers: its languages in order, each with the program a new tab holds, and a run's limits. */
  async offered(orgId: OrgId) {
    const { ide } = readToolSettings((await this.#settings.settings(orgId))?.config);
    return { languages: ide.languages.map((id) => ({ id, starter: ide.starters[id] ?? IDE_STARTERS[id] })), limits: { seconds: OWN_CODE_LIMITS.timeMs / 1000, mb: OWN_CODE_LIMITS.memoryMb } };
  }

  async run(orgId: OrgId, learner: Learner, code: { readonly language: string; readonly source: string; readonly input?: string | undefined }) {
    const { languages } = await this.offered(orgId);
    return this.base.practice.runOwn(learner, { language: code.language, source: code.source, ...(code.input === undefined ? {} : { input: code.input }) }, languages.map((l) => l.id));
  }

  /** One learner's saves, folders included, at a person's pace. */
  paced(learner: Learner): void {
    const taken = this.#saves.take(learner.id);
    if (!taken.ok) throw new PracticeError("busy", `Too many saves at once: try again in ${taken.retryAfterSeconds}s`);
  }

  /** Text a program may hold: a zero byte cannot be stored, and none belongs there. */
  static clean(draft: { readonly title?: string | undefined; readonly folderId?: string | null | undefined; readonly language?: IdeLanguage | undefined; readonly source?: string | undefined; readonly input?: string | undefined }): Partial<FileDraft> {
    const strip = (s: string) => s.replaceAll("\u0000", "");
    return {
      ...(draft.title === undefined ? {} : { title: strip(draft.title).trim() }),
      ...(draft.folderId === undefined ? {} : { folderId: draft.folderId }),
      ...(draft.language === undefined ? {} : { language: draft.language }),
      ...(draft.source === undefined ? {} : { source: strip(draft.source) }),
      ...(draft.input === undefined ? {} : { input: strip(draft.input) }),
    };
  }
}
