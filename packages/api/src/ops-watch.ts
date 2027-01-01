import { statfs } from "node:fs/promises";
import { CHECK_PURPOSES, DRAFTS_PURPOSE, SCREEN_PURPOSE, type SqlExecutor } from "@parikshaa/store";
import type { Mailer } from "./delivery.js";

/**
 * The server watching itself (docs/OPERATIONS.md, "Alerts"; Learn launch plan §8 R5).
 *
 * Every minute it asks what a learner would notice first: does the database answer, do the judges, were submissions
 * turned away, did requests fail, is mail going out, can the hidden tests be read, is the disk filling. A check has
 * to fail three times running before anyone is told, and to pass three times running before it counts as mended, so
 * a restart or one slow minute wakes nobody. One mail says everything that changed in that minute; what stays
 * broken is said again every six hours.
 *
 * Mail goes straight to the transport, not through the outbox: the outbox is in the database, which may be what is
 * down. A mail that does not go is tried again the next minute, and the log says so either way. A server that is
 * down altogether can tell nobody: that is what `/health/ready` is for, asked from outside by an uptime monitor.
 *
 * What it says holds counts, route patterns and the names of parts, never what anyone wrote or who they are.
 */

/** One thing looked at each minute. */
export interface OpsCheck {
  readonly id: string;
  /** What it is, for the mail: "The database". */
  readonly name: string;
  /** What to do first when it fails. */
  readonly first: string;
  /** Null when all is well, else what is wrong. Throwing counts as wrong. */
  look(): Promise<string | null>;
  /** Another server's, watched from here: told by mail, and no reason to call this one not ready. */
  readonly elsewhere?: boolean;
}

/** Failing or passing this many looks in a row is what counts. */
export const LOOKS = 3;
export const LOOK_EVERY_MS = 60_000;
/** What is still broken is said again this often. */
export const REMIND_MS = 6 * 60 * 60_000;
/** A look that has not answered by now has failed. */
export const LOOK_TIMEOUT_MS = 10_000;
/** With no look finished for this long, the watch itself has stopped, and the server is not ready. */
const STALE_MS = 5 * 60_000;

interface State {
  /** Looks in a row that said the opposite of `down`. */
  streak: number;
  down: boolean;
  /** What the last failing look said. */
  wrong: string;
  since: number;
  /** When the first of `streak` was: it has been down, or well, since then. */
  turned: number;
  /** When someone was last told it is down; null: nobody yet. */
  told: number | null;
}

type Log = (level: "info" | "warn" | "error", fields: Record<string, unknown>, message: string) => void;

export class OpsWatch {
  readonly #checks: readonly OpsCheck[];
  readonly #mailer: Mailer | null;
  readonly #to: string | null;
  readonly #place: string;
  readonly #now: () => number;
  readonly #timeoutMs: number;
  readonly #log: Log;
  readonly #states = new Map<string, State>();
  /** Mended, and the people told it was down not yet told so. */
  readonly #mended = new Map<string, { readonly name: string; readonly minutes: number }>();
  #looking = false;
  #lastLook: number;

  constructor(options: {
    readonly checks: readonly OpsCheck[];
    /** Null: nothing is mailed; the log and `/health/ready` still say. */
    readonly mailer: Mailer | null;
    readonly to: string | null;
    /** Which server this is, for the subject: the site's host, so staging's mail is told from production's. */
    readonly place: string;
    readonly now?: () => number;
    readonly timeoutMs?: number;
    readonly log?: Log;
  }) {
    this.#checks = options.checks;
    this.#mailer = options.mailer;
    this.#to = options.to;
    this.#place = options.place;
    this.#now = options.now ?? Date.now;
    this.#timeoutMs = options.timeoutMs ?? LOOK_TIMEOUT_MS;
    this.#log = options.log ?? (() => undefined);
    this.#lastLook = this.#now();
  }

  /** What is down now, for `/health/ready`: ids only. "watch" when no look has finished lately. */
  down(): readonly string[] {
    const down = this.#checks.filter((c) => c.elsewhere !== true && this.#states.get(c.id)?.down === true).map((c) => c.id);
    return this.#now() - this.#lastLook > STALE_MS ? [...down, "watch"] : down;
  }

