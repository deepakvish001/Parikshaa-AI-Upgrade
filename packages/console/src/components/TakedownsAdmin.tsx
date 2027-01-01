import { useId, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ShieldCheck } from "lucide-react";
import { ConsoleError } from "../api.ts";
import { Gate, TwoStepBanner } from "./content-kit.tsx";
import { Problems, Read, useSave } from "./engage-kit.tsx";
import { Chips, EmptyState } from "./kit.tsx";
import type { LaneTabProps } from "./lane-tabs.tsx";

/**
 * Taking content down and putting it back (docs/OPERATIONS.md "Taking content down"; api content-takedown-routes.ts):
 * look at what is at an address and where learners meet it, take it away from all of it at once, and the record of both.
 */
const KINDS = { problem: "Problem", lesson: "Lesson", project: "Project", lab: "Lab" } as const;
type Kind = keyof typeof KINDS;
const REASONS = { copyright: "Copied, or someone else's", wrong: "Wrong or harmful to learn from", unlawful: "Unlawful, or asked for by an authority", other: "Something else" } as const;
type Reason = keyof typeof REASONS;

interface Target {
  readonly kind: Kind;
  readonly slug: string;
  readonly title: string;
  readonly published: boolean;
  readonly takenDownAt: string | null;
  readonly problems: number;
  readonly uses: {
    readonly contests: readonly { readonly title: string; readonly running: boolean }[];
    readonly copies: readonly { readonly title: string; readonly state: string }[];
    readonly sets: readonly string[];
    readonly lessons: readonly string[];
  };
}
interface Takedown {
  readonly id: string;
  readonly kind: Kind;
  readonly slug: string;
  readonly title: string;
  readonly reason: Reason;
  readonly note: string;
  readonly reference: string;
  readonly takenDownAt: string;
  readonly takenDownBy: string;
  readonly putBackAt: string | null;
  readonly putBackBy: string | null;
  readonly putBackNote: string;
}
interface Address {
  readonly kind: Kind;
  readonly slug: string;
}

const AT = "/practice-admin/content/takedowns";
const MAY = "the owner, or someone who may publish content";
const when = (iso: string) => new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" }).format(new Date(iso));

