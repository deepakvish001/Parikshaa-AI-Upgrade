import { ApiError } from "../api.ts";

/**
 * The phone "third eye" of a Maximum contest, the phone's side (docs/learn/CONTEST.md §3.2 E1, §6.6; lane C7): where
 * its code and token are kept, how a photo is taken and sent, and what a refusal from the server means. EyeApp.tsx is
 * the page; this is what it does, apart from React, so it is tested on its own.
 *
 * Also for the laptop's side (Lobby.tsx's EyeStep, lane C3): {@link qrPath} draws the QR the server sends as rows of
 * modules, so the web client takes no QR library.
 */

/** This phone's random id for the pairing, kept for the tab: only its SHA-256 reaches the server. */
export const EYE_DEVICE_KEY = "parikshaa.eye.device";
/** The pairing this tab claimed, so a reload carries on without a new code (the old one is spent). */
export const EYE_SESSION_KEY = "parikshaa.eye.session";
/** The longest side of a desk photo, and its JPEG quality (§6.6: 640 px, q0.6); a room photo is larger. */
export const DESK_SIDE = 640;
export const ROOM_SIDE = 960;
export const PHOTO_QUALITY = 0.6;
/** Below this the server takes a desk photo, and a room photo (250 KB, 400 KB), as base64 characters. */
export const DESK_MAX_CHARS = Math.floor((250_000 * 4) / 3);
export const ROOM_MAX_CHARS = Math.floor((400_000 * 4) / 3);
/** How many photos the phone holds while it is offline: the latest five (§6.6 step 6). */
export const QUEUE_MAX = 5;
/** The room scan: four photos, a quarter turn apart. */
export const ROOM_SHOTS = 4;

type KeyValue = Pick<Storage, "getItem" | "setItem" | "removeItem">;

/** The code in the page's address (`/eye/<code>`), as typed or scanned; null on `/eye` itself. */
export function codeFromPath(pathname: string): string | null {
  const match = /^\/eye\/([^/]+)\/?$/.exec(pathname);
  if (match === null) return null;
  try {
    const code = decodeURIComponent(match[1]!).trim();
    return code === "" ? null : code;
  } catch {
    return null;
  }
}

/** This tab's device id, made once. */
export function deviceIdOf(storage: KeyValue, make: () => string = () => crypto.randomUUID()): string {
  const kept = storage.getItem(EYE_DEVICE_KEY);
  if (kept !== null && /^[A-Za-z0-9_-]{8,64}$/.test(kept)) return kept;
  const made = make();
  storage.setItem(EYE_DEVICE_KEY, made);
  return made;
}

/** What claiming a code gave this phone, and how far it has got. */
export interface EyeSession {
  readonly code: string;
  readonly eyeToken: string;
  readonly everySeconds: number;
  readonly endsAt: string;
  readonly title: string;
  /** A job's test, not a contest. */
  readonly test?: true;
  /** Room photos sent so far. */
  readonly roomDone: number;
  /** The phone is in place and watching. */
  readonly placed: boolean;
}

export function loadSession(storage: KeyValue, code: string): EyeSession | null {
  try {
    const session = JSON.parse(storage.getItem(EYE_SESSION_KEY) ?? "null") as EyeSession | null;
    return session !== null && session.code === code && typeof session.eyeToken === "string" ? session : null;
  } catch {
    return null;
  }
}

export function saveSession(storage: KeyValue, session: EyeSession | null): void {
  if (session === null) storage.removeItem(EYE_SESSION_KEY);
  else storage.setItem(EYE_SESSION_KEY, JSON.stringify(session));
}

/** Why the phone stopped for good: the attempt or contest closed, the phone was let go, its link ended, all photos sent. */
export type EyeEnd = "closed" | "unlinked" | "expired" | "full";

/**
 * What a refusal from the phone's routes means for it; null: try again later (offline, busy, the server's own error);
 * "pending": the candidate has not said on the laptop that this phone is theirs, and the server keeps no photo until
 * they do.
 */
