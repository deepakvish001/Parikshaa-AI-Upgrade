import nodemailer, { type SendMailOptions, type Transporter } from "nodemailer";
import { examId, orgId as toOrgId, type Exam, type ProctoringPolicy } from "@parikshaa/core";
import {
  CHECK_PURPOSES,
  DRAFTS_PURPOSE,
  SCREEN_PURPOSE,
  staffScope,
  type IdentityStore,
  type Invitation,
  type InvitationStore,
  type LedgerStore,
  type OutboxItem,
  type OutboxStore,
} from "@parikshaa/store";
import { withoutTrailingSlashes } from "./linear-text.js";

/**
 * Sending what the outbox holds (ROADMAP §5).
 *
 * The worker claims due items, builds each message at send time — under the
 * organisation's own scope, from the invitation as it now stands — and hands it
 * to a transport. A reminder for a candidate who has already started, or an
 * invitation that was revoked, is skipped rather than sent. A failure that
 * might pass is retried with backoff; one that will not (a bad address, a
 * rejected template) is recorded and left.
 */

export interface EmailMessage {
  readonly to: string;
  readonly subject: string;
  readonly text: string;
  readonly html: string;
  /** Files sent with it: the results workbook a member of staff asked for. */
  readonly attachments?: readonly { readonly filename: string; readonly content: Uint8Array; readonly contentType: string }[];
  /** Where replies go: a Hire job's contact address (F23, P14). */
  readonly replyTo?: string | undefined;
  /** The sender's name, beside the server's own address: "<Company> via Parikshaa" (F23, P14). */
  readonly fromName?: string | undefined;
}

export interface SmsMessage {
  /** 91XXXXXXXXXX */
  readonly to: string;
  /** Values for the DLT template's variables, in order. */
  readonly variables: readonly string[];
}

/** The WhatsApp templates Parikshaa sends, each approved in the WhatsApp Business account (docs/PILOT.md). */
export type WhatsAppTemplate = "invite" | "reminder" | "rescheduled" | "result" | "offer" | "drive";

export interface WhatsAppMessage {
  /** 91XXXXXXXXXX */
  readonly to: string;
  readonly template: WhatsAppTemplate;
  /** Values for the template's body variables, {{1}} onwards. */
  readonly parameters: readonly string[];
}

/** Raised by a transport for a failure retrying will not fix. */
export class PermanentFailure extends Error {
  constructor(message: string) {
    super(message);
    this.name = "PermanentFailure";
  }
}

export interface Mailer {
  send(message: EmailMessage): Promise<void>;
}

export interface SmsSender {
  send(message: SmsMessage): Promise<void>;
}

export interface WhatsAppSender {
  send(message: WhatsAppMessage): Promise<void>;
}

/** A header value on one line: no control characters, so nothing can be added after it. */
const oneLine = (value: string, max: number) => value.replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim().slice(0, max);

/**
 * What nodemailer is given for a message. The sender's name, when there is
 * one, goes beside the server's own address (never another address: the
 * company is named, Parikshaa sends); replies go where the message says.
 */
export function smtpOptions(from: string, message: EmailMessage): SendMailOptions {
  const { attachments, replyTo, fromName, ...rest } = message;
  const address = /<([^<>]+)>\s*$/.exec(from)?.[1]?.trim() ?? from.trim();
  const name = fromName === undefined ? "" : oneLine(fromName, 120);
  const reply = replyTo === undefined ? "" : oneLine(replyTo, 254);
  return {
    from: name === "" ? from : { name, address },
    ...rest,
    ...(reply === "" ? {} : { replyTo: reply }),
    ...(attachments === undefined ? {} : { attachments: attachments.map((a) => ({ filename: a.filename, content: Buffer.from(a.content), contentType: a.contentType })) }),
  };
}

/**
 * Email over SMTP, which every provider serving India offers — Amazon SES in
 * Mumbai, Zoho, Netcore, Pepipost — so none of them is baked in.
 */
export class SmtpMailer implements Mailer {
  readonly #transport: Transporter;
  readonly #from: string;

  constructor(url: string, from: string) {
    this.#transport = nodemailer.createTransport(url);
    this.#from = from;
  }

