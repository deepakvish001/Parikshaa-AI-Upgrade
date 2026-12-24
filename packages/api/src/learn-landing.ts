import { isDeepStrictEqual } from "node:util";
import { unfilled, type OrgId, type PublicPage } from "@parikshaa/core";
import { LearnSettingsChanged, PublicChanged, staffScope, type LearnPublicStore, type LedgerStore, type PracticeStore, type StoredPage } from "@parikshaa/store";
import { DEFAULT_PAGES } from "./learn-public-defaults.js";
import type { LearnSettings } from "./learn-settings.js";

/**
 * Put a site's starter landing page up without typing it into the console (learn-landing-cli.ts): save the built-in
 * words (learn-public-defaults.ts), publish them, and turn the landing switch on, that switch alone. Undo: turn the
 * switch off; the words stay for the console.
 *
 * It never writes over words staff changed, in the draft or in what is published. Each write names the version it read,
 * as the console's do, so an edit made meanwhile refuses it; what is there then is read and judged again. A second run
 * changes nothing. Every change is in the audit log.
 */

/** Who the page and the settings say saved them: this command, never a person. It also marks words as the command's own, which a later starter may replace. */
export const LANDING_BY = "learn-landing-cli";
const TRIES = 4;

export type LandingText =
  /** The starter words were saved and published. */
  | "published"
  /** They were up already. */
  | "already"
  /** Staff's own words are published: left alone, with any draft of theirs. */
  | "staff_published"
  /** The command's page is published and staff have a draft of their own over it: both left alone. */
  | "staff_draft_over_starter"
  /** Staff have a draft of their own and nothing is published: left alone, so there is no page to show. */
  | "staff_draft";

export type LandingOutcome =
  | { readonly kind: "no_site" }
  | { readonly kind: "refused"; readonly why: string }
  | { readonly kind: "on"; readonly text: LandingText; readonly switched: boolean; readonly dryRun: boolean; readonly siteOpen: boolean }
  | { readonly kind: "off"; readonly switched: boolean; readonly dryRun: boolean };

export interface LandingDeps {
  readonly practice: Pick<PracticeStore, "siteBySlug">;
  readonly pages: Pick<LearnPublicStore, "page" | "savePage" | "setPageLive">;
  readonly settings: Pick<LearnSettings, "view" | "save">;
  readonly ledger: Pick<LedgerStore, "appendAudit">;
  readonly now?: () => number;
}

/** Whether the words stored are still the command's: the starter's own, or saved by this command (an older starter). */
const ours = (page: PublicPage, by: string | null, starter: PublicPage) => isDeepStrictEqual(page, starter) || by === LANDING_BY;

function judge(stored: StoredPage | null, starter: PublicPage): Exclude<LandingText, "published"> | "save" | "publish" {
  if (stored === null) return "save";
  const { draft, live, updatedBy, publishedBy } = stored;
  if (live !== null && !ours(live, publishedBy, starter)) return "staff_published";
  if (!ours(draft, updatedBy, starter)) return live === null ? "staff_draft" : "staff_draft_over_starter";
  if (!isDeepStrictEqual(draft, starter)) return "save";
  return live !== null && isDeepStrictEqual(live, starter) ? "already" : "publish";
}

export async function setLanding(
  deps: LandingDeps,
  input: { readonly site: string; readonly on: boolean; readonly dryRun: boolean; readonly via?: string; readonly starter?: PublicPage },
): Promise<LandingOutcome> {
  const site = await deps.practice.siteBySlug(input.site.trim());
  if (site === null) return { kind: "no_site" };
  const { orgId } = site;
  const { dryRun } = input;
  const audit = (action: string, target: string, detail: Record<string, unknown>) =>
    deps.ledger.appendAudit(staffScope(orgId), { actorKind: "system", actorId: null, action, target, detail: { by: "operator", via: input.via ?? LANDING_BY, site: site.slug, ...detail } });
  if (!input.on) return { kind: "off", dryRun, switched: await turn(deps, orgId, false, dryRun, audit) };

  const starter = input.starter ?? DEFAULT_PAGES.landing;
  if (unfilled(starter).length > 0) return { kind: "refused", why: "The starter page still has [to fill] in it" };
  let text: LandingText | null = null;
  for (let i = 0; text === null; i++) {
    const stored = await deps.pages.page(orgId, "landing");
    const next = judge(stored, starter);
    // The starter's first sentences are about the courses: it is not shown without them (learn-public.ts).
    if (next !== "staff_published" && next !== "staff_draft" && !(await deps.settings.view(orgId)).config.screens.some((s) => s.id === "courses" && s.state === "on")) {
      return { kind: "refused", why: "Courses is not on in Learn settings, and the starter page speaks of the courses: turn it on first" };
    }
    if (next !== "save" && next !== "publish") {
      text = next;
      break;
    }
    if (dryRun) {
      text = "published";
      break;
    }
    try {
      let version = stored?.version ?? 0;
      if (next === "save") {
        ({ version } = await deps.pages.savePage(orgId, "landing", starter, version, LANDING_BY));
        await audit("learn.public_page_saved", "landing", { version });
      }
      if ((await deps.pages.setPageLive(orgId, "landing", true, version, LANDING_BY, new Date((deps.now ?? Date.now)()))) === null) throw new Error("The landing page went away while it was published; run this again");
      await audit("learn.public_page_published", "landing", { version });
      text = "published";
    } catch (error) {
      // Someone saved in between: read what they wrote and leave it alone.
      if (!(error instanceof PublicChanged) || i + 1 >= TRIES) throw error;
    }
  }
  const switched = text === "staff_draft" ? false : await turn(deps, orgId, true, dryRun, audit);
  return { kind: "on", text, switched, dryRun, siteOpen: site.open };
}

/** The landing switch alone, over whatever else staff have set meanwhile. True when it was the other way. */
async function turn(deps: LandingDeps, orgId: OrgId, on: boolean, dryRun: boolean, audit: (action: string, target: string, detail: Record<string, unknown>) => Promise<unknown>): Promise<boolean> {
  for (let i = 0; ; i++) {
    const { config, version } = await deps.settings.view(orgId);
    if (config.features.landing === on) return false;
    if (dryRun) return true;
    try {
      const { view, changed } = await deps.settings.save(orgId, { ...config, features: { ...config.features, landing: on } }, version, LANDING_BY);
      await audit("learn.settings_saved", "learn_settings", { version: view.version, changed: [...changed] });
      return true;
    } catch (error) {
      if (!(error instanceof LearnSettingsChanged) || i + 1 >= TRIES) throw error;
    }
  }
}
