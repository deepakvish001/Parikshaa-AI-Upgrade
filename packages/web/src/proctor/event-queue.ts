import { URGENT_EVENTS } from "@parikshaa/core/browser";
import { fitsKeepalive, refusalCodeOf, refusalOf, type EventDetail, type PageEvent, type PageEventKind, type ProctorTransport } from "./transport.ts";
import type { Report } from "./report.ts";

/**
 * The page's events on their way to the server (docs/learn/CONTEST.md §6.2, §6.7; lane C2).
 *
 * Each event is stamped with the page's clock (`clientAt`); the server times it on arrival and keeps the page's clock
 * as detail, so a candidate's clock set back changes nothing. Events wait on the device (`localStorage`,
 * {@link QUEUE_MAX} at most) until the server has them, and go in the page's order, in batches of {@link BATCH_SIZE}:
 * every {@link FLUSH_EVERY_MS}, and at once when an urgent one comes (core URGENT_EVENTS: many faces, developer
 * tools, the share stopped, full screen left, a virtual camera), with those that wait before it. One send at a time,
 * so nothing overtakes what came before it (a batch arriving after the exit that closed the attempt would be refused).
 *
 * A batch goes with keepalive whenever it fits a browser's budget (64 KiB in flight), so a reload or the tab shut
 * does not cut it off. A network that goes, or a reload, loses nothing: what waits goes when the network is back, with
 * its own times. When the page closes, a batch sent with keepalive and what still waits (as much as fits) are taken
 * off the device, since a keepalive request outlives the page and sending it again on the next load would count it
 * twice; but only while the server is within reach. When the last send failed on the network, the beat says offline,
 * or the browser does, everything stays on the device for the next load: closing the tab offline hides nothing.
 *
 * What the server refuses (a 4xx answer, transport.ts refusalOf) is not kept to be tried again: it would be refused
 * again and hold back every event after it. A batch refused as malformed (400, 422) or for a kind the contest does not
 * record (409 invalid_state) is sent again one event at a time, so only the refused one is lost, and a kind refused so
 * is not sent again (records.ts keeps the page from sending such kinds at all). The server answers the same way once
 * the attempt has closed: a batch refused so whose kinds it took before is dropped whole, not tried one by one. Each
 * refusal is passed on ({@link EventQueueOptions.onRefused}), for the page to see why (`session_superseded`: the
 * contest moved to another device). Before the page submits, {@link EventQueue.drain} sends all that waits: the server refuses events on a
 * submitted attempt.
 */

export const BATCH_SIZE = 50;
export const FLUSH_EVERY_MS = 5_000;
export const QUEUE_MAX = 500;
/** How long {@link EventQueue.drain} waits at most (before a submit, say). */
export const DRAIN_MS = 5_000;
/** What a full queue drops first: the commonest, least telling kinds. */
const DROP_FIRST: ReadonlySet<PageEventKind> = new Set(["blur", "focus", "tab_visible", "fullscreen_return", "resize", "online", "copy", "paste"]);

export const queueKey = (attemptId: string): string => `parikshaa.contest.${attemptId}.events`;

const isEvent = (value: unknown): value is PageEvent =>
  typeof value === "object" && value !== null && typeof (value as PageEvent).kind === "string" && typeof (value as PageEvent).clientAt === "number";

export function loadQueue(storage: Storage | null, attemptId: string): PageEvent[] {
  try {
    const raw = storage?.getItem(queueKey(attemptId));
    const value: unknown = raw == null ? [] : JSON.parse(raw);
    return Array.isArray(value) ? value.filter(isEvent).slice(-QUEUE_MAX) : [];
  } catch {
    return [];
  }
}

/** Keeps at most {@link QUEUE_MAX}, dropping the commonest kinds first, then the oldest. */
export function trimQueue(events: PageEvent[]): PageEvent[] {
  const out = [...events];
  while (out.length > QUEUE_MAX) {
    const at = out.findIndex((e) => DROP_FIRST.has(e.kind));
    out.splice(at === -1 ? 0 : at, 1);
  }
  return out;
}

export interface EventQueueOptions {
  readonly transport: ProctorTransport;
  readonly attemptId: string;
  readonly storage?: Storage | null;
  readonly now?: () => number;
  /** How many wait, when it changes. */
  readonly onSize?: (size: number) => void;
  /** The server refused events, which are dropped: its answer, for the page (the attempt is over, say). */
  readonly onRefused?: (error: unknown) => void;
  /** Whether the page believes the server is within reach (the beat's view); false keeps everything on the device when the page closes. */
  readonly online?: () => boolean;
  readonly win?: Window | null;
}

