import { useId, useState, type FormEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowRight, CalendarPlus, CircleAlert, CircleCheck, Clock, FileText, Monitor, ShieldCheck, Users } from "lucide-react";
import { OfflineBanner } from "@parikshaa/brand/kit";
import { Dialog } from "@parikshaa/brand/ui";
import { displayNameProblem, normalDisplayName } from "@parikshaa/core/browser";
import { useSwitches } from "./after-api.ts";
import type { ContestBrief as Brief } from "./client.ts";
import { contestKey, useContest, useMe, useOnline } from "./context.tsx";
import { NoticeText } from "./Notice.tsx";
import { Badge, codeOf, count, Failed, Frame, LevelBadge, Loading, plural, SIGNAL_ICON, STATE_LABEL } from "./parts.tsx";
import { SignInCard } from "./SignInCard.tsx";
import { boxesOf, calendarOf, rangeOf, saveFile, useServerNow, whenOf } from "./time.ts";

/**
 * L2, a contest's brief and registration (docs/learn/CONTEST.md §2.1 step 2, §3.1; mock `ContestBriefBody`): when it
 * is, its problems (letters and points; titles only from the start), its rules as the contest's settings make them,
 * a countdown, the Register card, and what is observed during it, with the full notice a click away.
 *
 * Who may take it is said only as "you may" or "you may not": never the list, the domains or the class (§4.1).
 * Registering asks for the name shown on the scoreboard, the learner's age, and that the rules were read; the rules'
 * version goes with it, so the registration records the rules as they were shown.
 */

export function ContestBrief({ slug }: { readonly slug: string }) {
  const { site, client, token } = useContest();
  const online = useOnline();
  const query = useQuery({ queryKey: contestKey(site, "brief", slug, token), queryFn: () => client.brief(slug) });
  return (
    <Frame>
      {online ? null : <OfflineBanner title="You are offline.">This page shows what was last loaded; registering waits for the network.</OfflineBanner>}
      {query.isPending ? (
        <Loading label="Loading the contest…" shape="doc" />
      ) : query.isError ? (
        codeOf(query.error) === "not_found" ? (
          <NotFound />
        ) : codeOf(query.error) === "invited_only" || codeOf(query.error) === "email_not_verified" ? (
          <InvitedOnly verify={codeOf(query.error) === "email_not_verified"} />
        ) : (
          <Failed error={query.error} onRetry={() => void query.refetch()} what="the contest" />
        )
      ) : (
        <BriefBody brief={query.data} />
      )}
    </Frame>
  );
}

/** A contest for invited learners: signed out, sign in with the invited address; not yet confirmed, confirm it. Nothing else of it shows. */
function InvitedOnly({ verify }: { readonly verify: boolean }) {
  const { search } = useContest();
  return (
    <div className="kit-state">
      <h1 className="kit-state-title">This contest is for invited learners</h1>
      <p className="kit-state-body">
        {verify ? "It shows once your email address is confirmed." : "Sign in with the email address your invitation came to. It is the same account as Learn."}
      </p>
      {verify ? <VerifyFirst /> : <SignInCard failed={new URLSearchParams(search).has("signin_error")} />}
    </div>
  );
}

function NotFound() {
  const { href, follow } = useContest();
  return (
    <div className="kit-state">
      <h1 className="kit-state-title">No contest at this address</h1>
      <p className="kit-state-body">It may have been cancelled, or the link has a typo.</p>
      <div className="kit-state-actions">
        <a className="ct-btn ct-btn-pri" href={href("contest")} onClick={follow("contest")}>
          See all contests
        </a>
      </div>
    </div>
  );
}

