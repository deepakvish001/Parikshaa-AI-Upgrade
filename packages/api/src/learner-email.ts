import type { OrgId } from "@parikshaa/core";
import { staffScope, type LedgerStore, type PracticeStore } from "@parikshaa/store";

/**
 * Staff confirm a practice-site learner's email address by hand (learner-email-cli.ts), for a site whose server cannot
 * send the confirmation link yet (staging has no SMTP_URL). It sets what following the link sets (the store's
 * markVerified, then the same follow-up: a campus cohort the address was owed is given), and writes an audit entry.
 */

export type ConfirmOutcome =
  | { readonly kind: "confirmed"; readonly learnerId: string; readonly orgId: OrgId }
  | { readonly kind: "already"; readonly learnerId: string }
  | { readonly kind: "no_site" }
  | { readonly kind: "no_learner" };

export async function confirmLearnerEmail(
  deps: {
    readonly practice: Pick<PracticeStore, "siteBySlug" | "learnerByEmail" | "markVerified">;
    readonly ledger: Pick<LedgerStore, "appendAudit">;
    /** What following the link does next (assemble.ts: the prep campus claim). */
    readonly onVerified?: (orgId: OrgId, learner: { readonly id: string; readonly email: string }) => Promise<unknown>;
  },
  input: { readonly site: string; readonly email: string; readonly via?: string },
): Promise<ConfirmOutcome> {
  const site = await deps.practice.siteBySlug(input.site.trim());
  if (site === null) return { kind: "no_site" };
  // learnerByEmail is what sign-in uses: trimmed, case-insensitive, erased accounts left out.
  const learner = await deps.practice.learnerByEmail(site.orgId, input.email);
  if (learner === null) return { kind: "no_learner" };
  if (learner.emailVerified) return { kind: "already", learnerId: learner.id };
  if (!(await deps.practice.markVerified(site.orgId, learner.id, learner.email))) return { kind: "no_learner" };
  await deps.onVerified?.(site.orgId, { id: learner.id, email: learner.email });
  await deps.ledger.appendAudit(staffScope(site.orgId), {
    actorKind: "system",
    actorId: null,
    action: "practice.learner_email_confirmed",
    target: learner.id,
    detail: { by: "staff", via: input.via ?? "learner-email-cli", site: site.slug },
  });
  return { kind: "confirmed", learnerId: learner.id, orgId: site.orgId };
}
