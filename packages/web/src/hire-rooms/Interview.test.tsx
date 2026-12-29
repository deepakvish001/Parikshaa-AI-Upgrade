import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { RoomsClient } from "./client.ts";
import InterviewTime from "./InterviewTime.tsx";
import LiveRoom from "./LiveRoom.tsx";
import { at, axeProblems, broke, HOME, ID, INTERVIEW, JUDGED, LIVE, offline, openRoom, refused, T0 } from "./testing.tsx";
import { callAddress, CallLink } from "./CallLink.tsx";

/** The interview with people: its time, and its room (docs/HIRE-V2.md §10 P10, B25, B27). */

vi.mock("./client.ts", async (real) => (await import("./mocks.ts")).plainClient(real));
vi.mock("../hire/queries.ts", async (real) => (await import("./mocks.ts")).plainMe(real));
vi.mock("../components/CodeEditor.tsx", () => ({
  CodeEditor: ({ value, label, disabled, onChange }: { value: string; label: string; disabled: boolean; onChange: (v: string) => void }) => <textarea aria-label={label} value={value} disabled={disabled} onChange={(e) => onChange(e.target.value)} />,
}));

const open = (Room: typeof LiveRoom, over: Partial<Record<keyof RoomsClient, unknown>>, kind: "interview" | "final_check" = "interview") => openRoom(Room, over, at(kind));
const press = (name: RegExp | string) => fireEvent.click(screen.getByRole("button", { name }));
const booked = (inMinutes: number) => ({ ...INTERVIEW, state: "scheduled" as const, slots: [], scheduledAt: new Date(T0 + inMinutes * 60_000).toISOString() });

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date", "setInterval", "clearInterval", "setTimeout", "clearTimeout"], shouldAdvanceTime: true });
  vi.setSystemTime(T0);
});
afterEach(() => {
  sessionStorage.clear();
  vi.useRealTimers();
});