function BriefBody({ brief }: { readonly brief: Brief }) {
  const now = useServerNow();
  const [notice, setNotice] = useState(false);
  const starts = Date.parse(brief.startsAt);
  const registered = brief.registration?.state === "registered";
  return (
    <div className="ct-page">
      <section className="ct-hero" aria-labelledby="ct-brief-title">
        <div className="ct-hero-main">
          <span className="ct-eyebrow">
            Contest · {brief.rated ? "Rated" : "Unrated"} · {brief.scoring === "icpc" ? "ICPC scoring" : "IOI scoring"}
          </span>
          <h1 className="ct-display" id="ct-brief-title">
            {brief.title}
          </h1>
          <p className="ct-row-meta">
            <span>
              <Clock aria-hidden="true" />
              {rangeOf(brief.startsAt, brief.endsAt)}
            </span>
            <span>
              <FileText aria-hidden="true" />
              {plural(brief.problems.length, "problem")}
            </span>
            <span>
              <Users aria-hidden="true" />
              {count(brief.registered)} registered
            </span>
          </p>
          <p className="ct-row-badges">
            <LevelBadge preset={brief.preset} />
            {brief.rated ? null : <Badge>Unrated</Badge>}
          </p>
          {brief.description.trim() === "" ? null : (
            <p className="ct-lede" data-content>
              {brief.description}
            </p>
          )}
        </div>
        <div className="ct-count">
          {brief.state === "scheduled" ? (
            <>
              <span className="ct-small ct-muted" id="ct-starts-in">
                Starts in
              </span>
              <div className="ct-count-boxes" role="timer" aria-labelledby="ct-starts-in">
                {boxesOf((starts - now) / 1000).map((box) => (
                  <span key={box.unit} className="ct-cbox">
                    <b>{box.value}</b>
                    <span>{box.unit}</span>
                  </span>
                ))}
              </div>
            </>
          ) : (
            <Badge tone={brief.state === "live" ? "red" : "plain"}>{brief.state === "live" ? "Live now" : STATE_LABEL[brief.state]}</Badge>
          )}
          {registered ? (
            <Badge tone="tick" icon={<CircleCheck aria-hidden="true" />}>
              You are registered
            </Badge>
          ) : null}
        </div>
      </section>

      <div className="ct-grid-2">
        <section className="ct-card" aria-labelledby="ct-rules-h">
          <h2 className="ct-card-title" id="ct-rules-h">
            <ShieldCheck aria-hidden="true" />
            Rules
          </h2>
          <ol className="ct-rules">
            {brief.rules.map((rule, i) => (
              <li key={i}>
                <span className="ct-num" aria-hidden="true">
                  {i + 1}
                </span>
                <span>{rule}</span>
              </li>
            ))}
          </ol>
          <h3 className="ct-sub">Problems</h3>
          <ul className="ct-letters" aria-label="Problems and their points">
            {brief.problems.map((p) => (
              <li key={p.letter}>
                <b>{p.letter}</b>
                <span>{p.title ?? "Shown at the start"}</span>
                <span className="ct-muted">{p.points} pts</span>
              </li>
            ))}
          </ul>
        </section>
        <section className="ct-card" aria-labelledby="ct-register-h">
          <h2 className="ct-card-title" id="ct-register-h">
            <CircleCheck aria-hidden="true" />
            Register
          </h2>
          <RegisterCard brief={brief} now={now} />
        </section>
      </div>

      <section className="ct-card" aria-labelledby="ct-observed-h">
        <h2 className="ct-card-title" id="ct-observed-h">
          <Monitor aria-hidden="true" />
          What is observed
        </h2>
        <p className="ct-muted">
          These are observations, recorded for a person to review. No signal decides anything by itself
          {brief.notice !== null && brief.notice.contest.automatic.length > 0 ? ", except what the notice lists as automatic." : "."}
        </p>
        <ul className="ct-signals">
          {brief.signals.map((signal) => (
            <li key={signal.key}>
              <span className="ct-ic-box">{SIGNAL_ICON[signal.key]}</span>
              <span>{signal.label}</span>
            </li>
          ))}
        </ul>
        {brief.notice === null ? null : (
          <button type="button" className="ct-btn ct-btn-ghost" onClick={() => setNotice(true)}>
            Read the full notice
          </button>
        )}
      </section>
      {notice && brief.notice !== null ? (
        <Dialog label="The contest's privacy notice" onClose={() => setNotice(false)} className="ct-dialog">
          <h2 className="ct-card-title">The contest's privacy notice</h2>
          <NoticeText notice={brief.notice} />
          <div className="ct-dialog-actions">
            <button type="button" className="ct-btn" onClick={() => setNotice(false)}>
              Close
            </button>
          </div>
        </Dialog>
      ) : null}
    </div>
  );
}

