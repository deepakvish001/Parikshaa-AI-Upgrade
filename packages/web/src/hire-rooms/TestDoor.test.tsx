import { act, fireEvent, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CameraUnavailable, openCamera } from "../camera.ts";
import { shareScreen, ScreenShareUnavailable } from "../screen.ts";
import type { AppProps } from "../App.tsx";
import type { Briefing } from "../api.ts";
import { ExamPage } from "../exam-page.ts";
import type { RoomProps } from "../hire/rooms.ts";
import { RoomError, type RoomsClient } from "./client.ts";
import TestDoor, { stepsOf } from "./TestDoor.tsx";
import { at, axeProblems, BRIEFING, HOME, ID, JUDGED, offline, openRoom, refused, T0 } from "./testing.tsx";

/** The door to a job's test (docs/HIRE-V2.md §10 P12, B23). */

vi.mock("./client.ts", async (real) => (await import("./mocks.ts")).plainClient(real));
vi.mock("../hire/queries.ts", async (real) => (await import("./mocks.ts")).plainMe(real));

const seams = vi.hoisted(() => ({ screenEnded: [] as (() => void)[], cameraStop: vi.fn(), shareStop: vi.fn(), shared: false }));
vi.mock("../camera.ts", async (real) => ({ ...(await real<object>()), openCamera: vi.fn(async () => ({ stream: {} as MediaStream, capture: () => "", onEnded: () => undefined, stop: seams.cameraStop })) }));
vi.mock("../voice.ts", async (real) => ({ ...(await real<object>()), checkMicrophone: vi.fn(async () => undefined) }));
vi.mock("../screen.ts", async (real) => {
  const share = { stream: {} as MediaStream, onEnded: (l: () => void) => seams.screenEnded.push(l), stop: seams.shareStop };
  return { ...(await real<object>()), shareScreen: vi.fn(async () => ((seams.shared = true), share)), currentShare: () => (seams.shared ? share : null) };
});
const Exam = ({ opened, onExpired, onward, sent }: AppProps) => (
  <div>
    The exam page
    <p>token {opened}</p>
    <button type="button" onClick={onExpired}>
      Token over
    </button>
    {onward}
    {sent?.({ at: T0, answered: 3, total: 4, receipt: "ab12" })}
  </div>
);
const Door = (props: RoomProps) => (
  <ExamPage value={Exam}>
    <TestDoor {...props} />
  </ExamPage>
);

const open = (over: Partial<Record<keyof RoomsClient, unknown>> = {}) => openRoom(Door, { briefing: vi.fn(async () => BRIEFING), openTest: vi.fn(async () => ({ token: "eyJ1", attemptId: "a", resumed: false })), ...over }, at("assessment"));
const press = (name: RegExp | string) => fireEvent.click(screen.getByRole("button", { name }));
const plain: Briefing = { ...BRIEFING, notice: null, proctored: false, proctoring: null };
const no = (code: string, detail: object = {}) => new RoomError("refused", code, code, [], detail as Record<string, unknown>);
const media = (matches: boolean) => vi.stubGlobal("matchMedia", (query: string) => ({ matches: matches && query.includes("coarse"), media: query, addEventListener: () => undefined, removeEventListener: () => undefined }));

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date", "setInterval", "clearInterval"] });
  vi.setSystemTime(T0);
  vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(async () => undefined);
  seams.shared = false;
  seams.screenEnded.length = 0;
  vi.clearAllMocks();
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  localStorage.clear();
  sessionStorage.clear();
});

