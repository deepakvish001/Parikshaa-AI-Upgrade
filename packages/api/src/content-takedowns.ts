import type { OrgId } from "@parikshaa/core";
import type { ContentTakedownStore, Takedown, TakedownKind, TakedownReason, TakedownTarget } from "@parikshaa/store";
import type { LearnMedia } from "./content-view.js";
import { PracticeError } from "./practice.js";

/**
 * Takedowns (docs/OPERATIONS.md "Taking content down"; migration 0168): wrong, copied or unlawful content taken away
 * from learners at once, and put back as it was. The database keeps it from every learner's page (content-takedown-store.ts);
 * here are its rules, the pictures' copies on the CDN and the audit log. The console's page and content-takedown-cli.ts
 * both go through it.
 */
export interface TakedownDeps {
  readonly store: ContentTakedownStore;
  /** Empties the CDN's copies of a problem's open pictures (content-view.ts `LearnMedia`); null keeps no pictures. */
  readonly pictures: { of(orgId: OrgId, problemId: string): Promise<readonly string[]>; purge(sha256s: readonly string[]): Promise<boolean> } | null;
  readonly now?: () => number;
}

export interface TakedownRequest {
  readonly kind: TakedownKind;
  readonly slug: string;
  readonly reason: TakedownReason;
  readonly note?: string | undefined;
  readonly reference?: string | undefined;
  /** Take a problem away from a contest that is running now: without it, refused. */
  readonly evenRunning?: boolean | undefined;
}

export type TakedownAudit = (action: string, target: string, detail: Readonly<Record<string, unknown>>) => Promise<void>;

export interface TakedownDone {
  readonly takedown: Takedown;
  /** False: the CDN could not be told to drop the pictures' copies; it keeps one at most a day. */
  readonly picturesPurged: boolean;
}

const NOTHING = "There is nothing at this address: check its kind and its address";

export class ContentTakedowns {
  readonly #deps: TakedownDeps;

  constructor(deps: TakedownDeps) {
    this.#deps = deps;
  }

  #now(): Date {
    return new Date(this.#deps.now?.() ?? Date.now());
  }

  list(orgId: OrgId, down: boolean): Promise<readonly Takedown[]> {
    return this.#deps.store.list(orgId, down);
  }

  /** What is at an address and where else learners meet it, to read before taking it down. */
  async look(orgId: OrgId, kind: TakedownKind, slug: string): Promise<TakedownTarget> {
    const found = await this.#deps.store.target(orgId, kind, slug, this.#now());
    if (found === null) throw new PracticeError("not_found", NOTHING);
    return found;
  }

  async takeDown(orgId: OrgId, by: string, request: TakedownRequest, audit: TakedownAudit): Promise<TakedownDone> {
    const { kind, slug, reason } = request;
    const target = await this.look(orgId, kind, slug);
    const running = target.uses.contests.filter((c) => c.running);
    if (running.length > 0 && request.evenRunning !== true) {
      throw new PracticeError("contest_running", `${running.map((c) => c.title).join(", ")} is running with this problem in it. Wait for its end, or say to take it away from there too`);
    }
    const done = await this.#deps.store.takeDown(orgId, { kind, slug, reason, note: request.note?.trim() ?? "", reference: request.reference?.trim() ?? "", by }, this.#now());
    if (done === "missing") throw new PracticeError("not_found", NOTHING);
    if (done === "down") throw new PracticeError("taken_down", "It is taken down already");
    // The note may tell of a person: the row keeps it, the log does not.
    await audit("content.taken_down", `${kind}:${slug}`, { id: done.takedown.id, reason, reference: done.takedown.reference, problems: done.problems.length });
    return { takedown: done.takedown, picturesPurged: await this.#purge(orgId, done.problems) };
  }

  async putBack(orgId: OrgId, by: string, id: string, note: string, audit: TakedownAudit): Promise<Takedown> {
    const back = await this.#deps.store.putBack(orgId, id, by, note.trim(), this.#now());
    if (back === null) throw new PracticeError("not_found", "It is not taken down");
    await audit("content.put_back", `${back.kind}:${back.slug}`, { id });
    return back;
  }

  async #purge(orgId: OrgId, problems: readonly string[]): Promise<boolean> {
    const { pictures } = this.#deps;
    if (pictures === null || problems.length === 0) return true;
    const shas = new Set((await Promise.all(problems.map((id) => pictures.of(orgId, id)))).flat());
    return pictures.purge([...shas]);
  }
}

/** Learn's pictures as a takedown needs them: a problem's by hash, and their copies on the CDN emptied. */
export const takedownPictures = (media: LearnMedia): NonNullable<TakedownDeps["pictures"]> => ({
  of: async (orgId, problemId) => (await media.store.usesFor(orgId, { kind: "problem", id: problemId })).map((use) => use.sha256),
  purge: (sha256s) => media.takenDown(sha256s),
});
