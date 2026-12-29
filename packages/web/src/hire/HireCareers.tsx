import { HireError } from "./client.ts";
import { Icon } from "./icons.tsx";
import { jobLine, placeOf, Verified } from "./job-parts.tsx";
import { Box, ButtonLink, Link, Loading, Mono, Nothing, NotLoaded, Note, toneOf } from "./kit.tsx";
import { useCareers } from "./queries.ts";
import { hrefs } from "./routes.ts";
import { useTitle } from "./title.ts";
import { ago, pay, plural } from "./words.ts";

/** A company's open jobs, at one address it can share (docs/HIRE-V2.md §2). */
export default function HireCareers({ company: id }: { readonly company: string }) {
  const page = useCareers(id);
  const found = page.data;
  useTitle(found === undefined ? "Open jobs" : `Jobs at ${found.company.name}`, { noindex: found?.noindex !== false });
  if (page.isPending) return <Loading boxes={[150, 260]} />;
  if (found === undefined)
    return (
      <div className="hj-pg">
        {page.error instanceof HireError && page.error.status === 404 ? (
          <Nothing title="There is no such company here" asPage>
            <p>The link may be cut short. Ask the company for it again.</p>
          </Nothing>
        ) : (
          <NotLoaded error={page.error} onAgain={() => void page.refetch()} />
        )}
      </div>
    );
  const { company, jobs } = found;
  const place = placeOf(company);
  return (
    <div className="hj-pg">
      <div className={`hj-tint hj-hero hj-t${toneOf(company.publicId)}`}>
        <div className="hj-row hj-wrap hj-top1">
          <Mono name={company.name} id={company.publicId} logo={company.logo} large />
          <div className="hj-grow">
            <h1>{company.name}</h1>
            {place === null ? null : <p className="hj-sub">{place}</p>}
            {company.line === undefined || company.line === "" ? null : <p>{company.line}</p>}
            <p className="hj-sub">{jobs.length === 0 ? "No open job right now" : plural(jobs.length, "open job")}</p>
          </div>
          <Verified company={company} />
        </div>
      </div>
      {company.verified ? null : <Note tone="wait">Parikshaa has not checked {company.name} yet. Be careful with what you share, and never pay anyone for a job.</Note>}
      <Box title="Open jobs" bare>
        {jobs.length === 0 ? (
          <p className="hj-none">No open job right now. Look again later: this address stays the same.</p>
        ) : (
          <ul>
            {jobs.map((job) => (
              <li key={job.code}>
                <Link className="hj-line" to={`${hrefs.job(company.publicId, job.code)}?${tagged(window.location.search)}`}>
                  <span className="hj-line-in">
                    <span className="hj-grow">
                      <b>{job.title}</b>
                      <span className="hj-mut">
                        {jobLine(job)}
                        {job.publishedAt === null ? "" : ` Posted ${ago(job.publishedAt)}.`}
                      </span>
                    </span>
                    {job.ctc === null ? null : <span className="hj-pay">{pay(job.ctc)}</span>}
                  </span>
                  <Icon name="arrow-right" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Box>
      <div>
        <ButtonLink to={hrefs.find} icon="search">
          Jobs at other companies
        </ButtonLink>
      </div>
    </div>
  );
}

/** The link's own tags go on with it, and that it came through this page. */
function tagged(search: string): string {
  const query = new URLSearchParams(search);
  query.set("from", "careers");
  return query.toString();
}
