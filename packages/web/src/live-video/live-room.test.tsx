import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AWAY_MS, Ladder, POOR_MS, type Call, type CallView, type JoinCall } from "@parikshaa/brand/live-call";
import { LiveRoom, type RoomApi, type RoomView } from "@parikshaa/brand/live-room";
import { CallRefused } from "./applicant.ts";
import InterviewPhone, { type PhoneDeps } from "./InterviewPhone.tsx";

/** The call of a live interview (row 106), with the provider stood in for. */

const NOTICE = { hash: "h1", keepDays: 10, en: ["Acme would like to record this interview.", "What is kept: the video."], hi: ["Acme इसे रिकॉर्ड करना चाहती है।", "क्या रखा जाएगा: वीडियो।"] };
const view = (over: Partial<RoomView> = {}): RoomView => ({
  provider: "livekit",
  opensAt: "2026-12-01T05:45:00Z",
  closesAt: "2026-12-01T09:00:00Z",
  open: true,
  people: [
    { identity: "applicant", name: "Asha Rao", role: "applicant" },
    { identity: "applicant-phone", name: "Asha Rao's phone", role: "phone" },
    { identity: "panel-1", name: "Ravi", role: "panel" },
  ],
  phone: { linked: false, label: null },
  outside: { url: "https://meet.example/abc", since: null },
  recording: { on: false, notice: null, answer: null },
  ...over,
});

/** A call a test moves. */
function stand(start: Partial<CallView> = {}) {
  let now: CallView = {
    state: "on",
    end: null,
    poor: false,
    mic: true,
    camera: true,
    sharing: false,
    soundOnly: false,
    muffled: false,
    people: [
      { identity: "applicant", me: true, speaking: false, micOn: true, camera: () => () => undefined, screen: null },
      { identity: "panel-1", me: false, speaking: true, micOn: true, camera: () => () => undefined, screen: null },
    ],
    ...start,
  };
  const heard = new Set<() => void>();
  const set = (next: Partial<CallView>) => {
    now = { ...now, ...next };
    for (const h of [...heard]) h();
  };
  const call = {
    view: () => now,
    subscribe: (h: () => void) => (heard.add(h), () => void heard.delete(h)),
    setMic: vi.fn(async (mic: boolean) => set({ mic })),
    setCamera: vi.fn(async (camera: boolean) => set({ camera })),
    setSharing: vi.fn(async (sharing: boolean) => set({ sharing })),
    setSoundOnly: vi.fn(async (soundOnly: boolean) => set({ soundOnly })),
    hear: vi.fn(async () => set({ muffled: false })),
    leave: vi.fn(async () => set({ state: "ended", end: now.end ?? "left" })),
  } satisfies Call;
  const join = vi.fn<JoinCall>(async () => call);
  return { call, join, set: (next: Partial<CallView>) => act(() => set(next)) };
}
function api(start: RoomView, over: Partial<RoomApi> = {}) {
  const now = { room: start };
  return {
    now,
    view: vi.fn(async () => now.room),
    pass: vi.fn(async () => ({ provider: "livekit" as const, url: "wss://x", pass: "p", identity: "applicant" })),
    outside: vi.fn(async (on: boolean) => (now.room = { ...now.room, outside: { ...now.room.outside, since: on ? "2026-12-01T06:00:00Z" : null } })),
    answer: vi.fn(async (agree: boolean) => (now.room = { ...now.room, recording: { ...now.room.recording, answer: agree ? ("agreed" as const) : ("declined" as const) } })),
    record: vi.fn(async (on: boolean) => (now.room = { ...now.room, recording: { ...now.room.recording, on } })),
    linkPhone: vi.fn(async () => ({ url: "https://x/interview-phone#abc", expiresAt: "2026-12-01T06:05:00Z", qr: { size: 2, modules: ["10", "01"] } })),
    dropPhone: vi.fn(async () => now.room),
    ...over,
  };
}
/** What axe finds; colours are the browser's to measure. */
const faults = async (container: HTMLElement) => (await axe.run(container as never, { rules: { "color-contrast": { enabled: false } } })).violations;
const press = (name: string | RegExp) => userEvent.click(screen.getByRole("button", { name }));

afterEach(() => vi.useRealTimers());