/** The address alone, out of what people paste: a page's link, or the address itself. */
export const addressOf = (pasted: string): string => pasted.trim().replace(/[?#].*$/, "").replace(/\/+$/, "").split("/").at(-1) ?? "";

/** Where else learners meet it: each line is one it goes from, but for the copies, which it does not reach. */
function Uses({ target }: { readonly target: Target }) {
  const { contests, copies, sets, lessons } = target.uses;
  const lines = [
    ...(target.kind === "lesson" ? [`Its own quiz and hands-on problems go with it: ${target.problems}`] : []),
    ...contests.map((c) => (c.running ? `In a contest that is running now: ${c.title}` : `In a contest to come: ${c.title}`)),
    ...sets.map((s) => `In a set: ${s}`),
    ...lessons.map((l) => `In the quiz of a lesson: ${l}`),
  ];
  return (
    <>
      {lines.length === 0 ? (
        <p className="notice">No contest to come, set or lesson uses it.</p>
      ) : (
        <ul>
          {lines.map((line, i) => (
            <li key={`${i} ${line}`}>{line}</li>
          ))}
        </ul>
      )}
      {copies.length === 0 ? null : (
        <div role="note">
          <p>A proctored contest keeps a copy of its own, and this does not reach it. Change it in the contest itself:</p>
          <ul>
            {copies.map((c, i) => (
              <li key={`${i} ${c.title}`}>
                {c.title} ({c.state})
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}

function Found({ client, can, address, onDone }: LaneTabProps & { readonly address: Address; readonly onDone: (said: string) => void }) {
  const [reason, setReason] = useState<Reason | "">("");
  const [reference, setReference] = useState("");
  const [note, setNote] = useState("");
  const [evenRunning, setEvenRunning] = useState(false);
  const look = useQuery({
    queryKey: ["engage", "takedown-look", address.kind, address.slug],
    queryFn: () => client.request<Target>(`${AT}/look?kind=${address.kind}&slug=${encodeURIComponent(address.slug)}`),
    retry: false,
  });
  const { save, problems } = useSave(
    (title: string) =>
      client
        .request<{ picturesPurged: boolean }>(AT, { method: "POST", body: JSON.stringify({ ...address, reason, reference: reference.trim(), note: note.trim(), evenRunning }) })
        .then((done) => `${title} is taken down.${done.picturesPurged ? "" : " Its pictures may stay on the network that serves them for up to a day: it could not be told to drop them."}`),
    onDone,
  );
  if (look.error instanceof ConsoleError && look.error.status === 404) return <p role="alert" className="error">There is no {KINDS[address.kind].toLowerCase()} at “{address.slug}”. Check its kind and its address.</p>;
  return (
    <Read query={look} label="content at this address">
      {(target) => {
        const running = target.uses.contests.some((c) => c.running);
        return (
          <form
            className="la-stack la-ask"
            aria-label={`Take ${target.title} down`}
            onSubmit={(e) => {
              e.preventDefault();
              if (reason !== "") save.mutate(target.title);
            }}
          >
            <strong>{target.title}</strong>
            <p className="notice">{target.takenDownAt !== null ? `Taken down on ${when(target.takenDownAt)}. Learners do not see it.` : target.published ? "Learners see it now." : "A draft: learners do not see it now."}</p>
            <Uses target={target} />
            {target.takenDownAt !== null ? null : (
              <>
                <label>
                  Why
                  <select value={reason} required onChange={(e) => setReason(e.target.value as Reason | "")}>
                    <option value="">Choose a reason</option>
                    {Object.entries(REASONS).map(([id, label]) => (
                      <option key={id} value={id}>
                        {label}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  Which complaint it answers
                  <input value={reference} maxLength={200} onChange={(e) => setReference(e.target.value)} />
                  <small>A report’s number, or the day the mail came. Never a person’s name or address: this is kept in the audit log.</small>
                </label>
                <label>
                  Note for the team
                  <textarea rows={2} maxLength={1000} value={note} onChange={(e) => setNote(e.target.value)} />
                </label>
                {running ? (
                  <label className="check">
                    <input type="checkbox" checked={evenRunning} onChange={(e) => setEvenRunning(e.target.checked)} /> Take it away from the contest that is running too. Learners in it lose this problem, and its marks.
                  </label>
                ) : null}
                <Problems of={problems} />
                <div className="row">
                  <Gate allowed={can.content.publish} needs={MAY} type="submit" className="danger" disabled={reason === "" || save.isPending || (running && !evenRunning)}>
                    Take it down
                  </Gate>
                </div>
              </>
            )}
          </form>
        );
      }}
    </Read>
  );
}

function PutBack({ client, item, onDone, onCancel }: { readonly client: LaneTabProps["client"]; readonly item: Takedown; readonly onDone: (said: string) => void; readonly onCancel: () => void }) {
  const [note, setNote] = useState("");
  const { save, problems } = useSave(
    () => client.request<unknown>(`${AT}/${encodeURIComponent(item.id)}/put-back`, { method: "POST", body: JSON.stringify({ note: note.trim() }) }).then(() => `${item.title} is back, as it was.`),
    onDone,
  );
  return (
    <form
      className="la-stack la-ask"
      aria-label={`Put ${item.title} back`}
      onSubmit={(e) => {
        e.preventDefault();
        save.mutate(undefined);
      }}
    >
      <p className="notice">Learners see it again at once if they saw it before, with the version published last.</p>
      <label>
        Why it may come back
        <input value={note} maxLength={1000} onChange={(e) => setNote(e.target.value)} />
      </label>
      <Problems of={problems} />
      <div className="row">
        <button type="submit" disabled={save.isPending}>
          Put it back
        </button>
        <button type="button" className="secondary" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export function TakedownsAdmin({ client, can }: LaneTabProps) {
  const id = useId();
  const [said, setSaid] = useState("");
  const [kind, setKind] = useState<Kind>("problem");
  const [pasted, setPasted] = useState("");
  const [address, setAddress] = useState<Address | null>(null);
  const [down, setDown] = useState(true);
  const [asking, setAsking] = useState<string | null>(null);
  const list = useQuery({ queryKey: ["engage", "takedowns", down], queryFn: async () => (await client.request<{ takedowns: readonly Takedown[] }>(`${AT}?down=${down ? "1" : "0"}`)).takedowns });
  const done = (words: string) => {
    setSaid(words);
    setAddress(null);
    setPasted("");
    setAsking(null);
  };
  return (
    <section className="card la-admin la-stack" aria-labelledby={id}>
      <h2 id={id}>Takedowns</h2>
      <p className="notice">
        For content that is copied, wrong or unlawful. It goes at once from every page, list, set, battle and contest, and a new version uploaded later stays down with it. What learners did in it is kept. To take something off a list for a while, hide it on its own page instead.
      </p>
      <TwoStepBanner can={can.content} />
      <form
        className="la-pair"
        aria-label="Find what to take down"
        onSubmit={(e) => {
          e.preventDefault();
          const slug = addressOf(pasted);
          if (slug === "") return;
          setSaid("");
          setAddress({ kind, slug });
        }}
      >
        <label>
          What it is
          <select value={kind} onChange={(e) => setKind(e.target.value as Kind)}>
            {Object.entries(KINDS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <label>
          Its address
          <input value={pasted} maxLength={500} required autoCapitalize="none" spellCheck={false} onChange={(e) => setPasted(e.target.value)} />
          <small>Its page’s link, or the last part of it.</small>
        </label>
        <button type="submit" className="secondary la-fit">
          Look
        </button>
      </form>
      <p role="status" className="la-said">
        {said}
      </p>
      {address === null ? null : <Found key={`${address.kind}:${address.slug}`} client={client} can={can} address={address} onDone={done} />}
      <Chips label="Which takedowns to show" options={[["down", "Down now"], ["back", "Put back earlier"]]} value={down ? "down" : "back"} onPick={(value) => setDown(value === "down")} />
      <Read query={list} label="takedowns">
        {(items) =>
          items.length === 0 ? (
            <EmptyState icon={ShieldCheck} compact>
              {down ? "Nothing is taken down." : "Nothing was put back yet."}
            </EmptyState>
          ) : (
            <ul className="la-rows">
              {items.map((t) => (
                <li key={t.id}>
                  <div className="grow">
                    <strong>{t.title}</strong> <span className="pill">{KINDS[t.kind]}</span>
                    <p className="notice">
                      {REASONS[t.reason]}
                      {t.reference === "" ? "" : ` · ${t.reference}`} · {t.slug}
                    </p>
                    <p className="notice">
                      Taken down {when(t.takenDownAt)} by {t.takenDownBy}
                      {t.note === "" ? "" : `: ${t.note}`}
                    </p>
                    {t.putBackAt === null ? null : (
                      <p className="notice">
                        Put back {when(t.putBackAt)} by {t.putBackBy}
                        {t.putBackNote === "" ? "" : `: ${t.putBackNote}`}
                      </p>
                    )}
                  </div>
                  {t.putBackAt !== null || asking === t.id ? null : (
                    <Gate allowed={can.content.publish} needs={MAY} className="secondary" aria-label={`Put back ${t.title}`} onClick={() => setAsking(t.id)}>
                      Put back
                    </Gate>
                  )}
                  {asking === t.id ? <PutBack client={client} item={t} onDone={done} onCancel={() => setAsking(null)} /> : null}
                </li>
              ))}
            </ul>
          )
        }
      </Read>
    </section>
  );
}
