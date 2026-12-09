import { describe, expect, it, vi } from "vitest";
import { ApiError } from "../api.ts";
import { EYE_DEVICE_KEY, PhotoSender, QUEUE_MAX, ago, codeFromPath, deviceIdOf, endOf, loadSession, qrPath, saveSession, type EyeSession, type PhonePhoto } from "./eye.ts";

/** The phone's side of the third eye (docs/learn/CONTEST.md §6.6; lane C7), apart from its page. */

const memory = () => {
  const kept = new Map<string, string>();
  return { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v), removeItem: (k: string) => void kept.delete(k), kept };
};
const photo = (n: number): PhonePhoto => ({ image: `data:image/jpeg;base64,${n}`, kind: "phone", clientAt: n });
const SESSION: EyeSession = { code: "ABCD-EFGHJ-KMNPQ", eyeToken: "t", everySeconds: 30, endsAt: "2027-01-10T06:30:00.000Z", title: "December Cup", roomDone: 2, placed: false };

describe("the code in the page's address", () => {
  it("is what follows /eye/, decoded; nothing else is one", () => {
    expect(codeFromPath("/eye/ABCD-EFGHJ-KMNPQ")).toBe("ABCD-EFGHJ-KMNPQ");
    expect(codeFromPath("/eye/abcd%20efghj%20kmnpq/")).toBe("abcd efghj kmnpq");
    for (const path of ["/eye", "/eye/", "/eye/a/b", "/eyes/ABCD", "/eye/%E0%A4"]) expect(codeFromPath(path), path).toBeNull();
  });
});

describe("what the tab keeps", () => {
  it("a device id made once, and remade if what is kept is not one", () => {
    const storage = memory();
    const made = deviceIdOf(storage, () => "11111111-2222-3333-4444-555555555555");
    expect(deviceIdOf(storage, () => "other-id-123")).toBe(made);
    storage.setItem(EYE_DEVICE_KEY, "x");
    expect(deviceIdOf(storage, () => "phone-device-9")).toBe("phone-device-9");
  });

  it("the pairing it claimed, for this code alone", () => {
    const storage = memory();
    saveSession(storage, SESSION);
    expect(loadSession(storage, SESSION.code)).toEqual(SESSION);
    expect(loadSession(storage, "WXYZ-00000-00000")).toBeNull();
    saveSession(storage, null);
    expect(loadSession(storage, SESSION.code)).toBeNull();
    storage.setItem("parikshaa.eye.session", "{not json");
    expect(loadSession(storage, SESSION.code)).toBeNull();
  });
});

describe("a refusal from the server", () => {
  it("says when the phone must stop, and when to try again", () => {
    expect(endOf(new ApiError(401, "invalid_eye_token"))).toBe("expired");
    expect(endOf(new ApiError(409, "attempt_closed"))).toBe("closed");
    expect(endOf(new ApiError(409, "eye_unlinked"))).toBe("unlinked");
    expect(endOf(new ApiError(409, "too_many_photos"))).toBe("full");
    expect(endOf(new ApiError(413, "photo_too_large"))).toBe("dropped");
    // Earlier phones scanned the room as often as a contest keeps: this one skips the room and goes on.
    expect(endOf(new ApiError(409, "room_photos_full"))).toBe("dropped");
    // The candidate has not said yes on the laptop: the server keeps nothing yet.
    expect(endOf(new ApiError(409, "eye_pending"))).toBe("pending");
    expect(endOf(new ApiError(429, "rate_limited"))).toBeNull();
    expect(endOf(new ApiError(503, "unavailable"))).toBeNull();
    expect(endOf(new TypeError("Failed to fetch"))).toBeNull();
  });
});

describe("sending photos", () => {
  it("holds the latest five while they cannot go, and sends them oldest first when they can", async () => {
    let up = false;
    const sent: number[] = [];
    const sender = new PhotoSender(async (p) => {
      if (!up) throw new TypeError("Failed to fetch");
      sent.push(p.clientAt);
    });
    for (let n = 1; n <= QUEUE_MAX + 2; n += 1) expect(await sender.send(photo(n))).toBe("held");
    expect(sender.waiting).toBe(QUEUE_MAX);
    up = true;
    expect(await sender.flush()).toBe("sent");
    expect(sent).toEqual([3, 4, 5, 6, 7]);
    expect(sender.waiting).toBe(0);
  });

  it("holds photos until the candidate's yes, and lets go of one it will take again", async () => {
    let yes = false;
    const sent: number[] = [];
    const sender = new PhotoSender(async (p) => {
      if (!yes) throw new ApiError(409, "eye_pending");
      sent.push(p.clientAt);
    });
    const room = photo(1);
    expect(await sender.send(room)).toBe("pending");
    sender.discard(room);
    expect(sender.waiting).toBe(0);
    expect(await sender.send(photo(2))).toBe("pending");
    expect(sender.waiting).toBe(1);
    yes = true;
    expect(await sender.send(photo(3))).toBe("sent");
    expect(sent).toEqual([2, 3]);
  });

  it("stops for good on a refusal that means it, and skips a photo the server will never take", async () => {
    const send = vi
      .fn<(p: PhonePhoto) => Promise<void>>()
      .mockRejectedValueOnce(new ApiError(413, "photo_too_large"))
      .mockResolvedValueOnce()
      .mockRejectedValueOnce(new ApiError(409, "eye_unlinked"));
    const sender = new PhotoSender(send);
    expect(await sender.send(photo(1))).toBe("sent");
    expect(await sender.send(photo(2))).toBe("sent");
    expect(await sender.send(photo(3))).toBe("unlinked");
    expect(sender.waiting).toBe(0);
  });
});

describe("the laptop's QR", () => {
  it("is drawn as runs of dark modules, inside a quiet zone of four", () => {
    expect(qrPath(["110", "001"])).toBe("M4 4h2v1h-2zM6 5h1v1h-1z");
    expect(qrPath(["000"])).toBe("");
  });
});

describe("when the last photo went", () => {
  it("reads in seconds, then minutes", () => {
    expect(ago(null, 10_000)).toBe("none yet");
    expect(ago(6_000, 10_000)).toBe("4 s ago");
    expect(ago(0, 130_000)).toBe("2 min ago");
  });
});