export function endOf(error: unknown): EyeEnd | "dropped" | "pending" | null {
  if (!(error instanceof ApiError)) return null;
  if (error.status === 401) return "expired";
  if (error.code === "eye_pending") return "pending";
  if (error.code === "attempt_closed") return "closed";
  if (error.code === "eye_unlinked" || error.code === "no_phone_camera") return "unlinked";
  if (error.code === "too_many_photos") return "full";
  // A photo the server would never take (not a JPEG, too large; the room photographed as often as a contest keeps, by
  // earlier phones): sending it again would not help, and the phone goes on.
  if (error.code === "room_photos_full" || error.status === 413 || error.status === 422 || error.status === 400) return "dropped";
  return null;
}

/** A photo to send: a JPEG data URL, its kind, and the phone's clock when it was taken. */
export interface PhonePhoto {
  readonly image: string;
  readonly kind: "phone" | "room";
  readonly clientAt: number;
}

/**
 * Sends the phone's photos, holding the latest {@link QUEUE_MAX} while they cannot go (offline, the server busy) and
 * sending those first when they can, each with the phone's clock so the server marks them `queued`.
 */
export class PhotoSender {
  readonly #send: (photo: PhonePhoto) => Promise<void>;
  readonly #held: PhonePhoto[] = [];
  readonly #max: number;

  constructor(send: (photo: PhonePhoto) => Promise<void>, max = QUEUE_MAX) {
    this.#send = send;
    this.#max = max;
  }

  /** Photos waiting to be sent. */
  get waiting(): number {
    return this.#held.length;
  }

  /**
   * Send this photo after any held: "sent", "held" (it waits with them), "pending" (it waits for the candidate's yes),
   * or why the phone must stop.
   */
  async send(photo: PhonePhoto): Promise<"sent" | "held" | "pending" | EyeEnd> {
    this.#held.push(photo);
    while (this.#held.length > this.#max) this.#held.shift();
    return this.flush();
  }

  /** Stop holding this photo (a room photo the candidate takes again once they have said yes). */
  discard(photo: PhonePhoto): void {
    const at = this.#held.indexOf(photo);
    if (at >= 0) this.#held.splice(at, 1);
  }

  /** Send what is held, oldest first, until one cannot go. */
  async flush(): Promise<"sent" | "held" | "pending" | EyeEnd> {
    while (this.#held.length > 0) {
      try {
        await this.#send(this.#held[0]!);
      } catch (error) {
        const end = endOf(error);
        if (end === null) return "held";
        if (end === "pending") return "pending";
        if (end !== "dropped") {
          this.#held.length = 0;
          return end;
        }
      }
      this.#held.shift();
    }
    return "sent";
  }
}

/** A frame of the camera as a JPEG data URL, its longest side at most `side`, smaller again if it is too heavy. */
export function grab(video: HTMLVideoElement, side: number, maxChars: number): string | null {
  const w = video.videoWidth;
  const h = video.videoHeight;
  if (w === 0 || h === 0) return null;
  const scale = Math.min(1, side / Math.max(w, h));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(w * scale);
  canvas.height = Math.round(h * scale);
  const context = canvas.getContext("2d");
  if (context === null) return null;
  context.drawImage(video, 0, 0, canvas.width, canvas.height);
  for (const quality of [PHOTO_QUALITY, 0.45, 0.3]) {
    const url = canvas.toDataURL("image/jpeg", quality);
    if (url.length - "data:image/jpeg;base64,".length <= maxChars) return url;
  }
  return null;
}

/**
 * The QR's dark modules as one SVG path (unit squares, a quiet zone of four around), for the laptop to draw at any
 * size: `<svg viewBox={`0 0 ${size + 8} ${size + 8}`}><path d={qrPath(modules)} /></svg>`.
 */
export function qrPath(modules: readonly string[]): string {
  const parts: string[] = [];
  modules.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      if (row[x] !== "1") {
        x += 1;
        continue;
      }
      let run = 1;
      while (row[x + run] === "1") run += 1;
      parts.push(`M${x + 4} ${y + 4}h${run}v1h-${run}z`);
      x += run;
    }
  });
  return parts.join("");
}

/** "4 s ago", "2 min ago": when the last photo went. */
export function ago(at: number | null, now: number): string {
  if (at === null) return "none yet";
  const s = Math.max(0, Math.round((now - at) / 1000));
  return s < 60 ? `${s} s ago` : `${Math.floor(s / 60)} min ago`;
}
