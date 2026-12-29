import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Building2, FileWarning, Flag, Ticket, type LucideIcon } from "lucide-react";
import { lazy, Suspense } from "react";
import type { ConsoleClient } from "../api.ts";
import { operatorHire, type HireCompany } from "./api.ts";
import { Companies, outOfTests } from "./Companies.tsx";
import { Complaints, HeldJobs } from "./Jobs.tsx";
import { Bar, Box, dollars, Head, Loaded, None, Nums, type SectionTone } from "./kit.tsx";
import { Weeks } from "./Weeks.tsx";
import "./operator-hire.css";

/** Asked for seldom, and by itself: loaded when it is opened. */
const FindCandidate = lazy(() => import("./Candidate.tsx").then((m) => ({ default: m.FindCandidate })));

/**
 * Hiring over every company, for Parikshaa's operators (docs/HIRE-V2.md §8; the mock's Super admin). It shows what the
 * API has and nothing else: the mock's machines, costs by kind, switches and library have no route
 * (docs/hire/lanes/L2.md).
 */

export type HirePage = "overview" | "hiring" | "held" | "complaints" | "candidate" | "weeks";

export function HireOperator({
  client,
  page,
  onPage,
  company,
  onCompany,
}: {
  client: ConsoleClient;
  page: HirePage;
  onPage: (page: HirePage) => void;
  /** The company open on its own page, under "Hiring companies". */
  company: string | null;
  onCompany: (publicId: string | null) => void;
}) {
  return (
    <div className="oh">
      {page === "overview" ? <Overview client={client} onPage={onPage} /> : null}
      {page === "hiring" ? <Companies client={client} open={company} onOpen={onCompany} /> : null}
      {page === "held" ? <HeldJobs client={client} onCompany={onCompany} /> : null}
      {page === "complaints" ? <Complaints client={client} onCompany={onCompany} /> : null}
      {page === "candidate" ? (
        <Suspense fallback={<p role="status">Loading…</p>}>
          <FindCandidate client={client} />
        </Suspense>
      ) : null}
      {page === "weeks" ? <Weeks client={client} /> : null}
    </div>
  );
}

const sum = (all: readonly HireCompany[], k: "openJobs" | "heldJobs" | "tests30d" | "inTests" | "inAiInterviews" | "modelCostMicroUsd") => all.reduce((n, c) => n + c[k], 0);

function Overview({ client, onPage }: { client: ConsoleClient; onPage: (page: HirePage) => void }) {
  const api = operatorHire(client);
  const companies = useQuery({ queryKey: ["oh", "companies"], queryFn: api.companies, retry: false });
  const reports = useQuery({ queryKey: ["oh", "reports"], queryFn: api.reports, retry: false });
  return (
    <>
      <Head title="All of Parikshaa Hire" />
      <Loaded query={companies} label="Loading companies…">
        {(all) => {
          const tested = all.filter((c) => c.tests30d > 0).sort((a, b) => b.tests30d - a.tests30d);
          const wait = all.filter((c) => c.verified === null && c.suspended === null).length;
          const held = sum(all, "heldJobs");
          const out = all.filter(outOfTests).length;
          const now = sum(all, "inTests") + sum(all, "inAiInterviews");
          const where = all.filter((c) => c.inTests + c.inAiInterviews > 0);
          const told = reports.data?.length ?? 0;
          return (
            <>
              <Nums
                of={[
                  [all.length, all.length === 1 ? "company" : "companies"],
                  [sum(all, "openJobs"), "open jobs"],
                  [sum(all, "tests30d").toLocaleString("en-IN"), "tests in 30 days"],
                  [dollars(sum(all, "modelCostMicroUsd")), "AI this month"],
                ]}
              />
              <Box title="Needs you">
                {wait === 0 ? null : <Task n={wait} one="company to check" many="companies to check" icon={Building2} tone="gold" onClick={() => onPage("hiring")} />}
                {held === 0 ? null : <Task n={held} one="job held for its wording" many="jobs held for their wording" icon={FileWarning} tone="violet" onClick={() => onPage("held")} />}
                {told === 0 ? null : <Task n={told} one="job with a complaint" many="jobs with a complaint" icon={Flag} tone="red" onClick={() => onPage("complaints")} />}
                {out === 0 ? null : <Task n={out} one="company out of tests" many="companies out of tests" icon={Ticket} tone="blue" onClick={() => onPage("hiring")} />}
                {reports.isError ? (
                  <p className="oh-err" role="alert">
                    Complaints could not be read. Open Complaints to try again.
                  </p>
                ) : reports.isPending ? (
                  <p className="oh-line">Reading complaints…</p>
                ) : wait + held + told + out === 0 ? (
                  <p className="oh-line">Nothing waiting.</p>
                ) : null}
              </Box>
              <Box title="Running now">
                <p className="oh-line">
                  {now === 0
                    ? "Nobody is in a test or an AI interview."
                    : `${[
                        [sum(all, "inTests"), "in a test"],
                        [sum(all, "inAiInterviews"), "in an AI interview"],
                      ]
                        .filter(([n]) => n !== 0)
                        .map(([n, what]) => `${n} ${n === 1 ? "person" : "people"} ${what}`)
                        .join(", ")}${where.length === 1 ? `, all at ${where[0]!.name}` : `, at ${where.length} companies`}.`}
                </p>
              </Box>
              {tested.length === 0 ? null : (
                <Box title="Tests by company, 30 days">
                  <ul className="oh-hb">
                    {tested.slice(0, 10).map((c) => (
                      <li key={c.publicId}>
                        <span>{c.name}</span>
                        <Bar n={c.tests30d} of={tested[0]!.tests30d} />
                        <b>{c.tests30d.toLocaleString("en-IN")}</b>
                      </li>
                    ))}
                  </ul>
                  {tested.length > 10 ? <p className="oh-line">The ten with the most. The rest are under Hiring companies.</p> : null}
                </Box>
              )}
              {all.length === 0 ? <None>No company hires here yet.</None> : null}
            </>
          );
        }}
      </Loaded>
    </>
  );
}

function Task({ n, one, many, icon: Icon, tone, onClick }: { n: number; one: string; many: string; icon: LucideIcon; tone: SectionTone; onClick: () => void }) {
  return (
    <button type="button" className="oh-tsk" onClick={onClick}>
      <span className={`oh-tl ln-tone ln-t-${tone}`}>
        <Icon aria-hidden="true" />
      </span>
      <span className="oh-grow">
        {n} {n === 1 ? one : many}
      </span>
      <ArrowRight aria-hidden="true" />
    </button>
  );
}