  async send(message: EmailMessage): Promise<void> {
    try {
      await this.#transport.sendMail(smtpOptions(this.#from, message));
    } catch (error) {
      const code = (error as { responseCode?: number }).responseCode;
      // 5xx is the server saying no for good: no such mailbox, policy refusal.
      if (code !== undefined && code >= 500) throw new PermanentFailure(`SMTP ${code}: ${(error as Error).message}`);
      throw error;
    }
  }
}

/**
 * SMS through MSG91's flow API, which carries the DLT-registered template
 * Indian regulation requires for any commercial SMS. The template, registered
 * on DLT and in MSG91 with three variables, should read along the lines of:
 *
 *   Your {#var#} test opens {#var#}. Your personal link: {#var#} - <sender>
 *
 * The request shape follows MSG91's published v5 flow API; check it against
 * your MSG91 account with a test message before the first sitting.
 */
export class Msg91Sender implements SmsSender {
  readonly #authKey: string;
  readonly #templateId: string;
  readonly #url: string;

  constructor(authKey: string, templateId: string, url = "https://control.msg91.com/api/v5/flow") {
    this.#authKey = authKey;
    this.#templateId = templateId;
    this.#url = url;
  }

  async send(message: SmsMessage): Promise<void> {
    const recipient: Record<string, string> = { mobiles: message.to };
    message.variables.forEach((value, i) => (recipient[`var${i + 1}`] = value));
    const response = await fetch(this.#url, {
      method: "POST",
      headers: { authkey: this.#authKey, "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify({ template_id: this.#templateId, short_url: "0", recipients: [recipient] }),
      signal: AbortSignal.timeout(15_000),
    });
    const body = (await response.json().catch(() => ({}))) as { type?: string; message?: string };
    if (!response.ok || body.type === "error") {
      const detail = `MSG91 ${response.status}: ${body.message ?? "no message"}`;
      if (response.status >= 400 && response.status < 500 && response.status !== 429) throw new PermanentFailure(detail);
      throw new Error(detail);
    }
  }
}

/**
 * WhatsApp through the WhatsApp Business Cloud API. A message a business
 * starts must use a template approved in advance, so each purpose has one,
 * named `parikshaa_<template>` in the language `language`; their wording is in
 * docs/PILOT.md. Partners that speak the same API (360dialog, for one) work by
 * pointing `baseUrl` at them.
 */
export class CloudWhatsApp implements WhatsAppSender {
  readonly #token: string;
  readonly #url: string;
  readonly #language: string;

  constructor(token: string, phoneNumberId: string, options: { readonly language?: string; readonly baseUrl?: string } = {}) {
    this.#token = token;
    this.#url = `${withoutTrailingSlashes(options.baseUrl ?? "https://graph.facebook.com/v21.0")}/${encodeURIComponent(phoneNumberId)}/messages`;
    this.#language = options.language ?? "en";
  }

  async send(message: WhatsAppMessage): Promise<void> {
    const response = await fetch(this.#url, {
      method: "POST",
      headers: { authorization: `Bearer ${this.#token}`, "content-type": "application/json" },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to: message.to,
        type: "template",
        template: {
          name: `parikshaa_${message.template}`,
          language: { code: this.#language },
          components: [{ type: "body", parameters: message.parameters.map((text) => ({ type: "text", text: whatsAppText(text) })) }],
        },
      }),
      signal: AbortSignal.timeout(15_000),
    });
    if (response.ok) return;
    const body = (await response.json().catch(() => ({}))) as { error?: { message?: string; code?: number } };
    const detail = `WhatsApp ${response.status}: ${body.error?.message ?? "no message"}${body.error?.code === undefined ? "" : ` (${body.error.code})`}`;
    // 4xx is the request itself: a template not approved, a number not on WhatsApp, a bad token.
    if (response.status >= 400 && response.status < 500 && response.status !== 429) throw new PermanentFailure(detail);
    throw new Error(detail);
  }
}

/** A template variable may not be empty, hold a line break or a tab, or run more than four spaces. */
export const whatsAppText = (text: string): string => {
  const flat = text.replace(/[\r\n\t]+/g, " ").replace(/ {2,}/g, " ").trim();
  return flat === "" ? "-" : flat.slice(0, 1000);
};

/** For development and tests: keeps what would have been sent. */
export class OutboxLog implements Mailer, SmsSender, WhatsAppSender {
  readonly sent: (EmailMessage | SmsMessage | WhatsAppMessage)[] = [];
  async send(message: EmailMessage | SmsMessage | WhatsAppMessage): Promise<void> {
    this.sent.push(message);
  }
}