describe("how far down a call goes on a poor network", () => {
  const on = { state: "on", end: null, poor: false } as const;
  it("loses its picture after a while of it, and goes to the link when it is away for long, or lost", () => {
    const l = new Ladder();
    expect(l.read({ ...on, poor: true }, 0)).toBe("video");
    expect(l.read(on, POOR_MS)).toBe("video");
    expect(l.read({ ...on, poor: true }, 10_000)).toBe("video");
    expect(l.read({ ...on, poor: true }, 10_000 + POOR_MS)).toBe("sound");
    // Better again: it stays on sound until someone asks, so it does not flicker.
    expect(l.read(on, 60_000)).toBe("sound");
    expect(l.read({ ...on, state: "again" }, 70_000)).toBe("sound");
    expect(l.read({ ...on, state: "again" }, 70_000 + AWAY_MS)).toBe("link");
    l.up();
    expect(l.rung).toBe("video");
    expect(l.read({ state: "ended", end: "lost", poor: false }, 200_000)).toBe("link");
    l.up();
    expect(l.read({ state: "ended", end: "left", poor: false }, 200_000)).toBe("video");
  });
});

describe("the room of a live interview", () => {
  it("is the interview's link alone where the server has no room, and says when it opens", async () => {
    const { unmount } = render(<LiveRoom side="applicant" api={api(view({ provider: null }))} />);
    expect(await screen.findByRole("link", { name: "Join the video call" })).toHaveAttribute("href", "https://meet.example/abc");
    unmount();
    render(<LiveRoom side="applicant" api={api(view({ open: false }))} now={() => Date.parse("2026-12-01T05:00:00Z")} />);
    expect(await screen.findByText(/opens here at .*11:15/)).toBeInTheDocument();
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("asks about recording before anything, in both languages; no joins as well as yes", async () => {
    const room = api(view({ recording: { on: false, notice: NOTICE, answer: null } }));
    const { join } = stand();
    const { container } = render(<LiveRoom side="applicant" api={room} join={join} />);
    expect(await screen.findByRole("heading", { name: NOTICE.en[0]! })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Join the call" })).toBeNull();
    expect(await faults(container)).toEqual([]);
    await press("हिंदी में पढ़ें");
    expect(screen.getByRole("heading", { name: NOTICE.hi[0]! })).toBeInTheDocument();
    await press("नहीं, रिकॉर्ड न करें");
    expect(room.answer).toHaveBeenCalledWith(false, "h1");
    expect(await screen.findByText(/You said no to recording/)).toBeInTheDocument();
    await press("Join the call");
    expect(join).toHaveBeenCalledWith(expect.objectContaining({ pass: "p" }), { mic: true, camera: true });
    // And they may change their mind in the call.
    await press(/change it/);
    await press("Yes, it may be recorded");
    expect(room.answer).toHaveBeenLastCalledWith(true, "h1");
  });

  it("shows who is there by name, whether it is recorded, and the call's buttons", async () => {
    const room = api(view({ recording: { on: true, notice: NOTICE, answer: "agreed" } }));
    const { call, join, set } = stand();
    const { container } = render(<LiveRoom side="applicant" api={room} join={join} />);
    await userEvent.click(await screen.findByRole("button", { name: "Join the call" }));
    expect(await screen.findByText("Ravi")).toBeInTheDocument();
    expect(screen.getByText("You")).toBeInTheDocument();
    expect(screen.getByText("Recording")).toBeInTheDocument();
    await press("Mute");
    expect(call.setMic).toHaveBeenCalledWith(false);
    expect(await screen.findByRole("button", { name: "Unmute" })).toHaveAttribute("aria-pressed", "true");
    set({ muffled: true });
    await press("Turn the sound on");
    expect(call.hear).toHaveBeenCalled();
    await press("Add my phone");
    expect(await screen.findByRole("img", { name: /QR code/ })).toBeInTheDocument();
    expect(await faults(container)).toEqual([]);
    await press("Leave");
    expect(await screen.findByText("You left the call.")).toBeInTheDocument();
  });

  it("lets the panel record only once the candidate has said yes", async () => {
    const room = api(view({ recording: { on: false, notice: NOTICE, answer: "declined" } }));
    const { join } = stand();
    const { unmount } = render(<LiveRoom side="panel" api={room} join={join} />);
    await userEvent.click(await screen.findByRole("button", { name: "Join the call" }));
    expect(await screen.findByRole("button", { name: "Record" })).toBeDisabled();
    expect(screen.getByText("The candidate does not want to be recorded.")).toBeInTheDocument();
    unmount();
    room.now.room = view({ recording: { on: false, notice: NOTICE, answer: "agreed" } });
    render(<LiveRoom side="panel" api={room} join={stand().join} />);
    await userEvent.click(await screen.findByRole("button", { name: "Join the call" }));
    await userEvent.click(await screen.findByRole("button", { name: "Record" }));
    expect(room.record).toHaveBeenCalledWith(true);
    expect(await screen.findByRole("button", { name: "Stop recording" })).toBeInTheDocument();
  });

  it("goes to sound, then to the link, and tells the other side; and comes back when asked", async () => {
    let clock = 0;
    const now = () => clock;
    const room = api(view());
    const { call, join, set } = stand();
    render(<LiveRoom side="applicant" api={room} join={join} now={now} />);
    await userEvent.click(await screen.findByRole("button", { name: "Join the call" }));
    await screen.findByText("Ravi");
    set({ poor: true });
    clock = POOR_MS;
    set({ poor: true });
    await waitFor(() => expect(call.setSoundOnly).toHaveBeenCalledWith(true));
    expect(await screen.findByText(/Sound only/)).toBeInTheDocument();
    await press("Try video again");
    expect(call.setSoundOnly).toHaveBeenLastCalledWith(false);
    set({ state: "ended", end: "lost" });
    await waitFor(() => expect(room.outside).toHaveBeenCalledWith(true));
    expect(await screen.findByRole("link", { name: "Go to the call" })).toHaveAttribute("href", "https://meet.example/abc");
    await press("Come back to the room");
    expect(room.outside).toHaveBeenLastCalledWith(false);
    expect(join).toHaveBeenCalledTimes(2);
  });

  it("says in words why it did not open, with the link beside it", async () => {
    const room = api(view(), { pass: async () => Promise.reject(new CallRefused(503, "The video did not start: use the interview's link", ["provider_down"])) });
    render(<LiveRoom side="applicant" api={room} join={stand().join} />);
    await userEvent.click(await screen.findByRole("button", { name: "Join the call" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("use the interview's link");
    expect(screen.getByRole("link", { name: /link instead/ })).toBeInTheDocument();
  });
});

describe("the phone as a second camera", () => {
  const storage = () => {
    const kept = new Map<string, string>();
    return { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v), removeItem: (k: string) => void kept.delete(k) };
  };
  const deps = (over: Partial<PhoneDeps> = {}) => ({
    link: "abc.def",
    storage: storage(),
    claim: vi.fn(async () => ({ phone: "way-back", title: "Tech talk", endsAt: "2026-12-01T09:00:00Z" })),
    pass: vi.fn(async () => ({ provider: "livekit" as const, url: "wss://x", pass: "p", identity: "applicant-phone" })),
    ...over,
  });
  const alone = { people: [{ identity: "applicant-phone", me: true, speaking: false, micOn: false, camera: () => () => undefined, screen: null }], mic: false };

  it("sends its back camera without sound, keeps its way back in for a reload, and stops when it is put out", async () => {
    const { join } = stand(alone);
    const d = deps({ join });
    const { unmount, container } = render(<InterviewPhone deps={d} />);
    expect(await faults(container)).toEqual([]);
    await press("Start the camera");
    expect(join).toHaveBeenCalledWith(expect.anything(), { mic: false, camera: true, back: true });
    expect(await screen.findByRole("heading", { name: "Good. Now leave me here." })).toBeInTheDocument();
    unmount();
    const after = stand(alone);
    render(<InterviewPhone deps={{ ...d, join: after.join }} />);
    await press("Start the camera");
    await screen.findByRole("heading", { name: "Good. Now leave me here." });
    expect(d.claim).toHaveBeenCalledTimes(1);
    after.set({ state: "ended", end: "removed" });
    expect(await screen.findByText(/took this phone out/)).toBeInTheDocument();
  });

  it("says so when the link is used, or there is none", async () => {
    const { unmount } = render(<InterviewPhone deps={deps({ claim: async () => Promise.reject(new CallRefused(404, "This link is used or too old: ask your computer for a new one")) })} />);
    await press("Start the camera");
    expect(await screen.findByRole("alert")).toHaveTextContent("used or too old");
    unmount();
    render(<InterviewPhone deps={deps({ link: "" })} />);
    expect(screen.getByRole("alert")).toHaveTextContent("scanning the code");
  });
});
