import { orgId as toOrgId, type OrgId } from "@parikshaa/core";
import type { HireApplicationStore, HireOfferStore, HireQuestionStore, IdentityStore, JobMorning, Organisation, OutboxItem, PanelMorning } from "@parikshaa/store";
import type { ItemOutcome, Mailer } from "./delivery.js";
import { dayInIndia } from "./hire-offers.js";
import { Forbidden } from "./service.js";
import { can, type Actor } from "./staff-auth.js";

/**
 * Mail to the hiring team (docs/HIRE-V2.md §10 P13, P17; H4c): at once when
 * a candidate answers an offer or has a question before joining, the day
 * after someone was to join, and each morning at nine what their jobs have
 * waiting; and whoever asked an applicant a question, once there is something
 * to read. The morning mail is one a person may turn off; it is not sent
 * when there is nothing in it. No mail says what is paid.
 */

/** The purposes of the `hire` outbox kind that go to staff; every other goes to an applicant (hire-messages.ts). */
export const STAFF_PURPOSE = /^staff_/;
const MORNING_HOUR = 9;
/** A server that was down at nine still sends it, until noon. */
const MORNING_UNTIL = 12;

const escape = (text: string) => text.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const count = (n: number, one: string, many: string) => (n === 0 ? null : `${n} ${n === 1 ? one : many}`);

function jobLine(j: JobMorning): string {
  const parts = [
    count(j.applied, "new application", "new applications"),
    count(j.toDecide, "waiting for your decision", "waiting for your decision"),
    count(j.pastSla, "in one round longer than you allow", "in one round longer than you allow"),
    count(j.offersOut, "offer not answered yet", "offers not answered yet"),
    count(j.joiningDue, "to be marked joined or not", "to be marked joined or not"),
  ].filter((p) => p !== null);
  return `• ${j.title}: ${parts.join(", ")}`;
}

/** A mail, with the page of the console it is about; or why there is none to send. */
type Written = { readonly subject: string; readonly lines: readonly string[]; readonly page?: string } | { readonly skip: string };

export interface HireStaffMailOptions {
  readonly store: HireOfferStore;
  readonly questions: Pick<HireQuestionStore, "forMail">;
  readonly identity: IdentityStore;
  /** Whose application a candidate wrote about. */
  readonly applications: Pick<HireApplicationStore, "mailFacts">;
  readonly mailer: Mailer | null;
  /** Where the console is. */
  readonly consoleUrl: string;
  readonly now?: () => number;
}

export class HireStaffMail {
  readonly #o: HireStaffMailOptions;
  readonly #now: () => number;
  /** The last day each organisation's morning was queued by this process: the outbox's ids keep it to once across all of them. */
  readonly #queued = new Map<string, string>();

  constructor(o: HireStaffMailOptions) {
    this.#o = o;
    this.#now = o.now ?? (() => Date.now());
  }

  // --- the morning ------------------------------------------------------------------------------