/** What a candidate is told of their result. */
export interface CandidateResult {
  readonly total: number;
  readonly maxTotal: number;
  readonly percent: number;
  readonly outcome: "qualified" | "failed" | null;
}

/** What a candidate is told of an answered recheck. */
export interface RecheckNote {
  readonly number: number;
  readonly status: "changed" | "unchanged";
  readonly before: number;
  readonly after: number;
  readonly reply: string;
}

/**
 * Handles the outbox kinds this module does not: webhooks, integrations (§7).
 * `later`: not now, try again then, the try not counted (a suspended
 * company's Hire mail is held this way, F2).
 */
export type ItemOutcome = "sent" | { readonly skip: string } | { readonly later: Date };
export type ItemHandler = (item: OutboxItem) => Promise<ItemOutcome>;

export interface DeliveryWorkerOptions {
  readonly outbox: OutboxStore;
  readonly invitations: InvitationStore;
  readonly store: LedgerStore;
  readonly identity: IdentityStore;
  readonly link: (orgId: string, invitationId: string) => string;
  readonly mailer: Mailer | null;
  readonly sms: SmsSender | null;
  /** Absent or null: WhatsApp is not set up, and its messages are skipped. */
  readonly whatsapp?: WhatsAppSender | null;
  readonly handlers?: Partial<Record<OutboxItem["kind"], ItemHandler>>;
  /** An answered recheck, for the message that tells the candidate (RecheckService.note). */
  readonly recheck?: (orgId: string, recheckId: string) => Promise<RecheckNote | null>;
  /** A graded candidate's result, for the message that tells them it (ResultsService.candidateResult). */
  readonly result?: (orgId: string, invitation: Invitation) => Promise<CandidateResult | null>;
  readonly now?: () => number;
  /** Attempts before an item is given up on. */
  readonly maxAttempts?: number;
}

/** Times in the candidate's own terms: Indian Standard Time, spelled out. */
export const ist = (iso: string): string =>
  new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(iso)) + " IST";

