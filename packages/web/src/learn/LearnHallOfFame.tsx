import { useId, useState, type FormEvent } from "react";
import { Dialog } from "@parikshaa/brand/ui";
import { ApiError } from "../api.ts";
import { useHall, usePublicChange, type Hall, type HallOwn, type HallStory } from "./api-public.ts";
import { hereAsNext, useLearnData, useMe } from "./data.tsx";
import { ScreenLink } from "./context.tsx";
import { ArrowRight, icon } from "./icons.tsx";
import type { LanePageProps } from "./lane-pages.tsx";
import { Nothing } from "./page-parts.tsx";
import { dayOf, PublicFrame, PublicHead, sectionOf, Waiting, type Look } from "./public-parts.tsx";
import type { Tone } from "./screens.ts";

/**
 * The hall of fame (TUF-PARITY-PLAN §2 row 86): placement stories by company. A story is here only when its learner
 * agreed to these words on this page and staff showed it; "Take it down" works at once. A card carries the company's
 * initial, never a face: no photo is asked for or kept.
 */

const X = icon(
  "x",
  <>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </>,
);
const initial = (name: string): string => [...name.trim()][0]?.toUpperCase() ?? "";
const EVERY = "";
const LOOK: Look = { tone: "orange", picture: "podium" };
/** A company's card keeps one colour, from its name. */
const TONES: readonly Tone[] = ["blue", "violet", "teal", "green", "orange", "pink", "sky"];
const toneOf = (name: string): Tone => TONES[[...name].reduce((n, c) => n + c.codePointAt(0)!, 0) % TONES.length]!;

function StoryDialog({ story, onClose }: { readonly story: HallStory; readonly onClose: () => void }) {
  const id = useId();
  return (
    <Dialog label={`${story.name}, ${story.company}`} onClose={onClose} className="lh-dialog">
      <div className="lh-dialog-h">
        <h2 className="lh-h2" id={id}>
          {story.company}
        </h2>
        <button type="button" className="ln-btn ln-btn-ghost" aria-label="Close" onClick={onClose}>
          <X />
        </button>
      </div>
      <p className="ln-faint">
        {story.name}, {story.role}
      </p>
      <p className="lh-story">{story.story}</p>
    </Dialog>
  );
}

const outcome = (own: HallOwn): string =>
  own.storyStatus === "pending"
    ? "Our team is reading this story. You can put it here once it is approved."
    : own.storyStatus === "rejected"
      ? "This story was not approved."
      : own.status === null
        ? "Approved. Not in the hall of fame."
        : own.status === "waiting"
          ? `You agreed on ${dayOf(own.consentAt!)}. Our team will put it up.`
          : own.status === "shown"
            ? `In the hall of fame as ${own.shownName}.`
            : "Not shown now. You can still take back your yes.";

function Own({ own, consent }: { readonly own: HallOwn; readonly consent: Hall["consent"] }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState(own.shownName ?? own.authorName);
  const [agreed, setAgreed] = useState(false);
  const agree = usePublicChange((api) => api.agree(own.storyId, name.trim(), consent.version), "hall-of-fame");
  const leave = usePublicChange((api) => api.leave(own.storyId), "hall-of-fame");
  const failed = agree.error ?? leave.error;
  return (
    <li className="lh-own">
      <div className="lh-top">
        <div>
          <h3 className="ln-h3">
            {own.company}, {own.role}
          </h3>
          <p>{outcome(own)}</p>
        </div>
        {own.storyStatus !== "published" ? null : own.status === null ? (
          <button type="button" className="ln-btn" aria-expanded={open} onClick={() => setOpen(!open)}>
            Put it here
          </button>
        ) : (
          <button type="button" className="ln-btn" disabled={leave.isPending} onClick={() => leave.mutate()}>
            Take it down
          </button>
        )}
      </div>
      {open && own.status === null ? (
        <form
          className="lh-form"
          onSubmit={(e: FormEvent) => {
            e.preventDefault();
            agree.mutate(undefined, { onSuccess: () => setOpen(false) });
          }}
        >
          <label className="ln-field">
            Name to show
            <input className="ln-input" value={name} maxLength={80} required onChange={(e) => setName(e.target.value)} />
            <span className="ln-faint">Your name, your initials, or Anonymous.</span>
          </label>
          <label className="lh-check">
            <input type="checkbox" checked={agreed} required onChange={(e) => setAgreed(e.target.checked)} />
            <span>{consent.text}</span>
          </label>
          <div className="lh-acts">
            <button type="submit" className="ln-btn ln-btn-pri" disabled={!agreed || name.trim() === "" || agree.isPending}>
              I agree, send it
            </button>
          </div>
        </form>
      ) : null}
      {failed === null ? null : (
        <p className="lh-err" role="alert">
          {failed instanceof ApiError && failed.code === "invalid" ? "What you agree to has changed. Reload the page and read it again." : "That did not go through. Try again."}
        </p>
      )}
    </li>
  );
}

