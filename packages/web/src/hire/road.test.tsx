// @vitest-environment hire-road
import { cleanup, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { at, fresh, renderHire } from "./testing.tsx";
import { day, time } from "./words.ts";

/**
 * The candidate's whole road on the real API, its database in memory (packages/api/src/testing/harness.ts): signing in,
 * the resume, applying, a test the company really sends and marks, an offer it really makes, and what `/my` says at each
 * point. The other tests answer with data made up for them; here every word on the page comes from the server. The
 * company's side, and sitting the test (a room: L4's), go straight to the API.
 */

interface Answer {
  readonly statusCode: number;
  readonly payload: string;
  readonly headers: Record<string, string | undefined>;
  json(): Record<string, never> & { readonly [key: string]: unknown };
}
interface Api {
  inject(request: { method: string; url: string; headers?: Record<string, string>; payload?: unknown }): Promise<Answer>;
  close(): Promise<void>;
}
interface Database {
  exec(sql: string): Promise<unknown>;
  close(): Promise<void>;
}
// By address alone: the web's typecheck has no business inside the API's source.
const source = <T,>(path: string): Promise<T> => import(/* @vite-ignore */ `${process.cwd()}/../${path}`) as Promise<T>;

const DAY = 86_400_000;
const EMAIL = "asha@example.com";
const sent: { readonly to: string; readonly subject: string }[] = [];
let app: Api;
let db: Database;
let owner: string;
let company: string;
/** What the delivery worker does by itself in production: tell Hire what has happened to a test. */
let settle: () => Promise<void>;

const ask = async (token: string, method: string, url: string, payload?: unknown): Promise<Answer> => {
  const answer = await app.inject({ method, url, headers: { authorization: `Bearer ${token}` }, ...(payload === undefined ? {} : { payload }) });
  expect(answer.statusCode, `${method} ${url}: ${answer.payload.slice(0, 300)}`).toBeLessThan(300);
  return answer;
};
/** The last code mailed to them. */
const code = (): string => /^(\d{6}) is/.exec(sent.filter((m) => m.to === EMAIL && /^\d{6} is/.test(m.subject)).at(-1)?.subject ?? "")![1]!;

beforeAll(async () => {
  fresh();
  type Harness = {
    freshDatabase(): Promise<Database>;
    wire(sql: unknown, options: object): Promise<{ app: Api; handlers: { webhook: unknown }; identity: { getOrganisation(id: string): Promise<{ publicId: string }> } }>;
    addOrganisation(identity: unknown, id: string, name: string): Promise<string>;
    addStaff(identity: unknown, org: string, email: string, role: string): Promise<string>;
    signIn(app: Api, email: string): Promise<string>;
  };
  const [harness, { OutboxStore, pgliteExecutor }, { fakeModel }, { DeliveryWorker }] = await Promise.all([
    source<Harness>("api/src/testing/harness.ts"),
    source<{ OutboxStore: new (sql: unknown) => unknown; pgliteExecutor(db: Database): { query(sql: string, params: unknown[]): Promise<unknown> } }>("store/src/index.ts"),
    source<{ fakeModel(): { client: unknown } }>("api/src/fake-model.ts"),
    source<{ DeliveryWorker: new (options: object) => { tick(): Promise<number> } }>("api/src/delivery.ts"),
  ]);
  db = await harness.freshDatabase();
  const sql = pgliteExecutor(db);
  const wired = await harness.wire(sql, { client: fakeModel().client, mailer: { send: async (m: (typeof sent)[number]) => void sent.push(m) } });
  app = wired.app;
  settle = async () => {
    const worker = new DeliveryWorker({ outbox: new OutboxStore(sql), handlers: { webhook: wired.handlers.webhook }, now: () => Date.now() + 3_600_000 });
    while ((await worker.tick()) > 0);
  };
  const org = await harness.addOrganisation(wired.identity, "acme", "Acme Fintech");
  await harness.addStaff(wired.identity, org, "owner@acme.test", "owner");
  await sql.query("UPDATE organisations SET verified_at = now(), verified_by = 'test' WHERE id = 'acme'", []);
  await db.exec("SET ROLE parikshaa_app");
  owner = await harness.signIn(app, "owner@acme.test");
  company = (await wired.identity.getOrganisation(org)).publicId;

  // The page's own calls, answered by the API itself.
  vi.stubGlobal("fetch", async (input: string, init: RequestInit = {}) => {
    const answer = await app.inject({
      method: init.method ?? "GET",
      url: input.replace(/^\/api/, ""),
      headers: Object.fromEntries(new Headers(init.headers)),
      ...(typeof init.body === "string" ? { payload: init.body } : {}),
    });
    return new Response(answer.payload, { status: answer.statusCode, headers: { "content-type": answer.headers["content-type"] ?? "application/json" } });
  });
}, 120_000);

afterAll(async () => {
  await app?.close();
  await db?.close();
  vi.unstubAllGlobals();
  fresh();
});

/** A page as it opens: nothing kept from the one before but the session. */
function open(path: string): void {
  cleanup();
  at(path);
  renderHire();
}
const heading = (name: string) => screen.findByRole("heading", { level: 1, name }, { timeout: 10_000 });

describe("the candidate's road, on the real API", () => {
  it(
    "goes from the job's page to an accepted offer",
    async () => {
      const user = userEvent.setup({ delay: null });
      await ask(owner, "POST", "/exams", {
        id: "sql",
        title: "SQL test",
        questions: [{ id: "q1", kind: "mcq", stem: "2 + 2?", maxScore: 1, rubric: [], options: ["3", "4"], correctIndex: 1 }],
        policy: { durationMs: 3_600_000, allowRevision: true, vivaTriggerRatio: 0.99 },
      });
      const made = (
        await ask(owner, "POST", "/hire/jobs", {
          title: "Data analyst",
          location: "Pune",
          description: "Own the weekly numbers.",
          questions: [{ id: "sql", text: "Years with SQL", kind: "number", required: true, knockout: { min: 1 } }],
          rounds: [
            { kind: "assessment", title: "Online test", config: { examId: "sql", daysToComplete: 2, aiRule: "off" } },
            { kind: "offer", title: "Offer", config: {} },
          ],
        })
      ).json() as unknown as { id: string };
      const job = (await ask(owner, "POST", `/hire/jobs/${made.id}/publish`)).json() as unknown as { publicCode: string };

      // The job, signing in, the resume, applying.
      open(`/jobs/${company}.${job.publicCode}?src=linkedin`);
      await heading("Data analyst");
      expect(screen.getByText("Verified")).toBeInTheDocument();
      expect(screen.getByText("AI off")).toBeInTheDocument();
      await user.click(screen.getByRole("link", { name: "Apply" }));
      await user.type(await screen.findByLabelText("Email"), `${EMAIL}{Enter}`);
      await user.type(await screen.findByLabelText("Six-digit code"), `${code()}{Enter}`);
      await user.type(await screen.findByLabelText("Name"), "Asha Rao");
      const { strToU8, zipSync } = await import("fflate");
      const word = zipSync({
        "[Content_Types].xml": strToU8('<Types><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>'),
        "word/document.xml": strToU8("<w:document><w:body><w:p><w:r><w:t>Asha Rao. Built the weekly sales report in SQL.</w:t></w:r></w:p></w:body></w:document>"),
      });
      await user.upload(screen.getByTestId("resume-file"), new File([new Uint8Array(word)], "asha-rao.docx"));
      expect(await screen.findByText("asha-rao.docx", {}, { timeout: 10_000 })).toBeInTheDocument();
      expect(await screen.findByText(/^Added/)).toBeInTheDocument();
      await user.click(screen.getByRole("button", { name: "Next" }));
      await user.type(await screen.findByLabelText("Years with SQL"), "2");
      await user.click(screen.getByRole("radio", { name: "Yes" }));
      await user.click(screen.getByRole("button", { name: "Next" }));
      expect((await screen.findByRole("list", { name: "The notice" })).textContent).toContain("Acme Fintech is hiring for this job");
      await user.click(screen.getByRole("checkbox", { name: /I am 18 or older/ }));
      await user.click(screen.getByRole("button", { name: "Send application" }));

      // With the team: no test yet, so nothing to press.
      await heading("Online test: with the team");
      const id = window.location.pathname.split("/")[2]!;
      expect(screen.queryByRole("link", { name: /test/i })).not.toBeInTheDocument();

      // The company sends the test.
      await ask(owner, "POST", `/hire/jobs/${made.id}/applications/send-test`, { ids: [id] });
      const token = sessionStorage.getItem("parikshaa.candidate")!;
      const { test } = (await ask(token, "GET", `/candidate/applications/${id}`)).json() as unknown as { test: { closesAt: string } };
      open("/my");
      expect(await screen.findByText("1 so far. 1 waiting for you.")).toBeInTheDocument();
      expect(screen.getByRole("link", { name: "Take the test: Data analyst at Acme Fintech" })).toHaveAttribute("href", `/my/${id}/test`);
      open(`/my/${id}`);
      await heading("Your turn: online test");
      expect(screen.getAllByText(`Open until ${day(test.closesAt)}, ${time(test.closesAt)} India time. Start whenever you are ready.`)).toHaveLength(2);
      await waitFor(() => expect(within(screen.getByRole("list", { name: "Before you begin" })).getAllByRole("listitem").map((li) => li.textContent)).toEqual([`Private to ${EMAIL}`, "60 minutes", "AI off"]));

      // They begin it, and hand it in.
      const attempt = (await ask(token, "POST", `/candidate/applications/${id}/test`, {})).json() as unknown as { token: string };
      await settle();
      open(`/my/${id}`);
      await heading("Online test: in progress");
      expect(screen.getByRole("link", { name: "Go on with the test" })).toBeInTheDocument();
      await ask(attempt.token, "POST", "/attempts/me/answers", { questionId: "q1", answer: "1" });
      await ask(attempt.token, "POST", "/attempts/me/submit");
      await settle();
      open(`/my/${id}`);
      await heading("Online test: with the team");
      expect(document.body).not.toHaveTextContent(/score|marks|integrity/i);

      // Moved on, and an offer made.
      await ask(owner, "POST", `/hire/jobs/${made.id}/applications/move`, { ids: [id], to: "next" });
      open(`/my/${id}`);
      await heading("With the team");
      const on = (days: number) => new Date(Date.now() + days * DAY).toISOString().slice(0, 10);
      const [expiresOn, joiningDate] = [on(5), on(30)];
      await ask(owner, "POST", `/hire/applications/${id}/offer`, { ctcLpa: 18, joiningDate, expiresOn, location: "Pune" });
      open(`/my/${id}`);
      await heading("You have an offer");
      expect(screen.getAllByText(`Answer by ${day(expiresOn)}.`)).toHaveLength(2);
      expect(screen.getByRole("link", { name: "Read the offer" })).toHaveAttribute("href", `/my/${id}/offer`);
      // Pay is said on the offer itself, opened signed in, and not here.
      expect(document.body).not.toHaveTextContent(/18 lakh/);

      const offer = (await ask(token, "GET", `/candidate/applications/${id}/offer`)).json() as unknown as { id: string };
      await ask(token, "POST", "/candidate/step-up");
      await ask(token, "POST", `/candidate/applications/${id}/offer/answer`, { offerId: offer.id, accept: true, code: code() });
      open(`/my/${id}`);
      await heading("Offer accepted");
      expect(screen.getAllByText(new RegExp(`You join on ${day(joiningDate)}\\.`)).length).toBeGreaterThan(0);
      expect(screen.getByRole("link", { name: "Offer and joining" })).toBeInTheDocument();
      open("/my");
      expect(await screen.findByText("1 so far. Nothing for you to do now.")).toBeInTheDocument();
    },
    120_000,
  );
});
