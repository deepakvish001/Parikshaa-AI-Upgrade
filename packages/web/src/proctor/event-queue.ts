import { URGENT_EVENTS } from "@parikshaa/core/browser";
import { fitsKeepalive, refusalOf, type EventDetail, type PageEvent, type PageEventKind, type ProctorTransport } from "./transport.ts";
import type { Report } from "./report.ts";

/**
 * The page's events on their way to the server (docs/learn/CONTEST.md §6.2, §6.7; lane C2).
 *
 * Each event is stamped with the page's clock (`clientAt`); the server times it on arrival and keeps the page's clock
 * as detail, so a candidate's clock set back changes nothing. Events go in batches of {@link BATCH_SIZE} every
 * {@link FLUSH_EVERY_MS}; the urgent ones (core URGENT_EVENTS: many faces, developer tools, the share stopped, full
 * screen left, a virtual camera) go alone at once.
 *
 * Until the server has them they are kept on the device (`localStorage`, {@link QUEUE_MAX} at most), so a network that
 * goes, or a reload, loses none: they go when the network is back, with their own times. When the page closes, what
 * fits a browser's keepalive budget (64 KiB) goes with keepalive, and is taken off the device: a keepalive request
 * outlives the page, and sending it again on the next load would count it twice.
 *
 * What the server refuses (a 4xx answer, transport.ts refusalOf: the attempt is over, or an event it will not take) is
 * not kept to be tried again: it would be refused again and hold back every event after it. A batch refused as
 * malformed (400, 422) is sent again one event at a time, so only the refused one is lost; each refusal is passed on
 * ({@link EventQueueOptions.onRefused}), for the page to see why.
 */

export const BATCH_SIZE = 50;
export const FLUSH_EVERY_MS = 5_000;
export const QUEUE_MAX = 500;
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
  readonly win?: Window | null;
}

export interface EventQueue {
  /** Stamps the page's clock and queues (or sends at once, if urgent). */
  readonly report: Report;
  /** Send the next batch now. */
  flush(): Promise<void>;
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
  let sending = false;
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
  /** Back in the queue, in the page's order. */
  const putBack = (events: readonly PageEvent[]) => {
    pending = trimQueue([...pending, ...events].sort((a, b) => a.clientAt - b.clientAt));
    save();
  };
  const remove = (sent: readonly PageEvent[]) => {
    const gone = new Set(sent);
    pending = pending.filter((e) => !gone.has(e));
    save();
  };

  /** Sends a batch; false when the network failed (it waits on the device), true when it is done with. */
  const send = async (batch: readonly PageEvent[]): Promise<boolean> => {
    try {
      await transport.events(batch);
      remove(batch);
      return true;
    } catch (error) {
      const status = refusalOf(error);
      // The network has gone: they wait, and the next flush tries again.
      if (status === null) return false;
      // One of them is malformed: find it, so the others still go.
      if (batch.length > 1 && (status === 400 || status === 422)) {
        for (const event of batch) if (!(await send([event]))) return false;
        return true;
      }
      remove(batch);
      options.onRefused?.(error);
      return true;
    }
  };

  const flush = async () => {
    if (sending || pending.length === 0) return;
    sending = true;
    try {
      await send(pending.slice(0, BATCH_SIZE));
    } finally {
      sending = false;
    }
  };

  const report: Report = (kind: PageEventKind, detail?: EventDetail) => {
    const event: PageEvent = detail === undefined ? { kind, clientAt: now() } : { kind, clientAt: now(), detail };
    if (URGENT_EVENTS.has(kind) && !stopped) {
      transport.events([event]).catch((error: unknown) => (refusalOf(error) === null ? putBack([event]) : options.onRefused?.(error)));
      return;
    }
    pending = trimQueue([...pending, event]);
    save();
  };

  // The page is closing: what fits keepalive goes now, and leaves the device.
  const onPageHide = () => {
    const batch: PageEvent[] = [];
    for (const e of pending) {
      if (batch.length >= BATCH_SIZE || !fitsKeepalive(JSON.stringify({ events: [...batch, e] }))) break;
      batch.push(e);
    }
    if (batch.length === 0) return;
    transport.events(batch, { keepalive: true }).catch(() => undefined);
    remove(batch);
  };
  const onHidden = () => {
    if (win?.document.visibilityState === "hidden") void flush();
  };
  const onOnline = () => void flush();

  const timer = setInterval(() => void flush(), FLUSH_EVERY_MS);
  win?.addEventListener("pagehide", onPageHide);
  win?.addEventListener("online", onOnline);
  win?.document.addEventListener("visibilitychange", onHidden);
  if (pending.length > 0) options.onSize?.(pending.length);

  return {
    report,
    flush,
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