/** What the Register card says: sign in, confirm the email, who may, the form, or registered and what next. */
function RegisterCard({ brief, now }: { readonly brief: Brief; readonly now: number }) {
  const { signedIn, search, href, follow } = useContest();
  const { me, loading } = useMe();
  const reg = brief.registration;
  const base = `contest/${brief.slug}`;
  if (!signedIn) return <SignInCard failed={new URLSearchParams(search).has("signin_error")} />;
  if (reg?.state === "disqualified")
    return (
      <p className="ct-callout ct-tone-red" role="status">
        You were disqualified from this contest. The reason was sent to you by email.
      </p>
    );
  if (brief.state === "ended" || brief.state === "reviewing" || brief.state === "published")
    return (
      <div className="ct-stack">
        <p className="ct-muted">This contest has ended.</p>
        <a className="ct-btn ct-btn-pri" href={href(`${base}/result`)} onClick={follow(`${base}/result`)}>
          See the result
        </a>
        <a className="ct-btn" href={href(`${base}/board`)} onClick={follow(`${base}/board`)}>
          Scoreboard
        </a>
        {brief.state === "published" ? <PractiseLink base={base} /> : null}
      </div>
    );
  if (reg?.state === "registered") return <Registered brief={brief} now={now} />;
  if (loading) return <p className="ct-muted">Checking your account…</p>;
  if (me !== null && !me.emailVerified) return <VerifyFirst />;
  if (brief.eligibility.eligible === false)
    return (
      <p className="ct-callout" role="status">
        This contest is for invited learners only, and this account is not one of them. If you think it should be, ask
        the contest's organisers.
      </p>
    );
  if (!brief.registrationOpen) {
    const opens = brief.registrationOpensAt === null ? null : Date.parse(brief.registrationOpensAt);
    return (
      <p className="ct-callout" role="status">
        {opens !== null && opens > now ? `Registration opens ${whenOf(opens)}.` : "Registration is closed."}
      </p>
    );
  }
  if (brief.capacity !== null && brief.registered >= brief.capacity)
    return (
      <p className="ct-callout" role="status">
        This contest is full: all {count(brief.capacity)} places are taken.
      </p>
    );
  return <RegisterForm brief={brief} again={reg?.state === "withdrawn"} />;
}

function VerifyFirst() {
  const { practice } = useContest();
  const resend = useMutation({ mutationFn: () => practice.resendVerification() });
  return (
    <div className="ct-stack">
      <p className="ct-callout" role="status">
        Confirm your email first: open the link we sent you. A contest needs a confirmed email, so the result and any
        notice can reach you.
      </p>
      <button type="button" className="ct-btn" disabled={resend.isPending || resend.isSuccess} onClick={() => resend.mutate()}>
        {resend.isSuccess ? "Sent: check your inbox" : "Send the link again"}
      </button>
    </div>
  );
}

const REFUSED: Readonly<Record<string, string>> = {
  name_taken: "Someone in this contest already has that name. Choose another.",
  adults_only: "This contest is for learners 18 or older.",
  not_eligible: "This contest is for invited learners only.",
  registration_closed: "Registration has closed.",
  contest_full: "This contest is full.",
  email_not_verified: "Confirm your email first: open the link we sent you.",
  rules_changed: "The rules changed while you were reading. Read them again, then register.",
};

