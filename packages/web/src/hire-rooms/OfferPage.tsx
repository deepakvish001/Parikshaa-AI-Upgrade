import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { MyApplication } from "../hire/client.ts";
import { Area, Box, Button, ButtonLink, Mono, Note, Tag } from "../hire/kit.tsx";
import { useMe } from "../hire/queries.ts";
import type { RoomProps } from "../hire/rooms.ts";
import { hrefs } from "../hire/routes.ts";
import { day } from "../hire/words.ts";
import { roomError, useRooms, type DeclineReason, type MyOffer, type RoomError, type RoomsClient } from "./client.ts";
import { CodeAsk } from "./CodeAsk.tsx";
import { Failed, Points, Trouble, useLoaded, Waiting } from "./room-kit.tsx";

/**
 * The offer, and joining (docs/HIRE-V2.md §10 S13, S19, P17, B31–B33; mock `offer-be`): read signed in, never by a link,
 * its letter, one answer with a fresh mailed code, what happens next, and "still coming?" before the day. One page for
 * both of the portal's rooms: once accepted, it is the page of joining.
 */

const rupees = (lakh: number): string => `₹${Math.round(lakh * 100_000).toLocaleString("en-IN")}`;
const DECLINE: readonly (readonly [DeclineReason, string])[] = [
  ["ctc", "The pay"],
  ["another_offer", "I have taken another offer"],
  ["location", "The place"],
  ["joining_date", "The joining date"],
  ["personal", "A personal reason"],
  ["other", "Something else"],
];
const MAX_NOTE = 2_000;

export default function OfferPage({ application, client, refresh }: RoomProps) {
  const rooms = useRooms(client);
  const { it, again, put } = useLoaded(() => rooms.offer(application.id), application.id);
  if (it.state === "loading") return <Waiting label="Opening your offer…" />;
  if (it.state === "error") return <Trouble error={it.error} retry={again} applicationId={application.id} />;
  return <Offer application={application} rooms={rooms} offer={it.data} again={again} onAnswered={(offer) => (put(offer), void refresh())} />;
}

function titleOf(status: MyOffer["status"], name: string | null): string {
  switch (status) {
    case "sent":
      return `${name === null ? "We" : `${name}, we`} would like you to join us`;
    case "accepted":
      return name === null ? "Welcome" : `Welcome, ${name}`;
    case "declined":
      return "You declined this offer";
    case "withdrawn":
      return "This offer was withdrawn";
    case "expired":
      return "The time to answer this offer is over";
  }
}

