import { useId } from "react";
import { useExperiencesCard } from "./api-space.ts";
import { ScreenLink } from "./context.tsx";
import { ArrowRight } from "./icons.tsx";
import { count, VERDICT } from "./space-parts.tsx";

/**
 * Home: interview write-ups, while the Experiences screen is on (lane D; TUF-PARITY-PLAN §2 item 26). Counts are real and
 * shown from the site's floor up. Nothing while it loads, when it fails, when staff turned the card off, or when there
 * is nothing to read: the home page is complete without it.
 */
export function ExperiencesCard() {
  const { data } = useExperiencesCard();
  const id = useId();
  if (data === undefined || !data.card) return null;
  const { experiences, companies } = data.counts;
  return (
    <section className="ln-card ln-card-pad lds-home" aria-labelledby={id}>
      <div className="lds-tablehead lds-flush">
        <h2 className="ln-h3" id={id}>
          {data.title}
        </h2>
        <ScreenLink to="experiences" className="ln-btn ln-btn-ghost ln-btn-sm">
          Read them
          <ArrowRight aria-hidden="true" />
        </ScreenLink>
      </div>
      <p className="lds-chips">
        {experiences === null ? null : <span className="lds-chip">{count(experiences, "write-up", "write-ups")}</span>} {companies === null ? null : <span className="lds-chip">{count(companies, "company", "companies")}</span>} <span className="lds-chip">Round by round</span>
      </p>
      {data.latest.length === 0 ? null : (
        <ul>
          {data.latest.map((e) => (
            <li key={e.id}>
              <ScreenLink to={`experiences/${e.id}`}>
                <b>
                  {e.company.name}, {e.role}
                </b>{" "}
                <span className="ln-faint">
                  {count(e.rounds, "round", "rounds")} · {VERDICT[e.verdict]}
                </span>
              </ScreenLink>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