  /** Look once at everything, and tell whoever is to be told. A look still running is not started again. */
  async tick(): Promise<void> {
    if (this.#looking) return;
    this.#looking = true;
    try {
      const seen = await Promise.all(this.#checks.map(async (check) => ({ check, wrong: await this.#look(check) })));
      const now = this.#now();
      this.#lastLook = now;
      for (const { check, wrong } of seen) this.#note(check, wrong, now);
      await this.#tell(now);
    } finally {
      this.#looking = false;
    }
  }

  async #look(check: OpsCheck): Promise<string | null> {
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      return await Promise.race([
        check.look(),
        new Promise<string>((resolve) => {
          timer = setTimeout(() => resolve(`No answer in ${Math.round(this.#timeoutMs / 1000)} s`), this.#timeoutMs);
        }),
      ]);
    } catch (error) {
      // By type and code: a database error's message can quote a row.
      const code = (error as { code?: unknown } | null)?.code;
      return `Failed: ${error instanceof Error ? error.name : typeof error}${typeof code === "string" ? ` (${code})` : ""}`;
    } finally {
      clearTimeout(timer);
    }
  }

  #note(check: OpsCheck, wrong: string | null, now: number): void {
    const state = this.#states.get(check.id) ?? { streak: 0, down: false, wrong: "", since: now, turned: now, told: null };
    this.#states.set(check.id, state);
    if (wrong !== null) state.wrong = wrong;
    if ((wrong !== null) === state.down) {
      state.streak = 0;
      return;
    }
    if (state.streak === 0) state.turned = now;
    state.streak += 1;
    if (state.streak < LOOKS) return;
    state.streak = 0;
    if (wrong !== null) {
      state.down = true;
      state.since = state.turned;
      // Down again before the mend was told: nothing to say but that it is down.
      this.#mended.delete(check.id);
      this.#log("error", { check: check.id, wrong }, "ops: down");
      return;
    }
    if (state.told !== null) this.#mended.set(check.id, { name: check.name, minutes: Math.max(1, Math.round((state.turned - state.since) / 60_000)) });
    state.down = false;
    state.told = null;
    this.#log("info", { check: check.id }, "ops: mended");
  }

  async #tell(now: number): Promise<void> {
    if (this.#mailer === null || this.#to === null) return;
    const down = this.#checks.flatMap((check) => {
      const state = this.#states.get(check.id);
      return state?.down === true ? [{ check, state }] : [];
    });
    const due = down.filter(({ state }) => state.told === null || now - state.told >= REMIND_MS);
    const mended = [...this.#mended];
    if (due.length === 0 && mended.length === 0) return;
    const subject =
      down.length > 0 ? `[${this.#place}] Down: ${down.map(({ check }) => check.name).join(", ")}` : `[${this.#place}] Working again: ${mended.map(([, m]) => m.name).join(", ")}`;
    const lines = [
      ...down.flatMap(({ check, state }) => [`DOWN: ${check.name}, for ${Math.max(1, Math.round((now - state.since) / 60_000))} min`, `  ${state.wrong}`, `  First: ${check.first}`, ""]),
      ...mended.flatMap(([, m]) => [`WORKING AGAIN: ${m.name}, after ${m.minutes} min`, ""]),
      "What each one means and what to do: docs/OPERATIONS.md, \"Alerts\".",
    ];
    const text = lines.join("\n");
    try {
      await this.#mailer.send({ to: this.#to, subject, text, html: `<pre style="font:14px/1.5 monospace">${escape(text)}</pre>` });
      for (const { state } of due) state.told = now;
      for (const [id] of mended) this.#mended.delete(id);
    } catch (error) {
      this.#log("error", { err: { type: error instanceof Error ? error.name : typeof error } }, "ops: the alert could not be mailed; trying again in a minute");
    }
  }
}

const escape = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Requests answered and failed over the last few minutes, by route pattern. */
export class RequestMeter {
  readonly #minutes = new Map<number, { total: number; readonly faults: Map<string, number> }>();
  readonly #now: () => number;
  readonly #keep: number;

  constructor(options: { readonly now?: () => number; readonly minutes?: number } = {}) {
    this.#now = options.now ?? Date.now;
    this.#keep = options.minutes ?? 5;
  }

