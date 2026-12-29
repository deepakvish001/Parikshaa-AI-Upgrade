import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { CircleCheck, FileText, IdCard, IndianRupee, Mail, MessageCircleQuestion } from "lucide-react";
import { roomError, type DeclineReason, type MyOffer, type RoomApplication, type RoomError } from "./client.ts";
import { CodeDialog } from "./CodeDialog.tsx";
import { applicationHref, dateWords, Loading, Tag, Tile, To, Trouble, useLoaded, type RoomProps } from "./parts.tsx";
import { Refusal } from "./InterviewTime.tsx";

/**
 * The offer (docs/HIRE-V2.md §10 S13, S19, P17, B31–B33; mock `offer-be`): read signed in, never by a link, its letter,
 * one answer with a fresh mailed code, what happens next, and "still coming?" before joining. In the portal's shell.
 */

const rupees = (lakh: number): string => `₹${Math.round(lakh * 100_000).toLocaleString("en-IN")}`;
const firstName = (name: string | null): string | null => name?.trim().split(/\s+/)[0] || null;
const DECLINE: readonly (readonly [DeclineReason, string])[] = [
  ["ctc", "The pay"],
  ["another_offer", "I have taken another offer"],
  ["location", "The place"],
  ["joining_date", "The joining date"],
  ["personal", "A personal reason"],
  ["other", "Something else"],
];
const MAX_NOTE = 2_000;

export default function OfferPage({ client, applicationId: id, me, nav }: RoomProps) {
  const { it, again, put } = useLoaded(async () => {
    const [application, offer] = await Promise.all([client.application(id), client.offer(id)]);
    return { application, offer };
  }, id);
  return (
    <div className="hr pg">
      {it.state === "loading" ? (
        <Loading label="Opening your offer…" />
      ) : it.state === "error" ? (
        <Trouble error={it.error} retry={again} nav={nav} applicationId={id} />
      ) : (
        <Offer client={client} applicationId={id} me={me} nav={nav} application={it.data.application} offer={it.data.offer} onOffer={(offer) => put({ application: it.data.application, offer })} again={again} />
      )}
    </div>
  );
}

