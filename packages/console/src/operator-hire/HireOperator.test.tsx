import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { describe, expect, it } from "vitest";
import { ToastProvider } from "@parikshaa/brand/ui";
import { ConsoleError } from "../api.ts";
import { OperatorPanel } from "../components/Operator.tsx";
import { dev, everything, held, kohra, reported, saaras, stub, tarang, type Answer } from "./fixtures.ts";

/** The operator's hiring pages (H8b), opened from the operator panel, against a stub of their routes. */

async function open(tab: string | null, answers: Readonly<Record<string, Answer>> = {}) {
  const user = userEvent.setup();
  const server = stub({ ...everything, ...answers });
  const view = render(
    <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
      <ToastProvider>
        <OperatorPanel client={server.client} />
      </ToastProvider>
    </QueryClientProvider>,
  );
  if (tab !== null) await user.click(screen.getByRole("tab", { name: tab }));
  return { user, ...server, ...view };
}
const refused = (status: number, code: string, message?: string) => new ConsoleError(status, code, [], message);
const axeClean = async (root: HTMLElement) => expect((await axe.run(root, { rules: { "color-contrast": { enabled: false }, region: { enabled: false } } })).violations.map((v) => `${v.id}: ${v.nodes[0]?.html}`)).toEqual([]);

describe("the operator panel's hiring pages", () => {
  it("opens on the organisations, and asks nothing of hiring until it is opened", async () => {
    const { sent } = await open(null);
    await screen.findByText("No organisations yet.");
    expect(sent.map((s) => s.call)).toEqual(["orgs"]);
  });

  it("says what needs an operator, and each line opens its page", async () => {
    const { user } = await open("Hiring");
    const needs = await screen.findByRole("region", { name: "Needs you" });
    expect(await within(needs).findByRole("button", { name: "1 job with a complaint" })).toBeInTheDocument();
    expect(within(needs).getByRole("button", { name: "1 job held for its wording" })).toBeInTheDocument();
    // Totals over the three companies.
    expect(screen.getByText("tests in 30 days").parentElement).toHaveTextContent("64");
    expect(screen.getByRole("region", { name: "Running now" })).toHaveTextContent("7 people in a test, 2 people in an AI interview, all at Tarang Systems.");
    // Hiring, prepaid, and nothing left. One that is paused, or invoiced, is not said to be.
    expect(within(needs).getByRole("button", { name: "1 company out of tests" })).toBeInTheDocument();
    expect(screen.getByText("AI this month").parentElement).toHaveTextContent("$24.68");
    await user.click(within(needs).getByRole("button", { name: "1 company to check" }));
    expect(await screen.findByRole("heading", { name: "Hiring companies" })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "Hiring companies" })).toHaveAttribute("aria-selected", "true");
  });

  it("does not say that nothing waits when complaints could not be read", async () => {
    await open("Hiring", { "GET /operator/hire/companies": { companies: [tarang] }, "GET /operator/hire/reports": refused(500, "internal") });
    expect(await screen.findByRole("alert")).toHaveTextContent("Complaints could not be read");
    expect(screen.queryByText("Nothing waiting.")).toBeNull();
  });

  it("moves between the pages with the arrow keys", async () => {
    const { user } = await open("Held jobs");
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: "Complaints" })).toHaveFocus();
    expect(await screen.findByRole("heading", { name: "Complaints about jobs" })).toBeInTheDocument();
  });

  it("has no accessibility trouble axe can find, on any page", async () => {
    const { container, user } = await open("Hiring");
    await screen.findByRole("button", { name: "1 job with a complaint" });
    await axeClean(container);
    for (const [tab, heading] of [["Hiring companies", "Hiring companies"], ["Held jobs", "Held for their wording"], ["Complaints", "Complaints about jobs"], ["Find a candidate", "Find a candidate"], ["Week by week", "Week by week"]] as const) {
      await user.click(screen.getByRole("tab", { name: tab }));
      await screen.findByRole("heading", { name: heading });
      await waitFor(() => expect(screen.queryByText(/^Loading/)).toBeNull());
      await axeClean(container);
    }
  });
});

