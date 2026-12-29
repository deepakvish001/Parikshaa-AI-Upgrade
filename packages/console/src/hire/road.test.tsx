// @vitest-environment hire-road
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { cleanup, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactNode } from "react";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { ToastProvider } from "@parikshaa/brand/ui";
import { ConsoleClient } from "../api.ts";
import { OperatorPanel } from "../components/Operator.tsx";
import { HireApp } from "./HireApp.tsx";
import { dateIn } from "./when.ts";

/**
 * Hiring's deciding pages and the operator's, on the real API with its database in memory (packages/api/src/testing/
 * harness.ts), as web/src/hire/road.test.tsx does for the candidate. The other tests answer with data made up for them;
 * here every word on the page comes from the server. What the candidate does goes straight to the API.
 */

interface Answer {
  readonly statusCode: number;
  readonly payload: string;
  readonly headers: Record<string, string | undefined>;
  json(): never;
}
interface Api {
  inject(request: { method: string; url: string; headers?: Record<string, string>; payload?: unknown }): Promise<Answer>;
  close(): Promise<void>;
}
interface Database {
  exec(sql: string): Promise<unknown>;
  close(): Promise<void>;
}
interface Identity {
  getOrganisation(id: string): Promise<{ publicId: string }>;
  setPendingTotp(id: string, secret: string): Promise<unknown>;
  enableTotp(id: string, step: number, codes: string[]): Promise<unknown>;
}
interface Harness {
  freshDatabase(): Promise<Database>;
  wire(sql: unknown, options: object): Promise<{ app: Api; handlers: { webhook: unknown }; identity: Identity; hireTests: { tick(): Promise<{ marked: number }> } }>;
  addOrganisation(identity: unknown, id: string, name: string): Promise<string>;
  addStaff(identity: unknown, org: string, email: string, role: string, name?: string): Promise<string>;
  signIn(app: Api, email: string): Promise<string>;
}
// By address alone: the console's typecheck has no business inside the API's source.
const source = <T,>(path: string): Promise<T> => import(/* @vite-ignore */ `${process.cwd()}/../${path}`) as Promise<T>;

const sent: { readonly to: string; readonly subject: string }[] = [];
let app: Api;
let db: Database;
let company: string;
let settle: () => Promise<void>;
let marking: () => Promise<{ marked: number }>;
/** How far the API's clock is ahead of ours. */
let ahead = 0;
const staff: Record<string, string> = {};

const call = (token: string | null, method: string, url: string, payload?: unknown): Promise<Answer> =>
  app.inject({ method, url, ...(token === null ? {} : { headers: { authorization: `Bearer ${token}` } }), ...(payload === undefined ? {} : { payload }) });
const ask = async <T,>(token: string | null, method: string, url: string, payload?: unknown): Promise<T> => {
  const answer = await call(token, method, url, payload);
  expect(answer.statusCode, `${method} ${url}: ${answer.payload.slice(0, 400)}`).toBeLessThan(300);
  return answer.json() as T;
};
const code = (email: string): string => /^(\d{6}) is/.exec(sent.filter((m) => m.to === email && /^\d{6} is/.test(m.subject)).at(-1)!.subject)![1]!;

