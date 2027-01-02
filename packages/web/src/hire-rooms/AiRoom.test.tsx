import { act, fireEvent, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import AiRoom from "./AiRoom.tsx";
import type { AiRoomView, RoomsClient } from "./client.ts";
import { AI_ROOM, asked, at, axeProblems, broke, HOME, ID, JUDGED, offline, openRoom, QUESTION, refused, setHidden, T0 } from "./testing.tsx";

/** The AI interview's room (docs/HIRE-V2.md §10 B25, B38). */

vi.mock("./client.ts", async (real) => (await import("./mocks.ts")).plainClient(real));
vi.mock("../hire/queries.ts", async (real) => (await import("./mocks.ts")).plainMe(real));
vi.mock("../components/CodeEditor.tsx", () => ({
  CodeEditor: ({ value, label, disabled, onChange }: { value: string; label: string; disabled: boolean; onChange: (v: string) => void }) => <textarea aria-label={label} value={value} disabled={disabled} onChange={(e) => onChange(e.target.value)} />,
}));

const turn = (speaker: "interviewer" | "candidate", body: string, code: string | null = null) => ({ speaker, kind: speaker === "candidate" ? ("answer" as const) : ("follow_up" as const), body, code, language: null, drawing: null, at: new Date(T0).toISOString() });
const after = (room: AiRoomView, answer: string, next?: string): AiRoomView => ({ ...room, turns: [...room.turns, turn("candidate", answer), ...(next === undefined ? [] : [turn("interviewer", next)])] });

const open = (over: Partial<Record<keyof RoomsClient, unknown>>) => openRoom(AiRoom, over, at("ai_interview"));
const answerBox = () => screen.findByRole("textbox", { name: "Your answer" });
const type = async (text: string) => fireEvent.change(await answerBox(), { target: { value: text } });
const press = (name: RegExp | string) => fireEvent.click(screen.getByRole("button", { name }));

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date", "setInterval", "clearInterval"] });
  vi.setSystemTime(T0);
});
afterEach(() => {
  setHidden(false);
  sessionStorage.clear();
  vi.useRealTimers();
});

describe("before it begins", () => {
  it("says what it is, who decides, and that pastes and time away are counted, and begins on Start alone", async () => {
    const { client } = open({ ai: vi.fn(async () => AI_ROOM), startAi: vi.fn(async () => asked()) });
    await screen.findByRole("heading", { name: "Before you begin" });
    expect(screen.getByText(/4 questions, each with one follow-up, in at most 30 minutes/)).toBeVisible();
    expect(screen.getByText(/The AI decides nothing/)).toBeVisible();
    expect(screen.getByRole("note", { name: "What is counted" })).toHaveTextContent(/how many times you pasted.*how long the page was out of view.*The team can see it/);
    expect(screen.getByText("AI off")).toBeVisible();
    expect(client.startAi).not.toHaveBeenCalled();
    expect(await axeProblems()).toEqual([]);
    press("Start the interview");
    expect(await screen.findByText(QUESTION)).toBeVisible();
  });

  it("goes in when it began all the same but the first question did not come, and can ask for it", async () => {
    const begun = asked({ turns: [], asked: 0 });
    const ai = vi.fn().mockResolvedValueOnce(AI_ROOM).mockResolvedValue(begun);
    const startAi = vi.fn().mockRejectedValueOnce(broke()).mockResolvedValue(asked());
    open({ ai, startAi });
    await screen.findByRole("heading", { name: "Before you begin" });
    press("Start the interview");
    fireEvent.click(await screen.findByRole("button", { name: "Ask for it" }));
    expect(await screen.findByText(QUESTION)).toBeVisible();
  });

  it.each([
    ["over", () => refused("closed", "The time to begin this interview is over: ask the company for more"), /The time to begin this interview is over/],
    ["not connected", offline, /This page opens by itself once you are back/],
    ["broken", broke, /Something went wrong on our side/],
  ])("says so when it is %s", async (_, error, words) => {
    open({ ai: vi.fn(async () => Promise.reject(error())) });
    expect(await screen.findByText(words)).toBeVisible();
    expect(await axeProblems()).toEqual([]);
  });

  it("opens by itself once the network is back", async () => {
    const ai = vi.fn().mockRejectedValueOnce(offline()).mockResolvedValue(AI_ROOM);
    open({ ai });
    await screen.findByText("You are not connected");
    // The page listens from an effect, which may come after the first look; setInterval, which the library's own waitFor
    // looks again by, stands still here.
    await vi.waitFor(() => {
      act(() => void window.dispatchEvent(new Event("online")));
      expect(screen.getByRole("heading", { name: "Before you begin" })).toBeVisible();
    });
  });
});

