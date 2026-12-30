import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import type { FoundJob, WorkMode } from "./client.ts";
import { Icon } from "./icons.tsx";
import { JobFacts } from "./job-parts.tsx";
import { Button, ButtonLink, Choices, Field, Head, Link, Loading, Mono, NotLoaded, Refused, Tag, Tile } from "./kit.tsx";
import { useApplications, useFound } from "./queries.ts";
import { hireRouteOf, hrefs, navigate, useSearch } from "./routes.ts";
import { useTitle } from "./title.ts";
import { ago, plural, standingOf } from "./words.ts";

/**
 * "Find a job" (docs/HIRE-V2.md §10 B48): the open jobs of every company Parikshaa has checked. What is looked for is in
 * the address, so that it can be shared, kept, and come back to.
 */
export default function HireFind() {
  const search = useSearch();
  const asked = askedOf(search);
  const { page, ...looking } = asked;
  const narrowed = Object.values(looking).some((v) => v !== "");
  useTitle("Find a job", { noindex: narrowed || page > 1 });
  const found = useFound(toServer(search));
  const list = useRef<HTMLDivElement>(null);
  const jobs = found.data?.jobs;

  const was = useRef(page);
  useEffect(() => {
    if (was.current === page) return;
    was.current = page;
    // Someone typing or choosing a filter is sent back to the first page, and stays where they are.
    if (document.activeElement?.closest("form") != null) return;
    // Another page of the list starts at its top, for the eye and for the keyboard.
    window.scrollTo(0, 0);
    list.current?.focus({ preventScroll: true });
  }, [page]);

  if (found.isPending) return <Loading boxes={[60, 42, 420]} />;
  if (jobs === undefined) return <NotLoaded error={found.error} onAgain={() => void found.refetch()} />;
  return (
    <div className="hj-pg">
      <Head title="Find a job" sub="Open jobs, newest first. Parikshaa has checked every company here." />
      <YourTurn />
      <Looking asked={asked} />
      {found.isError ? <Refused error={found.error}>These are the jobs from before.</Refused> : null}
      <div ref={list} tabIndex={-1} className="hj-found" role="region" aria-label="Jobs" aria-busy={found.isPlaceholderData || undefined}>
        <p className="hj-vh" role="status">
          {found.isPlaceholderData ? "" : jobs.length === 0 ? "No job matches" : `${plural(jobs.length, "job")} shown${page > 1 ? `, page ${page}` : ""}`}
        </p>
        {jobs.length === 0 ? (
          <div className="hj-box hj-none">
            <p>{page > 1 ? "There are no more jobs." : narrowed ? "No job matches. Try one skill, such as SQL." : "No company has an open job here right now. Look again later."}</p>
            {page > 1 || narrowed ? <ButtonLink to={hrefs.find}>Show every job</ButtonLink> : null}
          </div>
        ) : (
          <ul className="hj-jobs">
            {jobs.map((job) => (
              <Card key={`${job.company.publicId}.${job.code}`} job={job} search={search} />
            ))}
          </ul>
        )}
      </div>
      {page > 1 || found.data?.more === true ? (
        <nav className="hj-row hj-pages" aria-label="More jobs">
          {page > 1 ? (
            <ButtonLink to={withAsked({ page: page - 1 })} icon="arrow-left">
              Newer jobs
            </ButtonLink>
          ) : null}
          <span className="hj-mut">Page {page}</span>
          {found.data?.more === true && page < LAST_PAGE ? <ButtonLink to={withAsked({ page: page + 1 })}>Older jobs</ButtonLink> : null}
        </nav>
      ) : null}
    </div>
  );
}

function Card({ job, search }: { readonly job: FoundJob; readonly search: string }) {
  const { company } = job;
  const mine = useApplications().data?.some((a) => a.job.code === job.code && a.company.publicId === company.publicId && a.status !== "withdrawn") === true;
  return (
    <li className="hj-box hj-card">
      <div className="hj-row hj-top1">
        <Mono name={company.name} id={company.publicId} />
        <div className="hj-grow">
          <h2>
            <Link to={`${hrefs.job(company.publicId, job.code)}${tagsOf(search)}`}>{job.title}</Link>
          </h2>
          <p className="hj-mut">{company.name}</p>
        </div>
        {mine ? (
          <Tag tone="good" icon="check">
            Applied
          </Tag>
        ) : null}
      </div>
      <JobFacts job={job} />
      <div className="hj-row hj-wrap">
        {job.skills.map((skill) => (
          <Tag key={skill}>{skill}</Tag>
        ))}
        <span className="hj-grow" />
        <span className="hj-mut">Posted {ago(job.publishedAt)}</span>
      </div>
    </li>
  );
}

/** What waits for a signed-in candidate, before they look for more. */
function YourTurn() {
  const a = useApplications().data?.find((x) => standingOf(x).waiting);
  if (a === undefined) return null;
  const { title, says } = standingOf(a);
  return (
    <Link className="hj-tint hj-t3 hj-nudge" to={hrefs.application(a.id)}>
      <Tile icon="bell-ring" tone={3} />
      <span className="hj-grow">
        <b>
          {title} at {a.company.name}
        </b>
        <span className="hj-sub">{says}</span>
      </span>
      <Icon name="arrow-right" />
    </Link>
  );
}

const MODES = [
  ["", "All"],
  ["remote", "Remote"],
  ["hybrid", "Hybrid"],
  ["onsite", "On site"],
] as const;
const YEARS = [
  ["", "Any"],
  ["0", "None yet"],
  ["1", "1 year"],
  ...[2, 3, 5, 8, 10, 15].map((n) => [String(n), `${n} years`] as const),
] as const;