async function job(rounds: readonly object[], over: object = {}) {
  const made = await ask<{ id: string }>(staff["owner"]!, "POST", "/hire/jobs", { title: "Backend engineer", location: "Pune", skillsMust: ["Go"], description: "Own the payments service.", rounds: [...rounds, { kind: "offer", title: "Offer", config: {} }], ...over });
  return ask<{ id: string; publicCode: string | null; status: string; rounds: { id: string }[] }>(staff["owner"]!, "POST", `/hire/jobs/${made.id}/publish`);
}
async function applicant(name: string, email: string, phone: string, jobCode: string): Promise<{ token: string; id: string }> {
  await ask(null, "POST", "/candidate/code", { email });
  const { token } = await ask<{ token: string }>(null, "POST", "/candidate/verify", { email, code: code(email), keep: true });
  await ask(token, "PUT", "/candidate/profile", { name, phone, details: {} });
  const { strToU8, zipSync } = await import("fflate");
  const docx = zipSync({
    "[Content_Types].xml": strToU8('<Types><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>'),
    "word/document.xml": strToU8(`<w:document><w:body><w:p><w:r><w:t>${name}. Built a ledger in Go. ${email}</w:t></w:r></w:p></w:body></w:document>`),
  });
  await ask(token, "PUT", "/candidate/resume", { name: "cv.docx", file: Buffer.from(docx).toString("base64") });
  const page = await ask<{ notice: { hash: string } }>(null, "GET", `/hire/public/jobs/${company}/${jobCode}`);
  const { id } = await ask<{ id: string }>(token, "POST", "/candidate/applications", { company, code: jobCode, noticeHash: page.notice.hash, adult: true });
  return { token, id };
}

beforeAll(async () => {
  const [harness, { OutboxStore, pgliteExecutor }, { fakeModel }, { DeliveryWorker }] = await Promise.all([
    source<Harness>("api/src/testing/harness.ts"),
    source<{ OutboxStore: new (sql: unknown) => unknown; pgliteExecutor(db: Database): unknown }>("store/src/index.ts"),
    source<{ fakeModel(): { client: unknown } }>("api/src/fake-model.ts"),
    source<{ DeliveryWorker: new (options: object) => { tick(): Promise<number> } }>("api/src/delivery.ts"),
  ]);
  db = await harness.freshDatabase();
  const sql = pgliteExecutor(db);
  const wired = await harness.wire(sql, { client: fakeModel().client, mailer: { send: async (m: (typeof sent)[number]) => void sent.push(m) }, operators: ["ops@parikshaa.test"], now: () => Date.now() + ahead });
  marking = () => wired.hireTests.tick();
  app = wired.app;
  settle = async () => {
    const worker = new DeliveryWorker({ outbox: new OutboxStore(sql), handlers: { webhook: wired.handlers.webhook }, now: () => Date.now() + ahead + 3_600_000 });
    while ((await worker.tick()) > 0);
  };
  const acme = await harness.addOrganisation(wired.identity, "acme", "Acme Fintech");
  await harness.addStaff(wired.identity, acme, "owner@acme.test", "owner", "Nisha Rao");
  await harness.addStaff(wired.identity, acme, "reviewer@acme.test", "reviewer", "Ravi Reviewer");
  const home = await harness.addOrganisation(wired.identity, "parikshaa", "Parikshaa");
  const ops = await harness.addStaff(wired.identity, home, "ops@parikshaa.test", "owner", "Ops");
  await db.exec("SET ROLE parikshaa_app");
  for (const who of ["owner@acme.test", "reviewer@acme.test", "ops@parikshaa.test"]) staff[who.split("@")[0]!] = await harness.signIn(app, who);
  // The second factor, set in the store after signing in: how it is enrolled is the API's own test.
  await wired.identity.setPendingTotp(ops, "sealed");
  await wired.identity.enableTotp(ops, 0, []);
  company = (await wired.identity.getOrganisation(acme)).publicId;

  vi.stubGlobal("fetch", async (input: string, init: RequestInit = {}) => {
    const answer = await app.inject({ method: init.method ?? "GET", url: input.replace(/^\/api/, ""), headers: Object.fromEntries(new Headers(init.headers)), ...(typeof init.body === "string" ? { payload: init.body } : {}) });
    return new Response(answer.payload, { status: answer.statusCode, headers: { "content-type": answer.headers["content-type"] ?? "application/json" } });
  });
}, 120_000);

afterAll(async () => {
  cleanup();
  await app?.close();
  await db?.close();
  vi.unstubAllGlobals();
});