export interface EventQueue {
  /** Stamps the page's clock and queues (and sends at once, if urgent). */
  readonly report: Report;
  /** Send all that waits now, batch after batch. True when nothing waits after. */
  flush(): Promise<boolean>;
  /**
   * Send all that waits, for at most `ms`: the page awaits it before it submits (the server refuses events on a
   * submitted attempt). True when everything went; false when the network failed or time ran out (what is left stays
   * on the device).
   */
  drain(ms?: number): Promise<boolean>;
  readonly size: number;
  /** Stop the timer and listeners; what waits stays on the device for the next load. */
  stop(): void;
}

export function eventQueue(options: EventQueueOptions): EventQueue {
  const { transport, attemptId } = options;
  const storage = options.storage === undefined ? (typeof localStorage === "undefined" ? null : localStorage) : options.storage;
  const now = options.now ?? Date.now;
  const win = options.win === undefined ? (typeof window === "undefined" ? null : window) : options.win;
  let pending = loadQueue(storage, attemptId);
  /** Events in a send not yet answered, and whether it went with keepalive. */
  const inFlight = new Map<PageEvent, boolean>();
  let keepaliveBytes = 0;
  /** The last send failed on the network, and none has worked since. */
  let unreachable = false;
  /** Kinds the server said this contest does not record: not sent again. */
  const refusedKinds = new Set<PageEventKind>();
  /** Kinds the server took: one it then refuses as invalid_state is not a kind it does not record, but the attempt closing. */
  const acceptedKinds = new Set<PageEventKind>();
  /** The server said the attempt has closed, and has taken nothing since. */
  let closed = false;
  let pumping: Promise<boolean> | null = null;
  let again = false;
  let stopped = false;

  const save = () => {
    try {
      if (pending.length === 0) storage?.removeItem(queueKey(attemptId));
      else storage?.setItem(queueKey(attemptId), JSON.stringify(pending));
    } catch {
      // Storage full or refused: they are still in memory until sent.
    }
    options.onSize?.(pending.length);
  };
  const remove = (sent: readonly PageEvent[]) => {
    const gone = new Set(sent);
    const before = pending.length;
    pending = pending.filter((e) => !gone.has(e));
    if (pending.length !== before) save();
  };
  /** Back on the device, in the page's order: those a closing page had taken off, whose send then failed. */
  const restore = (events: readonly PageEvent[]) => {
    const here = new Set(pending);
    const missing = events.filter((e) => !here.has(e));
    if (missing.length === 0) return;
    pending = trimQueue([...pending, ...missing].sort((a, b) => a.clientAt - b.clientAt));
    save();
  };
  const waiting = () => (inFlight.size === 0 ? pending : pending.filter((e) => !inFlight.has(e)));
  const reachable = () => !unreachable && win?.navigator.onLine !== false && options.online?.() !== false;

  /** One request; its error, or null when the server took it. */
  const attempt = async (batch: readonly PageEvent[]): Promise<unknown> => {
    const body = JSON.stringify({ events: batch });
    const keepalive = fitsKeepalive(body, keepaliveBytes);
    const bytes = keepalive ? new TextEncoder().encode(body).length : 0;
    keepaliveBytes += bytes;
    for (const e of batch) inFlight.set(e, keepalive);
    try {
      await transport.events(batch, keepalive ? { keepalive: true } : {});
      return null;
    } catch (error) {
      return error ?? new Error("refused");
    } finally {
      keepaliveBytes -= bytes;
      for (const e of batch) inFlight.delete(e);
    }
  };

  /**
   * Sends a batch: "offline" when the network failed (it waits on the device), "closed" when the server refused it
   * because the attempt has closed, "done" when it is done with otherwise.
   */
  const sendBatch = async (batch: readonly PageEvent[]): Promise<"done" | "offline" | "closed"> => {
    const error = await attempt(batch);
    if (error === null) {
      unreachable = false;
      closed = false;
      for (const e of batch) acceptedKinds.add(e.kind);
      remove(batch);
      return "done";
    }
    const status = refusalOf(error);
    // The network has gone: they wait, and the next flush tries again.
    if (status === null) {
      unreachable = true;
      restore(batch);
      return "offline";
    }
    unreachable = false;
    // 409 invalid_state is the server's answer both to a kind the contest does not record and to an attempt that has
    // closed. Kinds it took before tell them apart: refused now, the attempt has closed.
    const invalidState = status === 409 && refusalCodeOf(error) === "invalid_state";
    closed ||= invalidState && batch.every((e) => acceptedKinds.has(e.kind));
    // One of them is malformed, or of a kind this contest does not record: find it, so the others still go.
    if (batch.length > 1 && !closed && (status === 400 || status === 422 || invalidState)) {
      for (const [i, event] of batch.entries()) {
        if (refusedKinds.has(event.kind)) {
          remove([event]);
          continue;
        }
        const outcome = await sendBatch([event]);
        if (outcome === "offline") return "offline";
        // The attempt has closed: the rest would be refused too, and need not be tried one by one.
        if (outcome === "closed") {
          remove(batch.slice(i + 1));
          return "closed";
        }
      }
      return "done";
    }
    if (invalidState && !closed && batch[0] !== undefined) refusedKinds.add(batch[0].kind);
    remove(batch);
    if (!stopped) options.onRefused?.(error);
    return closed ? "closed" : "done";
  };
  /** Sends a batch; false when the network failed (it waits on the device), true when it is done with. */
  const send = async (batch: readonly PageEvent[]): Promise<boolean> => (await sendBatch(batch)) !== "offline";

  /** Sends what waits, batch after batch, until none waits or the network fails. One run at a time. */
  const run = async (): Promise<boolean> => {
    for (let next = waiting(); next.length > 0; next = waiting()) {
      if (!(await send(next.slice(0, BATCH_SIZE)))) return false;
    }
    return true;
  };
  const pump = (): Promise<boolean> => {
    if (pumping !== null) {
      again = true;
      return pumping;
    }
    again = false;
    const p: Promise<boolean> = run().then((ok) => {
      pumping = null;
      return ok && again ? pump() : ok && pending.length === 0;
    });
    pumping = p;
    return p;
  };

  const drain = (ms = DRAIN_MS): Promise<boolean> =>
    new Promise((resolve) => {
      const timer = setTimeout(() => resolve(false), ms);
      void pump().then((ok) => {
        clearTimeout(timer);
        resolve(ok);
      });
    });

  const report: Report = (kind: PageEventKind, detail?: EventDetail) => {
    if (refusedKinds.has(kind)) return;
    const event: PageEvent = detail === undefined ? { kind, clientAt: now() } : { kind, clientAt: now(), detail };
    pending = trimQueue([...pending, event]);
    save();
    if (URGENT_EVENTS.has(kind) && !stopped) void pump();
  };

  // The page is closing. Within reach of the server: what is in flight with keepalive, and what fits keepalive of what
  // waits (sent now), leave the device. Out of reach: everything stays, for the next load.
  const onPageHide = () => {
    if (!reachable()) return;
    const gone = pending.filter((e) => inFlight.get(e) === true);
    const batch: PageEvent[] = [];
    for (const e of waiting()) {
      if (batch.length >= BATCH_SIZE || !fitsKeepalive(JSON.stringify({ events: [...batch, e] }), keepaliveBytes)) break;
      batch.push(e);
    }
    // If the page lives on (the back-forward cache) and this send fails, it is put back (send's restore).
    if (batch.length > 0) void send(batch);
    remove([...gone, ...batch]);
  };
  const onHidden = () => {
    if (win?.document.visibilityState === "hidden") void pump();
  };
  const onOnline = () => void pump();

  const timer = setInterval(() => void pump(), FLUSH_EVERY_MS);
  win?.addEventListener("pagehide", onPageHide);
  win?.addEventListener("online", onOnline);
  win?.document.addEventListener("visibilitychange", onHidden);
  if (pending.length > 0) {
    options.onSize?.(pending.length);
    // What the last load left: at once.
    void pump();
  }

  return {
    report,
    flush: pump,
    drain,
    get size() {
      return pending.length;
    },
    stop() {
      stopped = true;
      clearInterval(timer);
      win?.removeEventListener("pagehide", onPageHide);
      win?.removeEventListener("online", onOnline);
      win?.document.removeEventListener("visibilitychange", onHidden);
    },
  };
}