describe("its time", () => {
  it("offers the times in India's clock, and books the one chosen", async () => {
    const taken = { ...INTERVIEW, state: "scheduled", slots: [], scheduledAt: INTERVIEW.slots[0]! };
    const { client } = open(InterviewTime, { interview: vi.fn(async () => INTERVIEW), choose: vi.fn(async () => taken) });
    const first = await screen.findByRole("radio", { name: /Fri, 8 Jan 2027, 11 am India time/ });
    expect(screen.getByRole("radio", { name: /Sat, 9 Jan 2027, 2:30 pm/ })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Book this time" })).toBeDisabled();
    expect(await axeProblems()).toEqual([]);
    fireEvent.click(first);
    press("Book this time");
    expect(await screen.findByText("Booked for Fri, 8 Jan 2027, 11 am India time.")).toBeInTheDocument();
    expect(client.choose).toHaveBeenCalledWith(ID, INTERVIEW.slots[0]);
    expect(screen.getByRole("heading", { level: 1 }).firstElementChild).toHaveFocus();
    expect(screen.getByRole("button", { name: "Open the room" })).toBeDisabled();
    expect(await axeProblems()).toEqual([]);
  });

  it("shows the times that are left when someone took one a moment before", async () => {
    const interview = vi.fn().mockResolvedValueOnce(INTERVIEW).mockResolvedValue({ ...INTERVIEW, slots: [INTERVIEW.slots[1]!] });
    open(InterviewTime, { interview, choose: vi.fn(async () => Promise.reject(refused("slot_gone", "That time is not open any more: choose another"))) });
    fireEvent.click(await screen.findByRole("radio", { name: /8 Jan/ }));
    press("Book this time");
    expect(await screen.findByRole("alert")).toHaveTextContent("That time is not open any more: choose another.");
    await waitFor(() => expect(screen.queryByRole("radio", { name: /8 Jan/ })).toBeNull());
    expect(screen.getByRole("radio", { name: /9 Jan/ })).not.toBeChecked();
  });

  it("asks for another time, with a note, and says that the company was told", async () => {
    const { client } = open(InterviewTime, { interview: vi.fn(async () => INTERVIEW), askAnotherTime: vi.fn(async () => ({ ...INTERVIEW, state: "asked" })) });
    await screen.findByRole("radio", { name: /8 Jan/ });
    press("Ask for another time");
    const box = screen.getByRole("textbox", { name: "When does it suit you?" });
    expect(box).toHaveFocus();
    fireEvent.change(box, { target: { value: " After 6 pm " } });
    press("Send");
    expect(await screen.findByRole("heading", { name: "You asked for another time" })).toBeVisible();
    expect(client.askAnotherTime).toHaveBeenCalledWith(ID, "After 6 pm");
    expect(screen.queryByRole("button", { name: "Ask for another time" })).toBeNull();
  });

  it("says so when no time offered is open any more", async () => {
    open(InterviewTime, { interview: vi.fn(async () => ({ ...INTERVIEW, slots: [] })) });
    expect(await screen.findByRole("heading", { name: "None of the times offered is open any more" })).toBeVisible();
    expect(screen.getByRole("button", { name: "Ask for another time" })).toBeVisible();
  });

  it("keeps the note when it could not be sent", async () => {
    open(InterviewTime, { interview: vi.fn(async () => booked(600)), askAnotherTime: vi.fn(async () => Promise.reject(offline())) });
    await screen.findByText("Booked");
    press("Ask for another time");
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "Later" } });
    press("Send");
    expect(await screen.findByRole("alert")).toHaveTextContent(/Not sent: you are not connected/);
    expect(screen.getByRole("textbox")).toHaveValue("Later");
  });

  it("opens the room's door a quarter of an hour before", async () => {
    open(InterviewTime, { interview: vi.fn(async () => booked(16)) });
    expect(await screen.findByRole("button", { name: "Open the room" })).toBeDisabled();
    vi.setSystemTime(T0 + 61_000);
    act(() => void vi.advanceTimersByTime(1_000));
    expect(screen.getByRole("link", { name: "Open the room" })).toHaveAttribute("href", `${HOME}/interview`);
  });

  it("asks for the photo ID in a final check", async () => {
    open(InterviewTime, { interview: vi.fn(async () => booked(600)) }, "final_check");
    expect(await screen.findByRole("heading", { level: 1, name: "Final check" })).toBeVisible();
    expect(screen.getByText(/The photo ID you showed at the test/)).toBeVisible();
  });

  it("says when there is no interview", async () => {
    open(InterviewTime, { interview: vi.fn(async () => Promise.reject(refused("no_interview", "There is no interview waiting for you here"))) });
    expect(await screen.findByText("There is no interview waiting for you here.")).toBeVisible();
    expect(await axeProblems()).toEqual([]);
  });
});