const user = userEvent.setup({ delay: null });
/** A page opened afresh, nothing kept from the one before. */
const drawn = (page: ReactNode) => {
  cleanup();
  render(
    <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
      <ToastProvider>{page}</ToastProvider>
    </QueryClientProvider>,
  );
};
async function hiring(address: string, who = "owner"): Promise<void> {
  const client = new ConsoleClient(staff[who]!);
  // The page before takes its address out as it goes.
  cleanup();
  window.history.replaceState(null, "", `/console/${address}`);
  drawn(<HireApp client={client} me={await client.me()} />);
}
const operator = async (tab: string) => {
  drawn(<OperatorPanel client={new ConsoleClient(staff["ops"]!)} />);
  await user.click(screen.getByRole("tab", { name: tab }));
};
const dialog = () => within(screen.getByRole("dialog"));
const closed = () => waitFor(() => expect(screen.queryByRole("dialog")).toBeNull(), { timeout: 10_000 });
const button = (name: string | RegExp) => screen.findByRole("button", { name }, { timeout: 10_000 });
const text = (words: string | RegExp) => screen.findByText(words, {}, { timeout: 10_000 });

describe("the operator, on the real API", () => {
  it(
    "reads a held job, checks the company, decides a complaint, and helps a candidate",
    async () => {
      const held = await job([], { title: "Dispatch trainee", description: "A training fee of Rs 1500 is payable on joining." });
      expect(held.status).toBe("held");
      await operator("Hiring");
      await user.click(await button("1 job held for its wording"));
      const card = await screen.findByRole("article", { name: "Dispatch trainee at Acme Fintech" });
      expect(card).toHaveTextContent("The job's wording asks applicants for money.");
      await user.click(within(card).getByRole("button", { name: "Send it back" }));
      await user.type(dialog().getByLabelText("What to change (the company reads this)"), "Take out the training fee");
      await user.click(dialog().getByRole("button", { name: "Send it back" }));
      await text("Nothing waiting.");
      expect(await ask(staff["owner"]!, "GET", `/hire/jobs/${held.id}`)).toMatchObject({ status: "draft", heldReason: "Take out the training fee" });

      // Is it real? Refused first, in the server's words.
      await operator("Hiring companies");
      await user.click(await button("Acme Fintech"));
      await user.type(screen.getByLabelText("Website"), "acme.example");
      await user.type(screen.getByLabelText("GSTIN or CIN, in the company's name"), "12345");
      await user.click(screen.getByLabelText("We spoke to the owner"));
      await user.click(await button("Mark as checked"));
      expect(await screen.findByRole("alert")).toHaveTextContent("Give the company's GSTIN or CIN, as it is registered");
      await user.clear(screen.getByLabelText("GSTIN or CIN, in the company's name"));
      await user.type(screen.getByLabelText("GSTIN or CIN, in the company's name"), "27aapfu0939f1zv");
      await user.click(await button("Mark as checked"));
      expect((await text("GSTIN or CIN found, name matches")).closest("li")).toHaveTextContent("27AAPFU0939F1ZV");

      const open = await job([], { title: "Data analyst" });
      await ask(null, "POST", `/hire/public/jobs/${company}/${open.publicCode}/report`, { reason: "not_as_said", note: "The call was about field sales." });
      await operator("Complaints");
      const complaint = await screen.findByRole("article", { name: "Data analyst at Acme Fintech" });
      expect(complaint).toHaveTextContent("The call was about field sales.");
      expect(complaint).toHaveTextContent("1 person, first on");
      await user.click(within(complaint).getByRole("button", { name: "Take it down" }));
      await user.type(dialog().getByLabelText("Why (the company reads this)"), "The job is not what it says");
      await user.click(dialog().getByRole("button", { name: "Take it down" }));
      await text("Nothing waiting.");
      expect(await ask(staff["owner"]!, "GET", `/hire/jobs/${open.id}`)).toMatchObject({ status: "closed", takenDown: { reason: "The job is not what it says" } });

      const other = await job([], { title: "Tester" });
      await applicant("Isha Sen", "isha@example.com", "9811111111", other.publicCode!);
      await operator("Find a candidate");
      const look = async (email: string) => {
        await user.clear(await screen.findByLabelText("Their email, in full"));
        await user.type(screen.getByLabelText("Their email, in full"), email);
        await user.clear(screen.getByLabelText("Why you need to look"));
        await user.type(screen.getByLabelText("Why you need to look"), "asked us to delete the account");
        await user.click(screen.getByRole("button", { name: "Look up" }));
      };
      await look("nobody@example.com");
      await text("Nobody has an account with that address.");
      await look("isha@example.com");
      await text(/^1 application at 1 company\./);
      await user.click(await button("Sign out everywhere"));
      await text(/Not signed in anywhere\./);
      await user.click(await button("Erase"));
      await user.type(dialog().getByLabelText("Type their email to go on"), "isha@example.com");
      await user.click(dialog().getByRole("button", { name: "Erase" }));
      await closed();
      await look("isha@example.com");
      await text("Nobody has an account with that address.");

      await operator("Week by week");
      expect(within(await screen.findByRole("table")).getAllByRole("row")).toHaveLength(13);
    },
    120_000,
  );
});

