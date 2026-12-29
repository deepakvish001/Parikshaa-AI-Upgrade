import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { describe, expect, it } from "vitest";
import type { ConsoleClient } from "../api.ts";
import type { PracticeCan } from "./Practice.tsx";
import { ScoreAppeals } from "./ScoreAppeals.tsx";

/** Appeals of the Pramaan Score, against a stub of the client. */
const appeal = { id: "a-1", learner: { id: "l-1", name: "Asha" }, body: "My power went out before I could answer.", filedAt: "2026-12-20T10:00:00Z", outcome: null, reason: null, decidedBy: null, decidedAt: null, row: { seq: 2, change: -5, before: 305, after: 300, cause: "recheck_failed", at: "2026-12-19T10:00:00Z", title: "Two Sum", slug: "two-sum" } };
const check = { id: "c-1", kind: "recheck", state: "failed", problem: { slug: "two-sum", title: "Two Sum" }, count: 1, minutes: 3, questions: [{ kind: "output", inputs: ["7"], line: null, change: null, variable: null }], code: { language: "python", source: "print(28)" }, endsAt: null, now: "2026-12-20T10:00:00Z", result: { right: 0, need: 1, late: true, answers: [{ right: false, given: null, answer: ["28"] }], change: null, retryAt: null } };

function show(moderate: "yes" | "no") {
  const calls: { readonly path: string; readonly body: unknown }[] = [];
  let answered = false;
  const client = {
    request: async (path: string, init: RequestInit = {}) => {
      if (init.method === "POST") {
        calls.push({ path, body: JSON.parse(String(init.body)) });
        answered = true;
        return null;
      }
      return path.includes("?state=") ? { appeals: answered ? [] : [appeal] } : { appeal, check };
    },
  } as unknown as ConsoleClient;
  const can: PracticeCan = { manage: false, write: false, read: false, readLearners: false, bank: false, content: { read: false, edit: "no", publish: "no" }, desk: { moderate, fulfil: "no", support: "no" } };
  const view = render(
    <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
      <ScoreAppeals client={client} can={can} />
    </QueryClientProvider>,
  );
  return { ...view, calls };
}

describe("score appeals", () => {
  it("shows what was asked and answered, and sends a person's answer with its reason", async () => {
    const { calls, container } = show("yes");
    await userEvent.click(await screen.findByRole("button", { name: "Open Asha's appeal about Two Sum" }));
    expect(await screen.findByText("My power went out before I could answer.")).toBeInTheDocument();
    expect(screen.getByText("The time ran out")).toBeInTheDocument();
    const { violations } = await axe.run(container, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa"] }, rules: { "color-contrast": { enabled: false } } });
    expect(violations.map((v) => v.id)).toEqual([]);
    await userEvent.click(screen.getByRole("button", { name: "Agree and give it back" }));
    const send = screen.getByRole("button", { name: "Give them back" });
    expect(send).toBeDisabled();
    await userEvent.type(screen.getByRole("textbox", { name: /Reason, shown to the learner/ }), "The site was down that evening.");
    await userEvent.click(send);
    expect(await screen.findByText("The points are back, and the learner reads why.")).toBeInTheDocument();
    expect(calls).toEqual([{ path: "/practice-admin/proof-appeals/a-1", body: { upheld: true, reason: "The site was down that evening." } }]);
    expect(await screen.findByText("No appeal is waiting.")).toBeInTheDocument();
  });

  it("asks nothing for someone who may not answer them", () => {
    show("no");
    expect(screen.queryByRole("group", { name: "Appeals to show" })).toBeNull();
  });
});