function Offer({ client, applicationId: id, me, nav, application, offer, onOffer, again }: RoomProps & { readonly application: RoomApplication; readonly offer: MyOffer; readonly onOffer: (offer: MyOffer) => void; readonly again: () => void }) {
  const [asking, setAsking] = useState<"accept" | "decline" | null>(null);
  const [reason, setReason] = useState<DeclineReason | "">("");
  const heading = useRef<HTMLHeadingElement>(null);
  const name = firstName(me.name);
  const answered = useRef(false);
  useLayoutEffect(() => {
    if (!answered.current) return;
    answered.current = false;
    heading.current?.focus();
  }, [offer.status]);

  const answer = async (accept: boolean, code: string) => {
    try {
      const next = await client.answerOffer(id, { offerId: offer.id, accept, code, ...(accept || reason === "" ? {} : { reason }) });
      answered.current = true;
      setAsking(null);
      onOffer(next);
    } catch (caught) {
      const failed = roomError(caught);
      // Changed, answered in another tab, or past its day: what stands now is what to read.
      if (failed.is("changed") || failed.is("answered") || failed.is("expired")) {
        setAsking(null);
        return again();
      }
      throw failed;
    }
  };

  const { status } = offer;
  const title =
    status === "accepted"
      ? name === null ? "Welcome" : `Welcome, ${name}`
      : status === "declined"
        ? "You declined this offer"
        : status === "withdrawn"
          ? "This offer was withdrawn"
          : status === "expired"
            ? "The time to answer this offer is over"
            : `${name === null ? "We" : `${name}, we`} would like you to join us`;
  const parts = [
    ["Fixed", offer.fixedLpa],
    ["Variable", offer.variableLpa],
  ] as const;
  return (
    <>
      <article className="box ofr">
        <header>
          <span className="mn" aria-hidden="true">
            {offer.company.trim().charAt(0).toUpperCase()}
          </span>
          <div>
            <b>{offer.company}</b>
            <span className="mut sm">{offer.location}</span>
          </div>
        </header>
        <h1 ref={heading} tabIndex={-1}>
          {title}
        </h1>
        <p>
          {status === "sent" || status === "accepted" ? "You would start as " : "It was for "}
          <b>{offer.title}</b>
          {offer.location === "" ? null : <> in {offer.location}</>}
          {offer.joiningDate === null ? null : (
            <>
              {" "}
              on <b>{dateWords(offer.joiningDate)}</b>
            </>
          )}
          .
        </p>
        <div className="pay">
          <div>
            <b className="num">{rupees(offer.ctcLpa)}</b>
            <span>a year</span>
          </div>
          {offer.fixedLpa === null && offer.variableLpa === null ? null : (
            <dl>
              {parts.map(([label, lakh]) =>
                lakh === null ? null : (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd className="num">{rupees(lakh)}</dd>
                  </div>
                ),
              )}
            </dl>
          )}
        </div>
        {offer.note.trim() === "" ? null : <p className="qte">{offer.note}</p>}
        {status === "sent" ? <p className="sub">Your documents are asked for only after you accept, and no money is ever asked for.</p> : null}
        {status === "sent" && application.company.paused ? (
          <p className="sub" role="status">
            This company's account is paused, so your offer waits. You cannot answer it now.
          </p>
        ) : null}
        <div className="row wrap">
          {status === "sent" ? (
            <>
              <button type="button" className="btn grn l" disabled={application.company.paused} onClick={() => setAsking("accept")}>
                Accept offer
              </button>
              <button type="button" className="btn l" disabled={application.company.paused} onClick={() => setAsking("decline")}>
                Decline
              </button>
              <span className="mut sm">Answer by {dateWords(offer.expiresOn)}</span>
            </>
          ) : status === "accepted" ? (
            <Tag tone="g" icon={CircleCheck}>
              Accepted{offer.respondedAt === null ? "" : ` ${dateWords(inIndia(offer.respondedAt))}`}
            </Tag>
          ) : (
            <>
              <p className="sub grow">{status === "declined" ? "The company has been told." : status === "expired" ? `The last day was ${dateWords(offer.expiresOn)}. Write to the company if you still want to join.` : "Write to the company if you have a question."}</p>
              <To nav={nav} href={applicationHref(id)} className="btn">
                Your application
              </To>
            </>
          )}
        </div>
        {status === "sent" || status === "accepted" ? <Letter client={client} applicationId={id} nav={nav} accepted={status === "accepted"} /> : null}
      </article>
      {status === "accepted" ? <Next offer={offer} /> : null}
      {status === "accepted" ? <Coming client={client} applicationId={id} nav={nav} offer={offer} /> : null}
      {asking === "accept" ? (
        <CodeDialog title="Accept this offer?" confirm="Accept offer" tone="grn" email={me.email} client={client} onConfirm={(code) => answer(true, code)} onClose={() => setAsking(null)} onSignIn={() => nav.signIn()}>
          <p>
            {offer.title} at {offer.company}, {rupees(offer.ctcLpa)} a year. The company is told now, and you cannot take it back here.
          </p>
        </CodeDialog>
      ) : asking === "decline" ? (
        <CodeDialog title="Decline this offer?" confirm="Decline" tone="dng" email={me.email} client={client} ready={reason !== ""} onConfirm={(code) => answer(false, code)} onClose={() => setAsking(null)} onSignIn={() => nav.signIn()}>
          <p>The company is told now, with the reason you choose. You cannot accept it later.</p>
          <label className="fl1">
            <span>Why are you declining?</span>
            <select value={reason} onChange={(event) => setReason(event.target.value as DeclineReason | "")}>
              <option value="">Choose a reason</option>
              {DECLINE.map(([key, words]) => (
                <option key={key} value={key}>
                  {words}
                </option>
              ))}
            </select>
          </label>
        </CodeDialog>
      ) : null}
    </>
  );
}

/** The day a moment falls on in India, as `2026-12-29`. */
const inIndia = (iso: string): string => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(iso));

