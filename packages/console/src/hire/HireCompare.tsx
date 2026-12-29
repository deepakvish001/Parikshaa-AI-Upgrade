import { useQuery } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";
import { Applicant, NotYours } from "./decide-kit.tsx";
import type { Compared } from "./hire-api.ts";
import { BtnTo, Head, Marks, Read, Tag, useHire, plural } from "./hire-kit.tsx";
import type { HireRoute } from "./hire-nav.ts";
import { integrityTag, ROUND_STATUS, SKILL_LEVEL } from "./hire-words.ts";

/** Two to four applicants side by side (docs/HIRE-V2.md §3, §10 B39): their marks, what the resume shows, their signs. */

/** The best mark of a line, when there is more than one to compare and they differ. */
function best(scores: readonly (number | null | undefined)[]): number | null {
  const given = scores.filter((s) => s != null).map(Math.round);
  const top = Math.max(...given);
  return given.length > 1 && given.some((s) => s !== top) ? top : null;
}

export default function HireCompare({ at }: { at: Extract<HireRoute, { page: "compare" }> }) {
  const { api, can, has } = useHire();
  const allowed = can("hire:decide");
  const query = useQuery({ queryKey: ["hire", "compare", at.jobId, ...at.ids], queryFn: () => api.compare(at.jobId, at.ids), enabled: allowed });
  return (
    <div className="hr-page">
      <Head title="Compare" sub="Same questions, same scale. Integrity stands beside the marks, never in them.">
        {has("job") ? (
          <BtnTo to={{ page: "job", jobId: at.jobId }} icon={ArrowLeft}>
            Back to the list
          </BtnTo>
        ) : null}
      </Head>
      {allowed ? (
        <Read query={query} what="Loading the applicants">
          {({ applicants }) => <Side jobId={at.jobId} people={applicants} />}
        </Read>
      ) : (
        <NotYours>Only those who decide on applicants can compare them.</NotYours>
      )}
    </div>
  );
}

function Side({ jobId, people }: { jobId: string; people: readonly Compared[] }) {
  const rounds = people[0]!.rounds.filter((r) => r.kind !== "offer");
  const titles = [...new Set(people.flatMap((p) => p.sections.map((s) => s.title)))];
  const skills = [...new Set(people.flatMap((p) => p.skills.map((s) => s.skill)))];
  const marks = (name: string, of: (p: Compared) => number | null | undefined, without?: (p: Compared) => string | null) => {
    const top = best(people.map(of));
    return (
      <tr key={name}>
        <th scope="row">{name}</th>
        {people.map((p) => {
          const n = of(p);
          const words = n == null ? (without?.(p) ?? null) : null;
          return (
            <td key={p.id} className={n != null && Math.round(n) === top ? "hd-best" : undefined}>
              {words === null ? <Marks value={n} /> : <span className="hr-mut">{words}</span>}
              {n != null && Math.round(n) === top ? <span className="visually-hidden">, the highest here</span> : null}
            </td>
          );
        })}
      </tr>
    );
  };
  const part = (title: string) => (
    <tr className="hd-part">
      <th scope="rowgroup" colSpan={people.length + 1}>
        {title}
      </th>
    </tr>
  );
  return (
    <section className="hr-box">
      <div className="hr-scroll hd-scroll" tabIndex={0} role="group" aria-label="Applicants side by side">
        <table className="hr-table hr-tall hd-side">
          <thead>
            <tr>
              <td>
                <span className="visually-hidden">What is compared</span>
              </td>
              {people.map((p) => (
                <th key={p.id} scope="col">
                  <Applicant jobId={jobId} id={p.id} name={p.name} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rounds.map((r) => {
              const mine = (p: Compared) => p.rounds.find((x) => x.id === r.id);
              return marks(
                r.title,
                (p) => mine(p)?.score,
                (p) => {
                  const x = mine(p);
                  if (x?.ratedBy === "ai" && x.rating !== null) return `${Math.round(x.rating * 20)} by AI, not counted yet`;
                  const status = x?.status;
                  return status == null || status === "pending" ? null : ROUND_STATUS[status];
                },
              );
            })}
            {marks("Overall", (p) => p.overall)}
            <tr className="hd-long">
              <th scope="row">Integrity</th>
              {people.map((p) => {
                const [words, tone, icon] = integrityTag(p.integrity);
                return (
                  <td key={p.id}>
                    <Tag tone={tone} icon={icon}>
                      {words}
                    </Tag>
                    {p.integrity.signs.length === 0 ? null : (
                      <ul className="hd-signs">
                        {p.integrity.signs.map((s, i) => (
                          <li key={i}>{s}</li>
                        ))}
                      </ul>
                    )}
                  </td>
                );
              })}
            </tr>
            <tr>
              <th scope="row">Experience</th>
              {people.map((p) => (
                <td key={p.id}>{p.experienceYears === null ? <span className="hr-mut">Not given</span> : p.experienceYears === 0 ? "Fresher" : plural(p.experienceYears, "year")}</td>
              ))}
            </tr>
          </tbody>
          {titles.length === 0 ? null : (
            <tbody>
              {part("Parts of the test")}
              {titles.map((t) => marks(t, (p) => p.sections.find((s) => s.title === t)?.percent))}
            </tbody>
          )}
          {skills.length === 0 ? null : (
            <tbody>
              {part("What the AI found in the resume. It can be wrong")}
              {skills.map((s) => (
                <tr key={s} className="hd-long">
                  <th scope="row">{s}</th>
                  {people.map((p) => {
                    const found = p.skills.find((x) => x.skill === s);
                    if (found === undefined) return <td key={p.id} className="hr-mut">Not read</td>;
                    const [words, tone] = SKILL_LEVEL[found.level];
                    return (
                      <td key={p.id}>
                        <Tag tone={tone}>{words}</Tag>
                        {found.quotes.slice(0, 2).map((q) => (
                          <p key={q} className="hr-mut hr-sm hd-quote">
                            "{q}"
                          </p>
                        ))}
                        {found.unverified ? <p className="hr-mut hr-sm hd-quote">The AI said so, but its quote is not in the resume.</p> : null}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          )}
        </table>
      </div>
      <p className="hr-pad hr-mut hr-sm">A sign is a reason to look, never a finding.</p>
    </section>
  );
}
