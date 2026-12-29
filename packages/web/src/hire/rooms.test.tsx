import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { RoomProps } from "./rooms.ts";
import { APP_ID, application, fakeApi, fresh, refused, renderHire, signInHere } from "./testing.tsx";

/** How a room is drawn (rooms.ts), with two made for the test in place of L4's. */
vi.mock("../hire-rooms/index.ts", () => {
  const Screen = ({ application: a, leave, refresh, rest }: RoomProps) => (
    <div className="hj-pg">
      <h1>The room of {a.job.title}</h1>
      <p>rest: {rest}</p>
      <button onClick={() => void refresh()}>Refresh</button>
      <button onClick={leave}>Leave</button>
    </div>
  );
  return { ROOMS: { test: { title: "Online test", frame: "bare", Screen }, offer: { title: "Your offer", frame: "page", Screen } }, CHECK: null };
});

beforeEach(fresh);
afterEach(fresh);
const ONE = `GET /candidate/applications/${APP_ID}`;

describe("a room", () => {
  it("has the whole window when it is bare, reads its application again when asked, and leaves to its page", async () => {
    signInHere();
    const user = userEvent.setup();
    const api = fakeApi({ [ONE]: () => ({ body: application() }) });
    renderHire(`/my/${APP_ID}/test/paper/3`);
    expect(await screen.findByRole("heading", { name: "The room of Backend engineer" })).toBeInTheDocument();
    expect(screen.getByText("rest: paper/3")).toBeInTheDocument();
    expect(screen.queryByRole("navigation")).not.toBeInTheDocument();
    expect(document.title).toBe("Online test · Parikshaa Jobs");
    await user.click(screen.getByRole("button", { name: "Refresh" }));
    await vi.waitFor(() => expect(api.calls.filter((c) => c.route === ONE)).toHaveLength(2));
    await user.click(screen.getByRole("button", { name: "Leave" }));
    expect(window.location.pathname).toBe(`/my/${APP_ID}`);
    expect(await screen.findByRole("navigation", { name: "Pages" })).toBeInTheDocument();
  });

  it("stands inside the frame when it is a page", async () => {
    signInHere();
    fakeApi({ [ONE]: () => ({ body: application() }) });
    renderHire(`/my/${APP_ID}/offer`);
    expect(await screen.findByRole("heading", { name: "The room of Backend engineer" })).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: "Pages" })).toBeInTheDocument();
  });

  it("is behind the sign-in, and says why in the server's words when the application is not theirs", async () => {
    fakeApi();
    const first = renderHire(`/my/${APP_ID}/test`);
    expect(await screen.findByText("Sign in with the email you applied from: this opens only for you.")).toBeInTheDocument();
    first.unmount();
    signInHere();
    fakeApi({ [ONE]: () => refused(404, "not_found", "There is no such application") });
    renderHire(`/my/${APP_ID}/test`);
    expect(await screen.findByRole("alert")).toHaveTextContent("There is no such application");
  });

  it("not built yet, says so and leads back", async () => {
    signInHere();
    fakeApi({ [ONE]: () => ({ body: application() }) });
    renderHire(`/my/${APP_ID}/interview`);
    expect(await screen.findByRole("heading", { name: "This does not open here yet" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Back to the application" })).toHaveAttribute("href", `/my/${APP_ID}`);
  });
});