function Letter({ client, applicationId: id, nav, accepted }: Pick<RoomProps, "client" | "applicationId" | "nav"> & { readonly accepted: boolean }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<RoomError | null>(null);
  const save = async () => {
    setBusy(true);
    setError(null);
    try {
      const url = URL.createObjectURL(await client.letter(id));
      const link = Object.assign(document.createElement("a"), { href: url, download: "offer.pdf" });
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60_000);
    } catch (caught) {
      setError(roomError(caught));
    }
    setBusy(false);
  };
  return (
    <div>
      <button type="button" className="btn" disabled={busy} onClick={() => void save()}>
        <FileText className="i" aria-hidden="true" />
        {busy ? "Making the letter…" : accepted ? "Download the letter, with your acceptance (PDF)" : "Download the letter (PDF)"}
      </button>
      {error === null ? null : <Refusal error={error} nav={nav} />}
    </div>
  );
}

function Next({ offer }: { readonly offer: MyOffer }) {
  return (
    <section className="box" aria-label="What happens next">
      <div className="bh">
        <h2>What happens next</h2>
      </div>
      <div className="bb">
        <ol className="kr">
          <li>
            <Mail className="i" aria-hidden="true" />
            {offer.company} has been told, and will write to you before you join
          </li>
          <li>
            <IdCard className="i" aria-hidden="true" />
            They ask for your documents now, not before
          </li>
          <li>
            <IndianRupee className="i" aria-hidden="true" />
            Nobody may ask you for money: not for a laptop, training or a deposit. If someone does, write to us
          </li>
        </ol>
      </div>
    </section>
  );
}

/** Between accepting and joining (P17): all is well, or something to talk about. */
function Coming({ client, applicationId: id, nav, offer }: Pick<RoomProps, "client" | "applicationId" | "nav"> & { readonly offer: MyOffer }) {
  const [talk, setTalk] = useState(false);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [told, setTold] = useState<"coming" | "talk" | null>(null);
  const [error, setError] = useState<RoomError | null>(null);
  const box = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    if (talk) box.current?.focus();
  }, [talk]);
  // Once the day has passed there is nothing to confirm.
  if (offer.joiningDate !== null && inIndia(new Date(client.now()).toISOString()) > offer.joiningDate) return null;
  const say = async (coming: boolean) => {
    setBusy(true);
    setError(null);
    try {
      await client.joining(id, coming, coming ? "" : note.trim());
      setTold(coming ? "coming" : "talk");
      setTalk(false);
    } catch (caught) {
      setError(roomError(caught));
    }
    setBusy(false);
  };
  return (
    <section className="box" aria-label="Before you join">
      <div className="bh">
        <h2>{offer.joiningDate === null ? "Still coming?" : `Still coming on ${dateWords(offer.joiningDate)}?`}</h2>
      </div>
      <div className="bb stackg">
        <div role="status">
          {told === null ? null : (
            <p className="row">
              <Tile icon={told === "coming" ? CircleCheck : MessageCircleQuestion} tone={told === "coming" ? 8 : 3} />
              <span className="grow">{told === "coming" ? `Good. ${offer.company} knows that you are coming.` : `${offer.company} has your message and will write to you.`}</span>
            </p>
          )}
        </div>
        {told === null ? <p className="sub">Say so when you are sure. If something has changed, tell them early: it is easier to talk now than on the day.</p> : null}
        {talk ? (
          <label className="fl1">
            <span>What do you want to talk about?</span>
            <textarea ref={box} rows={4} maxLength={MAX_NOTE} value={note} readOnly={busy} onChange={(event) => setNote(event.target.value)} />
          </label>
        ) : null}
      </div>
      {error === null ? null : <Refusal error={error} nav={nav} />}
      <div className="sh-f">
        {talk ? (
          <>
            <span className="grow" />
            <button type="button" className="btn" disabled={busy} onClick={() => setTalk(false)}>
              Not now
            </button>
            <button type="button" className="btn pri" disabled={busy || note.trim() === ""} onClick={() => void say(false)}>
              {busy ? "Sending…" : "Send"}
            </button>
          </>
        ) : (
          <>
            {told === "coming" ? null : (
              <button type="button" className="btn pri" disabled={busy} onClick={() => void say(true)}>
                Yes, I am coming
              </button>
            )}
            <button type="button" className="btn" disabled={busy} onClick={() => setTalk(true)}>
              I want to talk first
            </button>
          </>
        )}
      </div>
    </section>
  );
}