describe("the conversation", () => {
  it("sends the answer with its code and what was counted, then counts afresh for the next question", async () => {
    const first = asked();
    const second = after(first, "Two requests, one key.", "And in the same instant?");
    const answerAi = vi.fn().mockResolvedValueOnce(second).mockResolvedValue(after(second, "A unique rule."));
    const { client } = open({ ai: vi.fn(async () => first), answerAi });
    const box = await answerBox();
    fireEvent.paste(box, { clipboardData: { getData: () => "Two requests" } });
    await type("Two requests, one key.");
    const code = await screen.findByRole("textbox", { name: "Your code" });
    fireEvent.paste(code, { clipboardData: { getData: () => "x = 1" } });
    fireEvent.change(code, { target: { value: "x = 1" } });
    setHidden(true);
    vi.setSystemTime(T0 + 9_000);
    setHidden(false);
    press("Send");
    expect(await screen.findByText("And in the same instant?")).toBeVisible();
    expect(client.answerAi).toHaveBeenCalledWith(at("ai_interview").id, { text: "Two requests, one key.", code: "x = 1", language: "python", drawing: null, signals: { pastes: 2, pastedChars: 17, awayMs: 9_000 } });
    expect(await answerBox()).toHaveValue("");
    expect(screen.getByRole("textbox", { name: "Your code" })).toHaveValue("");
    expect(await answerBox()).toHaveFocus();
    await type("A unique rule.");
    press("Send");
    await waitFor(() => expect(client.answerAi).toHaveBeenCalledTimes(2));
    expect(client.answerAi.mock.calls[1]![1]).toEqual({ text: "A unique rule.", code: null, language: null, drawing: null, signals: { pastes: 0, pastedChars: 0, awayMs: 0 } });
  });

  it("tells the candidate all through that pastes and time away are counted, and never how they are judged", async () => {
    open({ ai: vi.fn(async () => after(asked(), "One.", "Two?")) });
    expect(await screen.findByText("Pastes and time away are counted")).toBeInTheDocument();
    expect(within(screen.getByRole("log", { name: "Conversation" })).getByText("Two?")).toBeVisible();
    expect(document.body.textContent).not.toMatch(JUDGED);
    expect(await axeProblems()).toEqual([]);
  });

  it("goes on after a reload: the words, the code and the count are as they were", async () => {
    const answerAi = vi.fn(async () => after(asked(), "Half an answer"));
    const first = open({ ai: vi.fn(async () => asked()) });
    fireEvent.paste(await answerBox(), { clipboardData: { getData: () => "Half" } });
    await type("Half an answer");
    fireEvent.change(await screen.findByRole("textbox", { name: "Your code" }), { target: { value: "y = 2" } });
    first.unmount();
    const { client } = open({ ai: vi.fn(async () => asked()), answerAi });
    expect(await answerBox()).toHaveValue("Half an answer");
    expect(await screen.findByRole("textbox", { name: "Your code" })).toHaveValue("y = 2");
    press("Send");
    await waitFor(() => expect(client.answerAi).toHaveBeenCalled());
    expect(client.answerAi.mock.calls[0]![1]).toMatchObject({ code: "y = 2", signals: { pastes: 1, pastedChars: 4 } });
  });

  it("does not put an old answer under a new question", async () => {
    const first = open({ ai: vi.fn(async () => asked()) });
    await type("For the first question");
    first.unmount();
    open({ ai: vi.fn(async () => after(asked(), "For the first question", "The next one?")) });
    await screen.findByText("The next one?");
    expect(await answerBox()).toHaveValue("");
  });

  it("keeps what was written when the connection is lost, and does not send it twice", async () => {
    const answered = after(asked(), "My answer", "The next one?");
    const ai = vi.fn().mockResolvedValueOnce(asked()).mockResolvedValue(answered);
    const answerAi = vi.fn(async () => Promise.reject(offline()));
    const { client } = open({ ai, answerAi });
    await type("My answer");
    press("Send");
    expect(await screen.findByRole("alert")).toHaveTextContent(/Not sent: you are not connected/);
    expect(await answerBox()).toHaveValue("My answer");
    // It had arrived after all: the room is read before the same words are sent again.
    press("Send");
    expect(await screen.findByText("The next one?")).toBeVisible();
    expect(client.answerAi).toHaveBeenCalledTimes(1);
    expect(await answerBox()).toHaveValue("");
  });

  it("asks for the next question when the answer was kept but the interviewer did not reply", async () => {
    const kept = after(asked(), "My answer");
    const ai = vi.fn().mockResolvedValueOnce(asked()).mockResolvedValue(kept);
    open({ ai, answerAi: vi.fn(async () => Promise.reject(broke())), startAi: vi.fn(async () => after(asked(), "My answer", "The next one?")) });
    await type("My answer");
    press("Send");
    fireEvent.click(await screen.findByRole("button", { name: "Ask for it" }));
    expect(await screen.findByText("The next one?")).toBeVisible();
  });

  it("sends with Ctrl and Enter, and not an empty answer", async () => {
    const { client } = open({ ai: vi.fn(async () => asked()), answerAi: vi.fn(async () => after(asked(), "Yes", "Why?")) });
    fireEvent.keyDown(await answerBox(), { key: "Enter", ctrlKey: true });
    expect(client.answerAi).not.toHaveBeenCalled();
    await type("Yes");
    fireEvent.keyDown(await answerBox(), { key: "Enter", ctrlKey: true });
    expect(await screen.findByText("Why?")).toBeVisible();
  });

  it("shows the time left, sends what is written just before the end, and closes with the server", async () => {
    const room = asked();
    const ai = vi.fn().mockResolvedValueOnce(room).mockResolvedValue({ ...after(room, "Unfinished"), status: "done" });
    const { client } = open({ ai, answerAi: vi.fn(async () => after(room, "Unfinished", "One more?")) });
    await type("Unfinished");
    expect(screen.getByRole("timer")).toHaveTextContent("30:00");
    vi.setSystemTime(T0 + 30 * 60_000 - 5_000);
    act(() => void vi.advanceTimersByTime(1_000));
    await waitFor(() => expect(client.answerAi).toHaveBeenCalledTimes(1));
    await screen.findByText("One more?");
    act(() => void vi.advanceTimersByTime(6_000));
    expect(await screen.findByRole("heading", { name: "The interview is over" })).toBeVisible();
  });

  it("takes a drawing with the answer, keeps it over a reload, and says who sees it", async () => {
    const answerAi = vi.fn(async () => ({ ...asked(), asked: 2, turns: [...asked().turns, { ...turn("candidate", ""), drawing: { boxes: [{ x: 40, y: 50, text: "Phone" }], arrows: [], lines: [] } }, turn("interviewer", "And then?")] }));
    const first = open({ ai: vi.fn(async () => asked()) });
    await answerBox();
    press("Drawing");
    fireEvent.click(await screen.findByRole("button", { name: "Add a box" }));
    fireEvent.change(screen.getByRole("textbox", { name: "Words in the box" }), { target: { value: "Phone" } });
    expect(screen.getByText(/The AI is told that there is one and cannot see it/)).toBeVisible();
    expect(await axeProblems()).toEqual([]);
    first.unmount();
    open({ ai: vi.fn(async () => asked()), answerAi });
    expect(await screen.findByRole("button", { name: "Phone" })).toBeInTheDocument();
    press("Send");
    await waitFor(() => expect(answerAi).toHaveBeenCalledWith(ID, expect.objectContaining({ text: "", code: null, drawing: { boxes: [{ x: 40, y: 50, text: "Phone" }], arrows: [], lines: [] } })));
    expect(await screen.findByRole("img", { name: "Your drawing. boxes: Phone" })).toBeInTheDocument();
    // The next question starts with an empty one.
    expect(await screen.findByText(/Add a box to begin/)).toBeVisible();
  });

  it("finishes before the time is over, after saying what is left and what is not sent", async () => {
    const room = after(asked(), "I would send it twice", "And in the same instant?");
    const finishAi = vi.fn(async () => ({ ...room, status: "done" as const }));
    const { client, refresh } = open({ ai: vi.fn(async () => room), finishAi });
    await type("Not sent yet");
    press("Finish");
    const dialog = within(screen.getByRole("dialog", { name: "Finish the interview?" }));
    expect(dialog.getByText("1 of 4 questions answered. The rest are marked as not reached, never as wrong. You cannot come back after this.")).toBeVisible();
    expect(dialog.getByText(/What you have written and not sent will not be sent/)).toBeVisible();
    expect(await axeProblems()).toEqual([]);
    fireEvent.click(dialog.getByRole("button", { name: "Keep going" }));
    expect(client.finishAi).not.toHaveBeenCalled();
    expect(screen.getByRole("textbox", { name: "Your answer" })).toHaveValue("Not sent yet");
    press("Finish");
    fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Finish" }));
    expect(await screen.findByRole("heading", { name: "The interview is over" })).toBeVisible();
    expect(client.finishAi).toHaveBeenCalledWith(ID);
    expect(refresh).toHaveBeenCalled();
    expect(screen.getByText("1 answer sent. 3 of 4 questions not reached: marked so, never as wrong.")).toBeVisible();
    expect(document.body.textContent).not.toMatch(JUDGED);
  });

  it("says when finishing did not go through, and goes on", async () => {
    open({ ai: vi.fn(async () => asked()), finishAi: vi.fn(async () => Promise.reject(offline())) });
    await screen.findByText(QUESTION);
    press("Finish");
    fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Finish" }));
    expect(await screen.findByRole("alert")).toHaveTextContent(/Not sent: you are not connected/);
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(screen.getByRole("textbox", { name: "Your answer" })).toBeEnabled();
  });

  it("asks before leaving", async () => {
    const { leave } = open({ ai: vi.fn(async () => asked()) });
    await answerBox();
    press("Leave this room");
    const dialog = screen.getByRole("dialog", { name: "Leave the interview?" });
    expect(dialog).toHaveTextContent(/The clock keeps running/);
    fireEvent.click(within(dialog).getByRole("button", { name: "Leave" }));
    expect(leave).toHaveBeenCalled();
  });
});

describe("once it is over", () => {
  it("thanks them, shows their own conversation, and forgets what was kept in the tab", async () => {
    sessionStorage.setItem(`parikshaa.hire.draft.answer.${at("ai_interview").id}`, "{}");
    open({ ai: vi.fn(async () => ({ ...after(asked(), "My answer"), status: "done" })) });
    expect(await screen.findByRole("heading", { name: "The interview is over" })).toBeVisible();
    expect(screen.getByText("1 answer sent. 3 of 4 questions not reached: marked so, never as wrong.")).toBeVisible();
    // Forgotten by an effect, which changes nothing on the page: the library's own waitFor looks again on a change or by
    // setInterval, and that one stands still here.
    await vi.waitFor(() => expect(sessionStorage.length).toBe(0));
    expect(document.body.textContent).not.toMatch(JUDGED);
    expect(await axeProblems()).toEqual([]);
    expect(screen.getByRole("link", { name: "Track your application" })).toHaveAttribute("href", HOME);
  });

  it("says that it was called off", async () => {
    open({ ai: vi.fn(async () => ({ ...AI_ROOM, status: "cancelled" })) });
    expect(await screen.findByRole("heading", { name: "This interview was called off" })).toBeVisible();
  });
});
