import type { Invitation, MyApplication } from "./client.ts";
import { CHECK } from "../hire-rooms/index.ts";
import { Box, ButtonLink, Head, Lines, Link, Loading, Mono, Nothing, NotLoaded, Refused, Tag } from "./kit.tsx";
import { useApplications, useInvitations } from "./queries.ts";
import { hrefs } from "./routes.ts";
import { useTitle } from "./title.ts";
import { ago, plural, standingOf } from "./words.ts";

/** Every application, with what waits first (docs/HIRE-V2.md §2 "Portal"; S4: never a score or a reason). */
export default function HireApplications() {
  const mine = useApplications();
  const invitations = useInvitations();
  useTitle("My applications", { noindex: true });
  if (mine.isPending) return <Loading boxes={[60, 240]} />;
  if (mine.data === undefined) return <NotLoaded error={mine.error} onAgain={() => void mine.refetch()} />;
  const all = mine.data;
  const stands = all.map((a) => ({ a, waiting: standingOf(a).waiting }));
  const waiting = stands.filter((s) => s.waiting).length;
  // What waits for them comes first; otherwise the newest, as the server sends them.
  const sorted = [...stands.filter((s) => s.waiting), ...stands.filter((s) => !s.waiting)].map((s) => s.a);
  const invited = invitations.data ?? [];
  return (
    <div className="hj-pg">
      <Head title="My applications" sub={all.length === 0 ? undefined : `${all.length} so far. ${waiting === 0 ? "Nothing for you to do now." : `${waiting} waiting for you.`}`}>
        {all.length === 0 ? null : (
          <ButtonLink to={hrefs.find} icon="search">
            Find a job
          </ButtonLink>
        )}
      </Head>
      {invitations.isError ? <Refused error={invitations.error}>Your invitations did not load. Everything else is here.</Refused> : null}
      {invited.length === 0 ? null : (
        <Box title="Invitations" sub="Open for 14 days from the invitation" bare>
          <ul>
            {invited.map((i) => (
              <InvitedRow key={i.id} invitation={i} />
            ))}
          </ul>
        </Box>
      )}
      {all.length === 0 ? (
        <Nothing title="You have not applied anywhere yet.">
          <p>What you apply for, here or from a company's own link, then shows here.</p>
          <ButtonLink to={hrefs.find} look="primary">
            Find a job
          </ButtonLink>
        </Nothing>
      ) : (
        <section className="hj-box" aria-label="Applications">
          <ul>
            {sorted.map((a) => (
              <Row key={a.id} a={a} />
            ))}
          </ul>
        </section>
      )}
      <div className={CHECK === null ? "hj-stack" : "hj-half"}>
        <Box title="Private to you">
          <Lines
            items={[
              ["lock", "A test or interview opens only after you sign in with the email you applied from"],
              ["calendar-x-2", "It closes on its date, and never works for a friend"],
              ["safe", "Parikshaa never asks for your sign-in code by phone or chat"],
            ]}
          />
        </Box>
        {CHECK === null ? null : (
          <Box title="Try your computer before the day">
            <p className="hj-sub">It checks your camera, mic and screen. Nothing is saved.</p>
            <div>
              <ButtonLink to={hrefs.check} icon="monitor-check">
                Check my computer
              </ButtonLink>
            </div>
          </Box>
        )}
      </div>
    </div>
  );
}

function InvitedRow({ invitation: { company, job, invitedAt } }: { readonly invitation: Invitation }) {
  return (
    <li className="hj-app-row">
      <Mono name={company.name} id={company.publicId} />
      <div className="hj-grow">
        <h3>
          <Link to={hrefs.job(company.publicId, job.code)}>{job.title}</Link>
        </h3>
        <p className="hj-mut">
          {company.name}. Invited you {ago(invitedAt)}
          {company.verified ? "" : ". Not verified by Parikshaa yet"}
        </p>
      </div>
      <ButtonLink to={hrefs.apply(company.publicId, job.code)} look="primary" aria-label={`Complete your application: ${job.title} at ${company.name}`}>
        Complete your application
      </ButtonLink>
    </li>
  );
}

function Row({ a }: { readonly a: MyApplication }) {
  const s = standingOf(a);
  const about = `${a.job.title} at ${a.company.name}`;
  return (
    <li className="hj-app-row">
      <Mono name={a.company.name} id={a.company.publicId} />
      <div className="hj-grow">
        <h2>
          <Link to={hrefs.application(a.id)}>{a.job.title}</Link>
        </h2>
        <p className="hj-mut">
          {[a.company.name, a.job.location].filter((x) => x !== "").join(", ")}. Applied {ago(a.appliedAt)}
        </p>
      </div>
      <Dots a={a} />
      <div className="hj-app-says">
        <Tag tone={s.tone}>{s.title}</Tag>
        <p className="hj-mut">{s.says}</p>
      </div>
      {s.next !== null && s.waiting ? (
        <ButtonLink to={hrefs.room(a.id, s.next.room)} look="primary" {...(s.next.icon && { icon: s.next.icon })} aria-label={`${s.next.label}: ${about}`}>
          {s.next.label}
        </ButtonLink>
      ) : (
        <ButtonLink to={hrefs.application(a.id)} aria-label={`Open: ${about}`}>
          Open
        </ButtonLink>
      )}
    </li>
  );
}

/** How far it has come: one mark a step. Said in words for who cannot see them. */
function Dots({ a }: { readonly a: MyApplication }) {
  const done = a.steps.filter((x) => x.state === "done").length;
  return (
    <span className="hj-dots" role="img" aria-label={`${done} of ${plural(a.steps.length, "step")} done`}>
      {a.steps.map((step, i) => (
        <i key={i} className={step.state === "done" ? "hj-done" : step.state === "not_moving_forward" ? "hj-shut" : step.current ? "hj-now" : undefined} />
      ))}
    </span>
  );
}
