import { act, fireEvent, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { APP_ID, application, fakeApi, fresh, NOW, refused, renderHire, session, signInHere, stepsAt, stopClock, violations } from "../hire/testing.tsx";
import { AI_ROOM, asked, INTERVIEW, OFFER } from "./testing.tsx";

/** The rooms in the portal (../hire/rooms.ts): each at its address, behind the sign-in, and over the portal's own client. */

vi.mock("../camera.ts", async (real) => ({ ...(await real<object>()), openCamera: vi.fn(async () => ({ stream: {} as MediaStream, capture: () => "", onEnded: () => undefined, stop: () => undefined })) }));
vi.mock("../voice.ts", async (real) => ({ ...(await real<object>()), checkMicrophone: vi.fn(async () => undefined) }));

const ONE = `GET /candidate/applications/${APP_ID}`;
const running = () => asked({ endsAt: new Date(NOW + 1_800_000).toISOString() });
beforeEach(() => {
  fresh();
  stopClock();
  vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(async () => undefined);
});
afterEach(fresh);

describe("the rooms in the portal", () => {
  it.each([
    ["ai-interview", "GET /ai-interview", AI_ROOM, "Before you begin", "AI interview · Parikshaa Jobs"],
    ["time", "GET /interview", INTERVIEW, "Choose a time", "Interview · Parikshaa Jobs"],
    ["interview", "GET /interview", { ...INTERVIEW, state: "scheduled", slots: [], scheduledAt: "2027-01-08T05:30:00.000Z" }, "Fri, 8 Jan 2027, 11 am India time", "Interview · Parikshaa Jobs"],
    ["offer", "GET /offer", OFFER, "Dev, we would like you to join us", "Your offer · Parikshaa Jobs"],
    ["joining", "GET /offer", { ...OFFER, status: "accepted", respondedAt: OFFER.expiresOn }, "Welcome, Dev", "Offer and joining · Parikshaa Jobs"],
  ])("opens /my/…/%s with the session, one h1, and nothing axe minds", async (room, route, body, heading, title) => {
    signInHere();
    const [method, rest] = route.split(" ") as [string, string];
    const api = fakeApi({ [ONE]: () => ({ body: application({ steps: stepsAt(3, "your_turn") }) }), [`${method} /candidate/applications/${APP_ID}${rest}`]: () => ({ body }) });
    const { container } = renderHire(`/my/${APP_ID}/${room}`);
    expect(await screen.findByRole("heading", { name: heading })).toBeVisible();
    expect(document.title).toBe(title);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(api.calls.every((c) => c.auth === "Bearer pc_test")).toBe(true);
    expect(await violations(container)).toEqual([]);
  });

  it("puts the sign-in in the room's place when the session ends, and gives back what was written", async () => {
    signInHere();
    const api = fakeApi({
      [ONE]: () => ({ body: application({ steps: stepsAt(2, "your_turn") }) }),
      [`GET /candidate/applications/${APP_ID}/ai-interview`]: () => ({ body: running() }),
      [`POST /candidate/applications/${APP_ID}/ai-interview/answer`]: () => refused(401, "unauthenticated", "Sign in again"),
    });
    renderHire(`/my/${APP_ID}/ai-interview`);
    fireEvent.change(await screen.findByRole("textbox", { name: "Your answer" }), { target: { value: "Half a thought" } });
    fireEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(await screen.findByText(/Sign in with the email you applied from/)).toBeVisible();
    expect(screen.queryByRole("textbox", { name: "Your answer" })).toBeNull();
    api.routes["GET /candidate/applications"] = () => ({ body: { applications: [] } });
    act(() => {
      sessionStorage.setItem("parikshaa.candidate", session({ token: "pc_new" }).token);
      window.dispatchEvent(new StorageEvent("storage", { key: null }));
    });
    await waitFor(() => expect(screen.getByRole("textbox", { name: "Your answer" })).toHaveValue("Half a thought"));
  });

  it("tries the computer with no sign-in and nothing sent", async () => {
    const api = fakeApi();
    const { container } = renderHire("/my/check");
    fireEvent.click(await screen.findByRole("button", { name: "Allow the camera and mic" }));
    expect(await screen.findByRole("heading", { name: "We can see you" })).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    // Something that does not work is passed over, and said at the end.
    fireEvent.click(screen.getByRole("button", { name: "Go on without it" }));
    expect(screen.getByText(/Sharing the screen did not work, or you passed over it/)).toBeVisible();
    expect(await violations(container)).toEqual([]);
    expect(api.calls).toEqual([]);
    fireEvent.click(screen.getByRole("button", { name: "Done" }));
    expect(window.location.pathname).toBe("/my");
  });
});
