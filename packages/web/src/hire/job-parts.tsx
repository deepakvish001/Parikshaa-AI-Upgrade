import { HireError, type CareersJob, type Company, type PublicJob } from "./client.ts";
import { Icon } from "./icons.tsx";
import { Nothing, NotLoaded, Tag } from "./kit.tsx";
import { EMPLOYMENT, WORK_MODE, experience, pay, plural } from "./words.ts";

/** What a job's page and its form share. */

/** Whether Parikshaa has checked this employer. */
export function Verified({ company }: { readonly company: Pick<Company, "verified"> }) {
  return company.verified ? (
    <Tag tone="good" icon="badge-check">
      Verified
    </Tag>
  ) : (
    <Tag tone="wait" icon="circle-alert">
      Not verified yet
    </Tag>
  );
}

/** "Bengaluru, 120 people", as much of it as the company has said; or null. */
export function placeOf({ city, people }: Pick<Company, "city" | "people">): string | null {
  const said = [...(city === "" ? [] : [city]), ...(people === null ? [] : [plural(people, "person", "people")])];
  return said.length === 0 ? null : said.join(", ");
}

/** Where, how, how long and how much, in one line. */
export function JobFacts({ job }: { readonly job: Pick<PublicJob, "location" | "workMode" | "employment" | "expMin" | "expMax"> & Partial<Pick<PublicJob, "ctc">> }) {
  const money = pay(job.ctc ?? null);
  return (
    <ul className="hj-facts" aria-label="About the job">
      {job.location === "" ? null : (
        <li>
          <Icon name="map-pin" />
          {job.location}
        </li>
      )}
      <li>
        <Icon name="building-2" />
        {WORK_MODE[job.workMode]}
      </li>
      <li>
        <Icon name="briefcase" />
        {job.employment === "full_time" ? experience(job) : `${EMPLOYMENT[job.employment]}, ${experience(job).toLowerCase()}`}
      </li>
      {money === null ? null : (
        <li>
          <Icon name="indian-rupee" />
          {money}
        </li>
      )}
    </ul>
  );
}
/** The same for a line of a list: "Bengaluru, hybrid. 1 to 3 years." */
export function jobLine(job: CareersJob): string {
  const mode = WORK_MODE[job.workMode];
  const where = job.location === "" ? mode : `${job.location}, ${mode.toLowerCase()}`;
  return [where, ...(job.employment === "full_time" ? [] : [EMPLOYMENT[job.employment]]), experience(job)].join(". ") + ".";
}

/** A draft, a closed company's job and a wrong address read alike: the server does not say which. */
export function JobMissing({ error, onAgain }: { readonly error: unknown; readonly onAgain: () => void }) {
  return (
    <div className="hj-pg">
      {error instanceof HireError && error.status === 404 ? (
        <Nothing title={error.message} asPage>
          <p>The link may be cut short, or the company may have taken the job down.</p>
        </Nothing>
      ) : (
        <NotLoaded error={error} onAgain={onAgain} />
      )}
    </div>
  );
}
