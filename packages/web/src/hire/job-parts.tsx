import type { CareersJob, Company, PublicJob } from "./client.ts";
import { Icon } from "./icons.tsx";
import { Tag } from "./kit.tsx";
import { EMPLOYMENT, WORK_MODE, experience, pay } from "./words.ts";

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