function Offer({ application, rooms, offer, again, onAnswered }: { readonly application: MyApplication; readonly rooms: RoomsClient; readonly offer: MyOffer; readonly again: () => void; readonly onAnswered: (offer: MyOffer) => void }) {
  const me = useMe();
  const [asking, setAsking] = useState<"accept" | "decline" | null>(null);
  const [reason, setReason] = useState<DeclineReason | "">("");
  const heading = useRef<HTMLHeadingElement>(null);
  const answered = useRef(false);
  useLayoutEffect(() => {
    if (!answered.current) return;
    answered.current = false;
    heading.current?.focus();
  }, [offer.status]);

  const answer = async (accept: boolean, code: string) => {
    try {
      const next = await rooms.answerOffer(application.id, { offerId: offer.id, accept, code, ...(accept || reason === "" ? {} : { reason }) });
      answered.current = true;
      setAsking(null);
      onAnswered(next);
    } catch (caught) {
      const failed = roomError(caught);
      // Changed, answered in another tab, or past its day: what stands now is what to read.
      if (!failed.is("changed") && !failed.is("answered") && !failed.is("expired")) throw failed;
      setAsking(null);
      again();
    }
  };

  const { status } = offer;
  const { paused } = application.company;
  const live = status === "sent" || status === "accepted";
  const parts = (
    [
      ["Fixed", offer.fixedLpa],
      ["Variable", offer.variableLpa],
    ] as const
  ).filter((p): p is readonly ["Fixed" | "Variable", number] => p[1] !== null);
  return (
    <div className="hj-pg hj-pg-narrow">
      <article className="hj-box hr-offer">
        <div className="hj-row">
          <Mono name={offer.company} id={application.company.publicId} large />
          <div>
            <b>{offer.company}</b>
            <p className="hj-mut">{offer.location}</p>
          </div>
        </div>
        <h1 ref={heading} tabIndex={-1}>
          {titleOf(status, me.data?.name?.trim().split(/\s+/)[0] || null)}
        </h1>
        <p>
          {live ? "You would start as " : "It was for "}
          <b>{offer.title}</b>
          {offer.location === "" ? null : <> in {offer.location}</>}
          {offer.joiningDate === null ? null : (
            <>
              {" "}
              on <b>{day(offer.joiningDate)}</b>
            </>
          )}
          .
        </p>
        <div className="hr-pay">
          <div>
            <b>{rupees(offer.ctcLpa)}</b>
            <span>a year</span>
          </div>
          {parts.length === 0 ? null : (
            <dl>
              {parts.map(([label, lakh]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{rupees(lakh)}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
        {offer.note.trim() === "" ? null : <p className="hr-quote">{offer.note}</p>}
        {status === "sent" ? <p className="hj-sub">Your documents are asked for only after you accept, and no money is ever asked for.</p> : null}
        {status === "sent" && paused ? <Note tone="wait">This company's account is paused, so your offer waits. You cannot answer it now.</Note> : null}
        <div className="hj-row hj-wrap">
          {status === "sent" ? (
            <>
              <Button look="go" size="l" disabled={paused} onClick={() => setAsking("accept")}>
                Accept offer
              </Button>
              <Button size="l" disabled={paused} onClick={() => setAsking("decline")}>
                Decline
              </Button>
              <span className="hj-mut">Answer by {day(offer.expiresOn)}</span>
            </>
          ) : status === "accepted" ? (
            <Tag tone="good" icon="check">
              Accepted{offer.respondedAt === null ? "" : ` ${day(offer.respondedAt)}`}
            </Tag>
          ) : (
            <>
              <p className="hj-sub hj-grow">{status === "declined" ? "The company has been told." : status === "expired" ? `The last day was ${day(offer.expiresOn)}. Write to the company if you still want to join.` : "Write to the company if you have a question."}</p>
              <ButtonLink to={hrefs.application(application.id)}>Your application</ButtonLink>
            </>
          )}
        </div>
        {live ? <Letter id={application.id} rooms={rooms} accepted={status === "accepted"} /> : null}
      </article>
      {status === "accepted" ? (
        <>
          <Box title="What happens next">
            <Points
              items={[
                ["mail", `${offer.company} has been told, and will write to you before you join`],
                ["id-card", "They ask for your documents now, not before"],
                ["indian-rupee", "Nobody may ask you for money: not for a laptop, training or a deposit. If someone does, do not pay, and report the job"],
              ]}
            />
          </Box>
          <Coming id={application.id} rooms={rooms} offer={offer} />
        </>
      ) : null}
      {asking === "accept" ? (
        <CodeAsk title="Accept this offer?" confirm="Accept offer" look="go" rooms={rooms} onConfirm={(code) => answer(true, code)} onClose={() => setAsking(null)}>
          <p>
            {offer.title} at {offer.company}, {rupees(offer.ctcLpa)} a year. The company is told now, and you cannot take it back here.
          </p>
        </CodeAsk>
      ) : asking === "decline" ? (
        <CodeAsk title="Decline this offer?" keep="Keep it" confirm="Decline" look="danger" rooms={rooms} ready={reason !== ""} onConfirm={(code) => answer(false, code)} onClose={() => setAsking(null)}>
          <p>The company is told now, with the reason you choose. You cannot accept it later.</p>
          <label className="hr-select hr-select-wide">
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
        </CodeAsk>
      ) : null}
    </div>
  );
}

function Letter({ id, rooms, accepted }: { readonly id: string; readonly rooms: RoomsClient; readonly accepted: boolean }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<RoomError | null>(null);
  const save = async () => {
    setBusy(true);
    setError(null);
    try {
      const url = URL.createObjectURL(await rooms.letter(id));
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
    <div className="hr-say">
      <Button icon="file-text" busy={busy} onClick={() => void save()}>
        {busy ? "Making the letter…" : accepted ? "Letter with your acceptance (PDF)" : "Download the letter (PDF)"}
      </Button>
      {error === null ? null : <Failed error={error} />}
    </div>
  );
}

/** The day it is in India, as `2026-12-29`. */
const today = (now: number): string => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).format(now);

/** Between accepting and joining (P17): all is well, or something to talk about. */
function Coming({ id, rooms, offer }: { readonly id: string; readonly rooms: RoomsClient; readonly offer: MyOffer }) {
  const [talk, setTalk] = useState(false);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [told, setTold] = useState<"coming" | "talk" | null>(null);
  const [error, setError] = useState<RoomError | null>(null);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (talk) box.current?.querySelector("textarea")?.focus();
  }, [talk]);
  // Once the day has passed there is nothing to confirm.
  if (offer.joiningDate !== null && today(rooms.now()) > offer.joiningDate) return null;
  const say = async (coming: boolean) => {
    setBusy(true);
    setError(null);
    try {
      await rooms.joining(id, coming, coming ? "" : note.trim());
      setTold(coming ? "coming" : "talk");
      setTalk(false);
    } catch (caught) {
      setError(roomError(caught));
    }
    setBusy(false);
  };
  return (
    <Box
      title={offer.joiningDate === null ? "Still coming?" : `Still coming on ${day(offer.joiningDate)}?`}
      foot={
        talk ? (
          <>
            <span className="hj-grow" />
            <Button disabled={busy} onClick={() => setTalk(false)}>
              Not now
            </Button>
            <Button look="primary" busy={busy} disabled={!busy && note.trim() === ""} onClick={() => void say(false)}>
              {busy ? "Sending…" : "Send"}
            </Button>
          </>
        ) : (
          <>
            {told === "coming" ? null : (
              <Button look="primary" busy={busy} onClick={() => void say(true)}>
                Yes, I am coming
              </Button>
            )}
            <Button disabled={busy} onClick={() => setTalk(true)}>
              I want to talk first
            </Button>
          </>
        )
      }
    >
      {told === null ? (
        <p className="hj-sub">Say so when you are sure. If something has changed, tell them early: it is easier to talk now than on the day.</p>
      ) : (
        <Note tone="good">{told === "coming" ? `Good. ${offer.company} knows that you are coming.` : `${offer.company} has your message and will write to you.`}</Note>
      )}
      {talk ? (
        <div ref={box}>
          <Area label="What do you want to talk about?" rows={4} maxLength={MAX_NOTE} value={note} readOnly={busy} onValue={setNote} />
        </div>
      ) : null}
      {error === null ? null : <Failed error={error} />}
    </Box>
  );
}
