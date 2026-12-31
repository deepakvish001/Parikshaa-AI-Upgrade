import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Download, Send } from "lucide-react";
import { ConsoleError } from "../api.ts";
import type { PanelProps } from "./applicant-tabs.ts";
import { MAX_NOTE, NotYours } from "./decide-kit.tsx";
import type { Application, Job, Offer, OfferInput } from "./hire-api.ts";
import { Area, Ask, Box, Btn, BtnTo, day, dayTime, Field, Foot, Note, plural, Read, Tag, useAct, useHire, wordsOf } from "./hire-kit.tsx";
import { DECLINE_REASON, OFFER_STATUS } from "./offer-words.ts";
import { DoingDialog } from "./pipeline-actions.tsx";
import { dateIn } from "./when.ts";

/**
 * An applicant's offer (docs/HIRE-V2.md §10 B30 to B33): made once and not changed after, withdrawn, its letter, and
 * whether they were hired and joined. For the applicant's Offer tab and for the Offers page. Who may make one, when, and
 * what its words may say is the server's to decide; its sentence is shown as it is.
 */

/** ₹17,00,000 from 17 lakh. */
export const rupees = (lakh: number): string => `₹${Math.round(lakh * 100_000).toLocaleString("en-IN")}`;

type JobOf = Pick<Job, "id" | "title" | "location" | "rounds">;

export function OfferPanel({ application: a, job }: { application: Application; job: JobOf }) {
  const { api, can, has } = useHire();
  const allowed = can("hire:decide");
  const query = useQuery({
    queryKey: ["hire", "offer", a.id],
    queryFn: async () => {
      try {
        return await api.offer(a.id);
      } catch (error) {
        // None has been made yet.
        if (error instanceof ConsoleError && error.status === 404) return null;
        throw error;
      }
    },
    enabled: allowed,
  });
  if (!allowed) return <NotYours>Only those who decide on applicants see their offer.</NotYours>;
  const here = a.status === "active" && job.rounds.find((r) => r.id === a.roundId)?.kind === "offer";
  // The server asks for it before an offer (M2): said here, before a whole offer is written for nothing.
  const checks = job.rounds.filter((r) => r.kind === "final_check").map((r) => r.id);
  const unchecked = checks.length > 0 && !a.results.some((r) => checks.includes(r.roundId) && "samePerson" in r.detail);
  const unseen = a.integrity.verdict === null && (a.integrity.level === "high" || a.integrity.level === "review");
  return (
    <Read query={query} what="Loading the offer">
      {(offer) => {
        const standing = offer !== null && (offer.status === "sent" || offer.status === "accepted");
        return (
          <div className="hr-stack hr-stack-l">
            {offer === null ? null : <Made a={a} job={job} offer={offer} />}
            {standing || !here ? null : unseen ? (
              <Note tone="warn" {...(has("case") ? { action: <BtnTo small to={{ page: "case", jobId: a.jobId, applicationId: a.id }}>Look at the signs</BtnTo> } : {})}>
                There is a sign nobody has looked at. Look before you make an offer.
              </Note>
            ) : null}
            {standing ? null : here ? (
              !can("hire:offer") ? (
                <NotYours>Your account may not make offers. Ask an owner.</NotYours>
              ) : unchecked ? (
                <CheckFirst a={a} job={job} to={checks[0]!} />
              ) : (
                <Make a={a} job={job} again={offer !== null} />
              )
            ) : offer === null ? (
              <NotYours>{a.status === "active" ? "An offer opens once they are in the offer round." : "No offer was made."}</NotYours>
            ) : null}
          </div>
        );
      }}
    </Read>
  );
}

