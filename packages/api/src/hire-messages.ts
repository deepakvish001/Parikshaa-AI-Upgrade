import { orgId as toOrgId } from "@parikshaa/core";
import type { HireApplicationStore, IdentityStore, OutboxItem, RoundKind } from "@parikshaa/store";
import { ist, type ItemOutcome, type Mailer } from "./delivery.js";
import type { InterviewService } from "./interviews.js";
import { HELD_FOR_MS } from "./hire-apply.js";

/**
 * Hire's mail to applicants (docs/HIRE-V2.md §1 outbox kind `hire`, §10 F2,
 * F23, P14, S18; H2b, H2c). Each message is built when it is sent, from the
 * application as it then stands: a mail about a step the application has
 * left since (moved on, rejected, restored) is skipped. While the company is
 * suspended its mail waits, an hour at a time, rather than being dropped
 * (F2). Every message comes from "<Company> via Parikshaa", replies go to the
 * job's contact address, and it says that Parikshaa and real employers never
 * ask for money (S18). Until Parikshaa verifies the company its mails carry
 * no words its staff wrote (S18): not a message, a round's title, the job's
 * note to candidates or its rejection line; the candidate reads a message in
 * the portal. A round is then named by its kind.
 */

const NEVER_PAY = "Parikshaa and real employers never ask you to pay to apply or to be hired. If anyone does, report the job from its page.";

/** What a round is called in an unverified company's mail, in place of the title its staff wrote (S18). */
const ROUND_KIND_NAMES: Readonly<Record<RoundKind, string>> = {
  screen: "Screening",
  assessment: "Online test",
  ai_interview: "AI interview",
  interview: "Interview",
  final_check: "Final check",
  review: "Review",
  offer: "Offer",
};

const escape = (text: string) => text.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** A day, as YYYY-MM-DD, in words. */
const dayWords = (day: string) => new Intl.DateTimeFormat("en-IN", { timeZone: "UTC", dateStyle: "long" }).format(new Date(`${day}T00:00:00Z`));

export interface HireMessagesOptions {
  readonly applications: HireApplicationStore;
  readonly identity: IdentityStore;
  readonly mailer: Mailer | null;
  /** An interview with its calendar file, for the mails about it (H4b). */
  readonly interviews?: Pick<InterviewService, "forCandidate"> | undefined;
  /** Where the web app is: the portal is `${publicUrl}/my`. */
  readonly publicUrl: string;
  readonly now?: () => number;
}

/** A word with a dot in it that is a job's own, and no address: Node.js, ASP.NET. */
const DOTTED = /^\(?(?:[a-z]+\.js|(?:asp|ado|vb)?\.net)\)?,?$/i;

/** Words an unverified company typed, without anything a mail program would make a link of, and short. */
export const plain = (words: string): string =>
  words
    .split(/\s+/)
    .filter((word) => DOTTED.test(word) || !/[@/:]|[^.]\.[^.\s]/.test(word))
    .join(" ")
    .trim()
    .slice(0, 80) || "a company";

export class HireMessages {
  readonly #o: HireMessagesOptions;
  readonly #now: () => number;

  constructor(o: HireMessagesOptions) {
    this.#o = o;
    this.#now = o.now ?? (() => Date.now());
  }