  /** Whether this person gets the morning mail. */
  async morningOf(actor: Actor): Promise<boolean> {
    if (!can(actor, "hire:review")) throw new Forbidden("hire:review");
    return (await this.#o.store.wantsMorning(actor.orgId)).has(actor.id);
  }

  async setMorning(actor: Actor, on: boolean): Promise<boolean> {
    if (!can(actor, "hire:review") || actor.kind !== "user") throw new Forbidden("hire:review");
    await this.#o.store.setMorning(actor.orgId, actor.id, on);
    return on;
  }

  /** Queue today's, once it is nine in India. Returns how many mails. */
  async tick(): Promise<number> {
    const now = this.#now();
    const hour = new Date(now + 5.5 * 3_600_000).getUTCHours();
    if (hour < MORNING_HOUR || hour >= MORNING_UNTIL || this.#o.mailer === null) return 0;
    const day = dayInIndia(now);
    let queued = 0;
    let failed: unknown;
    for (const id of await this.#o.identity.organisationIds()) {
      if (this.#queued.get(id) === day) continue;
      try {
        queued += await this.#queueMorning(toOrgId(id), day, now);
        this.#queued.set(id, day);
      } catch (error) {
        failed ??= error;
      }
    }
    if (failed !== undefined) throw failed;
    return queued;
  }

  async #queueMorning(orgId: OrgId, day: string, now: number): Promise<number> {
    const { jobs, panels } = await this.#o.store.morning(orgId, new Date(now));
    if (jobs.length + panels.length === 0) return 0;
    const wants = await this.#o.store.wantsMorning(orgId);
    const people = [...new Set([...jobs.flatMap((j) => j.people), ...panels.map((p) => p.userId)])].filter((p) => wants.has(p));
    await this.#o.store.queue(
      orgId,
      people.map((to) => ({ kind: "hire", purpose: "staff_morning", subject: { to, day }, id: `hire-morning:${to}:${day}`, sendAfter: new Date(now) })),
    );
    return people.length;
  }

  // --- sending --------------------------------------------------------------------------------------

  async deliver(item: OutboxItem): Promise<ItemOutcome> {
    const org = await this.#o.identity.getOrganisation(toOrgId(item.orgId));
    if (org === null || org.suspended !== null) return { skip: "The organisation is gone or paused" };
    const to = (await this.#o.identity.listUsers(org.id)).find((u) => u.id === item.subject["to"] && !u.disabled);
    if (to === undefined) return { skip: "They are not on the staff any more" };
    if (this.#o.mailer === null) return { skip: "This server does not send email" };
    const written: Written =
      item.purpose === "staff_morning"
        ? await this.#morning(org, to.id, String(item.subject["day"]))
        : item.purpose === "staff_question"
          ? await this.#question(org, item)
          : item.purpose === "staff_candidate_wrote"
            ? await this.#wrote(org, item)
            : await this.#offer(org, item);
    if ("skip" in written) return written;
    const lines = [`Hello ${to.name},`, "", ...written.lines, "", `Open it in the console: ${this.#o.consoleUrl}${written.page ?? ""}`];
    await this.#o.mailer.send({ to: to.email, subject: written.subject, text: lines.join("\n"), html: lines.map((l) => (l === "" ? "" : `<p>${escape(l)}</p>`)).join("") });
    return "sent";
  }

  /** The same words whether they answered or the day went by: what there is, and about whom, is read signed in. */
  async #question(org: Organisation, item: OutboxItem): Promise<Written> {
    const applicationId = String(item.subject["applicationId"] ?? "");
    const q = await this.#o.questions.forMail(org.id, applicationId, String(item.subject["questionId"] ?? ""));
    if (q === null) return { skip: "The question is gone" };
    if (item.subject["over"] === true && q.answered) return { skip: "They answered, and that was said" };
    if (!q.answered && !q.active) return { skip: "The application is not going any more" };
    return {
      subject: `Something to read: ${q.jobTitle}`,
      lines: [`The question you asked an applicant for ${q.jobTitle} is closed. There is something for you to read with their application.`],
      page: `?${new URLSearchParams({ hire: q.jobId, application: applicationId, page: "case" })}`,
    };
  }

  async #morning(org: Organisation, userId: string, day: string): Promise<Written> {
    if (day !== dayInIndia(this.#now())) return { skip: "That morning has passed" };
    if (!(await this.#o.store.wantsMorning(org.id)).has(userId)) return { skip: "They turned the morning mail off" };
    const { jobs, panels } = await this.#o.store.morning(org.id, new Date(this.#now()));
    const mine = jobs.filter((j) => j.people.includes(userId));
    const panel: PanelMorning | undefined = panels.find((p) => p.userId === userId);
    if (mine.length === 0 && panel === undefined) return { skip: "Nothing is waiting any more" };
    const waiting = mine.reduce((n, j) => n + j.toDecide + j.joiningDue, 0) + (panel?.unscored ?? 0);
    return {
      subject: `Hiring at ${org.name}: ${waiting === 0 ? "this morning" : `${waiting} waiting for you`}`,
      lines: [
        ...(panel === undefined ? [] : [[count(panel.today, "interview with you today", "interviews with you today"), count(panel.unscored, "interview you have not scored", "interviews you have not scored")].filter((p) => p !== null).join(", ") + ".", ""]),
        ...mine.map(jobLine),
        "",
        "To stop this mail, turn it off in the console under Hiring, Settings.",
      ],
    };
  }

  /** Without the words: they are the candidate's, and are read signed in. */
  async #wrote(org: Organisation, item: OutboxItem): Promise<Written> {
    const facts = await this.#o.applications.mailFacts(org.id, String(item.subject["applicationId"] ?? ""));
    if (facts === null || facts.status === "withdrawn") return { skip: "The application is gone" };
    return { subject: `${facts.name} wrote to you: ${facts.job.title}`, lines: [`${facts.name}, who applied for ${facts.job.title}, wrote to you. Read it, and answer, under Messages on their application.`] };
  }

  async #offer(org: Organisation, item: OutboxItem): Promise<Written> {
    const of = await this.#o.store.latest(org.id, String(item.subject["applicationId"] ?? ""));
    if (of === null || of.offer.id !== item.subject["offerId"]) return { skip: "The offer is gone" };
    const { name, offer } = of;
    switch (item.purpose) {
      case "staff_offer_answer":
        return item.subject["accepted"] === true
          ? { subject: `${name} accepted your offer: ${offer.title}`, lines: [`${name} has accepted the offer for ${offer.title}.`, "Mark them hired when you are ready. The signed letter is with the application."] }
          : { subject: `${name} declined your offer: ${offer.title}`, lines: [`${name} has declined the offer for ${offer.title}. Their reason is with the application.`, "You can make another offer, or go on with someone else."] };
      case "staff_joining_question":
        return { subject: `${name} wants to talk before joining: ${offer.title}`, lines: [`${name}, who accepted your offer for ${offer.title}, has something to talk about before joining. What they wrote is in the application's timeline.`] };
      case "staff_joining_due":
        if (offer.status !== "accepted" || of.status === "joined" || of.status === "did_not_join") return { skip: "It is known whether they joined" };
        return { subject: `Did ${name} join? ${offer.title}`, lines: [`${name} was to join as ${offer.title} yesterday. Say whether they did: if they did not, the opening is free again.`] };
      default:
        return { skip: `No message for ${item.purpose}` };
    }
  }
}