function RegisterForm({ brief, again }: { readonly brief: Brief; readonly again: boolean }) {
  const { site, client } = useContest();
  const queryClient = useQueryClient();
  const id = useId();
  const [name, setName] = useState("");
  const [age, setAge] = useState<"adult" | "minor" | null>(null);
  const [adultTick, setAdultTick] = useState(false);
  const [birthYear, setBirthYear] = useState("");
  const [rulesRead, setRulesRead] = useState(false);
  const [touched, setTouched] = useState(false);
  const nameProblem = displayNameProblem(normalDisplayName(name.trim()));
  const thisYear = new Date().getFullYear();
  const year = Number(birthYear);
  const yearOk = /^\d{4}$/.test(birthYear) && year > thisYear - 100 && year <= thisYear - 5;
  const adult = brief.adultsOnly ? adultTick : age === "adult";
  const ready = nameProblem === null && rulesRead && (brief.adultsOnly ? adultTick : age === "adult" || (age === "minor" && yearOk));
  const send = useMutation({
    mutationFn: () =>
      client.register(brief.slug, {
        displayName: normalDisplayName(name.trim()),
        adult,
        ...(adult ? {} : { birthYear: year }),
        rulesVersion: brief.rulesVersion,
      }),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: contestKey(site) });
    },
  });
  const submit = (event: FormEvent) => {
    event.preventDefault();
    setTouched(true);
    if (ready && !send.isPending) send.mutate();
  };
  return (
    <form className="ct-form" onSubmit={submit} aria-label="Register for the contest" noValidate>
      {again ? <p className="ct-muted">You withdrew earlier. You can register again until registration closes.</p> : null}
      <div className="ct-field">
        <label htmlFor={`${id}-name`}>Name on the scoreboard</label>
        <input
          id={`${id}-name`}
          value={name}
          maxLength={40}
          autoComplete="nickname"
          aria-describedby={`${id}-name-help`}
          aria-invalid={touched && nameProblem !== null ? true : undefined}
          onChange={(e) => setName(e.target.value)}
        />
        <span className="ct-help" id={`${id}-name-help`}>
          {touched && nameProblem !== null ? nameProblem : "2 to 40 letters, digits, spaces, '.', '-' or '_'. Everyone sees it on the board."}
        </span>
      </div>
      {brief.adultsOnly ? (
        <label className="ct-check">
          <input type="checkbox" checked={adultTick} onChange={(e) => setAdultTick(e.target.checked)} />
          <span>I am 18 or older</span>
        </label>
      ) : (
        <fieldset className="ct-fieldset">
          <legend>Your age</legend>
          <label className="ct-check">
            <input type="radio" name={`${id}-age`} checked={age === "adult"} onChange={() => setAge("adult")} />
            <span>18 or older</span>
          </label>
          <label className="ct-check">
            <input type="radio" name={`${id}-age`} checked={age === "minor"} onChange={() => setAge("minor")} />
            <span>Under 18: a parent or guardian agrees before the contest opens</span>
          </label>
          {age === "minor" ? (
            <div className="ct-field">
              <label htmlFor={`${id}-year`}>Year of birth</label>
              <input
                id={`${id}-year`}
                inputMode="numeric"
                maxLength={4}
                value={birthYear}
                aria-invalid={touched && !yearOk ? true : undefined}
                aria-describedby={`${id}-year-help`}
                onChange={(e) => setBirthYear(e.target.value.replace(/\D/g, ""))}
              />
              <span className="ct-help" id={`${id}-year-help`}>
                {touched && !yearOk ? "Write the year as four digits." : "In the lobby you give a parent's or guardian's email; they agree on a page of their own."}
              </span>
            </div>
          ) : null}
        </fieldset>
      )}
      <label className="ct-check">
        <input type="checkbox" checked={rulesRead} onChange={(e) => setRulesRead(e.target.checked)} />
        <span>I have read the rules and what is observed during the contest</span>
      </label>
      {touched && !ready ? (
        <p className="ct-field-error" role="alert">
          <CircleAlert aria-hidden="true" />
          {nameProblem ?? (rulesRead ? "Say your age to register." : "Tick that you have read the rules.")}
        </p>
      ) : null}
      {send.isError ? (
        <p className="ct-field-error" role="alert">
          <CircleAlert aria-hidden="true" />
          {REFUSED[codeOf(send.error) ?? ""] ?? "Registering did not work. Nothing was saved; try again."}
        </p>
      ) : null}
      <button type="submit" className="ct-btn ct-btn-pri ct-btn-block" disabled={send.isPending} aria-busy={send.isPending || undefined}>
        {send.isPending ? "Registering…" : "Register"}
      </button>
    </form>
  );
}