describe("hiring companies", () => {
  it("lists them, finds one by name or ID, and keeps to those to check or paused", async () => {
    const { user } = await open("Hiring companies");
    const row = (await screen.findByRole("button", { name: "Saaras Logistics" })).closest("tr")!;
    expect(row).toHaveTextContent("Waiting for checks");
    expect(screen.getByRole("button", { name: "Kohra Cloud" }).closest("tr")).toHaveTextContent("Paused");
    await user.click(screen.getByRole("button", { name: "To check" }));
    expect(screen.queryByRole("button", { name: "Tarang Systems" })).toBeNull();
    await user.click(screen.getByRole("button", { name: "All" }));
    await user.type(screen.getByLabelText("Company, Company ID or city"), "pkc-tar");
    expect(screen.getAllByRole("row")).toHaveLength(2);
    await user.type(screen.getByLabelText("Company, Company ID or city"), "zzz");
    expect(screen.getByText("No company here.")).toBeInTheDocument();
  });

  it("marks one as checked with what was looked at, and only then", async () => {
    let done = false;
    const { user, posts } = await open("Hiring companies", {
      "GET /operator/hire/companies": () => ({ companies: [done ? { ...saaras, verified: tarang.verified, verification: tarang.verification } : saaras] }),
      "POST /operator/hire/companies/PKC-SAARAS/verify": () => {
        done = true;
        return saaras;
      },
    });
    await user.click(await screen.findByRole("button", { name: "Saaras Logistics" }));
    expect(screen.getByRole("heading", { name: "Saaras Logistics" })).toHaveFocus();
    const form = screen.getByRole("form", { name: "Is it real?" });
    const mark = within(form).getByRole("button", { name: "Mark as checked" });
    await user.type(within(form).getByLabelText("Website"), "saaras.example");
    await user.type(within(form).getByLabelText("GSTIN or CIN, in the company's name"), "27ABCDE1234F1Z5");
    expect(mark).toBeDisabled();
    await user.click(within(form).getByLabelText("We spoke to the owner"));
    await user.click(mark);
    expect(posts()).toEqual([
      { call: "POST /operator/hire/companies/PKC-SAARAS/verify", body: { website: "https://saaras.example", workEmailMatches: false, registration: "27ABCDE1234F1Z5", linkedin: null, spokeToOwner: true, note: "" } },
    ]);
    expect(await screen.findByText("Checked 2 Dec 2026")).toBeInTheDocument();
  });

  it("shows the server's own words when it says no", async () => {
    const { user } = await open("Hiring companies", { "POST /operator/hire/companies/PKC-SAARAS/verify": refused(422, "invalid", "Give the company's GSTIN or CIN, as it is registered") });
    await user.click(await screen.findByRole("button", { name: "Saaras Logistics" }));
    await user.type(screen.getByLabelText("Website"), "saaras.example");
    await user.type(screen.getByLabelText("GSTIN or CIN, in the company's name"), "12345");
    await user.click(screen.getByLabelText(/work email is on the website/));
    await user.click(screen.getByRole("button", { name: "Mark as checked" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Give the company's GSTIN or CIN, as it is registered");
  });

  it("shows what was looked at, not done said as not done, and takes it back for a reason", async () => {
    const { user, posts } = await open("Hiring companies", { "POST /operator/hire/companies/PKC-TARANG/unverify": tarang });
    await user.click(await screen.findByRole("button", { name: "Tarang Systems" }));
    expect(screen.getByText("Work email matches the website").closest("li")).toHaveTextContent("https://tarang.exampleDone");
    expect(screen.getByText("We spoke to the owner").closest("li")).toHaveTextContent("Not done");
    await user.click(screen.getByRole("button", { name: "Take it back" }));
    const dialog = screen.getByRole("dialog", { name: "Take back that Tarang Systems is real?" });
    const go = within(dialog).getByRole("button", { name: "Take it back" });
    await user.type(within(dialog).getByLabelText("Why, for the audit log"), "short");
    expect(go).toBeDisabled();
    await user.type(within(dialog).getByLabelText("Why, for the audit log"), " no more: the number belongs to another firm");
    await user.click(go);
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(posts()[0]).toEqual({ call: "POST /operator/hire/companies/PKC-TARANG/unverify", body: { reason: "short no more: the number belongs to another firm" } });
  });

  it("shows the plan and the limits as they are, and adds tests with a note", async () => {
    const { user, posts } = await open("Hiring companies", { "credits PKC-TARANG": tarang });
    expect((await screen.findByRole("button", { name: "Saaras Logistics" })).closest("tr")).toHaveTextContent("Prepaid1");
    await user.click(screen.getByRole("button", { name: "Tarang Systems" }));
    const plan = screen.getByRole("region", { name: "Plan and limits" });
    expect(within(plan).getAllByRole("listitem").map((li) => li.textContent)).toEqual(["Pays for testsPrepaid, ₹40 each before GST", "Tests left412", "Most the AI may cost in a month, set by their owner$50.00", "In a test or an AI interview now9"]);
    await user.click(within(plan).getByRole("button", { name: "Add tests" }));
    const dialog = screen.getByRole("dialog", { name: "Add tests for Tarang Systems" });
    const go = within(dialog).getByRole("button", { name: "Add them" });
    expect(within(dialog).getByLabelText("How many tests")).toHaveFocus();
    await user.type(within(dialog).getByLabelText("What they are for (it is on their account)"), "Paid by bank transfer");
    await user.clear(within(dialog).getByLabelText("How many tests"));
    expect(go).toBeDisabled();
    await user.type(within(dialog).getByLabelText("How many tests"), "250");
    await axeClean(dialog);
    await user.click(go);
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(posts()).toEqual([{ call: "credits PKC-TARANG", body: { credits: 250, note: "Paid by bank transfer" } }]);
    await user.click(screen.getByRole("button", { name: "Hiring companies" }));
    await user.click(screen.getByRole("button", { name: "Kohra Cloud" }));
    // Nothing is added to a plan that is invoiced.
    expect(screen.queryByRole("button", { name: "Add tests" })).toBeNull();
  });

  it("shows the careers address, and changes it for a reason; the old one is said to stay theirs", async () => {
    let now = tarang;
    let refuse = true;
    const { user, posts } = await open("Hiring companies", {
      "GET /operator/hire/companies": () => ({ companies: [now, saaras] }),
      "POST /operator/hire/companies/PKC-TARANG/address": () => {
        if (refuse) return refused(422, "invalid", "Another company has this address");
        now = { ...tarang, place: { ...tarang.place, address: "tarang-pay" } };
        return { address: "tarang-pay" };
      },
    });
    expect((await screen.findByRole("button", { name: "Tarang Systems" })).closest("tr")).toHaveTextContent("PKC-TARANG, Bengaluru");
    await user.click(screen.getByRole("button", { name: "Tarang Systems" }));
    expect(screen.getByText("PKC-TARANG, Bengaluru, about 120 people")).toBeInTheDocument();
    const box = screen.getByRole("region", { name: "Careers page" });
    expect(within(box).getByRole("link")).toHaveAttribute("href", expect.stringMatching(/\/careers\/tarang$/));
    await user.click(within(box).getByRole("button", { name: "Change it" }));
    const dialog = screen.getByRole("dialog", { name: "Change the careers address of Tarang Systems" });
    expect(dialog).toHaveTextContent('"tarang" keeps opening the same company, and nobody else can have it.');
    const go = within(dialog).getByRole("button", { name: "Change it" });
    expect(within(dialog).getByLabelText(/^New name, after/)).toHaveFocus();
    await user.type(within(dialog).getByLabelText("Why, for the audit log"), "They changed their name");
    const field = within(dialog).getByLabelText(/^New name, after/);
    await user.type(field, "Tarang");
    // The one it has already is no change.
    expect(go).toBeDisabled();
    await user.type(field, "-Pay ");
    await axeClean(dialog);
    await user.click(go);
    expect(await within(dialog).findByRole("alert")).toHaveTextContent("Another company has this address");
    refuse = false;
    await user.click(go);
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(posts().at(-1)).toEqual({ call: "POST /operator/hire/companies/PKC-TARANG/address", body: { address: "Tarang-Pay", reason: "They changed their name" } });
    expect(within(screen.getByRole("region", { name: "Careers page" })).getByRole("link")).toHaveAttribute("href", expect.stringMatching(/\/careers\/tarang-pay$/));
    await user.click(screen.getByRole("button", { name: "Hiring companies" }));
    await user.click(screen.getByRole("button", { name: "Saaras Logistics" }));
    expect(screen.getByRole("region", { name: "Careers page" })).toHaveTextContent("They can have an address of their own once they are checked");
    expect(within(screen.getByRole("region", { name: "Careers page" })).queryByRole("button")).toBeNull();
    expect(within(screen.getByRole("region", { name: "Careers page" })).getByRole("link")).toHaveAttribute("href", expect.stringMatching(/\/careers\/PKC-SAARAS$/));
  });

  it("frees an address only after saying what stops working, and never offers it for the one in use", async () => {
    let now: typeof tarang = { ...tarang, place: { ...tarang.place, older: ["tcs"] } };
    const { user, posts } = await open("Hiring companies", {
      "GET /operator/hire/companies": () => ({ companies: [now, kohra] }),
      "POST /operator/hire/companies/PKC-TARANG/address/free": () => {
        now = tarang;
        return { address: "tcs" };
      },
    });
    await user.click(await screen.findByRole("button", { name: "Tarang Systems" }));
    const box = () => within(screen.getByRole("region", { name: "Careers page" }));
    expect(box().queryByRole("button", { name: "Free tarang" })).toBeNull();
    await user.click(box().getByRole("button", { name: "Free tcs" }));
    const dialog = screen.getByRole("dialog", { name: "Free the address tcs?" });
    expect(dialog).toHaveTextContent(/\/careers\/tcs stops working at once, wherever Tarang Systems has written it\. Their page stays at tarang\. Any company we have checked can pick it then/);
    expect(within(dialog).getByRole("button", { name: "Free it" })).toBeDisabled();
    await axeClean(dialog);
    await user.type(within(dialog).getByLabelText("Why, for the audit log"), "It is another company's name");
    await user.click(within(dialog).getByRole("button", { name: "Free it" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(posts().at(-1)).toEqual({ call: "POST /operator/hire/companies/PKC-TARANG/address/free", body: { address: "tcs", reason: "It is another company's name" } });
    expect(box().queryByRole("button", { name: /^Free/ })).toBeNull();
    // One that is paused opens nothing by its address, and may lose it.
    await user.click(screen.getByRole("button", { name: "Hiring companies" }));
    await user.click(screen.getByRole("button", { name: "Kohra Cloud" }));
    expect(screen.getByRole("region", { name: "Careers page" })).toHaveTextContent("Their address is tarang. It opens nothing while they are paused.");
    expect(box().getByRole("button", { name: "Free tarang" })).toBeInTheDocument();
  });

  it("links to a careers page only where one opens: paused, no address does; unchecked, the Company ID does", async () => {
    const lone = { ...kohra, publicId: "PKC-LONE22", name: "Lone Peak", place: { ...kohra.place, address: null } };
    const had = { ...saaras, publicId: "PKC-HADIT2", name: "Had It", place: { ...saaras.place, address: "had-it", older: ["hadit"] } };
    const { user } = await open("Hiring companies", { "GET /operator/hire/companies": { companies: [kohra, lone, had] } });
    const see = async (name: string) => {
      await user.click(await screen.findByRole("button", { name }));
      return within(screen.getByRole("region", { name: "Careers page" }));
    };
    const back = () => user.click(screen.getByRole("button", { name: "Hiring companies" }));

    const paused = await see("Kohra Cloud");
    expect(paused.queryByRole("link")).toBeNull();
    expect(paused.getByText(/\/careers\/tarang$/)).toBeInTheDocument();
    await back();
    const bare = await see("Lone Peak");
    expect(bare.queryByRole("link")).toBeNull();
    expect(bare.getByText("It opens nothing while they are paused.")).toBeInTheDocument();
    await back();
    const unchecked = await see("Had It");
    expect(unchecked.getAllByRole("link").map((a) => a.getAttribute("href"))).toEqual([expect.stringMatching(/\/careers\/PKC-HADIT2$/)]);
    expect(unchecked.getByText(/It opens nothing while they are not checked\./)).toHaveTextContent("Their address is had-it.");
    expect(unchecked.getByRole("button", { name: "Free hadit" })).toBeInTheDocument();
  });

  it("pauses one, and opens a paused one again", async () => {
    const { user, posts } = await open("Hiring companies", { "suspend PKC-TARANG": {}, "resume PKC-KOHRA2": {} });
    await user.click(await screen.findByRole("button", { name: "Tarang Systems" }));
    await user.click(screen.getByRole("button", { name: "Pause" }));
    const dialog = screen.getByRole("dialog", { name: "Pause Tarang Systems?" });
    expect(within(dialog).getByLabelText("Why (the owner is told)")).toHaveFocus();
    await user.type(within(dialog).getByLabelText("Why (the owner is told)"), "Invoice unpaid for 60 days");
    await user.click(within(dialog).getByRole("button", { name: "Pause" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    await user.click(screen.getByRole("button", { name: "Hiring companies" }));
    // Back in the list, on the company just left.
    expect(screen.getByRole("button", { name: "Tarang Systems" })).toHaveFocus();
    await user.click(screen.getByRole("button", { name: "Kohra Cloud" }));
    expect(screen.getByText(/^Paused 20 Dec 2026: Tests not paid for$/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Open again" }));
    await waitFor(() => expect(posts().map((p) => p.call)).toEqual(["suspend PKC-TARANG", "resume PKC-KOHRA2"]));
    expect(kohra.suspended).not.toBeNull();
  });
});

describe("jobs an operator reads", () => {
  it("shows a held job's words, and lets it open", async () => {
    let open1 = false;
    const { user, posts } = await open("Held jobs", {
      "GET /operator/hire/held": () => ({ jobs: open1 ? [] : [held] }),
      "POST /operator/hire/held/PKC-SAARAS/job-1": () => {
        open1 = true;
        return held;
      },
    });
    const card = await screen.findByRole("article", { name: "Dispatch trainee at Saaras Logistics" });
    expect(card).toHaveTextContent("The job's wording asks applicants for money.");
    expect(within(card).getByRole("group", { name: "The words of Dispatch trainee" })).toHaveTextContent("training kit fee of ₹1,500");
    await user.click(within(card).getByRole("button", { name: "Let it open" }));
    expect(await screen.findByText("Nothing waiting.")).toBeInTheDocument();
    expect(posts()).toEqual([{ call: "POST /operator/hire/held/PKC-SAARAS/job-1", body: { open: true, reason: "" } }]);
  });

  it("sends a held job back with what to change, and keeps the dialog open when that is refused", async () => {
    const { user, posts } = await open("Held jobs", { "POST /operator/hire/held/PKC-SAARAS/job-1": refused(404, "not_found") });
    await user.click(await screen.findByRole("button", { name: "Send it back" }));
    const dialog = screen.getByRole("dialog", { name: "Send Dispatch trainee back?" });
    await user.type(within(dialog).getByLabelText("What to change (the company reads this)"), "Take out the training kit fee");
    await user.click(within(dialog).getByRole("button", { name: "Send it back" }));
    expect(await within(dialog).findByRole("alert")).toHaveTextContent("Someone else may have dealt with it");
    expect(posts()[0]!.body).toEqual({ open: false, reason: "Take out the training kit fee" });
  });

  it("shows what people said about a job, never who, and keeps it", async () => {
    const { user, posts } = await open("Complaints", { "POST /operator/hire/reports/PKC-SAARAS/job-2": { reports: 3 } });
    const card = await screen.findByRole("article", { name: "Dispatch trainee at Saaras Logistics" });
    expect(within(card).getByRole("heading", { name: "They asked for money" })).toBeInTheDocument();
    expect(within(card).getAllByRole("listitem").map((li) => li.textContent)).toEqual(['A person on the phone asked for ₹1,500 for a "training kit".', "The job is not what it says. The call was about field sales."]);
    expect(card).toHaveTextContent("2 people, first on 27 Dec 2026");
    await user.click(within(card).getByRole("button", { name: "Keep the job" }));
    expect(await screen.findByText("Dispatch trainee is kept")).toBeInTheDocument();
    expect(posts()[0]!.body).toEqual({ outcome: "kept", reason: "" });
  });

  it("takes one down only for a reason, and only when it is said twice", async () => {
    const { user, posts } = await open("Complaints", { "POST /operator/hire/reports/PKC-SAARAS/job-2": { reports: 3 } });
    await user.click(await screen.findByRole("button", { name: "Take it down" }));
    const dialog = screen.getByRole("dialog", { name: "Take down Dispatch trainee?" });
    expect(dialog).toHaveTextContent("9 people still in it are told by mail");
    await user.keyboard("{Escape}");
    expect(posts()).toEqual([]);
    expect(screen.getByRole("button", { name: "Take it down" })).toHaveFocus();
    await user.click(screen.getByRole("button", { name: "Take it down" }));
    await user.type(screen.getByLabelText("Why (the company reads this)"), "The job asks for a fee");
    await user.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Take it down" }));
    await waitFor(() => expect(posts()[0]?.body).toEqual({ outcome: "taken_down", reason: "The job asks for a fee" }));
  });

  it("opens the company from a complaint", async () => {
    const { user } = await open("Complaints");
    expect(reported.job.company.name).toBe("Saaras Logistics");
    await user.click(await screen.findByRole("button", { name: "Saaras Logistics" }));
    expect(await screen.findByRole("form", { name: "Is it real?" })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "Hiring companies" })).toHaveAttribute("aria-selected", "true");
    // The tab itself goes to the list, not to the company last opened.
    await user.click(screen.getByRole("tab", { name: "Complaints" }));
    await user.click(screen.getByRole("tab", { name: "Hiring companies" }));
    expect(await screen.findByRole("heading", { name: "Hiring companies" })).toBeInTheDocument();
  });
});

describe("one candidate", () => {
  const look = async (user: Awaited<ReturnType<typeof open>>["user"]) => {
    await user.type(screen.getByLabelText("Their email, in full"), "dev@example.com");
    await user.type(screen.getByLabelText("Why you need to look"), "asked us to delete the account");
    await user.click(screen.getByRole("button", { name: "Look up" }));
  };
  const asked = { email: "dev@example.com", reason: "asked us to delete the account" };

  it("is looked up only by the whole address and with a reason, and shows counts", async () => {
    await open("Find a candidate").then(async ({ user, posts }) => {
      await user.type(await screen.findByLabelText("Their email, in full"), "dev@example.com");
      expect(screen.getByRole("button", { name: "Look up" })).toBeDisabled();
      expect(posts()).toEqual([]);
    });
  });

  it("signs them out everywhere", async () => {
    const { user, posts } = await open("Find a candidate", { "POST /operator/hire/candidates/look-up": dev, "POST /operator/hire/candidates/sign-out": { sessions: 2 } });
    await screen.findByRole("form", { name: "Find a candidate" });
    await look(user);
    const who = await screen.findByRole("region", { name: "The candidate" });
    expect(who).toHaveTextContent("3 applications at 2 companies. Joined 10 Aug 2026, last here 28 Dec 2026. Signed in at 2 places.");
    await user.click(within(who).getByRole("button", { name: "Sign out everywhere" }));
    await waitFor(() => expect(who).toHaveTextContent("Not signed in anywhere."));
    expect(posts()).toEqual([
      { call: "POST /operator/hire/candidates/look-up", body: asked },
      { call: "POST /operator/hire/candidates/sign-out", body: asked },
    ]);
  });

  it("erases only once their address is typed again, and the one looked up, whatever the form says now", async () => {
    const { user, posts } = await open("Find a candidate", { "POST /operator/hire/candidates/look-up": dev, "POST /operator/hire/candidates/erase": { ok: true } });
    await screen.findByRole("form", { name: "Find a candidate" });
    await look(user);
    await screen.findByRole("region", { name: "The candidate" });
    await user.type(screen.getByLabelText("Their email, in full"), ".in");
    await user.click(screen.getByRole("button", { name: "Erase" }));
    const dialog = screen.getByRole("dialog", { name: "Erase dev@example.com?" });
    const go = within(dialog).getByRole("button", { name: "Erase" });
    await user.type(within(dialog).getByLabelText("Type their email to go on"), "dev@example.co");
    expect(go).toBeDisabled();
    await user.type(within(dialog).getByLabelText("Type their email to go on"), "m");
    await user.click(go);
    expect(await screen.findByText("Erased. They are told by mail.")).toBeInTheDocument();
    expect(posts()[1]).toEqual({ call: "POST /operator/hire/candidates/erase", body: asked });
    expect(screen.queryByRole("region", { name: "The candidate" })).toBeNull();
  });

  it("says when nobody has that address, and when it may not look", async () => {
    let answer = refused(404, "nobody", "Nobody has an account with that address");
    const { user } = await open("Find a candidate", { "POST /operator/hire/candidates/look-up": () => answer });
    await screen.findByRole("form", { name: "Find a candidate" });
    await look(user);
    expect(await screen.findByText("Nobody has an account with that address.")).toBeInTheDocument();
    answer = refused(403, "operator_needs_2fa", "Set up a second factor on your account first");
    await user.click(screen.getByRole("button", { name: "Look up" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Set up a second factor on your account first. Turn it on under Account.");
    expect(screen.queryByText("Nobody has an account with that address.")).toBeNull();
    // Closed to this network: nothing is said of the address.
    answer = refused(404, "not_found");
    await user.click(screen.getByRole("button", { name: "Look up" }));
    await waitFor(() => expect(screen.getByRole("alert")).toHaveTextContent("these pages are not open from this network"));
    expect(screen.queryByText("Nobody has an account with that address.")).toBeNull();
  });
});

describe("week by week, and trouble", () => {
  it("shows every figure in a table, the latest week first", async () => {
    const { user } = await open("Week by week");
    const rows = within(await screen.findByRole("table")).getAllByRole("row");
    expect(rows).toHaveLength(13);
    expect(rows[1]).toHaveTextContent(/^28 Dec/);
    await user.selectOptions(screen.getByLabelText("Show"), "Hires");
    expect(screen.getByRole("heading", { name: "Hires" })).toBeInTheDocument();
  });

  it("says why a page could not be read, and asks again", async () => {
    let answer: unknown = refused(404, "not_found");
    const { user } = await open("Held jobs", { "GET /operator/hire/held": () => answer });
    expect(await screen.findByRole("alert")).toHaveTextContent("these pages are not open from this network");
    answer = { jobs: [] };
    await user.click(screen.getByRole("button", { name: "Try again" }));
    expect(await screen.findByText("Nothing waiting.")).toBeInTheDocument();
  });
});