const escape = (text: string) =>
  text.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export class DeliveryWorker {
  readonly #o: DeliveryWorkerOptions;
  readonly #now: () => number;
  readonly #max: number;

  constructor(options: DeliveryWorkerOptions) {
    this.#o = options;
    this.#now = options.now ?? (() => Date.now());
    this.#max = options.maxAttempts ?? 8;
  }

  /** Send everything due, or only what has one of these purposes. Returns how many items were handled. */
  async tick(batch = 25, only?: readonly string[]): Promise<number> {
    const items = await this.#o.outbox.claimDue(new Date(this.#now()), batch, { ...(only === undefined ? {} : { only }), except: [SCREEN_PURPOSE, DRAFTS_PURPOSE, ...CHECK_PURPOSES] });
    for (const item of items) await this.#handle(item);
    return items.length;
  }

  async #handle(item: OutboxItem): Promise<void> {
    const { outbox } = this.#o;
    try {
      const outcome = await this.#deliver(item);
      if (outcome === "sent") await outbox.sent(item.id, new Date(this.#now()));
      else if ("later" in outcome) await outbox.defer(item.id, outcome.later);
      else await outbox.skipped(item.id, outcome.skip);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      const giveUp = error instanceof PermanentFailure || item.attempts >= this.#max;
      // 1, 2, 4 … minutes, capped at an hour.
      const backoff = Math.min(2 ** (item.attempts - 1), 60) * 60_000;
      await outbox.failed(item.id, message, giveUp ? null : new Date(this.#now() + backoff));
    }
  }

  async #deliver(item: OutboxItem): Promise<ItemOutcome> {
    if (item.kind !== "email" && item.kind !== "sms" && item.kind !== "whatsapp") {
      const handler = this.#o.handlers?.[item.kind];
      return handler === undefined ? { skip: `No handler for ${item.kind}` } : handler(item);
    }

    const invitationId = String(item.subject["invitationId"] ?? "");
    const scope = staffScope(toOrgId(item.orgId));
    const invitation = await this.#o.invitations.get(scope, invitationId);
    if (invitation === null || invitation.revoked) return { skip: "The invitation was revoked" };
    if (Date.parse(invitation.closesAt) <= this.#now() && invitation.attemptId === null) {
      return { skip: "The window has closed" };
    }
    const reminder = item.purpose === "reminder" || item.purpose === "reminder_day";
    if ((reminder || item.purpose === "rescheduled") && invitation.attemptId !== null) return { skip: "Already started" };
    // Held up past its moment (the worker was down), the day's reminder gives way to the hour's.
    if (item.purpose === "reminder_day" && Date.parse(invitation.opensAt) - this.#now() < 2 * 3_600_000) {
      return { skip: "The later reminder covers it" };
    }

    const [exam, org] = await Promise.all([
      this.#o.store.loadExam(scope, examId(invitation.examId)),
      this.#o.identity.getOrganisation(toOrgId(item.orgId)),
    ]);
    const title = exam?.title ?? invitation.examId;
    const institution = org?.name ?? "Your institution";
    const link = this.#o.link(item.orgId, invitation.id);

    const whatsapp = this.#o.whatsapp ?? null;
    if (item.kind === "whatsapp") {
      if (whatsapp === null) return { skip: "WhatsApp is not configured" };
      if (invitation.phone === null) return { skip: "No phone number" };
    }

    if (item.purpose === "recheck") {
      if (item.kind !== "email") return { skip: "Rechecks are answered by email" };
      if (this.#o.mailer === null) return { skip: "Email is not configured" };
      if (invitation.email === null) return { skip: "No email address" };
      const note = this.#o.recheck === undefined ? null : await this.#o.recheck(item.orgId, String(item.subject["recheckId"] ?? ""));
      if (note === null) return { skip: "The request is gone" };
      await this.#o.mailer.send(recheckEmail(invitation, { title, institution, link, note }));
      return "sent";
    }

    if (item.purpose === "results") {
      if (item.kind === "sms") return { skip: "Results go by email or WhatsApp" };
      if (item.kind === "email") {
        if (this.#o.mailer === null) return { skip: "Email is not configured" };
        if (invitation.email === null) return { skip: "No email address" };
      }
      // Read now: an attempt set aside since, or regraded, is told as it stands.
      const result = invitation.attemptId === null || this.#o.result === undefined ? null : await this.#o.result(item.orgId, invitation);
      if (result === null) return { skip: "No result to send: not graded, or set aside" };
      const outcome = item.subject["outcome"] === true;
      if (item.kind === "whatsapp") {
        await whatsapp!.send({ to: invitation.phone!, template: "result", parameters: resultParameters(invitation, { title, institution, link, result, outcome }) });
      } else {
        await this.#o.mailer!.send(resultsEmail(invitation, { title, institution, link, result, outcome }));
      }
      return "sent";
    }

    if (item.kind === "whatsapp") {
      await whatsapp!.send(this.#whatsApp(invitation, { title, institution, link, purpose: item.purpose }));
    } else if (item.kind === "email") {
      if (this.#o.mailer === null) return { skip: "Email is not configured" };
      if (invitation.email === null) return { skip: "No email address" };
      await this.#o.mailer.send(this.#email(invitation, { title, institution, link, purpose: item.purpose, exam }));
    } else {
      if (this.#o.sms === null) return { skip: "SMS is not configured" };
      if (invitation.phone === null) return { skip: "No phone number" };
      await this.#o.sms.send({ to: invitation.phone, variables: [title.slice(0, 30), ist(invitation.opensAt), link] });
    }
    return "sent";
  }

  /** The invitation, a reminder or a new time on WhatsApp: the same facts as the email, in the template's few lines. */
  #whatsApp(
    invitation: Invitation,
    about: { readonly title: string; readonly institution: string; readonly link: string; readonly purpose: string },
  ): WhatsAppMessage {
    const { title, institution, link, purpose } = about;
    const to = invitation.phone!;
    const name = invitation.name.trim() === "" ? "there" : invitation.name.trim();
    const opens = ist(invitation.opensAt);
    const closes = ist(invitation.closesAt);
    if (purpose === "rescheduled") return { to, template: "rescheduled", parameters: [name, title, institution, opens, closes, link] };
    if (purpose === "reminder" || purpose === "reminder_day") {
      const untilOpen = Date.parse(invitation.opensAt) - this.#now();
      const when =
        untilOpen <= 0 ? "is open now" : untilOpen <= 90 * 60_000 ? `opens in ${Math.max(1, Math.round(untilOpen / 60_000))} minutes` : `opens ${opens}`;
      return { to, template: "reminder", parameters: [name, title, institution, when, link] };
    }
    return { to, template: "invite", parameters: [name, institution, title, opens, closes, link] };
  }

  /**
   * The invitation email, and the reminders. Plain about what the test does
   * and does not do, because a candidate who expects to be watched arrives
   * anxious, and the follow-up question should not come as a surprise. What
   * it says about the camera is what this exam does: a proctored exam's
   * candidates are told, before the day, to have their camera and ID ready.
   */
  #email(
    invitation: Invitation,
    about: { readonly title: string; readonly institution: string; readonly link: string; readonly purpose: string; readonly exam: Exam | null },
  ): EmailMessage {
    const { title, institution, link, purpose, exam } = about;
    const greeting = invitation.name.trim() === "" ? "Hello," : `Hello ${invitation.name},`;
    const opens = ist(invitation.opensAt);
    const untilOpen = Date.parse(invitation.opensAt) - this.#now();
    const reminder = purpose === "reminder" || purpose === "reminder_day";
    const rescheduled = purpose === "rescheduled";
    const lead = rescheduled
      ? `The time of your ${title} test with ${institution} has changed. It now opens ${opens}.`
      : !reminder
        ? `${institution} has invited you to take the ${title} test.`
        : untilOpen <= 0
          ? `A reminder: your ${title} test with ${institution} is open now.`
          : untilOpen <= 90 * 60_000
            ? `A reminder: your ${title} test with ${institution} opens in ${Math.max(1, Math.round(untilOpen / 60_000))} minutes.`
            : `A reminder: your ${title} test with ${institution} opens ${opens}.`;

    const proctoring = exam?.policy.proctoring;
    const camera = proctoring !== undefined && (proctoring.identity || proctoring.snapshotEverySeconds !== null);
    const minutes = exam === null ? null : Math.round(exam.policy.durationMs / 60_000);
    const what = [
      ...(minutes === null ? [] : [`Once you begin, you have ${minutes} minutes.`]),
      "You can open the link on any device, and reopen it if your connection drops; your answers are kept as you type.",
      camera ? cameraWords(proctoring!) : "The test uses no webcam, no screen capture and no keystroke monitoring.",
      ...(proctoring?.browserEvents === true ? ["It notes if you leave the test's tab or full screen, or copy or paste, for your institution to see."] : []),
      "You may be asked a short follow-up question about one or two of your own answers.",
    ];
    const ready =
      reminder || rescheduled
        ? [
            `Before it opens: charge your phone or laptop, find a quiet place with a steady connection${camera && proctoring!.identity ? ", keep your photo ID to hand" : ""}, and keep this email where you can find it.`,
          ]
        : [];

    const lines = [
      greeting,
      "",
      lead,
      "",
      `Opens:  ${opens}`,
      `Closes: ${ist(invitation.closesAt)}`,
      "",
      "Your personal link (do not share it — it is yours alone):",
      link,
      "",
      ...ready,
      ...(ready.length > 0 ? [""] : []),
      ...what,
      "",
      `— ${institution}, via Parikshaa`,
    ];
    const html = `<p>${escape(greeting)}</p><p>${escape(lead)}</p>
<p><strong>Opens:</strong> ${escape(opens)}<br><strong>Closes:</strong> ${escape(ist(invitation.closesAt))}</p>
<p><a href="${escape(link)}">Open your test</a> — this link is yours alone; please do not share it.</p>
${ready.map((line) => `<p>${escape(line)}</p>`).join("\n")}
${what.map((line) => `<p>${escape(line)}</p>`).join("\n")}
<p>— ${escape(institution)}, via Parikshaa</p>`;
    return {
      to: invitation.email!,
      subject: rescheduled
        ? `New time: ${title} opens ${opens}`
        : !reminder
          ? `Your ${title} test — ${institution}`
          : untilOpen <= 0
            ? `Reminder: ${title} is open now`
            : `Reminder: ${title} opens ${opens}`,
      text: lines.join("\n"),
      html,
    };
  }
}

/** A candidate's result: the marks, as a share, and — if the institution chose to say — whether they qualified. */
function resultsEmail(
  invitation: Invitation,
  about: { readonly title: string; readonly institution: string; readonly link: string; readonly result: CandidateResult; readonly outcome: boolean },
): EmailMessage {
  const { title, institution, link, result, outcome } = about;
  const greeting = invitation.name.trim() === "" ? "Hello," : `Hello ${invitation.name},`;
  const marks = `Your marks: ${round(result.total)} out of ${round(result.maxTotal)} (${Math.round(result.percent)}%).`;
  const standing =
    !outcome || result.outcome === null
      ? []
      : [result.outcome === "qualified" ? "You reached the qualifying mark." : "You did not reach the qualifying mark this time."];
  const lines = [
    greeting,
    "",
    `${institution} has released the results of the ${title} test.`,
    "",
    marks,
    ...standing,
    "",
    `${institution} will tell you about any next steps. Questions about your result go to them.`,
    "",
    "Your record of the test, with what you submitted:",
    link,
    "",
    `— ${institution}, via Parikshaa`,
  ];
  const html = `<p>${escape(greeting)}</p><p>${escape(`${institution} has released the results of the ${title} test.`)}</p>
<p><strong>${escape(marks)}</strong>${standing.map((line) => `<br>${escape(line)}`).join("")}</p>
<p>${escape(`${institution} will tell you about any next steps. Questions about your result go to them.`)}</p>
<p><a href="${escape(link)}">Your record of the test</a>, with what you submitted.</p>
<p>— ${escape(institution)}, via Parikshaa</p>`;
  return { to: invitation.email!, subject: `Your result: ${title} — ${institution}`, text: lines.join("\n"), html };
}

/** An answered recheck: which question, whether the mark changed, and the reply as written. */
function recheckEmail(
  invitation: Invitation,
  about: { readonly title: string; readonly institution: string; readonly link: string; readonly note: RecheckNote },
): EmailMessage {
  const { title, institution, link, note } = about;
  const greeting = invitation.name.trim() === "" ? "Hello," : `Hello ${invitation.name},`;
  const outcome =
    note.status === "changed"
      ? `Your mark for question ${note.number} has changed from ${round(note.before)} to ${round(note.after)}.`
      : `Your mark for question ${note.number} stays at ${round(note.after)}.`;
  const lines = [
    greeting,
    "",
    `${institution} has answered your request to recheck question ${note.number} of the ${title} test.`,
    "",
    outcome,
    "",
    "Their reply:",
    note.reply,
    "",
    "Your result, and your record of the test, which shows any change and who made it:",
    link,
    "",
    `— ${institution}, via Parikshaa`,
  ];
  const html = `<p>${escape(greeting)}</p><p>${escape(`${institution} has answered your request to recheck question ${note.number} of the ${title} test.`)}</p>
<p><strong>${escape(outcome)}</strong></p>
<p>Their reply:</p><blockquote>${escape(note.reply)}</blockquote>
<p><a href="${escape(link)}">Your result and your record of the test</a>, which shows any change and who made it.</p>
<p>— ${escape(institution)}, via Parikshaa</p>`;
  return { to: invitation.email!, subject: `Your recheck: ${title} — ${institution}`, text: lines.join("\n"), html };
}

/** The result template's variables: name, institution, test, marks, out of, percent, whether they qualified, link. */
function resultParameters(
  invitation: Invitation,
  about: { readonly title: string; readonly institution: string; readonly link: string; readonly result: CandidateResult; readonly outcome: boolean },
): string[] {
  const { title, institution, link, result, outcome } = about;
  const standing =
    !outcome || result.outcome === null
      ? `${institution} will tell you about any next steps.`
      : result.outcome === "qualified"
        ? "You reached the qualifying mark."
        : "You did not reach the qualifying mark this time.";
  const name = invitation.name.trim() === "" ? "there" : invitation.name.trim();
  return [name, institution, title, String(round(result.total)), String(round(result.maxTotal)), String(Math.round(result.percent)), standing, link];
}

const round = (n: number) => Math.round(n * 100) / 100;

/** What a proctored exam's camera does, in a candidate's terms. */
function cameraWords(policy: ProctoringPolicy): string {
  const uses = [
    ...(policy.identity ? ["a photo of you and of your photo ID before you begin"] : []),
    ...(policy.snapshotEverySeconds !== null ? [`a photo from your camera every ${everyWords(policy.snapshotEverySeconds)} while you work`] : []),
  ];
  return `This test uses your camera: ${uses.join(", and ")}. Allow the camera when your browser asks. It uses no screen capture and no keystroke monitoring.`;
}

const everyWords = (seconds: number) =>
  seconds % 60 === 0 ? (seconds === 60 ? "minute" : `${seconds / 60} minutes`) : `${seconds} seconds`;