function Registered({ brief, now }: { readonly brief: Brief; readonly now: number }) {
  const { site, client, href, follow } = useContest();
  const queryClient = useQueryClient();
  const [withdrawing, setWithdrawing] = useState(false);
  const reg = brief.registration!;
  const base = `contest/${brief.slug}`;
  // A learner who entered may always go back to their attempt while the contest runs (a closed tab, another device:
  // §5.7, "an attempt already made resumes"); a new one only until late entry closes. The server decides either way.
  const lobbyOpened = now >= Date.parse(brief.lobbyOpensAt);
  const lobbyOpen = lobbyOpened && (now < Date.parse(brief.lateEntryUntil) || (reg.entered && now < Date.parse(brief.endsAt)));
  // The system check comes before the lobby (§2.1 step 3); one already entered has been through it.
  const checkNeeded = reg.checkedAt === null && !reg.entered;
  const withdraw = useMutation({
    mutationFn: () => client.withdraw(brief.slug),
    onSuccess: () => {
      setWithdrawing(false);
      void queryClient.invalidateQueries({ queryKey: contestKey(site) });
    },
  });
  const url = `${window.location.origin}${href(base)}`;
  return (
    <div className="ct-stack">
      <p>
        Registered as <b data-content>{reg.displayName}</b>.
      </p>
      {reg.guardian?.required === true ? (
        <p className="ct-callout ct-tone-coin" role="status">
          {reg.guardian.state === "refused" && reg.guardian.mayAsk === false
            ? "Your parent or guardian did not agree, so the contest does not open for you. To ask again, write to the contest's organisers."
            : "Under 18: in the lobby you ask a parent or guardian, who agrees on a page of their own. The contest opens for you only after they agree."}
        </p>
      ) : null}
      <p className="ct-small">
        System check:{" "}
        {reg.checkedAt === null ? (
          <span className="ct-t-coin">not done yet: needed before the lobby</span>
        ) : reg.checkOk === true ? (
          <span className="ct-t-tick">passed {whenOf(reg.checkedAt)}</span>
        ) : (
          <span className="ct-t-red">something needs fixing</span>
        )}
      </p>
      {lobbyOpen && !checkNeeded ? (
        <a className="ct-btn ct-btn-pri ct-btn-block" href={href(`${base}/live`)} onClick={follow(`${base}/live`)}>
          {reg.entered ? "Back to the contest" : brief.state === "live" ? "Enter the contest" : "Enter the lobby"}
          <ArrowRight aria-hidden="true" />
        </a>
      ) : lobbyOpen ? (
        <p className="ct-small ct-t-coin">The lobby is open: run the system check first, then enter.</p>
      ) : !lobbyOpened ? (
        <p className="ct-muted ct-small">The lobby opens {whenOf(brief.lobbyOpensAt)}, before the start.</p>
      ) : !reg.entered && now >= Date.parse(brief.lateEntryUntil) && now < Date.parse(brief.endsAt) ? (
        <p className="ct-muted ct-small">Late entry closed {whenOf(brief.lateEntryUntil)}.</p>
      ) : null}
      <a className={`ct-btn ct-btn-block${lobbyOpen && !checkNeeded ? "" : " ct-btn-pri"}`} href={href(`${base}/check`)} onClick={follow(`${base}/check`)}>
        Run the system check
      </a>
      <button type="button" className="ct-btn ct-btn-ghost" onClick={() => saveFile(`${brief.slug}.ics`, "text/calendar", calendarOf(brief, url))}>
        <CalendarPlus aria-hidden="true" />
        Add to calendar
      </button>
      {!reg.entered && now < Date.parse(brief.lobbyOpensAt) ? (
        <button type="button" className="ct-btn ct-btn-ghost" onClick={() => setWithdrawing(true)}>
          Withdraw
        </button>
      ) : null}
      {withdrawing ? (
        <Dialog label="Withdraw from the contest?" onClose={() => setWithdrawing(false)} className="ct-dialog">
          <h2 className="ct-card-title">Withdraw from the contest?</h2>
          <p>Your place goes, and your name is freed for others. You can register again while registration is open.</p>
          {withdraw.isError ? (
            <p className="ct-field-error" role="alert">
              <CircleAlert aria-hidden="true" />
              Withdrawing did not work. You are still registered; try again.
            </p>
          ) : null}
          <div className="ct-dialog-actions">
            <button type="button" className="ct-btn" onClick={() => setWithdrawing(false)}>
              Stay registered
            </button>
            <button type="button" className="ct-btn ct-btn-danger" disabled={withdraw.isPending} onClick={() => withdraw.mutate()}>
              Withdraw
            </button>
          </div>
        </Dialog>
      ) : null}
    </div>
  );
}

/** To the contest's practice (ContestAfter.tsx), while the site has it on. */
function PractiseLink({ base }: { readonly base: string }) {
  const { href, follow } = useContest();
  return useSwitches().contestVirtual ? (
    <a className="ct-btn" href={href(`${base}/practice`)} onClick={follow(`${base}/practice`)}>
      Practise this contest
    </a>
  ) : null;
}