describe("the room", () => {
  const inside = (over: Partial<Record<keyof RoomsClient, unknown>> = {}) => open(LiveRoom, { interview: vi.fn(async () => booked(0)), room: vi.fn(async () => LIVE), saveCode: vi.fn(async () => ({ savedAt: "" })), ...over });
  const box = () => screen.findByRole("textbox", { name: "Shared code" });
  const wait = (ms: number) => act(async () => void (await vi.advanceTimersByTimeAsync(ms)));

  it("has the problem, the code and the call, asked for with the session, and nothing of the panel's", async () => {
    sessionStorage.setItem("parikshaa.candidate", "pc_x");
    const asked = vi.fn(async () => new Response(JSON.stringify({ provider: null, opensAt: "", closesAt: "", open: true, people: [], phone: { linked: false, label: null }, outside: { url: LIVE.meetingUrl, since: null }, recording: { on: false, notice: null, answer: null } })));
    vi.stubGlobal("fetch", asked);
    inside();
    expect(await screen.findByText("first")).toBeVisible();
    expect(await screen.findByRole("link", { name: "Join the video call" })).toHaveAttribute("href", LIVE.meetingUrl);
    expect(asked).toHaveBeenCalledWith(`/api/candidate/applications/${ID}/interview/video`, expect.objectContaining({ headers: { authorization: "Bearer pc_x" } }));
    expect(document.body.textContent).not.toMatch(JUDGED);
    expect(await axeProblems()).toEqual([]);
    vi.unstubAllGlobals();
  });

  it("still has the way to the call when the part with the video does not come", async () => {
    render(<CallLink applicationId={ID} meetingUrl={LIVE.meetingUrl} interviewer="Meghna Bose" />);
    const call = screen.getByRole("link", { name: "Join the call" });
    expect(call).toHaveAttribute("href", "https://meet.example.com/abc");
    expect(call).toHaveAttribute("rel", "noopener noreferrer");
    expect(await axeProblems()).toEqual([]);
  });

  it("saves the code as it is typed: once for a run of keys, and the newest", async () => {
    const { client } = inside();
    fireEvent.change(await box(), { target: { value: "a" } });
    fireEvent.change(await box(), { target: { value: "ab" } });
    expect(client.saveCode).not.toHaveBeenCalled();
    await wait(800);
    expect(client.saveCode).toHaveBeenCalledTimes(1);
    expect(client.saveCode).toHaveBeenCalledWith(ID, "ab", "javascript");
    expect(screen.getByText("Saved")).toBeVisible();
    fireEvent.change(screen.getByRole("combobox", { name: "Language" }), { target: { value: "python" } });
    await wait(800);
    expect(client.saveCode).toHaveBeenLastCalledWith(ID, "ab", "python");
  });

  it("tries again until it is saved, says so, and keeps it over a reload", async () => {
    const saveCode = vi.fn().mockRejectedValue(offline());
    const first = inside({ saveCode });
    fireEvent.change(await box(), { target: { value: "kept" } });
    await wait(800);
    expect(screen.getByText("Your code is not saved. We keep trying.")).toBeInTheDocument();
    await wait(2_100);
    expect(saveCode).toHaveBeenCalledTimes(2);
    first.unmount();
    const { client } = inside();
    expect(await box()).toHaveValue("kept");
    await wait(50);
    expect(client.saveCode).toHaveBeenCalledWith(ID, "kept", "javascript");
    expect(sessionStorage.length).toBe(0);
  });

  it("sends what is not saved as the page is left", async () => {
    const { client } = inside();
    fireEvent.change(await box(), { target: { value: "last words" } });
    act(() => void window.dispatchEvent(new Event("pagehide")));
    expect(client.saveCode).toHaveBeenCalledWith(ID, "last words", "javascript");
  });

  it("takes a changed problem without touching the code, and closes when the interviewer ends it", async () => {
    const room = vi.fn().mockResolvedValueOnce(LIVE).mockResolvedValueOnce({ ...LIVE, problem: "A new problem" }).mockRejectedValue(refused("no_interview", "There is no interview waiting for you here"));
    inside({ room });
    fireEvent.change(await box(), { target: { value: "mine" } });
    await wait(15_100);
    expect(screen.getByText("A new problem")).toBeVisible();
    expect(await box()).toHaveValue("mine");
    await wait(15_100);
    expect(screen.getByRole("heading", { name: "This interview is over" })).toBeVisible();
  });

  it("does not ask for the room, and so for the problem, before its door opens", async () => {
    const { client } = inside({ interview: vi.fn(async () => booked(60)) });
    expect(await screen.findByText(/The room opens 15 minutes before, in 45:00/)).toBeVisible();
    expect(client.room).not.toHaveBeenCalled();
    vi.setSystemTime(T0 + 45 * 60_000);
    await wait(1_100);
    expect(await box()).toBeVisible();
  });

  it("says so when it does not load, and tries again", async () => {
    const room = vi.fn().mockRejectedValueOnce(broke()).mockResolvedValue(LIVE);
    inside({ room });
    fireEvent.click(await screen.findByRole("button", { name: "Try again" }));
    expect(await box()).toBeVisible();
  });

  it("asks before leaving", async () => {
    const { leave } = inside();
    await box();
    press("Leave");
    fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Leave" }));
    expect(leave).toHaveBeenCalled();
  });

  it("sends nobody to an address that is not https", () => {
    expect(callAddress("javascript:alert(1)")).toBeNull();
    expect(callAddress("http://meet.example.com")).toBeNull();
    expect(callAddress("")).toBeNull();
    expect(callAddress("https://meet.example.com/a")?.host).toBe("meet.example.com");
  });
});