describe("the steps", () => {
  it("come from what the test asks for", () => {
    expect(stepsOf(BRIEFING)).toEqual(["notice", "camera", "screen", "rules"]);
    expect(stepsOf(plain)).toEqual(["rules"]);
    expect(stepsOf({ ...plain, proctoring: { identity: false, snapshotEverySeconds: null, browserEvents: true } })).toEqual(["rules"]);
    expect(stepsOf({ ...plain, proctoring: { identity: true, snapshotEverySeconds: null, browserEvents: true } })).toEqual(["camera", "rules"]);
  });

  it("are done one at a time, start nothing until the last, then open the exam page with the token", async () => {
    const { client, refresh } = open();
    await screen.findByRole("heading", { name: "What is kept about you" });
    expect(await axeProblems()).toEqual([]);
    expect(screen.getByRole("button", { name: /^Whole screen/ })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Next" })).toBeDisabled();
    press("हिन्दी में पढ़ें");
    expect(screen.getByText("आपके उत्तर")).toBeVisible();
    fireEvent.click(screen.getByRole("checkbox"));
    press("Next");

    press("Allow the camera and mic");
    expect(await screen.findByRole("heading", { name: "We can see you" })).toBeVisible();
    expect(await axeProblems()).toEqual([]);
    press("Next");

    press("Share the screen");
    expect(await screen.findByRole("heading", { name: "Your whole screen is shared" })).toBeVisible();
    press("Next");

    expect(screen.getByText(/75 minutes, 4 questions/)).toBeVisible();
    expect(screen.getByText("AI off")).toBeVisible();
    expect(await axeProblems()).toEqual([]);
    expect(document.body.textContent).not.toMatch(JUDGED);
    expect(client.openTest).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Start the test" })).toBeDisabled();
    fireEvent.click(screen.getByRole("checkbox", { name: /I know that this is recorded: a photo of you and your ID; photos from your camera; when you leave the page/ }));
    press("Start the test");
    expect(await screen.findByText("The exam page")).toBeVisible();
    expect(client.openTest).toHaveBeenCalledWith(ID, { consent: { noticeVersion: 2 }, camera: true });
    // The exam opens the camera for itself; the screen stays shared.
    expect(seams.cameraStop).toHaveBeenCalled();
    expect(seams.shareStop).not.toHaveBeenCalled();
    expect(refresh).toHaveBeenCalled();
    // And its own page once it is handed in: a receipt, and nothing of how it went.
    const sent = (await screen.findByRole("heading", { name: "Your answers are with the team" })).closest("section")!;
    expect(sent).toHaveTextContent(/A person at Tarang Systems decides what comes next/);
    expect(sent).toHaveTextContent(/Answered3 of 4Receiptab12/);
    expect(sent).not.toHaveTextContent(JUDGED);
    expect(within(sent).getByRole("link", { name: "Track your application" })).toHaveAttribute("href", HOME);
  });

  it("asks for the screen again when sharing stops before the start", async () => {
    open({ briefing: vi.fn(async () => ({ ...BRIEFING, notice: null, proctoring: { identity: false, snapshotEverySeconds: null, browserEvents: true, screenShare: true } })) });
    fireEvent.click(await screen.findByRole("button", { name: "Share the screen" }));
    await screen.findByRole("heading", { name: "Your whole screen is shared" });
    press("Next");
    fireEvent.click(screen.getByRole("checkbox"));
    expect(screen.getByRole("button", { name: "Start the test" })).toBeEnabled();
    act(() => seams.screenEnded.forEach((l) => l()));
    expect(screen.getByRole("button", { name: "Start the test" })).toBeDisabled();
    press("Back");
    expect(screen.getByRole("button", { name: "Share the screen" })).toBeVisible();
  });

  it("says how to go on when the camera or the screen is refused, and lets go of both on leaving", async () => {
    vi.mocked(openCamera).mockRejectedValueOnce(new CameraUnavailable("denied"));
    vi.mocked(shareScreen).mockRejectedValueOnce(new ScreenShareUnavailable("window"));
    const { unmount } = open({ briefing: vi.fn(async () => ({ ...BRIEFING, notice: null })) });
    fireEvent.click(await screen.findByRole("button", { name: "Allow the camera and mic" }));
    expect(await screen.findByRole("alert")).toHaveTextContent(/The camera is blocked/);
    press("Try again");
    await screen.findByRole("heading", { name: "We can see you" });
    press("Next");
    press("Share the screen");
    expect(await screen.findByRole("alert")).toHaveTextContent(/Choose the whole screen/);
    press("Try again");
    await screen.findByRole("heading", { name: "Your whole screen is shared" });
    unmount();
    expect(seams.cameraStop).toHaveBeenCalled();
    expect(seams.shareStop).toHaveBeenCalled();
  });
});

describe("when it is not to be opened now", () => {
  it("waits with them until it opens", async () => {
    const opensAt = new Date(T0 + 3_600_000).toISOString();
    open({ briefing: vi.fn(async () => ({ ...plain, opensAt })) });
    expect(await screen.findByRole("heading", { name: "Opens on Tue, 29 Dec, 12 pm India time" })).toBeVisible();
    vi.setSystemTime(T0 + 3_600_000);
    act(() => void vi.advanceTimersByTime(1_000));
    expect(await screen.findByRole("button", { name: "Start the test" })).toBeVisible();
  });

  it.each([
    ["window_closed", { closesAt: new Date(T0).toISOString() }, "The time for this test is over"],
    ["not_open_yet", { opensAt: new Date(T0 + 7_200_000).toISOString() }, "Opens on Tue, 29 Dec, 1 pm India time"],
    ["waiting_for_start", {}, "Waiting for the start"],
    ["outside_network", {}, "This test opens only from the place it is held"],
    ["out_of_credits", {}, "The test cannot open right now"],
  ])("says so on %s", async (code, detail, heading) => {
    open({ briefing: vi.fn(async () => plain), openTest: vi.fn(async () => Promise.reject(no(code, detail))) });
    fireEvent.click(await screen.findByRole("checkbox"));
    press("Start the test");
    expect(await screen.findByRole("heading", { name: heading })).toBeVisible();
    expect(await axeProblems()).toEqual([]);
  });

  it("asks for the notice again when it has changed", async () => {
    const briefing = vi.fn().mockResolvedValueOnce(plain).mockResolvedValue({ ...plain, notice: BRIEFING.notice });
    open({ briefing, openTest: vi.fn(async () => Promise.reject(no("consent_required"))) });
    fireEvent.click(await screen.findByRole("checkbox"));
    press("Start the test");
    expect(await screen.findByRole("heading", { name: "What is kept about you" })).toBeVisible();
  });

  it("tries again after a lost connection, with what was agreed", async () => {
    const openTest = vi.fn().mockRejectedValueOnce(offline()).mockResolvedValue({ token: "eyJ1", resumed: false });
    open({ briefing: vi.fn(async () => ({ ...plain, notice: BRIEFING.notice })), openTest });
    fireEvent.click(await screen.findByRole("checkbox"));
    press("Next");
    fireEvent.click(screen.getByRole("checkbox"));
    press("Start the test");
    fireEvent.click(await screen.findByRole("button", { name: "Try again" }));
    expect(await screen.findByText("The exam page")).toBeVisible();
    expect(openTest).toHaveBeenLastCalledWith(ID, { consent: { noticeVersion: 2 } });
  });

  it("says when there is no test", async () => {
    open({ briefing: vi.fn(async () => Promise.reject(refused("no_test", "There is no test waiting for you here"))) });
    expect(await screen.findByText("There is no test waiting for you here.")).toBeVisible();
  });
});

describe("going on with it", () => {
  it("goes straight back in, and opens it again when the token runs out", async () => {
    const openTest = vi.fn().mockResolvedValueOnce({ token: "eyJ1", resumed: true }).mockResolvedValue({ token: "eyJ2", resumed: true });
    open({ briefing: vi.fn(async () => ({ ...BRIEFING, started: true })), openTest });
    fireEvent.click(await screen.findByRole("button", { name: "Go on with the test" }));
    fireEvent.click(await screen.findByRole("button", { name: "Token over" }));
    await waitFor(() => expect(openTest).toHaveBeenCalledTimes(2));
    expect(await screen.findByText("The exam page")).toBeVisible();
  });
});

/** A round that says how strictly the test is watched (lane L5). */
const strict: Briefing = {
  ...BRIEFING,
  level: "maximum",
  setupMinutes: 5,
  proctoring: { identity: true, snapshotEverySeconds: 60, browserEvents: true, screenShare: true, audio: true, fullscreen: { enforce: true, autoSubmitAfter: 5 }, singleDevice: true, thirdEye: { everySeconds: 30 } },
  notice: { ...BRIEFING.notice!, hash: "a".repeat(64), test: { lines: ["Pictures of your screen are taken"], automatic: ["The test is handed in at the fifth exit"], hi: { lines: ["आपकी स्क्रीन की तस्वीरें ली जाती हैं"], automatic: ["पाँचवीं बार पर टेस्ट जमा हो जाता है"] } } },
};

describe("a test whose round says how it is watched", () => {
  beforeEach(() => {
    Object.assign(navigator, { mediaDevices: { getDisplayMedia: vi.fn(), getUserMedia: vi.fn() } });
    document.documentElement.requestFullscreen = vi.fn(async () => undefined);
  });

  it("says every line of it, checks the computer, and opens it by the notice's hash for this tab, with the token itself", async () => {
    vi.mocked(openCamera).mockResolvedValue({ stream: { getVideoTracks: () => [] } as unknown as MediaStream, capture: () => "", onEnded: () => undefined, stop: seams.cameraStop });
    const { client } = open({ briefing: vi.fn(async () => strict) });
    expect(await screen.findByText("Pictures of your screen are taken")).toBeVisible();
    expect(screen.getByText("The test is handed in at the fifth exit")).toBeVisible();
    expect(await axeProblems()).toEqual([]);
    press("हिन्दी में पढ़ें");
    expect(await screen.findByText("पाँचवीं बार पर टेस्ट जमा हो जाता है")).toBeVisible();
    press("Read in English");
    fireEvent.click(screen.getByRole("checkbox"));
    press("Next");
    fireEvent.click(await screen.findByRole("button", { name: "Allow the camera" }));
    fireEvent.click(await screen.findByRole("button", { name: "Share my whole screen" }));
    fireEvent.click(await screen.findByRole("button", { name: /microphone/i }));
    await waitFor(() => expect(document.querySelector<HTMLButtonElement>(".step-actions button")).toBeEnabled());
    fireEvent.click(document.querySelector<HTMLButtonElement>(".step-actions button")!);
    expect(await screen.findByText(/5 more minutes for linking your phone/)).toBeVisible();
    fireEvent.click(screen.getByRole("checkbox", { name: "I have read the rules, and I know how this test is watched." }));
    press("Start the test");
    expect(await screen.findByText("token eyJ1")).toBeVisible();
    expect(client.openTest).toHaveBeenCalledWith(ID, { consent: { noticeVersion: 2, noticeHash: "a".repeat(64) }, camera: true, deviceId: expect.stringMatching(/^[A-Za-z0-9_-]{8,64}$/) });
  });

  it("asks before it brings the test here from another device, and asks for that once", async () => {
    const openTest = vi.fn().mockRejectedValueOnce(no("device_in_use", { lastSeenAt: new Date(T0).toISOString() })).mockRejectedValueOnce(offline()).mockResolvedValue({ token: "eyJ1", attemptId: "a", resumed: true });
    open({ briefing: vi.fn(async () => ({ ...strict, started: true })), openTest });
    fireEvent.click(await screen.findByRole("button", { name: "Go on with the test" }));
    expect(await screen.findByRole("heading", { name: "This test is open on another device" })).toBeVisible();
    expect(await axeProblems()).toEqual([]);
    press("Bring the test here");
    fireEvent.click(await screen.findByRole("button", { name: "Try again" }));
    expect(await screen.findByText("The exam page")).toBeVisible();
    expect(openTest.mock.calls.map((c) => (c[1] as { takeover?: boolean }).takeover)).toEqual([undefined, true, undefined]);
  });
});

describe("a test that opens only in Safe Exam Browser", () => {
  beforeEach(() => void vi.spyOn(navigator, "userAgent", "get").mockReturnValue("Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/140"));
  const safeBrowser = () => vi.fn(async () => Promise.reject(offline()));

  it("shows the guide in place of the checks, and asks for the way in only when told to", async () => {
    const { client } = open({ briefing: vi.fn(async () => ({ ...plain, safeBrowser: true })), safeBrowser: safeBrowser() });
    expect(await screen.findByRole("heading", { name: "This test opens in Safe Exam Browser" })).toBeVisible();
    expect(screen.getByText("Your time has not started.")).toBeVisible();
    expect(client.safeBrowser).not.toHaveBeenCalled();
    expect(await axeProblems()).toEqual([]);
    press("Open the test");
    expect(await screen.findByRole("alert")).toHaveTextContent("That did not work");
    expect(client.safeBrowser).toHaveBeenCalledWith(ID);
  });

  it("shows it too when opening the test says so", async () => {
    open({ briefing: vi.fn(async () => ({ ...plain, started: true })), openTest: vi.fn(async () => Promise.reject(no("safe_browser_required"))), safeBrowser: safeBrowser() });
    fireEvent.click(await screen.findByRole("button", { name: "Go on with the test" }));
    expect(await screen.findByText("Your time is running.")).toBeVisible();
  });
});

describe("coming out of it", () => {
  it("has the application read again: it may have been handed in", async () => {
    const { refresh, unmount } = open({ briefing: vi.fn(async () => ({ ...BRIEFING, started: true })), openTest: vi.fn(async () => ({ token: "eyJ1", attemptId: "a", resumed: true })) });
    fireEvent.click(await screen.findByRole("button", { name: "Go on with the test" }));
    await screen.findByText("The exam page");
    expect(refresh).not.toHaveBeenCalled();
    unmount();
    expect(refresh).toHaveBeenCalledTimes(1);
  });
});

describe("on a phone", () => {
  it("sends them to a computer, with no way round it when the screen must be shared", async () => {
    media(true);
    open();
    expect(await screen.findByRole("heading", { name: "Open this on a computer" })).toBeVisible();
    expect(screen.getByText("dev@example.com")).toBeVisible();
    expect(screen.queryByRole("button", { name: "Take it on this phone" })).toBeNull();
    expect(await axeProblems()).toEqual([]);
  });

  it("mails them the link, says where it went, and why not when it does not go", async () => {
    media(true);
    const mailLink = vi.fn().mockRejectedValueOnce(new RoomError("server", "too_many", "You have had this mailed a few times today: look in your inbox, or copy the address")).mockResolvedValue({ sentTo: "dev@example.com" });
    const { client } = open({ mailLink });
    fireEvent.click(await screen.findByRole("button", { name: "Email me the link" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("look in your inbox, or copy the address.");
    fireEvent.click(await screen.findByRole("button", { name: "Email me the link" }));
    expect(await screen.findByText("Sent to dev@example.com. Open that email on the computer.")).toBeVisible();
    expect(screen.queryByRole("alert")).toBeNull();
    expect(client.mailLink).toHaveBeenCalledWith(ID);
    expect(screen.getByRole("button", { name: "Email it again" })).toBeVisible();
    expect(screen.getByRole("button", { name: "Copy the address" })).toBeVisible();
    expect(await axeProblems()).toEqual([]);
  });

  it("lets them take one that a phone can", async () => {
    media(true);
    open({ briefing: vi.fn(async () => plain) });
    fireEvent.click(await screen.findByRole("button", { name: "Take it on this phone" }));
    expect(await screen.findByRole("button", { name: "Start the test" })).toBeVisible();
  });
});