/** Moved past the final check before anyone said who they met: back to it, where it is booked and scored. */
function CheckFirst({ a, job, to }: { a: Application; job: JobOf; to: string }) {
  const { go } = useHire();
  const [moving, setMoving] = useState(false);
  return (
    <Note
      tone="warn"
      action={
        <Btn small onClick={() => setMoving(true)}>
          Back to the final check
        </Btn>
      }
    >
      <b>The final check comes before the offer.</b> Nobody has said yet that they met this person. Book it, hold it, and save your scorecard: then the offer opens here.
      {moving ? (
        <DoingDialog
          jobId={job.id}
          rounds={job.rounds}
          doing={{ do: "move", people: [{ id: a.id, name: a.name, roundId: a.roundId }], to }}
          onDone={(moved) => {
            setMoving(false);
            if (moved) go({ page: "applicant", jobId: job.id, applicationId: a.id, tab: "live" });
          }}
        />
      ) : null}
    </Note>
  );
}

const lakh = (text: string): number | null => (text.trim() === "" ? null : Number(text));

function Make({ a, job, again }: { a: Application; job: JobOf; again: boolean }) {
  const { api } = useHire();
  const [f, setF] = useState({ title: job.title, ctc: "", fixed: "", variable: "", joining: "", expires: dateIn(7), location: job.location, note: "" });
  const set = (key: keyof typeof f) => (value: string) => setF((was) => ({ ...was, [key]: value }));
  const [sure, setSure] = useState(false);
  const input = (): OfferInput => ({
    title: f.title.trim(),
    ctcLpa: Number(f.ctc),
    fixedLpa: lakh(f.fixed),
    variableLpa: lakh(f.variable),
    joiningDate: f.joining === "" ? null : f.joining,
    location: f.location.trim(),
    expiresOn: f.expires,
    note: f.note.trim(),
  });
  const send = useAct(() => api.makeOffer(a.id, input()), { said: "Offer sent. It opens only for them.", quiet: true, then: () => setSure(false) });
  const ready = Number(f.ctc) > 0 && f.expires !== "" && f.title.trim() !== "" && [f.fixed, f.variable].every((x) => x.trim() === "" || Number(x) >= 0);
  const money = (label: string, key: "ctc" | "fixed" | "variable", hint?: string) => <Field label={label} inputMode="decimal" type="number" min={0} step="any" value={f[key]} required={key === "ctc"} onText={set(key)} {...(hint === undefined ? {} : { hint })} />;
  return (
    <>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (ready) setSure(true);
        }}
      >
        <Box title={again ? `Another offer for ${a.name}` : `Offer for ${a.name}`}>
          <div className="hr-pad hr-stack">
            <div className="hr-g2">
              <Field label="Job title on the letter" value={f.title} maxLength={200} required onText={set("title")} />
              {money("Pay a year, all included, in lakh", "ctc", Number(f.ctc) > 0 ? `${rupees(Number(f.ctc))} a year` : "Such as 17 for ₹17,00,000")}
              {money("Fixed part, in lakh", "fixed", "If you want it on the letter")}
              {money("Variable part, in lakh", "variable", "If you want it on the letter")}
              <Field label="Joining date" type="date" min={dateIn(1)} max={dateIn(365)} value={f.joining} onText={set("joining")} />
              <Field label="Last day to answer" type="date" min={dateIn(1)} max={dateIn(60)} value={f.expires} required hint="To the end of that day, in India" onText={set("expires")} />
              <Field label="Place" value={f.location} maxLength={200} onText={set("location")} />
            </div>
            <Area label="Note to the candidate" rows={3} maxLength={MAX_NOTE} hint="Never ask a candidate for money." value={f.note} onText={set("note")} />
          </div>
          <Foot>
            <span className="hr-grow" />
            <Btn type="submit" kind="go" icon={Send} disabled={!ready}>
              Send offer
            </Btn>
          </Foot>
        </Box>
      </form>
      {sure ? (
        <Ask
          title={`Send this offer to ${a.name}?`}
          onClose={() => {
            setSure(false);
            send.reset();
          }}
          foot={
            <>
              <span className="hr-grow" />
              <Btn onClick={() => setSure(false)}>Change it</Btn>
              <Btn kind="go" busy={send.isPending} onClick={() => send.mutate(undefined)}>
                Send offer
              </Btn>
            </>
          }
        >
          <Terms o={{ ...input(), joiningDate: f.joining === "" ? null : f.joining }} />
          <p className="hr-sub">It cannot be changed once it is sent: you would withdraw it and make another. They are told by mail, without the pay, and answer signed in.</p>
          {send.error === null ? null : <Note tone="bad">{wordsOf(send.error)}</Note>}
        </Ask>
      ) : null}
    </>
  );
}

