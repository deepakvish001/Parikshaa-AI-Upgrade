import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { PROCTORING_PRESETS } from "@parikshaa/core/browser";
import { showStream } from "./SystemCheck.tsx";
import { at, brief, fakeApi, renderApp, SESSION_KEY, setWidth, SITE, SLUG } from "./testing.tsx";

/**
 * The system check's camera Test (CONTEST.md §2.1 step 3): the face model reads the preview the same Test put its
 * stream on, on the first Test as on the next (found by the e2e learner spec, 15 Dec 2026: the first Test read the
 * preview before it was on the page, and Test again left the stopped stream on it).
 */

const streams: MediaStream[] = [];
const probed: unknown[] = [];

vi.mock("../camera.ts", async (original) => ({
  ...(await original<typeof import("../camera.ts")>()),
  openCamera: vi.fn(async () => {
    const stream = { id: `stream-${streams.length + 1}` } as unknown as MediaStream;
    streams.push(stream);
    return { stream, stop: vi.fn() };
  }),
}));
vi.mock("./proctor-seam.ts", async (original) => ({
  ...(await original<typeof import("./proctor-seam.ts")>()),
  faceProbe: vi.fn(async (video: HTMLVideoElement) => {
    probed.push(video.srcObject);
    return { loaded: true, faces: 1 };
  }),
}));

const BRIEF = `GET /practice/${SITE}/proctored-contests/${SLUG}`;

beforeEach(() => {
  streams.length = 0;
  probed.length = 0;
  localStorage.clear();
  sessionStorage.clear();
  setWidth(1440);
  localStorage.setItem(SESSION_KEY, "pl_good");
  Object.defineProperty(navigator, "mediaDevices", { configurable: true, value: { getUserMedia: vi.fn() } });
  // jsdom plays nothing: the preview says it has its first frame.
  vi.spyOn(HTMLMediaElement.prototype, "readyState", "get").mockReturnValue(HTMLMediaElement.HAVE_CURRENT_DATA);
  vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue(undefined);
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("the system check's camera Test", () => {
  it("runs the face model on the first Test, and on Test again reads the new camera's picture", async () => {
    at(`contest/${SLUG}/check`);
    fakeApi({ [BRIEF]: () => ({ body: brief({ proctoring: PROCTORING_PRESETS.strict, preset: "strict" }) }) });
    renderApp();
    const checks = await screen.findByRole("list", { name: "Checks" });
    const cameraRow = within(checks).getByText("Camera").closest("li")!;
    await userEvent.click(within(cameraRow).getByRole("button", { name: "Test" }));
    expect(await screen.findByRole("img", { name: "Your face is seen: passed" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Face check loads: passed" })).toBeInTheDocument();
    expect(screen.getByLabelText("Your camera's picture")).toBeVisible();
    expect(probed).toEqual([streams[0]]);

    await userEvent.click(within(cameraRow).getByRole("button", { name: "Test again" }));
    await waitFor(() => expect(probed).toHaveLength(2));
    expect(probed[1]).toBe(streams[1]);
    expect((screen.getByLabelText("Your camera's picture") as HTMLVideoElement).srcObject).toBe(streams[1]);
  });
});

describe("showStream", () => {
  it("waits for the preview's first frame, and no longer than its bound", async () => {
    vi.spyOn(HTMLMediaElement.prototype, "readyState", "get").mockReturnValue(HTMLMediaElement.HAVE_NOTHING);
    const video = document.createElement("video");
    const stream = { id: "s" } as unknown as MediaStream;
    let shown = false;
    const waiting = showStream(video, stream, 10_000).then(() => (shown = true));
    await Promise.resolve();
    expect(video.srcObject).toBe(stream);
    expect(shown).toBe(false);
    video.dispatchEvent(new Event("loadeddata"));
    await waiting;
    expect(shown).toBe(true);
    // With no frame at all, the bound lets the face model read what there is.
    const started = Date.now();
    await showStream(document.createElement("video"), stream, 20);
    expect(Date.now() - started).toBeLessThan(1_000);
  });
});