describe("the company, on the real API", () => {
  it(
    "goes from two applicants with one phone to one hired",
    async () => {
      const j = await job([
        { kind: "ai_interview", title: "AI interview", config: { questions: 2, minutes: 20, daysToComplete: 2 } },
        { kind: "interview", title: "Live interview", config: { minutes: 60, criteria: ["Go", "Design"] } },
        { kind: "final_check", title: "Final check", config: { minutes: 15, criteria: ["Own code"] } },
      ]);
      const asha = await applicant("Asha Rao", "asha@example.com", "9876543210", j.publicCode!);
      const bela = await applicant("Bela Iyer", "bela@example.com", "9876543210", j.publicCode!);
      await settle();
      const next = (to = "next") => ask<{ refused: unknown[] }>(staff["owner"]!, "POST", `/hire/jobs/${j.id}/applications/move`, { ids: [asha.id], to });
      const tab = (name: string) => hiring(`?hire=${j.id}&application=${asha.id}&tab=${name}`);

      // Two applications, one phone: a sign on both. A person looks, and says why it is fair.
      await hiring("?hire=integrity");
      const list = await screen.findByRole("region", { name: "Applicants with a sign" });
      expect(within(list).getAllByRole("link").map((a) => a.textContent)).toEqual(expect.arrayContaining([expect.stringContaining("Asha Rao"), expect.stringContaining("Bela Iyer")]));
      expect(await next()).toMatchObject({ refused: [{ reason: "override_needs_reason" }] });
      await user.click(within(list).getByRole("link", { name: /Asha Rao/ }));
      expect((await text(/The same phone number is on the application of another applicant here/)).closest("li")).toHaveTextContent("On record");
      // Asked, answered on their own page, and read here.
      await user.click(await button("Ask a question"));
      await user.click(dialog().getByRole("button", { name: "Send the question" }));
      await closed();
      await text(/They have been asked, and can answer until/);
      const [question] = (await ask<{ questions: { id: string; question: string }[] }>(asha.token, "GET", `/candidate/applications/${asha.id}`)).questions;
      expect(question).toMatchObject({ question: "Did someone help you with your application? Tell us who, and how.", open: true });
      await ask(asha.token, "POST", `/candidate/applications/${asha.id}/questions/${question!.id}/answer`, { answer: "My sister typed it with me." });
      await hiring(`?hire=${j.id}&application=${asha.id}&page=case`);
      await text('"My sister typed it with me."');
      await user.click(screen.getByRole("radio", { name: /^Genuine/ }));
      await user.type(screen.getByLabelText("Why: what you saw"), "Two sisters share one phone at home");
      await user.click(await button("Save"));
      await text("Found genuine.");

      // The AI interview: sent, held, read by the AI, then marked by a person.
      await ask(staff["owner"]!, "POST", `/hire/jobs/${j.id}/applications/send-ai-interview`, { ids: [asha.id] });
      await tab("ai");
      await text(/It is sent\. Asha has not begun yet\./);
      let room = await ask<{ status: string }>(asha.token, "POST", `/candidate/applications/${asha.id}/ai-interview/start`);
      for (let n = 0; n < 12 && room.status !== "done"; n++) room = await ask(asha.token, "POST", `/candidate/applications/${asha.id}/ai-interview/answer`, { text: `I would lock the row first, answer ${n}` });
      expect(room.status).toBe("done");
      await tab("ai");
      const talk = await screen.findByRole("region", { name: "The conversation" }, { timeout: 10_000 });
      expect(talk).toHaveTextContent("I would lock the row first, answer 0");
      await user.click(await button("Yes"));
      await user.click(await button("I agree"));
      expect(await screen.findByRole("region", { name: "Your team's marks" })).toHaveTextContent("Would take them onYes");
      await next();

      // Times offered, one chosen, held and scored.
      await hiring("?hire=interviews");
      await user.click(await button("Arrange: Asha Rao"));
      await user.click(await button("Offer times"));
      expect(await dialog().findByRole("checkbox", { name: "Nisha Rao (you)" })).toBeChecked();
      await user.click(dialog().getByRole("button", { name: "Send times" }));
      await closed();
      await text("Times they can choose from:");
      const times = await ask<{ slots: string[] }>(asha.token, "GET", `/candidate/applications/${asha.id}/interview`);
      expect(times.slots).toHaveLength(3);
      await ask(asha.token, "POST", `/candidate/applications/${asha.id}/interview/choose`, { slot: times.slots[0] });
      await tab("live");
      await text("Booked");
      await user.click(await button("Go: 4 of 5"));
      await user.click(await button("Design: 5 of 5"));
      await user.click(await button("Strong yes"));
      await user.click(within(screen.getByRole("region", { name: "Your scorecard" })).getByRole("button", { name: "Save" }));
      await text("Held. Move them on, or stop here.");
      expect(within(await screen.findByRole("row", { name: /^Go/ })).getAllByRole("cell").map((c) => c.textContent)).toEqual(["Go", "4 of 5"]);
      await next();

      // No offer before the final check. It is booked, and says who came.
      await tab("live");
      await user.click(await button("Book a time"));
      await user.click(dialog().getByRole("button", { name: "Book it" }));
      await closed();
      await text("There is no test of theirs to compare with. Ask to see a photo ID.");
      await user.click(await button("Same person"));
      await user.click(await button("Own code: 5 of 5"));
      await user.click(await button("Yes"));
      await user.click(within(screen.getByRole("region", { name: "Your scorecard" })).getByRole("button", { name: "Save" }));
      await text("Held. Move them on, or stop here.");
      await next();

      await hiring(`?hire=${j.id}&page=compare&ids=${asha.id},${bela.id}`);
      const side = await screen.findByRole("table");
      expect(within(side).getByRole("row", { name: /^Live interview/ })).toHaveTextContent("90");
      expect(within(side).getByRole("row", { name: /^Integrity/ })).toHaveTextContent("Cleared");

      // The offer: refused in the server's words, made, accepted, hired.
      await tab("offer");
      const pay = await screen.findByLabelText("Pay a year, all included, in lakh", {}, { timeout: 10_000 });
      await user.type(pay, "18");
      await user.type(screen.getByLabelText("Note to the candidate"), "Pay a deposit of Rs 5000 to confirm.");
      await user.click(await button("Send offer"));
      await user.click(dialog().getByRole("button", { name: "Send offer" }));
      expect(await dialog().findByRole("alert")).toHaveTextContent("An offer cannot ask the candidate for money");
      await user.click(dialog().getByRole("button", { name: "Change it" }));
      await user.clear(screen.getByLabelText("Note to the candidate"));
      await user.click(await button("Send offer"));
      await user.click(dialog().getByRole("button", { name: "Send offer" }));
      await closed();
      await text("Waiting for an answer");
      const offer = await ask<{ id: string; expiresOn: string; ctcLpa: number }>(asha.token, "GET", `/candidate/applications/${asha.id}/offer`);
      expect(offer).toMatchObject({ ctcLpa: 18, expiresOn: dateIn(7) });
      await ask(asha.token, "POST", "/candidate/step-up");
      await ask(asha.token, "POST", `/candidate/applications/${asha.id}/offer/answer`, { offerId: offer.id, accept: true, code: code("asha@example.com") });
      await tab("offer");
      await user.click(await button("Mark as hired"));
      await user.click(dialog().getByRole("button", { name: "Mark as hired" }));
      await text("The seat is filled.");

      await hiring("?hire=offers");
      expect(await screen.findByRole("region", { name: "Hired" })).toHaveTextContent("Asha Rao");
      await hiring(`?hire=${j.id}&page=report`);
      expect(within(await screen.findByRole("region", { name: "Offers" })).getByText("Hired").closest("li")).toHaveTextContent("Hired1");
      expect(screen.getByText(/^with a sign/).parentElement).toHaveTextContent("2 cases");
      expect(screen.getByRole("region", { name: "Where people stop" })).toHaveTextContent("Applied2");

      // Settings: a shorter time is asked first, then the server's own number.
      await hiring("?hire=settings");
      const days = await screen.findByLabelText("Days");
      await user.clear(days);
      await user.type(days, "90{Enter}");
      await user.click(dialog().getByRole("button", { name: "Shorten it" }));
      await closed();
      expect(await ask(staff["owner"]!, "GET", "/hire/settings")).toMatchObject({ keepDays: 90, ownKeepDays: 90 });
    },
    120_000,
  );

  it(
    "reads a watched test: its answers, its photos and what the browser noted",
    async () => {
      const jpeg = (fill: number) => Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.alloc(400, fill)]).toString("base64");
      vi.stubGlobal("URL", Object.assign(URL, { createObjectURL: () => "blob:photo", revokeObjectURL: () => undefined }));
      await ask(staff["owner"]!, "POST", "/exams", {
        id: "java",
        title: "Java test",
        questions: [
          { id: "q1", kind: "mcq", stem: "2 + 2?", maxScore: 1, rubric: [], options: ["3", "4"], correctIndex: 1 },
          { id: "q2", kind: "mcq", stem: "3 + 3?", maxScore: 1, rubric: [], options: ["6", "5"], correctIndex: 0 },
        ],
        policy: { durationMs: 3_600_000, allowRevision: true, vivaTriggerRatio: 0.99, proctoring: { identity: true, snapshotEverySeconds: 60, browserEvents: true } },
      });
      const j = await job([{ kind: "assessment", title: "Online test", config: { examId: "java", daysToComplete: 2, aiRule: "off" } }], { title: "Java developer" });
      const ravi = await applicant("Ravi Nair", "ravi@example.com", "9822222222", j.publicCode!);
      await ask(staff["owner"]!, "POST", `/hire/jobs/${j.id}/applications/send-test`, { ids: [ravi.id] });
      const address = `?hire=${j.id}&application=${ravi.id}&tab=test`;
      await hiring(address);
      await text("Ravi has not taken the test yet. Sent.");

      const attempt = await ask<{ token: string }>(ravi.token, "POST", `/candidate/applications/${ravi.id}/test`, { camera: true });
      await ask(attempt.token, "POST", "/attempts/me/identity", { selfie: jpeg(1), id: jpeg(2) });
      await ask(attempt.token, "POST", "/attempts/me/snapshots", { image: jpeg(5) });
      await ask(attempt.token, "POST", "/attempts/me/proctor-events", { events: ["tab_hidden"] });
      await ask(attempt.token, "POST", "/attempts/me/answers", { questionId: "q1", answer: "1" });
      await ask(attempt.token, "POST", "/attempts/me/answers", { questionId: "q2", answer: "1" });
      await ask(attempt.token, "POST", "/attempts/me/submit");
      await settle();
      await hiring(address);
      await screen.findByRole("region", { name: "Answers" }, { timeout: 10_000 });
      // Every answer has its key: it is marked by itself a while after, with nobody asking.
      const score = async () => (await ask<{ results: { score: number | null }[] }>(staff["owner"]!, "GET", `/hire/applications/${ravi.id}`)).results[0]!.score;
      expect(await score()).toBeNull();
      await text("Handed in, and being marked.");
      expect(screen.queryByRole("button", { name: "Mark it now" })).toBeNull();
      ahead += 16 * 60_000;
      expect((await marking()).marked).toBe(1);
      await settle();
      await hiring(address);
      expect((await text("1 of 2 marks")).parentElement).toHaveTextContent("50%");
      const marked = await screen.findByRole("region", { name: "Answers" });
      expect(within(marked).getByText("1. 2 + 2?").closest("details")).toHaveTextContent("1 of 14");
      expect(within(marked).getByText("2. 3 + 3?").closest("details")).toHaveTextContent("0 of 15");
      expect(await score()).toBe(50);
      const photos = await screen.findByRole("region", { name: "Photos from the test" });
      await waitFor(() => expect(within(photos).getAllByRole("img")).toHaveLength(3));
      expect(screen.getByRole("region", { name: "What the browser noted" })).toHaveTextContent("Left the test's tab1");
    },
    120_000,
  );

  it(
    "marks the tests of those chosen that wait for a person, after saying what is read",
    async () => {
      await ask(staff["owner"]!, "POST", "/exams", {
        id: "read",
        title: "Read by someone",
        questions: [
          { id: "q1", kind: "mcq", stem: "2 + 2?", maxScore: 1, rubric: [], options: ["3", "4"], correctIndex: 1 },
          { id: "q2", kind: "code", stem: "Find a duplicate.", maxScore: 10, rubric: [{ id: "r1", description: "Finds it", weight: 1 }], language: "python" },
        ],
        policy: { durationMs: 3_600_000, allowRevision: true, vivaTriggerRatio: 0.99 },
      });
      const j = await job([{ kind: "assessment", title: "Online test", config: { examId: "read", daysToComplete: 2, aiRule: "off" } }], { title: "Python developer" });
      const people = [await applicant("Sana Ali", "sana@example.com", "9833333333", j.publicCode!), await applicant("Tara Bose", "tara@example.com", "9844444444", j.publicCode!)];
      await ask(staff["owner"]!, "POST", `/hire/jobs/${j.id}/applications/send-test`, { ids: people.map((p) => p.id) });
      for (const p of people) {
        const { token } = await ask<{ token: string }>(p.token, "POST", `/candidate/applications/${p.id}/test`, {});
        await ask(token, "POST", "/attempts/me/answers", { questionId: "q1", answer: "1" });
        await ask(token, "POST", "/attempts/me/answers", { questionId: "q2", answer: "print(1)" });
        await ask(token, "POST", "/attempts/me/submit");
      }
      await settle();
      ahead += 16 * 60_000;
      expect((await marking()).marked).toBe(0);
      const scores = () => Promise.all(people.map(async (p) => (await ask<{ results: { score: number | null }[] }>(staff["owner"]!, "GET", `/hire/applications/${p.id}`)).results[0]!.score));
      expect(await scores()).toEqual([null, null]);

      await hiring(`?hire=${j.id}`);
      for (const name of ["Sana Ali", "Tara Bose"]) await user.click(await screen.findByRole("checkbox", { name: `Choose ${name}` }, { timeout: 10_000 }));
      await user.click(await button("More for those chosen"));
      await user.click(screen.getByRole("menuitem", { name: "Mark the test (2)" }));
      await text(/The AI reads the answers that have no key and no tests/);
      await user.click(await button("Mark 2 tests"));
      await text(/2 tests marked\./);
      await closed();
      await settle();
      for (const s of await scores()) expect(s).toEqual(expect.any(Number));
    },
    120_000,
  );
});
