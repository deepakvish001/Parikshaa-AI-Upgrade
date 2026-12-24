import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { PROCTORING_PRESETS } from "@parikshaa/core/browser";
import { Broken } from "../Broken.tsx";
import { ContestClient } from "./client.ts";
import { ContestProvider } from "./context.tsx";
import { ContestWorkspace } from "./ContestWorkspace.tsx";
import type { ProctorView } from "./proctor-seam.ts";
import { attempt, board, fakeApi, setWidth, SITE, SLUG, wrap } from "./testing.tsx";

/** The editor's file never comes during a contest: the page stays (and the camera and the share with it), with a plain text box. */

vi.mock("../components/CodeEditor.tsx", () => {
  throw new Error("403");
});

const proctor: ProctorView = {
  fullscreen: true,
  exits: 0,
  screenShare: "on",
  camera: "on",
  secondScreen: false,
  online: true,
  beat: null,
  enterFullscreen: async () => true,
  reshare: async () => true,
  restartCamera: async () => true,
  expectExit: () => undefined,
  allowPaste: () => undefined,
  report: async () => undefined,
  flush: async () => true,
  leave: async () => 1,
  closed: () => undefined,
};

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem("parikshaa.contest.workspace-seen", "1");
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  vi.spyOn(console, "error").mockImplementation(() => undefined);
  setWidth(1440);
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

it("keeps the contest's page, and the code in a plain text box", async () => {
  const ATTEMPT = "/attempts/me/contest";
  fakeApi({
    [`GET ${ATTEMPT}/submissions`]: () => ({ body: { submissions: [] } }),
    [`GET ${ATTEMPT}/board`]: () => ({ body: board() }),
    [`GET ${ATTEMPT}/clarifications`]: () => ({ body: { clarifications: [] } }),
    "GET /attempts/me/announcements": () => ({ body: { announcements: [] } }),
    "PUT /attempts/me/drafts/q_AAAAAAAAAAAAAAAAAAAAAA": () => ({ status: 202, body: { ok: true } }),
    "POST /attempts/me/code/q_AAAAAAAAAAAAAAAAAAAAAA/timeline": () => ({ status: 202, body: { ok: true } }),
  });
  const nothing = () => undefined;
  render(
    wrap(
      <ContestProvider site={SITE}>
        <Broken>
          <ContestWorkspace
            slug={SLUG}
            client={new ContestClient(SITE, { attempt: () => "attempt-token", device: () => "tab-1234abcd" })}
            attempt={attempt()}
            policy={PROCTORING_PRESETS.strict}
            proctor={proctor}
            blocked={false}
            onRefresh={nothing}
            onAttemptError={nothing}
            onLetter={nothing}
            onLeave={nothing}
            onFinished={nothing}
          />
        </Broken>
      </ContestProvider>,
    ),
  );
  const box = await screen.findByRole("textbox", { name: "Code for problem A" }, { timeout: 8000 });
  fireEvent.change(box, { target: { value: "print(5)" } });
  expect(box).toHaveValue("print(5)");
  expect(screen.getByRole("heading", { level: 1, name: "Weekly Round 13" })).toBeInTheDocument();
}, 15_000);
