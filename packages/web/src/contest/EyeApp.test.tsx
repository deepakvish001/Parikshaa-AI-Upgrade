import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "../api.ts";
import type { EyeClaim, PhoneEvent } from "./client.ts";
import EyeApp, { type EyeDeps } from "./EyeApp.tsx";
import { saveSession } from "./eye.ts";

/**
 * The phone's page of the third eye (docs/learn/CONTEST.md §3.2 E1, §6.6, §9.5 #13; lane C7): a code typed or in the
 * address, the camera asked for before the code is spent, the room scanned, the phone placed, the desk watched; and
 * plainly what went wrong when something did. The camera, the network and storage are stood in for.
 */

const CODE = "ABCD-EFGHJ-KMNPQ";
const CLAIM: EyeClaim = { eyeToken: "eye-token", everySeconds: 30, endsAt: "2027-01-10T06:30:00.000Z", title: "December Cup" };

const memory = () => {
  const kept = new Map<string, string>();
  return { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v), removeItem: (k: string) => void kept.delete(k) };
};

function fakeCamera() {
  const track = Object.assign(new EventTarget(), { stop: vi.fn() });
  const stream = { getTracks: () => [track], getVideoTracks: () => [track] } as unknown as MediaStream;
  return { track, stream, camera: vi.fn(async () => stream) };
}

function setUp(over: Partial<EyeDeps> = {}, claim: Partial<EyeClaim> = {}) {
  const photos: { kind: string; clientAt?: number | undefined }[] = [];
  const events: PhoneEvent[] = [];
  const client = {
    claimEye: vi.fn(async () => ({ ...CLAIM, ...claim })),
    eyePhoto: vi.fn(async (p: { kind: "phone" | "room"; clientAt?: number }) => void photos.push(p)),
    eyeEvents: vi.fn(async (kinds: readonly PhoneEvent[]) => void events.push(...kinds)),
  };
  const { camera, track } = fakeCamera();
  const storage = memory();
  const deps: Partial<EyeDeps> = { client, camera, capture: () => "data:image/jpeg;base64,/9j/4AAQ", storage, path: `/eye/${CODE}`, now: () => Date.now(), ...over };
  render(<EyeApp deps={deps} />);
  return { client, photos, events, track, storage, camera: deps.camera! };
}

async function violations(): Promise<string[]> {
  const result = await axe.run(document.body, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] },
    rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } },
    resultTypes: ["violations"],
  });
  return result.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

const click = (name: RegExp) => fireEvent.click(screen.getByRole("button", { name }));