  /** A request answered. 503 is the server saying "not now" on purpose (a busy judge, a part not set up): the checks look at those parts themselves. */
  count(route: string, status: number): void {
    const minute = Math.floor(this.#now() / 60_000);
    let slot = this.#minutes.get(minute);
    if (slot === undefined) {
      slot = { total: 0, faults: new Map() };
      this.#minutes.set(minute, slot);
      for (const old of this.#minutes.keys()) if (old <= minute - this.#keep) this.#minutes.delete(old);
    }
    slot.total += 1;
    if (status >= 500 && status !== 503) slot.faults.set(route, (slot.faults.get(route) ?? 0) + 1);
  }

  /** What the last minutes held, the routes that failed most first. */
  read(): { readonly total: number; readonly faults: number; readonly routes: readonly (readonly [string, number])[] } {
    const oldest = Math.floor(this.#now() / 60_000) - this.#keep;
    let total = 0;
    const byRoute = new Map<string, number>();
    for (const [minute, slot] of this.#minutes) {
      if (minute <= oldest) continue;
      total += slot.total;
      for (const [route, n] of slot.faults) byRoute.set(route, (byRoute.get(route) ?? 0) + n);
    }
    const routes = [...byRoute].sort((a, b) => b[1] - a[1]);
    return { total, faults: routes.reduce((sum, [, n]) => sum + n, 0), routes };
  }
}

/** Faults in five minutes before it is said: one learner's odd request is not an outage. */
export const FAULTS = 5;
/** Submissions turned away by a busy judge in five minutes before it is said. */
export const TURNED_AWAY = 5;
/** Messages given up on in an hour before it is said: a single wrong address is not a broken mailer. */
export const FAILED_MESSAGES = 10;
/** Free disk below this share is said. */
export const DISK_FREE = 0.1;

/** What the judge's queue tells (`JudgeQueue.stats`). */
interface QueueStats {
  readonly refused: number;
  readonly waiting: { readonly contest: number; readonly practice: number };
}

export function databaseCheck(sql: SqlExecutor): OpsCheck {
  return {
    id: "database",
    name: "The database",
    first: "Supabase's status page, then the project's own page: is it paused, read-only or out of connections?",
    look: async () => {
      await sql.query("SELECT 1");
      return null;
    },
  };
}

export function requestsCheck(meter: RequestMeter): OpsCheck {
  return {
    id: "requests",
    name: "Requests",
    first: "The API's log: each fault is an \"unhandled error\" line with its type and where it happened. Just deployed? Go back to the commit before.",
    look: async () => {
      const { total, faults, routes } = meter.read();
      if (faults < FAULTS) return null;
      return `${faults} of ${total} requests failed in the last 5 minutes. Most: ${routes.slice(0, 3).map(([route, n]) => `${route} (${n})`).join(", ")}`;
    },
  };
}

/** A judge's own `/health`: 200 while it has a slot it can use. */
export function judgeCheck(id: string, name: string, url: string, fetchIt: typeof fetch = fetch): OpsCheck {
  return {
    id,
    name,
    first: "On the machine: docker compose ps, then the judge's own log. Restart it (docker compose restart) if it has no clean slot left.",
    look: async () => {
      const answer = await fetchIt(`${url.replace(/\/$/, "")}/health`, { signal: AbortSignal.timeout(LOOK_TIMEOUT_MS - 1000) }).catch((error: unknown) => {
        // fetch says only "fetch failed"; why (ECONNREFUSED, ENOTFOUND) is in its cause.
        const code = (error as { cause?: { code?: unknown } } | null)?.cause?.code;
        return typeof code === "string" ? code : "no answer";
      });
      if (typeof answer === "string") return `It could not be reached (${answer})`;
      return answer.ok ? null : `It answered ${answer.status}: no slot of it can be used`;
    },
  };
}

/**
 * Another site, asked as its visitors reach it: its name, its pages' host and its server. A server that is down
 * altogether can tell nobody, so one on another machine does (`OPS_WATCH_SITE`; staging watches the live site).
 */
export function siteCheck(site: string, fetchIt: typeof fetch = fetch): OpsCheck {
  const host = new URL(site).host;
  return {
    id: "site",
    name: host,
    first: `Open https://${host} yourself. Does not open at all: Vercel's status, and the domain's DNS. Opens, and nothing loads: the production machine (is it on?), then its API's log.`,
    elsewhere: true,
    look: async () => {
      const answer = await fetchIt(`${site}/api/health/ready`, { headers: { "user-agent": "Parikshaa-Watch/1" }, redirect: "manual", signal: AbortSignal.timeout(LOOK_TIMEOUT_MS - 1000) }).catch((error: unknown) => {
        const code = (error as { cause?: { code?: unknown } } | null)?.cause?.code;
        return typeof code === "string" ? code : "no answer";
      });
      if (typeof answer === "string") return `It could not be reached (${answer})`;
      if (answer.status === 200) return null;
      const said = answer.status === 503 ? ((await answer.json().catch(() => null)) as { down?: unknown } | null)?.down : undefined;
      return `It answered ${answer.status}${Array.isArray(said) && said.length > 0 ? `: down there: ${said.filter((d): d is string => typeof d === "string" && /^[\w-]{1,40}$/.test(d)).join(", ")}` : ""}`;
    },
  };
}

/** Learners told the judge is busy, over five minutes. `queues` are read afresh at each look. */
export function judgeQueueCheck(queues: () => readonly (QueueStats | null)[], now: () => number = Date.now): OpsCheck {
  const readings: { readonly at: number; readonly refused: number }[] = [];
  return {
    id: "judge-queue",
    name: "The judge's queue",
    first: "A contest, or a content import beside learners? Wait for it, or stop the import. Every day at the same hour: the judge needs more CPUs.",
    look: async () => {
      const stats = queues().filter((q): q is QueueStats => q !== null);
      const refused = stats.reduce((sum, q) => sum + q.refused, 0);
      const at = now();
      readings.push({ at, refused });
      while (readings.length > 1 && at - readings[0]!.at > 5 * 60_000) readings.shift();
      const turned = refused - readings[0]!.refused;
      if (turned < TURNED_AWAY) return null;
      const waiting = stats.reduce((sum, q) => sum + q.waiting.contest + q.waiting.practice, 0);
      return `${turned} programs were turned away as "judge busy" in the last 5 minutes; ${waiting} are waiting now`;
    },
  };
}

/** Work that waits in the outbox for a loop of its own, the model's readings among it: late without the model, and no mail. */
const NOT_MAIL = [SCREEN_PURPOSE, DRAFTS_PURPOSE, ...CHECK_PURPOSES];

export function messagesCheck(sql: SqlExecutor, now: () => number = Date.now): OpsCheck {
  return {
    id: "messages",
    name: "Email and messages",
    first: "The outbox table's last_error says why (docs/STAGING.md 2e). A wrong SMTP password fails every one.",
    look: async () => {
      const at = new Date(now()).toISOString();
      const [row] = await sql.query<{ overdue: string | number; failed: string | number }>(
        `SELECT (SELECT count(*) FROM outbox
                  WHERE status IN ('pending', 'sending') AND send_after < $1::timestamptz - interval '15 minutes' AND NOT (purpose = ANY($2::text[]))) AS overdue,
                (SELECT count(*) FROM outbox
                  WHERE status = 'failed' AND send_after >= $1::timestamptz - interval '1 hour' AND NOT (purpose = ANY($2::text[]))) AS failed`,
        [at, NOT_MAIL],
      );
      const overdue = Number(row?.overdue ?? 0);
      const failed = Number(row?.failed ?? 0);
      const wrong = [
        ...(overdue > 0 ? [`${overdue} waiting more than 15 minutes past their time`] : []),
        ...(failed >= FAILED_MESSAGES ? [`${failed} given up on in the last hour`] : []),
      ];
      return wrong.length === 0 ? null : wrong.join("; ");
    },
  };
}

/** The bucket of hidden tests answers. A key nothing is under: null is an answer, an error is not. */
export function storageCheck(blobs: { get(key: string): Promise<Buffer | null> }): OpsCheck {
  return {
    id: "storage",
    name: "The hidden tests' storage",
    first: "Supabase → Storage: is the learn-tests bucket there, and was the secret key changed? Problems with large tests cannot be judged until it answers.",
    look: async () => {
      await blobs.get("ops/are-you-there");
      return null;
    },
  };
}

/** The tests' second copy (tests-copy.ts): what its last run said. */
export function testsCopyCheck(copy: { readonly wrong: string | null }): OpsCheck {
  return {
    id: "tests-copy",
    name: "The hidden tests' second copy",
    first: "Learners are not touched. Are the copy's keys still good, and does its storage have room? Then run tests-copy by hand (docs/OPERATIONS.md).",
    look: async () => copy.wrong,
  };
}

export function diskCheck(path = "/", free: (path: string) => Promise<{ readonly bavail: number; readonly blocks: number }> = statfs): OpsCheck {
  return {
    id: "disk",
    name: "The disk",
    first: "On the machine: docker system prune removes old images; then look for what grew.",
    look: async () => {
      const { bavail, blocks } = await free(path);
      const share = blocks === 0 ? 1 : bavail / blocks;
      return share >= DISK_FREE ? null : `${Math.round(share * 100)}% of the disk is free`;
    },
  };
}

/**
 * Who is told, and what this server calls itself: `OPS_ALERT_EMAIL`, else the address that hears of new sign-ups
 * (`SIGNUP_NOTIFY_EMAIL`, the setup's ADMIN_EMAIL); nobody with `OPS_ALERTS=off`. The name is `PUBLIC_URL`'s host.
 */
export function opsAlertsFromEnv(env: Readonly<Record<string, string | undefined>>): { readonly to: string | null; readonly place: string } {
  const to = env["OPS_ALERTS"] === "off" ? null : (env["OPS_ALERT_EMAIL"] ?? "").trim() || (env["SIGNUP_NOTIFY_EMAIL"] ?? "").trim() || null;
  let place = "parikshaa";
  try {
    place = new URL(env["PUBLIC_URL"] ?? "").host || place;
  } catch {
    // No address of its own: the name stands.
  }
  return { to, place };
}