function Looking({ asked }: { readonly asked: Asked }) {
  const [words, setWords] = useTyped(asked.q, (q) => look({ q }));
  const [place, setPlace] = useTyped(asked.place, (at) => look({ place: at }));
  const [skills, setSkills] = useState(asked.skills);
  useEffect(() => setSkills(asked.skills), [asked.skills]);
  const more = asked.place !== "" || asked.years !== "" || asked.skills !== "";
  const [open, setOpen] = useState(more);
  const id = useId();
  // A skill is matched whole, so half a word of one is not looked for while it is typed.
  const giveSkills = () => {
    const next = skillsOf(skills).join(", ");
    if (next !== asked.skills) look({ skills: next });
  };
  const submit = (event: FormEvent) => {
    event.preventDefault();
    look({ q: words.trim(), place: place.trim(), skills: skillsOf(skills).join(", ") });
  };
  return (
    <form className="hj-look" role="search" aria-label="Jobs" onSubmit={submit}>
      <div className="hj-row hj-wrap">
        <div className="hj-field hj-seek">
          <label className="hj-vh" htmlFor={`${id}-q`}>
            Role, skill, company or city
          </label>
          <Icon name="search" />
          <input id={`${id}-q`} type="search" maxLength={100} placeholder="Role, skill, company or city" value={words} onChange={(e) => setWords(e.target.value)} />
        </div>
        <Choices legend={<span className="hj-vh">Work mode</span>} options={MODES} value={asked.mode} onValue={(mode) => look({ mode: mode as Asked["mode"] })} />
        <Button aria-expanded={open} aria-controls={`${id}-more`} icon="chevron-down" onClick={() => setOpen(!open)}>
          More filters
        </Button>
      </div>
      <div id={`${id}-more`} className="hj-box hj-bb hj-g3" hidden={!open}>
        <Field label="Place" maxLength={100} placeholder="Such as Pune" value={place} onValue={setPlace} />
        <div className="hj-field">
          <label htmlFor={`${id}-y`}>Your experience</label>
          <select id={`${id}-y`} value={asked.years} onChange={(e) => look({ years: e.target.value })}>
            {YEARS.map(([value, says]) => (
              <option key={value} value={value}>
                {says}
              </option>
            ))}
          </select>
        </div>
        <Field label="Skills the job names" maxLength={200} placeholder="Such as SQL, React" value={skills} onValue={setSkills} onBlur={giveSkills} />
      </div>
    </form>
  );
}

/** What is typed goes to the address a moment after the typing stops; an address changed elsewhere comes back here. */
function useTyped(given: string, onGive: (next: string) => void): [string, (next: string) => void] {
  const [text, setText] = useState(given);
  const last = useRef(given);
  const give = useRef(onGive);
  give.current = onGive;
  useEffect(() => {
    if (given === last.current) return;
    last.current = given;
    setText(given);
  }, [given]);
  useEffect(() => {
    const next = text.trim();
    if (next === last.current) return;
    const soon = setTimeout(() => {
      last.current = next;
      give.current(next);
    }, 350);
    return () => clearTimeout(soon);
  }, [text]);
  return [text, setText];
}

// --- the address ----------------------------------------------------------------------------------

interface Asked {
  readonly q: string;
  readonly place: string;
  readonly mode: WorkMode | "";
  readonly years: string;
  /** With commas between. */
  readonly skills: string;
  readonly page: number;
}
/** As far as the server goes. */
const LAST_PAGE = 50;
const skillsOf = (typed: string): string[] => [...new Set(typed.split(",").map((s) => s.trim().slice(0, 40)))].filter((s) => s !== "").slice(0, 5);

/** An address is anyone's to write: what the server would refuse is not asked. */
function askedOf(search: string): Asked {
  const query = new URLSearchParams(search);
  const said = (key: string) => (query.get(key) ?? "").trim().slice(0, 100);
  const page = Number(query.get("page") ?? 1);
  return {
    q: said("q"),
    place: said("place"),
    mode: MODES.find(([key]) => key === query.get("mode"))?.[0] ?? "",
    years: YEARS.find(([key]) => key === query.get("years"))?.[0] ?? "",
    skills: skillsOf(query.get("skills") ?? "").join(", "),
    page: Number.isInteger(page) && page >= 1 && page <= LAST_PAGE ? page : 1,
  };
}
function toServer(search: string): string {
  const { q, place, mode, years, skills, page } = askedOf(search);
  const query = new URLSearchParams(Object.entries({ q, place, mode, years }).filter(([, v]) => v !== ""));
  for (const skill of skillsOf(skills)) query.append("skill", skill);
  if (page > 1) query.set("page", String(page));
  return query.toString();
}
/** This address with something else looked for; that begins again at the first page. The link's other tags stay. */
function withAsked(change: Partial<Asked>): string {
  const query = new URLSearchParams(window.location.search);
  for (const [key, value] of Object.entries({ page: 1, ...change })) {
    if (value === "" || value === 1) query.delete(key);
    else query.set(key, String(value));
  }
  const said = query.toString();
  return said === "" ? hrefs.find : `${hrefs.find}?${said}`;
}
/** Only while the list is the page. A job opened just after typing takes the address; this page stays until the job's own has loaded, and what was
 *  typed, given to the address then, took the reader back to the list (WebKit, 30 Dec 2026). */
const look = (change: Partial<Asked>) => {
  if (hireRouteOf(window.location.pathname).page === "find") navigate(withAsked(change), { replace: true });
};
/** A link's own tag goes on to the job with whoever followed it (P19). */
function tagsOf(search: string): string {
  const src = new URLSearchParams(search).get("src");
  return src === null ? "" : `?${new URLSearchParams({ src }).toString()}`;
}
