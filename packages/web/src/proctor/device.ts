import { DEVICE_HEADER } from "@parikshaa/core/browser";

/**
 * This tab's device id for a proctored contest (docs/learn/CONTEST.md §5.9; lane C2): a random id the page makes once
 * per tab (`sessionStorage`), sends with every attempt request (header `x-parikshaa-device`), and the server keeps
 * only the SHA-256 of. The server lets one device at a time hold an attempt: a second tab or computer is refused
 * (`device_in_use`) unless the candidate moves the contest to it, and a token and id copied elsewhere are caught by
 * the address and browser changing, not stopped.
 *
 * A browser's "Duplicate tab" copies `sessionStorage`, and with it the id, which would let two tabs pass as one. So a
 * tab asks the others of this browser, over a BroadcastChannel, whether the id is theirs; a tab that hears "mine"
 * makes a new one, and the server's lock then sees two devices. Tabs answer for as long as they are open.
 */

export const deviceKey = (slug: string): string => `parikshaa.contest.${slug}.device`;
/** How long a new tab waits to hear whether its id is another tab's. */
export const DEVICE_PROBE_MS = 150;

type Message = { readonly type: "who"; readonly id: string; readonly nonce: string } | { readonly type: "mine"; readonly id: string; readonly to: string };

/** The part of a BroadcastChannel used here, so tests can stand in for it. */
export interface Channel {
  postMessage(message: unknown): void;
  addEventListener(type: "message", listener: (event: MessageEvent) => void): void;
  removeEventListener(type: "message", listener: (event: MessageEvent) => void): void;
  close(): void;
}

export interface TabDevice {
  readonly id: string;
  /** The header to send with every attempt request. */
  headers(): Record<string, string>;
  /** Stop answering other tabs (the page is leaving the contest). */
  close(): void;
}

export interface TabDeviceOptions {
  readonly storage?: Storage | null;
  readonly channel?: ((name: string) => Channel | null) | null;
  readonly uuid?: () => string;
  readonly waitMs?: number;
}

const randomId = () => (typeof crypto.randomUUID === "function" ? crypto.randomUUID() : Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, "0")).join(""));
const VALID = /^[A-Za-z0-9_-]{8,64}$/;

const sessionStore = (): Storage | null => {
  try {
    return typeof sessionStorage === "undefined" ? null : sessionStorage;
  } catch {
    return null;
  }
};
const broadcast = (name: string): Channel | null => (typeof BroadcastChannel === "undefined" ? null : new BroadcastChannel(name));

/** This tab's id for the contest `slug`, made sure no other tab of this browser holds the same. */
export async function tabDevice(slug: string, options: TabDeviceOptions = {}): Promise<TabDevice> {
  const storage = options.storage === undefined ? sessionStore() : options.storage;
  const uuid = options.uuid ?? randomId;
  const fresh = () => {
    const id = uuid();
    try {
      storage?.setItem(deviceKey(slug), id);
    } catch {
      // Not kept: this tab still has it until it closes.
    }
    return id;
  };
  let stored: string | null = null;
  try {
    stored = storage?.getItem(deviceKey(slug)) ?? null;
  } catch {
    stored = null;
  }
  let id = stored !== null && VALID.test(stored) ? stored : fresh();

  const channel = (options.channel === undefined ? broadcast : options.channel)?.(`parikshaa.contest.${slug}.device`) ?? null;
  const nonce = uuid();
  let taken = false;
  const onMessage = (event: MessageEvent) => {
    const message = event.data as Message | null;
    if (message === null || typeof message !== "object") return;
    if (message.type === "who" && message.id === id && message.nonce !== nonce) channel?.postMessage({ type: "mine", id, to: message.nonce } satisfies Message);
    else if (message.type === "mine" && message.to === nonce && message.id === id) taken = true;
  };
  if (channel !== null) {
    channel.addEventListener("message", onMessage);
    channel.postMessage({ type: "who", id, nonce } satisfies Message);
    await new Promise((resolve) => setTimeout(resolve, options.waitMs ?? DEVICE_PROBE_MS));
    if (taken) id = fresh();
  }
  const settled = id;
  return {
    id: settled,
    headers: () => ({ [DEVICE_HEADER]: settled }),
    close() {
      channel?.removeEventListener("message", onMessage);
      channel?.close();
    },
  };
}
