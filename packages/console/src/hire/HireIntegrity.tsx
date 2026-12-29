import { useQuery } from "@tanstack/react-query";
import { ArrowRight } from "lucide-react";
import { NotYours } from "./decide-kit.tsx";
import type { HireApi, PipelineRow } from "./hire-api.ts";
import { Box, Face, Head, None, Read, Tag, To, useHire, type TagTone } from "./hire-kit.tsx";
import { integrityTag, within } from "./hire-words.ts";

/** Everyone with a sign to look at, over every job (the mock's `c-cases`). */

interface Case extends PipelineRow {
  readonly job: { readonly id: string; readonly title: string };
  readonly round: string | null;
}
/** The server lists applicants by job, so each job with people still in it is asked for its two levels. */
async function everyCase(api: HireApi): Promise<{ readonly cases: readonly Case[]; readonly more: number }> {
  const jobs = (await api.jobs()).filter((j) => j.active > 0);
  const lists = await Promise.all(
    jobs.flatMap((job) =>
      (["high", "review"] as const).map(async (integrity) => {
        const { rows, total, job: j } = await api.pipeline(job.id, { status: "active", integrity });
        return { left: Math.max(0, total - rows.length), cases: rows.map((r): Case => ({ ...r, job: { id: job.id, title: job.title }, round: j.rounds.find((x) => x.id === r.roundId)?.title ?? null })) };
      }),
    ),
  );
  const cases = lists.flatMap((l) => l.cases);
  const weight = (c: Case) => (c.integrity.verdict !== null ? 2 : c.integrity.level === "high" ? 0 : 1);
  return { cases: cases.sort((a, b) => weight(a) - weight(b) || a.roundSince.localeCompare(b.roundSince)), more: lists.reduce((n, l) => n + l.left, 0) };
}

const SURE: readonly (readonly [string, string, string, TagTone])[] = [
  ["The same photo, phone or resume as someone else", "On record, under another address", "Strong", "bad"],
  ["Identity photos turned down, or a different person at the interview", "A person looked and said so", "Strong", "bad"],
  ["Long pastes, a very fast finish, code close to another's", "A pattern. People do type fast", "Look", "warn"],
  ["What the AI noticed in photos or answers", "It can be wrong", "Look", "warn"],
  ["The same network as another applicant", "Often a hostel or an office", "Weak", "plain"],
];

export default function HireIntegrity() {
  const { api, can } = useHire();
  const allowed = can("hire:decide");
  const query = useQuery({ queryKey: ["hire", "cases"], queryFn: () => everyCase(api), enabled: allowed });
  return (
    <div className="hr-page">
      <Head title="Integrity" sub="Signs, not verdicts. A person looks before anything happens." />
      {allowed ? (
        <Read query={query} what="Loading the signs">
          {({ cases, more }) => (
            <section className="hr-box" aria-label="Applicants with a sign">
              {cases.length === 0 ? (
                <None>Nobody has a sign to look at.</None>
              ) : (
                <ul>
                  {cases.map((c) => {
                    const [words, tone, icon] = integrityTag(c.integrity);
                    return (
                      <li key={c.id}>
                        <To to={{ page: "case", jobId: c.job.id, applicationId: c.id }} className="hr-todo">
                          <Face name={c.name} />
                          <span className="hr-grow">
                            <span className="hd-who">{c.name}</span>
                            <span className="hr-mut hr-sm">
                              {c.job.title}
                              {c.round === null ? null : `, ${within(c.round)}`}
                            </span>
                            {c.integrity.signs === undefined || c.integrity.signs.length === 0 ? null : <span className="hr-sub hr-sm hd-signs">{c.integrity.signs.slice(0, 3).join(". ")}</span>}
                          </span>
                          <Tag tone={tone} icon={icon}>
                            {words}
                          </Tag>
                          <ArrowRight aria-hidden="true" />
                        </To>
                      </li>
                    );
                  })}
                </ul>
              )}
              {more === 0 ? null : <p className="hr-pad hr-mut hr-sm">{more} more are not in this list. Open the job and show those with a sign.</p>}
            </section>
          )}
        </Read>
      ) : (
        <NotYours>Only those who decide on applicants see their signs.</NotYours>
      )}
      <div className="hr-half">
        <Box title="How sure each sign is">
          <ul className="hr-lines">
            {SURE.map(([what, why, how, tone]) => (
              <li key={what}>
                <div className="hr-grow">
                  <b>{what}</b>
                  <p>{why}</p>
                </div>
                <Tag tone={tone}>{how}</Tag>
              </li>
            ))}
          </ul>
        </Box>
        <Box title="What stays hard to catch">
          <div className="hr-pad hr-stack">
            <p className="hr-sub">An earpiece, or a phone nobody's camera can see. That is why the last rounds ask about the candidate's own code, face to face.</p>
            <p className="hr-sub">No tool can promise zero cheating, and we do not.</p>
          </div>
        </Box>
      </div>
    </div>
  );
}