  async deliver(item: OutboxItem): Promise<ItemOutcome> {
    const org = await this.#o.identity.getOrganisation(toOrgId(item.orgId));
    if (org === null) return { skip: "The organisation is gone" };
    if (org.suspended !== null) return { later: new Date(this.#now() + HELD_FOR_MS) };
    if (this.#o.mailer === null) return { skip: "This server does not send email" };
    const messageId = item.purpose === "mail_message" ? String(item.subject["eventId"] ?? "") : undefined;
    const facts = await this.#o.applications.mailFacts(org.id, String(item.subject["applicationId"] ?? ""), { messageId });
    if (facts === null) return { skip: "The application is gone" };
    const portal = `${this.#o.publicUrl}/my`;
    const job = facts.job.title;
    // Words the company's staff wrote go out only once Parikshaa has verified the company (S18).
    const verified = org.verified !== null;
    let subject: string;
    let lines: string[];
    let calendar: { readonly file: string; readonly method: "PUBLISH" | "CANCEL" } | null = null;
    const stands = facts.round !== null && facts.status === "active" && facts.round.id === item.subject["roundId"] && facts.round.status === "invited";
    const detail = facts.round?.detail ?? {};
    // What it is called, in the company's words only once it is verified (S18).
    const step = facts.round === null ? "Interview" : verified ? facts.round.title : ROUND_KIND_NAMES[facts.round.kind];
    const signIn = `Sign in at ${portal} with this email address and open it from your application. There is no link to share: it opens only for you.`;
    switch (item.purpose) {
      case "mail_invited":
        if (facts.status !== "invited" || facts.job.publicCode === null) return { skip: "The invitation is over" };
        // The company typed the person's name, the job's and its own: until Parikshaa has verified it, no greeting of its
        // making goes out, and no address to go to but ours (S18).
        subject = verified ? `${org.name} invites you to apply: ${job}` : `${plain(org.name)} invites you to apply: ${plain(job)}`;
        lines = [
          verified ? `Hello ${facts.name},` : "Hello,",
          "",
          ...(verified ? [] : ["Parikshaa has not verified this company yet. Do not pay anyone, and do not share a code or a password, to apply.", ""]),
          `${verified ? org.name : plain(org.name)} asks you to apply for ${verified ? job : plain(job)}. You have not applied yet: read about the job, add your resume and send your application at ${this.#o.publicUrl}/jobs/${org.publicId}.${facts.job.publicCode}.`,
          "Sign in there with this email address. The invitation is open for 14 days.",
          "",
          `If you do not want to, do nothing: ${verified ? org.name : plain(org.name)} gave us your name and address for this invitation, and they are erased within 30 days after it ends.`,
        ];
        break;
      case "mail_applied":
        if (facts.status === "rejected" && facts.statusReason === "knockout") {
          subject = `Your application to ${org.name}: ${job}`;
          lines = [
            `Hello ${facts.name},`,
            "",
            `Thank you for applying to ${org.name} for ${job}. One of your answers does not meet a requirement the company set for this job, so your application cannot go ahead.`,
            `You can see it, and apply to other jobs, at ${portal}.`,
          ];
        } else {
          subject = `Applied: ${job} at ${org.name}`;
          lines = [
            `Hello ${facts.name},`,
            "",
            `Your application to ${org.name} for ${job} has reached them.`,
            `See where it stands, and what comes next, at ${portal}. Sign in there with this email address.`,
          ];
        }
        break;
      case "mail_withdrawn":
        subject = `Withdrawn: ${job} at ${org.name}`;
        lines = [
          `Hello ${facts.name},`,
          "",
          `You withdrew your application to ${org.name} for ${job}. ${org.name} will not take it further, and it will be erased within 30 days.`,
          `If this was not you, sign in at ${portal} and sign out everywhere.`,
        ];
        break;
      case "mail_moved": {
        if (facts.status !== "active") return { skip: "The application is not going any more" };
        if (facts.round === null || facts.round.id !== item.subject["roundId"]) return { skip: "The application has moved on since" };
        subject = `Next step: ${step}, ${job} at ${org.name}`;
        lines = [
          `Hello ${facts.name},`,
          "",
          `Your application to ${org.name} for ${job} has moved to the next step: ${step}.`,
          ...(verified && facts.job.noteToCandidates !== "" ? ["", facts.job.noteToCandidates] : []),
          "",
          `See what comes next at ${portal}. Sign in there with this email address.`,
        ];
        break;
      }
      case "mail_rejected":
        // Restored, or rejected again later (which writes its own mail): this one is not sent.
        if (facts.status !== "rejected" || facts.decidedAt !== item.subject["decidedAt"]) return { skip: "The application was restored" };
        subject = `Your application to ${org.name}: ${job}`;
        lines = [
          `Hello ${facts.name},`,
          "",
          `Thank you for applying to ${org.name} for ${job}, and for the time you gave it. They have decided not to take your application further.`,
          ...(verified && facts.job.rejectionLine !== "" ? ["", facts.job.rejectionLine] : []),
          "",
          `Your other applications, and new jobs, are at ${portal}.`,
        ];
        break;
      case "mail_test":
      case "mail_test_extended":
      case "mail_test_nudge":
      case "mail_test_closing": {
        const test = facts.round?.test ?? null;
        if (facts.status !== "active" || test === null || facts.round!.id !== item.subject["roundId"]) return { skip: "The application has moved on since" };
        if (facts.round!.status !== "invited") return { skip: "The test has been opened, or has closed" };
        // Given more days since, or closed while the mail waited: this one speaks of another time.
        if (Date.parse(test.closesAt) <= this.#now()) return { skip: "The test has closed" };
        if (item.subject["closesAt"] !== undefined && item.subject["closesAt"] !== test.closesAt) return { skip: "The test closes at another time now" };
        const until = ist(test.closesAt);
        const closing = item.purpose === "mail_test_closing";
        subject = closing ? `Your test closes ${until}: ${job} at ${org.name}` : item.purpose === "mail_test_extended" ? `More time for your test: ${job} at ${org.name}` : `Your test is ready: ${job} at ${org.name}`;
        lines = [
          `Hello ${facts.name},`,
          "",
          closing
            ? `You have not opened your online test for ${job} at ${org.name} yet. It closes ${until}.`
            : item.purpose === "mail_test_extended"
              ? `${org.name} has given you more time for your online test for ${job}. It is now open until ${until}.`
              : `${org.name} has sent you an online test for ${job}. It is open until ${until}.`,
          `It takes ${test.minutes} minutes in one sitting. Use a laptop or computer with a camera, and keep your phone and a photo ID near you.`,
          "",
          `Sign in at ${portal} with this email address and open it from your application. There is no link to share: the test opens only for you.`,
        ];
        break;
      }
      case "mail_ai_interview":
      case "mail_ai_interview_extended":
      case "mail_ai_interview_closing": {
        if (!stands) return { skip: "The interview has begun, or the application has moved on since" };
        const closesAt = String(detail["closesAt"]);
        if (Date.parse(closesAt) <= this.#now()) return { skip: "The time to begin the interview is over" };
        if (item.subject["closesAt"] !== closesAt) return { skip: "The interview closes at another time now" };
        const until = ist(closesAt);
        const last = item.purpose === "mail_ai_interview_closing";
        subject = last ? `Your AI interview closes ${until}: ${job} at ${org.name}` : item.purpose === "mail_ai_interview_extended" ? `More time for your AI interview: ${job} at ${org.name}` : `Your AI interview is ready: ${job} at ${org.name}`;
        lines = [
          `Hello ${facts.name},`,
          "",
          last
            ? `You have not begun your AI interview for ${job} at ${org.name} yet. It closes ${until}.`
            : item.purpose === "mail_ai_interview_extended"
              ? `${org.name} has given you more time for your AI interview for ${job}. You can begin it until ${until}.`
              : `${org.name} asks you to an interview by chat for ${job}. Begin it whenever you are ready, until ${until}.`,
          `An AI interviewer asks ${Number(detail["questions"])} questions, each with one follow-up. It takes at most ${Number(detail["minutes"])} minutes, in one sitting, on a computer.`,
          "The interviewer is not told your name. A person at the company reads the conversation and decides.",
          "",
          signIn,
        ];
        break;
      }
      case "mail_ai_interview_cancelled":
        if (facts.status !== "active" || facts.round === null || facts.round.id !== item.subject["roundId"] || facts.round.status !== "pending") return { skip: "The application has moved on since" };
        subject = `Your AI interview is called off: ${job} at ${org.name}`;
        lines = [`Hello ${facts.name},`, "", `${org.name} has called off your AI interview for ${job}. Your application goes on: see where it stands at ${portal}.`];
        break;
      case "mail_interview_slots":
      case "mail_interview_slots_reminder": {
        const offer = detail["offer"] as { readonly at: string; readonly minutes: number; readonly slots: readonly string[] } | undefined;
        if (!stands || offer === undefined || offer.at !== item.subject["offeredAt"]) return { skip: "The times offered are no longer open" };
        const again = item.purpose === "mail_interview_slots_reminder";
        if (again && detail["askedAt"] !== undefined) return { skip: "The candidate asked for another time" };
        const open = offer.slots.filter((s) => Date.parse(s) > this.#now());
        if (open.length === 0) return { skip: "The times offered have passed" };
        subject = `${again ? "Still to do: choose" : "Choose"} a time for your interview: ${job} at ${org.name}`;
        lines = [
          `Hello ${facts.name},`,
          "",
          `${org.name} would like to meet you for ${job} (${step}, ${offer.minutes} minutes, by video call). Choose one of these times:`,
          ...open.map((s) => `• ${ist(s)}`),
          "",
          `Sign in at ${portal} with this email address to choose. If none of them suits you, ask for another time there. A time goes to whoever chooses it first.`,
        ];
        break;
      }
      case "mail_interview_scheduled":
      case "mail_interview_moved":
      case "mail_interview_soon": {
        if (!stands) return { skip: "The application has moved on since" };
        const title = verified ? `${job}: ${step}` : `${step}: ${job}`;
        const found = (await this.#o.interviews?.forCandidate(org.id, String(item.subject["interviewId"]), title)) ?? null;
        if (found === null || found.interview.status !== "scheduled" || found.interview.scheduledAt !== item.subject["at"]) return { skip: "The interview is at another time now, or was called off" };
        if (Date.parse(found.interview.scheduledAt) <= this.#now()) return { skip: "The interview has begun" };
        const at = ist(found.interview.scheduledAt);
        const soon = item.purpose === "mail_interview_soon";
        subject = `${soon ? "Coming up" : item.purpose === "mail_interview_moved" ? "New time for your interview" : "Your interview is booked"}: ${at}, ${job} at ${org.name}`;
        lines = [
          `Hello ${facts.name},`,
          "",
          soon
            ? `Your interview with ${org.name} for ${job} (${step}) is on ${at}.`
            : item.purpose === "mail_interview_moved"
              ? `Your interview with ${org.name} for ${job} (${step}) has a new time: ${at}.`
              : `Your interview with ${org.name} for ${job} (${step}) is booked for ${at}.`,
          `It takes ${found.interview.minutes} minutes, by video call, with ${found.interview.interviewer}. Use a laptop or computer with a camera, and keep a photo ID near you.`,
          "",
          signIn,
          soon ? "If you cannot come, say so there now." : "The calendar file attached adds it to your calendar. If the time does not suit you, ask for another there.",
        ];
        if (!soon) calendar = { file: found.calendar, method: "PUBLISH" };
        break;
      }
      case "mail_interview_cancelled": {
        if (facts.status === "withdrawn") return { skip: "The candidate withdrew" };
        const found = (await this.#o.interviews?.forCandidate(org.id, String(item.subject["interviewId"]), `Interview: ${job}`)) ?? null;
        if (found === null || Date.parse(found.interview.scheduledAt) <= this.#now()) return { skip: "The interview's time has passed" };
        subject = `Your interview is called off: ${job} at ${org.name}`;
        lines = [`Hello ${facts.name},`, "", `${org.name} has called off your interview for ${job} on ${ist(found.interview.scheduledAt)}. See where your application stands at ${portal}.`];
        calendar = { file: found.calendar, method: "CANCEL" };
        break;
      }
      case "mail_offer":
      case "mail_offer_closing": {
        if (facts.status !== "active" || facts.round?.status !== "invited" || detail["offerId"] !== item.subject["offerId"]) return { skip: "The offer has been answered or withdrawn, or is over" };
        const until = dayWords(String(detail["expiresOn"]));
        if (Date.parse(`${String(detail["expiresOn"])}T23:59:59+05:30`) <= this.#now()) return { skip: "The offer's last day is over" };
        const last = item.purpose === "mail_offer_closing";
        subject = last ? `Your offer is open until ${until}: ${job} at ${org.name}` : `You have an offer: ${job} at ${org.name}`;
        lines = [
          `Hello ${facts.name},`,
          "",
          last ? `You have not answered the offer from ${org.name} for ${job} yet. You can until the end of ${until}.` : `${org.name} has made you an offer for ${job}. Congratulations. You can answer until the end of ${until}.`,
          `Read it, download the letter, and accept or decline at ${portal}. Sign in there with this email address; before you answer we mail you a code, so that nobody else can.`,
        ];
        break;
      }
      case "mail_offer_withdrawn":
        if (facts.status !== "active") return { skip: "The application is not going any more" };
        subject = `The offer is withdrawn: ${job} at ${org.name}`;
        lines = [`Hello ${facts.name},`, "", `${org.name} has withdrawn its offer for ${job}. They may make you another: see where your application stands at ${portal}.`];
        break;
      case "mail_offer_accepted":
        if (detail["answer"] !== "accepted" || detail["offerId"] !== item.subject["offerId"]) return { skip: "The offer does not stand" };
        subject = `You accepted: ${job} at ${org.name}`;
        lines = [
          `Hello ${facts.name},`,
          "",
          `You have accepted the offer from ${org.name} for ${job}${typeof detail["joiningDate"] === "string" ? `, to join on ${dayWords(detail["joiningDate"])}` : ""}. They have been told.`,
          `Your letter, with your acceptance on it, is at ${portal}.`,
          "If this was not you, write to the company now, and sign out everywhere from your profile.",
        ];
        break;
      case "mail_joining_soon": {
        const joining = String(item.subject["joiningDate"]);
        if ((facts.status !== "active" && facts.status !== "hired") || detail["answer"] !== "accepted" || detail["joiningDate"] !== joining) return { skip: "The offer does not stand" };
        subject = `You join ${org.name} on ${dayWords(joining)}`;
        lines = [`Hello ${facts.name},`, "", `You are to join ${org.name} as ${job} on ${dayWords(joining)}. Is that still so? Say yes, or that you want to talk about it, at ${portal}.`];
        break;
      }
      case "mail_job_taken_down":
        if (facts.status !== "active") return { skip: "The application is not going any more" };
        subject = `A job you applied to is closed: ${job}`;
        lines = [
          `Hello ${facts.name},`,
          "",
          `Parikshaa has taken down the job ${job}, by ${org.name}, that you applied to. We cannot tell you more about why.`,
          "If anyone asked you for money for it, do not pay. If you have paid, tell the cyber crime helpline, 1930, and write to us.",
          "",
          `You can withdraw your application, and see other jobs, at ${portal}.`,
        ];
        break;
      case "mail_question": {
        // It says that there is a question, and nothing of what it is about: that is read signed in.
        const answerBy = String(item.subject["answerBy"] ?? "");
        if (facts.status !== "active") return { skip: "The application is not going any more" };
        if (!(Date.parse(answerBy) > this.#now())) return { skip: "The time to answer is over" };
        subject = `A question from ${org.name} about ${job}`;
        lines = [
          `Hello ${facts.name},`,
          "",
          `${org.name} has a question for you about your application for ${job}.`,
          `Read it and answer in your own words by ${ist(answerBy)}, at ${portal}. Sign in there with this email address and open the application.`,
          "If you cannot answer in time, that is not held against you by itself.",
        ];
        break;
      }
      case "mail_message":
        if (facts.message === null) return { skip: "The message is gone" };
        if (facts.status === "withdrawn") return { skip: "The candidate withdrew" };
        subject = `A message from ${org.name} about ${job}`;
        lines = verified
          ? [
              `Hello ${facts.name},`,
              "",
              `${org.name} wrote to you about your application for ${job}:`,
              "",
              ...facts.message.split(/\r?\n/),
              "",
              // Without the job's contact address a reply would reach no one at the company (P14).
              facts.job.contactEmail === null
                ? `Answer on your application's page at ${portal}. Replies to this mail do not reach ${org.name}.`
                : `Reply to this mail, or on your application's page at ${portal}.`,
            ]
          : [`Hello ${facts.name},`, "", `${org.name} sent you a message about your application for ${job}.`, `Read it at ${portal}. Sign in there with this email address.`];
        break;
      default:
        return { skip: `No message for ${item.purpose}` };
    }
    lines.push("", NEVER_PAY);
    await this.#o.mailer.send({
      to: facts.email,
      subject,
      text: lines.join("\n"),
      html: lines.map((l) => (l === "" ? "" : `<p>${escape(l)}</p>`)).join(""),
      fromName: `${org.name} via Parikshaa`,
      ...(calendar === null ? {} : { attachments: [{ filename: "interview.ics", content: new TextEncoder().encode(calendar.file), contentType: `text/calendar; charset=utf-8; method=${calendar.method}` }] }),
      ...(facts.job.contactEmail === null ? {} : { replyTo: facts.job.contactEmail }),
    });
    return "sent";
  }
}