/** Tell a new story: it goes to the same readers as any success story, and comes back here to agree to. */
function Submit({ onDone }: { readonly onDone: () => void }) {
  const me = useMe();
  const [draft, setDraft] = useState({ company: "", role: "", story: "" });
  const send = usePublicChange((api) => api.client.shareStory({ ...draft, anonymous: false }), "hall-of-fame");
  const short = draft.story.trim().length < 50;
  return (
    <form
      className="pp-card lh-panel lh-form"
      aria-label="Your story"
      onSubmit={(e: FormEvent) => {
        e.preventDefault();
        send.mutate(undefined, { onSuccess: onDone });
      }}
    >
      <h2 className="lh-panel-t">Your story</h2>
      <div className="lh-two">
        <label className="ln-field">
          Company
          <input className="ln-input" value={draft.company} maxLength={120} required onChange={(e) => setDraft({ ...draft, company: e.target.value })} />
        </label>
        <label className="ln-field">
          Role
          <input className="ln-input" value={draft.role} maxLength={120} required onChange={(e) => setDraft({ ...draft, role: e.target.value })} />
        </label>
      </div>
      <label className="ln-field">
        How you got there
        <textarea className="ln-input" rows={6} value={draft.story} minLength={50} maxLength={3000} required onChange={(e) => setDraft({ ...draft, story: e.target.value })} />
        <span className="ln-faint">What you practised, for how long, and what you would do again. 50 characters or more, and nobody else's name or number.</span>
      </label>
      <p className="ln-faint">
        Our team reads it first. Approved, it joins the site's success stories{me.data == null ? "" : ` as ${me.data.name}`}, and you then choose here whether the open web may see it and under which name.
      </p>
      {send.isError ? (
        <p className="lh-err" role="alert">
          {send.error instanceof ApiError && send.error.code === "too_many_runs" ? "You have stories waiting to be read. Send more once those are." : "The story was not sent. Nothing you wrote is lost: try again."}
        </p>
      ) : null}
      <div className="lh-acts">
        <button type="submit" className="ln-btn ln-btn-pri" disabled={short || draft.company.trim() === "" || draft.role.trim() === "" || send.isPending}>
          {send.isPending ? "Sending…" : "Send it"}
        </button>
      </div>
    </form>
  );
}

/** `hall-of-fame`. */
export function HallOfFame(_: LanePageProps) {
  const { signedIn, site } = useLearnData();
  const hall = useHall();
  const [company, setCompany] = useState(EVERY);
  const [reading, setReading] = useState<HallStory | null>(null);
  const [writing, setWriting] = useState(false);
  const [sent, setSent] = useState(false);
  const pick = useId();
  if (hall.data === undefined) return <Waiting title="Hall of fame" look={LOOK} query={hall} />;
  const { page, entries, mine, consent } = hall.data;
  const hero = sectionOf(page, "hero");
  const companies = [...new Set(entries.map((e) => e.company))].sort((a, b) => a.localeCompare(b));
  const shown = company === EVERY ? entries : entries.filter((e) => e.company === company);
  const next = hereAsNext(site);
  return (
    <PublicFrame>
      <PublicHead title="Hall of fame" section={hero} look={LOOK}>
        {signedIn ? (
          <button
            type="button"
            className="ln-btn ln-btn-pri"
            aria-expanded={writing}
            onClick={() => {
              setWriting(!writing);
              setSent(false);
            }}
          >
            Write your story
          </button>
        ) : (
          <ScreenLink to={next === null ? "signin" : `signin?next=${encodeURIComponent(next)}`} className="ln-btn ln-btn-pri">
            Sign in to write yours
          </ScreenLink>
        )}
      </PublicHead>
      {companies.length === 0 ? null : (
        <ul className="lh-marks" aria-label="Companies">
          {companies.slice(0, 8).map((c) => (
            <li key={c}>{c}</li>
          ))}
          {companies.length > 8 ? <li>and {companies.length - 8} more</li> : null}
        </ul>
      )}
      <p className="lh-sent" role="status">
        {sent ? "Sent. Our team reads it first; it shows below under your stories." : ""}
      </p>
      {writing ? (
        <Submit
          onDone={() => {
            setWriting(false);
            setSent(true);
          }}
        />
      ) : null}
      {mine.length === 0 ? null : (
        <section aria-label="Your stories" className="lh-sec">
          <h2 className="lh-h2">Your stories</h2>
          <ul className="lh-owns">
            {mine.map((own) => (
              <Own key={own.storyId} own={own} consent={consent} />
            ))}
          </ul>
        </section>
      )}
      <section aria-label="Stories" className="lh-sec">
        <div className="lh-top">
          <h2 className="lh-h2">Stories</h2>
          {companies.length < 2 ? null : (
            <div className="lh-pick">
              <label htmlFor={pick}>Company</label>
              <select id={pick} className="ln-input" value={company} onChange={(e) => setCompany(e.target.value)}>
                <option value={EVERY}>Every company</option>
                {companies.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>
          )}
        </div>
        {shown.length === 0 ? (
          <Nothing picture="medal" title="No story is up yet" body="Yours can be the first." headingLevel={3} />
        ) : (
          <ul className="lh-hall">
            {shown.map((s) => (
              <li key={s.id} className={`pp-card ln-tone ln-t-${toneOf(s.company)}`}>
                <button type="button" className="lh-face" onClick={() => setReading(s)}>
                  <span className="lh-ini" aria-hidden="true">
                    {initial(s.company)}
                  </span>
                  <span className="lh-face-t">
                    <span>
                      <strong>{s.company}</strong>
                      <span className="ln-faint">
                        {s.name}, {s.role}
                      </span>
                    </span>
                    <ArrowRight />
                  </span>
                  <span className="ln-sr">Read the story</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
      {reading === null ? null : <StoryDialog story={reading} onClose={() => setReading(null)} />}
    </PublicFrame>
  );
}
