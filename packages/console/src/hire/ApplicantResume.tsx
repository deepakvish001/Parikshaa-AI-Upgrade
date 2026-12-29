import { useMemo, useRef, useState, type ReactNode } from "react";
import { Bot, Download } from "lucide-react";
import type { PanelProps } from "./applicant-tabs.ts";
import type { Reading } from "./hire-api.ts";
import { Box, Btn, day, None, Note, plural, Tag, useAct, useHire } from "./hire-kit.tsx";
import { NOT_READ, RECOMMENDATION, SKILL_LEVEL } from "./hire-words.ts";
import { DoingDialog } from "./pipeline-actions.tsx";

/** The resume, and beside it what the AI found: every skill with the resume's own words, each a press from its place. */

/** The resume's text cut where a quote stands: found whatever the spacing and the letters' size, the first quote winning a place. */
export function cutAt(text: string, quotes: readonly string[]): readonly { readonly text: string; readonly quote: number | null }[] {
  const found: { from: number; to: number; quote: number }[] = [];
  quotes.forEach((q, quote) => {
    const words = q.replace(/^["'“”\s]+|["'“”\s]+$/g, "").split(/\s+/).filter((w) => w !== "");
    if (words.length === 0) return;
    const at = new RegExp(words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("\\s+"), "i").exec(text);
    if (at !== null && !found.some((f) => at.index < f.to && at.index + at[0].length > f.from)) found.push({ from: at.index, to: at.index + at[0].length, quote });
  });
  found.sort((a, b) => a.from - b.from);
  const parts: { text: string; quote: number | null }[] = [];
  let last = 0;
  for (const f of found) {
    if (f.from > last) parts.push({ text: text.slice(last, f.from), quote: null });
    parts.push({ text: text.slice(f.from, f.to), quote: f.quote });
    last = f.to;
  }
  if (last < text.length) parts.push({ text: text.slice(last), quote: null });
  return parts;
}

export default function ApplicantResume({ a, job }: PanelProps) {
  const paper = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState<number | null>(null);
  const quotes = useMemo(() => a.reading?.result?.skills.flatMap((s) => s.quotes) ?? [], [a.reading]);
  const parts = useMemo(() => cutAt(a.contact?.resume?.text ?? "", quotes), [a.contact, quotes]);
  if (a.contact === null)
    return (
      <Box>
        <None>The resume and its reading are for those who decide on this application.</None>
      </Box>
    );
  const placed = new Set(parts.map((p) => p.quote));
  const show = (quote: number) => {
    setShown(quote);
    const mark = paper.current?.querySelector<HTMLElement>(`[data-quote="${quote}"]`);
    mark?.scrollIntoView?.({ block: "center" });
    mark?.focus({ preventScroll: true });
  };
  return (
    <div className="hr-half">
      <TheReading a={a} job={job} onQuote={(q) => (placed.has(quotes.indexOf(q)) ? () => show(quotes.indexOf(q)) : undefined)} />
      <Box title="Resume" right={<DownloadResume a={a} />}>
        {a.contact.resume === null ? (
          <None>They gave no resume.</None>
        ) : (
          <div className="hr-paper" ref={paper} tabIndex={0} role="group" aria-label="The resume's text">
            {parts.map((p, i) =>
              p.quote === null ? (
                <span key={i}>{p.text}</span>
              ) : (
                <mark key={i} data-quote={p.quote} tabIndex={-1} className={p.quote === shown ? "hr-shown" : undefined}>
                  {p.text}
                </mark>
              ),
            )}
          </div>
        )}
      </Box>
    </div>
  );
}

function DownloadResume({ a }: Pick<PanelProps, "a">) {
  const { api } = useHire();
  const resume = a.contact?.resume ?? null;
  const get = useAct(() => api.resume(a.id), {
    then: (blob) => {
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${a.name.replace(/[^\p{L}\p{N}]+/gu, "-")}.${resume?.type ?? "pdf"}`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    },
  });
  if (resume === null) return null;
  if (a.contact?.resumeDownload !== true) return <span className="hr-mut hr-sm">The file opens once Parikshaa verifies your company</span>;
  return (
    <Btn small icon={Download} busy={get.isPending} onClick={() => get.mutate(undefined)}>
      Download
    </Btn>
  );
}

const FIT = { below: "less than the job asks", within: "as the job asks", above: "more than the job asks", unknown: "" } as const;
function TheReading({ a, job, onQuote }: PanelProps & { onQuote: (quote: string) => (() => void) | undefined }) {
  const [asking, setAsking] = useState(false);
  const r = a.reading;
  const mayAsk = a.status === "active" && !a.aiOptOut;
  const ask = mayAsk ? (
    <Btn small icon={Bot} onClick={() => setAsking(true)}>
      {r === null ? "Have the AI read it" : "Read it again"}
    </Btn>
  ) : null;
  const dialog = asking ? <DoingDialog jobId={job.id} rounds={job.rounds} doing={{ do: "screen", people: [{ id: a.id, name: a.name, roundId: a.roundId }] }} onDone={() => setAsking(false)} /> : null;
  let body: ReactNode;
  if (a.aiOptOut) body = <None>They asked for a person to read this, without AI. So nothing is here.</None>;
  else if (r === null) body = <None action={ask}>The AI has not read this resume. A person can, beside this.</None>;
  else if (r.result === null) body = <None action={ask}>{NOT_READ[r.reason ?? ""] ?? "The AI could not read this resume."}</None>;
  else return (
    <>
      <Found r={r} result={r.result} ask={ask} onQuote={onQuote} />
      {dialog}
    </>
  );
  return (
    <Box title="What the resume shows">
      {body}
      {dialog}
    </Box>
  );
}

function Found({ r, result, ask, onQuote }: { r: Reading; result: NonNullable<Reading["result"]>; ask: ReactNode; onQuote: (quote: string) => (() => void) | undefined }) {
  const [words, tone] = r.recommendation === null ? [null, "plain" as const] : RECOMMENDATION[r.recommendation];
  return (
    <Box title="What the resume shows" sub={`Read by AI on ${day(r.at)}`} right={words === null ? null : <Tag tone={tone}>{`${words}${r.score === null ? "" : `, ${r.score}`}`}</Tag>}>
      <div className="hr-pad hr-stack hr-ai">
        <p>{result.summary}</p>
        <p className="hr-mut hr-sm">
          AI summary: it may be wrong.{result.experienceYears === null ? "" : ` It counts ${plural(result.experienceYears, "year")} of experience${FIT[result.experienceFit] === "" ? "" : `, ${FIT[result.experienceFit]}`}.`}
          {result.answered.asked === 0 ? "" : ` ${result.answered.given} of ${plural(result.answered.asked, "written answer")} given.`}
        </p>
      </div>
      <ul className="hr-lines">
        {result.skills.map((s) => (
          <li key={s.skill} className="hr-top">
            <div className="hr-grow">
              <b>{s.skill}</b> <span className="hr-mut hr-sm">{s.must ? "Must know" : "Good to know"}</span>
              {s.quotes.length === 0 ? <p>{s.unverified ? "The AI claimed it, but its words are not in the resume. Counted as not shown." : "Nothing in the resume. Ask about it."}</p> : null}
              {s.quotes.map((q) => {
                const show = onQuote(q);
                return show === undefined ? (
                  <p key={q}>"{q}"</p>
                ) : (
                  <button key={q} type="button" className="hr-quote" title="Show it in the resume" onClick={show}>
                    "{q}"
                  </button>
                );
              })}
            </div>
            <Tag tone={SKILL_LEVEL[s.level][1]}>{SKILL_LEVEL[s.level][0]}</Tag>
          </li>
        ))}
      </ul>
      {result.signs.length === 0 && result.flags.length === 0 ? null : (
        <div className="hr-pad hr-stack hr-line-top">
          {result.signs.map((s, i) => (
            <Note key={i} tone="warn">
              {s.detail}
            </Note>
          ))}
          {result.flags.length === 0 ? null : (
            <div>
              <h3>Worth asking about</h3>
              <ul className="hr-dots hr-sub">
                {result.flags.map((f, i) => (
                  <li key={i}>{f.detail}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
      <div className="hr-foot">
        <p className="hr-mut hr-sm hr-grow">The server checked that each quote is really in the resume. Name, college, gender and address were hidden from the AI.</p>
        {ask}
      </div>
    </Box>
  );
}