function Terms({ o }: { o: OfferInput | Offer }) {
  const lines: readonly (readonly [string, string | null | undefined])[] = [
    ["Job", o.title],
    ["Pay a year", rupees(o.ctcLpa)],
    ["Fixed", o.fixedLpa == null ? null : rupees(o.fixedLpa)],
    ["Variable", o.variableLpa == null ? null : rupees(o.variableLpa)],
    ["Joining date", o.joiningDate == null ? "Not set" : day(o.joiningDate)],
    ["Place", o.location],
    ["Last day to answer", day(o.expiresOn)],
    ["Note", o.note],
  ];
  return (
    <dl className="hr-facts">
      {lines
        .filter(([, v]) => v != null && v !== "")
        .map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
    </dl>
  );
}

function saveFile(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  URL.revokeObjectURL(url);
}

type Asked = "withdraw" | "hired" | "joined" | "did_not_join" | "close";

function Made({ a, job, offer }: { a: Application; job: JobOf; offer: Offer }) {
  const { api, can } = useHire();
  const [asking, setAsking] = useState<Asked | null>(null);
  const letter = useAct(async () => saveFile(await api.offerLetter(a.id), `offer-${a.ref}.pdf`));
  const [words, tone] = a.status === "hired" ? (["Hired", "ok"] as const) : a.status === "joined" ? (["Joined", "ok"] as const) : a.status === "did_not_join" ? (["Did not join", "bad"] as const) : OFFER_STATUS[offer.status];
  const may = can("hire:offer");
  const due = offer.joiningDate !== null && offer.joiningDate <= dateIn(0);
  const full = offer.filled >= offer.openings;
  return (
    <>
      <Box
        title={`${rupees(offer.ctcLpa)} a year`}
        sub={
          offer.status === "sent" ? `Answer by ${day(offer.expiresOn)}`
          : offer.respondedAt !== null ? `${offer.status === "accepted" ? "Accepted" : "Answered"} ${dayTime(offer.respondedAt)}${offer.joiningDate === null || offer.status !== "accepted" ? "" : `. Joins ${day(offer.joiningDate)}`}`
          : undefined
        }
        right={<Tag tone={tone}>{words}</Tag>}
      >
        <div className="hr-pad hr-stack">
          {offer.status !== "declined" ? null : <Note tone="info">They declined{offer.declineReason === null ? "." : ` for: ${DECLINE_REASON[offer.declineReason]!.toLowerCase()}.`}</Note>}
          <Terms o={offer} />
          <p className="hr-mut hr-sm">
            Made by {offer.createdBy}, {dayTime(offer.createdAt)}.
          </p>
        </div>
        <Foot>
          <Btn icon={Download} busy={letter.isPending} onClick={() => letter.mutate(undefined)}>
            Letter
          </Btn>
          <span className="hr-grow" />
          {may && offer.status === "sent" && a.status === "active" ? (
            <Btn kind="danger" onClick={() => setAsking("withdraw")}>
              Withdraw
            </Btn>
          ) : null}
          {may && offer.status === "accepted" && a.status === "active" ? (
            <Btn kind="go" onClick={() => setAsking("hired")}>
              Mark as hired
            </Btn>
          ) : null}
          {may && a.status === "hired" ? (
            <>
              <Btn onClick={() => setAsking("did_not_join")}>Did not join</Btn>
              <Btn kind="go" disabled={!due && offer.joiningDate !== null} onClick={() => setAsking("joined")}>
                Joined
              </Btn>
              {!due && offer.joiningDate !== null ? <span className="hr-mut hr-sm">Can be said from {day(offer.joiningDate)}.</span> : null}
            </>
          ) : null}
        </Foot>
      </Box>
      {full && can("hire:manage") && can("hire:decide") && (a.status === "hired" || a.status === "joined") ? (
        <Note tone="ok" action={<Btn small onClick={() => setAsking("close")}>Close and tell the rest</Btn>}>
          <b>{offer.openings === 1 ? "The seat is filled." : `All ${offer.openings} seats are filled.`}</b> The job can be closed.
        </Note>
      ) : null}
      {asking === null ? null : <Sure what={asking} a={a} job={job} onClose={() => setAsking(null)} />}
    </>
  );
}

const SURE: Readonly<Record<Asked, { readonly title: (a: Application, job: JobOf) => string; readonly body: string; readonly go: string; readonly said: string; readonly bad: boolean }>> = {
  withdraw: { title: (a) => `Withdraw the offer to ${a.name}?`, body: "They are told, and it is gone from their page. You can make another.", go: "Withdraw", said: "Withdrawn. They are told.", bad: true },
  hired: { title: (a) => `Mark ${a.name} as hired?`, body: "One of the job's seats is then filled.", go: "Mark as hired", said: "Hired", bad: false },
  joined: { title: (a) => `${a.name} has joined?`, body: "Say it once they have come to work.", go: "Joined", said: "Joined", bad: false },
  did_not_join: { title: (a) => `${a.name} did not join?`, body: "Their seat is free again.", go: "Did not join", said: "Noted. The seat is free again.", bad: true },
  close: { title: (_, job) => `Close ${job.title} and tell the rest?`, body: "The job closes for good. Everyone still going is stopped and gets a kind mail in a day. Those with an offer out stay as they are.", go: "Close and tell them", said: "Closed", bad: true },
};

function Sure({ what, a, job, onClose }: { what: Asked; a: Application; job: JobOf; onClose: () => void }) {
  const { api } = useHire();
  const [reason, setReason] = useState("");
  const w = SURE[what];
  const act = useAct(
    async (): Promise<string> => {
      if (what === "close") {
        const { rejected, offered } = await api.closeAndTell(a.jobId);
        return `Closed. ${plural(rejected, "person", "people")} will be told${offered === 0 ? "" : `, ${plural(offered, "offer")} left standing`}.`;
      }
      if (what === "withdraw") await api.withdrawOffer(a.id);
      else await api.outcome(a.id, what, reason.trim() === "" ? undefined : reason.trim());
      return w.said;
    },
    { said: (words) => words, quiet: true, then: onClose },
  );
  return (
    <Ask
      title={w.title(a, job)}
      onClose={onClose}
      foot={
        <>
          <span className="hr-grow" />
          <Btn onClick={onClose}>Cancel</Btn>
          <Btn kind={w.bad ? "danger" : "go"} busy={act.isPending} onClick={() => act.mutate(undefined)}>
            {w.go}
          </Btn>
        </>
      }
    >
      <p className="hr-sub">{w.body}</p>
      {what === "did_not_join" ? <Area label="Why, for your team" rows={2} maxLength={MAX_NOTE} value={reason} onText={setReason} /> : null}
      {act.error === null ? null : <Note tone="bad">{wordsOf(act.error)}</Note>}
    </Ask>
  );
}

/** An applicant's offer by id alone, for a page that has only their row. */
export function OfferOf({ applicationId, job }: { applicationId: string; job: JobOf }) {
  const { api } = useHire();
  const query = useQuery({ queryKey: ["hire", "application", applicationId], queryFn: () => api.application(applicationId) });
  // The list names only the job's offer round. Whether a final check comes before it is in the job itself.
  const whole = useQuery({ queryKey: ["hire", "job", job.id], queryFn: () => api.job(job.id) });
  return (
    <Read query={query} what="Opening">
      {(a) => (whole.isPending ? null : <OfferPanel application={a} job={whole.data ?? job} />)}
    </Read>
  );
}

/** The applicant's Offer tab. */
export const OfferTab = ({ a, job }: PanelProps) => <OfferPanel application={a} job={job} />;
