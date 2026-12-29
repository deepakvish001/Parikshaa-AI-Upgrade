import { useQuery } from "@tanstack/react-query";
import { Circle, CircleCheck } from "lucide-react";
import { useToast } from "@parikshaa/brand/ui";
import type { ConsoleClient, Dashboard, WhoAmI } from "../api.ts";
import type { HomeTarget, StarterActions } from "../components/Home.tsx";
import { HireApi, type JobSummary } from "./hire-api.ts";
import { jobUrl } from "./hire-links.ts";
import { writeRoute, type HireRoute } from "./hire-nav.ts";

/**
 * A company's first steps on the console's own Home (HIRE-V2 §3): who it is, a job, its link, its team. Each is ticked
 * from what has been done, never by hand, and the card goes once all four are. A company account whose role cannot see
 * hiring keeps the test's four steps (Home.tsx `HirePath`), as a college keeps its own.
 *
 * It wears Home's look, not Hiring's: it stands among Home's cards.
 */
export interface HireStartProps {
  readonly client: Pick<ConsoleClient, "request" | "download">;
  readonly me: WhoAmI;
  readonly setup: Dashboard["setup"];
  readonly starter?: StarterActions | undefined;
  readonly onGo: (target: HomeTarget) => void;
  /** Open Hiring at a place. */
  readonly onHire: (address: string) => void;
}

const PUBLISHED: readonly JobSummary["status"][] = ["open", "paused", "closed"];
interface Step {
  readonly name: string;
  readonly hint: string;
  readonly done: boolean;
  readonly action: string;
  /** Null when this account may not do it. */
  readonly run: (() => void) | null;
}

export default function HireStart({ client, me, setup, starter, onGo, onHire }: HireStartProps) {
  const toast = useToast();
  // The hiring home's own reading, so opening it next asks nothing again.
  const jobs = useQuery({ queryKey: ["hire", "jobs"], queryFn: () => new HireApi(client).jobs() });
  // A failure here is Hiring's to say; Home has the rest of its page to show.
  if (jobs.data === undefined) return null;
  const can = (permission: string) => me.permissions.includes(permission);
  // The role gives these, but not until the link sent to the owner's address is opened.
  const first = (permission: string, hint: string) => ((me.waitingOnEmail ?? []).includes(permission) ? `Open the link we sent to ${me.email ?? "your address"} first. ${hint}` : hint);
  const hire = (to: HireRoute) => () => onHire(writeRoute(to));
  const company = me.organisation.publicId ?? "";
  const live = jobs.data.filter((j) => PUBLISHED.includes(j.status));
  const draft = jobs.data.find((j) => j.status === "draft");
  const held = jobs.data.some((j) => j.status === "held");
  const link = live.find((j) => j.status === "open" && j.publicCode !== null);
  const copy = () => {
    const url = jobUrl(company, link!.publicCode!);
    (navigator.clipboard?.writeText(url) ?? Promise.reject(new Error("no clipboard"))).then(
      () => toast(`The link to ${link!.title} is copied. Post it where people look for work.`, "success"),
      () => toast(`Could not copy. The link is ${url}`, "error"),
    );
  };
  const steps: readonly Step[] = [
    {
      name: "Say who you are",
      hint: "Your company's name, and who a candidate writes to about their data. Everyone who applies reads it first.",
      done: setup.privacyNotice,
      action: "Write it",
      run: can("org:manage") ? () => onGo("privacy") : null,
    },
    {
      name: "Post a job",
      hint: held ? "Your job opens once Parikshaa has read it." : first("hire:manage", "Paste the description. Choose the rounds, and in which of them AI may be used."),
      done: live.length > 0,
      action: draft === undefined ? "Post a job" : "Finish your draft",
      run: !can("hire:manage") || (held && draft === undefined) ? null : hire(draft === undefined ? { page: "new" } : { page: "edit", jobId: draft.id }),
    },
    {
      name: "Share its link",
      hint: "On LinkedIn, on Naukri, in a WhatsApp group. Done when the first person applies.",
      done: jobs.data.some((j) => j.applicants > 0),
      action: "Copy the link",
      run: link === undefined || company === "" ? null : copy,
    },
    { name: "Invite your team", hint: first("staff:manage", "Those who read resumes, interview, and decide."), done: setup.staff > 1, action: "Invite someone", run: can("staff:manage") ? () => onGo("staff") : null },
  ];
  const done = steps.filter((s) => s.done).length;
  if (done === steps.length) return null;
  const next = steps.find((s) => !s.done && s.run !== null);
  const emptyBank = setup.bankQuestions === 0 && (setup.starterQuestions ?? 0) === 0;
  return (
    <section className="card welcome hire-path" aria-labelledby="hire-title" data-tour="welcome">
      <div className="welcome-head">
        <div>
          <h2 id="hire-title">Hire in four steps</h2>
          <p className="notice">
            {done} of {steps.length} done. Nobody can apply until you publish a job.
          </p>
        </div>
      </div>
      <ol className="welcome-paths">
        {steps.map((step, i) => (
          <li key={step.name} className={step.done ? "done" : undefined}>
            {step.done ? <CircleCheck aria-hidden="true" className="welcome-icon" /> : <Circle aria-hidden="true" className="welcome-icon" />}
            <h3>
              {i + 1}. {step.name}
              {step.done ? <span className="visually-hidden"> (done)</span> : null}
            </h3>
            <p>{step.hint}</p>
            {step.done || step.run === null ? null : (
              <button type="button" className={step === next ? undefined : "secondary"} onClick={step.run}>
                {step.action}
              </button>
            )}
          </li>
        ))}
      </ol>
      {emptyBank && starter !== undefined ? (
        <div className="row">
          <p className="notice small">Your question bank is empty, so an online test has nothing to ask yet. The starter set is 80 CS fundamentals questions and 40 coding problems that run.</p>
          <button type="button" className="secondary" disabled={starter.busy} onClick={starter.onLoad}>
            {starter.busy ? "Adding…" : "Add starter questions"}
          </button>
        </div>
      ) : null}
    </section>
  );
}