beforeEach(() => {
  vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(async () => undefined);
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("the phone's page", () => {
  it("pairs with the camera allowed, scans the room, is placed, then watches the desk", async () => {
    const { client, photos } = setUp({}, { everySeconds: 1 });
    expect(screen.getByRole("heading", { name: "Use this phone as a second camera" })).toBeInTheDocument();
    expect(screen.getByText(CODE)).toBeInTheDocument();
    expect(await violations()).toEqual([]);
    click(/Allow camera and pair/);
    await screen.findByRole("heading", { name: "Show the room" });
    expect(client.claimEye).toHaveBeenCalledWith(CODE, expect.stringMatching(/^[A-Za-z0-9_-]{8,64}$/));
    expect(screen.getByLabelText("What the phone's camera sees")).toBeInTheDocument();
    expect(await violations()).toEqual([]);
    for (let n = 1; n <= 4; n += 1) {
      fireEvent.click(await screen.findByRole("button", { name: `Take photo ${n} of 4` }));
    }
    await screen.findByRole("heading", { name: "Place the phone" });
    expect(photos.map((p) => p.kind)).toEqual(["room", "room", "room", "room"]);
    expect(await violations()).toEqual([]);
    click(/It is in place/);
    await screen.findByRole("heading", { name: "Watching your desk" });
    expect(screen.getByText("December Cup")).toBeInTheDocument();
    // A browser that does not tell the battery (jsdom, Safari) says so.
    expect(await screen.findByText("Not shown by this browser")).toBeInTheDocument();
    expect(await violations()).toEqual([]);
    // One at once, then one each interval.
    await waitFor(() => expect(photos.filter((p) => p.kind === "phone").length).toBeGreaterThanOrEqual(2), { timeout: 3000 });
  });

  it("does not spend the code when the camera is refused", async () => {
    const { client } = setUp({ camera: vi.fn(async () => Promise.reject(Object.assign(new Error("denied"), { name: "NotAllowedError" }))) });
    click(/Allow camera and pair/);
    expect(await screen.findByRole("alert")).toHaveTextContent("The camera is blocked for this page");
    expect(client.claimEye).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: /Allow camera and pair/ })).toBeEnabled();
  });

  it("says plainly when a code is used, expired or mistyped, and takes another", async () => {
    const { client } = setUp();
    client.claimEye.mockRejectedValueOnce(new ApiError(404, "invalid_code"));
    click(/Allow camera and pair/);
    await screen.findByRole("heading", { name: "This code cannot pair a phone" });
    expect(await violations()).toEqual([]);
    fireEvent.change(screen.getByLabelText("Code"), { target: { value: "WXYZ-00000-11111" } });
    click(/Pair with this code/);
    await screen.findByRole("heading", { name: "Use this phone as a second camera" });
    expect(screen.getByText("WXYZ-00000-11111")).toBeInTheDocument();
  });

  it("asks for the code when the address has none", async () => {
    setUp({ path: "/eye" });
    expect(screen.getByRole("heading", { name: "Pair this phone" })).toBeInTheDocument();
    expect(await violations()).toEqual([]);
    fireEvent.change(screen.getByLabelText("Code"), { target: { value: CODE } });
    click(/Continue/);
    await screen.findByRole("heading", { name: "Use this phone as a second camera" });
    expect(window.location.pathname).toBe(`/eye/${CODE}`);
  });

  it("stops when the phone is unlinked from the laptop", async () => {
    const { client } = setUp();
    client.eyePhoto.mockRejectedValueOnce(new ApiError(409, "eye_unlinked"));
    click(/Allow camera and pair/);
    fireEvent.click(await screen.findByRole("button", { name: "Take photo 1 of 4" }));
    await screen.findByRole("heading", { name: "This phone was unlinked" });
    expect(screen.queryByLabelText("What the phone's camera sees")).toBeNull();
  });

  it("asks for the laptop's yes before the room, and takes the photo again after it", async () => {
    const { client, photos } = setUp();
    client.eyePhoto.mockRejectedValueOnce(new ApiError(409, "eye_pending"));
    click(/Allow camera and pair/);
    fireEvent.click(await screen.findByRole("button", { name: "Take photo 1 of 4" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("On the laptop, say yes: this phone is yours. Then take this photo again.");
    // Still the first photo, and nothing waiting to go: the server keeps none before the yes.
    expect(screen.getByRole("button", { name: "Take photo 1 of 4" })).toBeEnabled();
    expect(screen.queryByRole("status")).toBeNull();
    expect(await violations()).toEqual([]);
    fireEvent.click(screen.getByRole("button", { name: "Take photo 1 of 4" }));
    expect(await screen.findByRole("button", { name: "Take photo 2 of 4" })).toBeInTheDocument();
    expect(screen.queryByRole("alert")).toBeNull();
    expect(photos.map((p) => p.kind)).toEqual(["room"]);
  });

  it("sends no desk photo while the camera is muted: its picture is a stale frame", async () => {
    const storage = memory();
    saveSession(storage, { code: CODE, ...CLAIM, everySeconds: 1, roomDone: 4, placed: true });
    const { track, photos, events } = setUp({ storage });
    click(/Turn the camera on/);
    await screen.findByRole("heading", { name: "Watching your desk" });
    await waitFor(() => expect(photos.length).toBeGreaterThanOrEqual(1));
    track.dispatchEvent(new Event("mute"));
    await waitFor(() => expect(events).toContain("phone_camera_off"));
    const before = photos.length;
    await new Promise((r) => setTimeout(r, 2_200));
    expect(photos.length).toBe(before);
    track.dispatchEvent(new Event("unmute"));
    await waitFor(() => expect(photos.length).toBeGreaterThan(before), { timeout: 3000 });
  });

  it("skips the room when earlier phones have photographed it as often as a contest keeps", async () => {
    const { client } = setUp();
    client.eyePhoto.mockRejectedValue(new ApiError(409, "room_photos_full"));
    click(/Allow camera and pair/);
    for (let n = 1; n <= 4; n += 1) fireEvent.click(await screen.findByRole("button", { name: `Take photo ${n} of 4` }));
    await screen.findByRole("heading", { name: "Place the phone" });
    expect(screen.queryByRole("status")).toBeNull();
  });

  it("keeps photos while offline, says so, and goes on", async () => {
    const { client } = setUp();
    client.eyePhoto.mockRejectedValueOnce(new TypeError("Failed to fetch"));
    click(/Allow camera and pair/);
    fireEvent.click(await screen.findByRole("button", { name: "Take photo 1 of 4" }));
    expect(await screen.findByRole("status")).toHaveTextContent("(1 waiting)");
    expect(await screen.findByRole("button", { name: "Take photo 2 of 4" })).toBeInTheDocument();
  });

  it("carries on after a reload with the pairing it has, and says when it goes to the background", async () => {
    const storage = memory();
    saveSession(storage, { code: CODE, ...CLAIM, roomDone: 4, placed: true });
    const { client, events } = setUp({ storage });
    expect(screen.getByRole("heading", { name: "Turn the camera back on" })).toBeInTheDocument();
    click(/Turn the camera on/);
    await screen.findByRole("heading", { name: "Watching your desk" });
    expect(client.claimEye).not.toHaveBeenCalled();
    const video = screen.getByLabelText<HTMLVideoElement>("What the phone's camera sees");
    await waitFor(() => expect(video.srcObject).toBeTruthy());
    const visibility = vi.spyOn(document, "visibilityState", "get").mockReturnValue("hidden");
    fireEvent(document, new Event("visibilitychange"));
    await waitFor(() => expect(events).toContain("phone_backgrounded"));
    visibility.mockRestore();
  });

  it("shows the battery while it watches, and asks for the charger when it runs low", async () => {
    const storage = memory();
    saveSession(storage, { code: CODE, ...CLAIM, roomDone: 4, placed: true });
    setUp({ storage, battery: vi.fn(async () => ({ level: 0.12, charging: false })) });
    click(/Turn the camera on/);
    expect(await screen.findByText("12%")).toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent("The battery is low");
    expect(await violations()).toEqual([]);
  });

  it("tells the server when the camera stops, and asks for it again", async () => {
    const { track, events } = setUp();
    click(/Allow camera and pair/);
    await screen.findByRole("heading", { name: "Show the room" });
    // The page listens to the camera once its picture is on the page.
    const video = screen.getByLabelText<HTMLVideoElement>("What the phone's camera sees");
    await waitFor(() => expect(video.srcObject).toBeTruthy());
    track.dispatchEvent(new Event("ended"));
    await screen.findByRole("heading", { name: "Turn the camera back on" });
    expect(events).toEqual(["phone_camera_off"]);
  });
});
