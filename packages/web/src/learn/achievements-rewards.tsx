import { useId, useRef, useState, type FormEvent } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { BadgeMark, EngageGlyph, MilestonePath } from "@parikshaa/brand/engage";
import { Empty } from "@parikshaa/brand/kit";
import { Dialog } from "@parikshaa/brand/ui";
import { BadgesApi, daysWord, gives, shortDay, useRewards, whyNot, type Claim, type ClaimAddress, type RewardMilestone, type RewardsView } from "./api-badges.ts";
import { Failed, Loading, Offline, SignedOut, useLearnData, useOnline, waitingForNetwork } from "./data.tsx";
import { useTextLang } from "./text-lang.ts";

const CHECKED = "We check a streak before we send anything. A streak kept by a script or a second account is not approved.";

type Asked = { readonly kind: "claim" | "address" | "back"; readonly m: RewardMilestone } | { readonly kind: "about" };

/** Achievements, second tab: the streak path, what each stop gives, and the claims made at it. */
export function Rewards() {
  const { signedIn, client, site } = useLearnData();
  const { textLang } = useTextLang();
  const online = useOnline();
  const query = useRewards(textLang);
  const queryClient = useQueryClient();
  const [asked, setAsked] = useState<Asked | null>(null);
  const [said, setSaid] = useState("");
  if (!signedIn) return <SignedOut title="Sign in to see your rewards" />;
  if (waitingForNetwork(query)) return <Offline waiting />;
  if (query.data === undefined) return query.isError ? <Failed error={query.error} onRetry={() => void query.refetch()} retrying={query.isFetching} /> : <Loading />;
  const view = query.data;
  const done = (words: string) => {
    setAsked(null);
    setSaid(words);
    void queryClient.invalidateQueries({ queryKey: ["practice", site] });
  };
  const api = new BadgesApi(client);
  return (
    <div className="la-rewards">
      {online ? null : <Offline />}
      <p className="la-caution">
        <EngageGlyph art="flag" />
        <span {...(view.note === "" ? {} : { "data-content": "" })}>{view.note === "" ? CHECKED : view.note}</span>
      </p>
      <header className="la-head">
        <h2>Streak milestones</h2>
        <span className="la-pill">
          <EngageGlyph art="flame" />
          {daysWord(view.streak.current)} now
        </span>
        <button type="button" className="ln-btn ln-btn-ghost ln-btn-sm la-end" onClick={() => setAsked({ kind: "about" })}>
          About rewards
        </button>
      </header>
      <p className="la-quiet" role="status">
        {said}
      </p>
      {view.open ? null : <p className="la-first">New claims are closed for now. The ones under way still go ahead.</p>}
      {view.milestones.length === 0 ? (
        <Empty title="Rewards open here when the site adds them" body="Your streak counts in the meantime." />
      ) : (
        <MilestonePath
          label="Streak milestones, from the shortest"
          stops={view.milestones.map((m) => ({ id: m.id, reached: m.reachedOn !== null, gift: m.item !== null, content: <Stop m={m} view={view} online={online} onAsk={setAsked} /> }))}
        />
      )}
      {asked === null ? null : asked.kind === "about" ? (
        <About onClose={() => setAsked(null)} />
      ) : asked.kind === "address" ? (
        <AddressDialog m={asked.m} claim={asked.m.claim!} api={api} onClose={() => setAsked(null)} onDone={() => done("Address saved. We will send it soon.")} />
      ) : (
        <Confirm kind={asked.kind} m={asked.m} api={api} onClose={() => setAsked(null)} onDone={() => done(asked.kind === "back" ? "Claim taken back." : "Claimed. You can follow it here.")} />
      )}
    </div>
  );
}

function Stop({ m, view, online, onAsk }: { readonly m: RewardMilestone; readonly view: RewardsView; readonly online: boolean; readonly onAsk: (asked: Asked) => void }) {
  const reached = m.reachedOn !== null;
  const plain = gives(m);
  return (
    <>
      <div className="la-stop-top">
        {m.badge === null ? (
          <BadgeMark art={m.item === null ? (m.coins > 0 ? "star" : "snow") : "gift"} tone="coin" number={m.days} earned={reached} size={56} />
        ) : (
          <BadgeMark art={m.badge.art} tone={m.badge.tone} number={m.days} earned={reached} size={56} />
        )}
        <div>
          <h3 data-content="">{m.title}</h3>
          <p className="la-stop-state">{reached ? (m.before ? "Passed before milestones began" : `Reached ${shortDay(m.reachedOn!)}`) : `${daysWord(Math.max(1, m.days - view.streak.current))} to go`}</p>
        </div>
      </div>
      {m.line === "" ? null : (
        <p className="la-quiet" data-content="">
          {m.line}
        </p>
      )}
      <ul className="la-gives" aria-label="Gives">
        {plain === "" ? null : <li>{plain}</li>}
        {m.badge === null ? null : (
          <li>
            Badge: <span data-content="">{m.badge.title}</span>
          </li>
        )}
        {m.item === null ? null : (
          <li>
            <b data-content="">{m.item.title}</b>
          </li>
        )}
      </ul>
      {m.item === null || !reached || m.before ? null : <ClaimPart m={m} view={view} online={online} onAsk={onAsk} />}
    </>
  );
}

/** Where the claim stands, in words, with the one or two things that can be done now. */
function ClaimPart({ m, view, online, onAsk }: { readonly m: RewardMilestone; readonly view: RewardsView; readonly online: boolean; readonly onAsk: (asked: Asked) => void }) {
  const c = m.claim;
  const back = (
    <button type="button" className="ln-btn ln-btn-ghost ln-btn-sm" disabled={!online} onClick={() => onAsk({ kind: "back", m })}>
      Take back
    </button>
  );
  if (c !== null) {
    if (c.state === "checking") return <State words="Being checked" more="We will ask for your address if it is approved.">{back}</State>;
    if (c.state === "approved")
      return (
        <State words="Approved" more={c.needsAddress ? "Tell us where to send it." : "We are getting it ready."}>
          {m.item!.kind === "physical" ? (
            <button type="button" className={`ln-btn ln-btn-sm${c.needsAddress ? " ln-btn-pri" : ""}`} disabled={!online} onClick={() => onAsk({ kind: "address", m })}>
              {c.needsAddress ? "Add address" : "Change address"}
            </button>
          ) : null}
          {back}
        </State>
      );
    if (c.state === "sent") return <State words={`Sent ${shortDay(c.at)}`} more={[c.courier, c.tracking].filter(Boolean).join(" · ") || c.reason} content />;
    return <State words="Not approved" more={c.reason} content />;
  }
  if (!view.open) return null;
  if (m.claimBy !== null && m.claimBy < new Date(Date.now() + 5.5 * 3_600_000).toISOString().slice(0, 10)) return <State words="Time to claim is over" more={`It was open until ${shortDay(m.claimBy)}.`} />;
  if (!view.verified) return <State words="Confirm your email to claim" more="Open the link we sent to your address." />;
  if (view.opensAt !== null) return <State words={`Opens ${shortDay(view.opensAt)}`} more="Rewards open to accounts a few days old." />;
  if (!m.item!.available) return <State words="None left right now" more="Come back later: your milestone stays reached." />;
  return (
    <State words={m.claimBy === null ? "Yours to claim" : `Claim by ${shortDay(m.claimBy)}`}>
      <button type="button" className="ln-btn ln-btn-pri ln-btn-sm" disabled={!online} onClick={() => onAsk({ kind: "claim", m })}>
        Claim
      </button>
    </State>
  );
}

const State = ({ words, more, content = false, children }: { readonly words: string; readonly more?: string; readonly content?: boolean; readonly children?: React.ReactNode }) => (
  <div className="la-claim">
    <p>
      <b>{words}</b>
      {more === undefined || more === "" ? null : <span {...(content ? { "data-content": "" } : {})}>{more}</span>}
    </p>
    {children === undefined ? null : <div className="la-claim-acts">{children}</div>}
  </div>
);

function Confirm({ kind, m, api, onClose, onDone }: { readonly kind: "claim" | "back"; readonly m: RewardMilestone; readonly api: BadgesApi; readonly onClose: () => void; readonly onDone: () => void }) {
  const go = useMutation<unknown>({ mutationFn: () => (kind === "claim" ? api.claim(m.id) : api.takeBack(m.claim!.id)), onSuccess: onDone });
  const title = kind === "claim" ? "Claim this reward?" : "Take this claim back?";
  return (
    <Dialog label={title} onClose={onClose}>
      <div className="la-form">
        <h2>{title}</h2>
        <p>
          <b data-content="">{m.item!.title}</b>
        </p>
        <p>{kind === "back" ? "You can claim it again while there is time and one is left." : m.item!.kind === "physical" ? "We check your streak first, then ask where to send it." : m.item!.kind === "digital" ? "We check your streak first, then send it to you." : "It is yours as soon as you claim it."}</p>
        {go.isError ? (
          <p className="la-error" role="alert">
            {whyNot(go.error)}
          </p>
        ) : null}
        <div className="la-form-acts">
          <button type="button" className="ln-btn" onClick={onClose}>
            {kind === "back" ? "Keep it" : "Not now"}
          </button>
          <button type="button" className="ln-btn ln-btn-pri" disabled={go.isPending} onClick={() => go.mutate()}>
            {kind === "back" ? "Take back" : "Claim"}
          </button>
        </div>
      </div>
    </Dialog>
  );
}

const FIELDS = [
  ["name", "Name on the parcel", "name", 80, 2],
  ["lines", "House, street, area", "street-address", 300, 5],
  ["city", "City", "address-level2", 60, 2],
  ["state", "State", "address-level1", 60, 2],
  ["pin", "PIN code", "postal-code", 6, 6],
  ["phone", "Phone for the courier (optional)", "tel", 16, 0],
] as const;
type Field = (typeof FIELDS)[number][0];
const EMPTY: Record<Field, string> = { name: "", lines: "", city: "", state: "", pin: "", phone: "" };

function wrong(values: Record<Field, string>): Partial<Record<Field, string>> {
  const out: Partial<Record<Field, string>> = {};
  for (const [id, label, , , min] of FIELDS) if (values[id].trim().length < min) out[id] = `${label.replace(" (optional)", "")} is needed`;
  if (values.pin.trim() !== "" && !/^[1-9]\d{5}$/.test(values.pin.trim())) out.pin = "A PIN code has six digits";
  if (values.phone.trim() !== "" && !/^\+?[0-9][0-9 -]{7,15}$/.test(values.phone.trim())) out.phone = "Digits only, or leave it empty";
  return out;
}

/** Where to send it: what is typed is kept when saving fails, and never stored on the device. */
function AddressDialog({ m, claim, api, onClose, onDone }: { readonly m: RewardMilestone; readonly claim: Claim; readonly api: BadgesApi; readonly onClose: () => void; readonly onDone: () => void }) {
  const id = useId();
  const [values, setValues] = useState(EMPTY);
  const [agrees, setAgrees] = useState(false);
  const [tried, setTried] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const problems = tried ? wrong(values) : {};
  const save = useMutation({ mutationFn: (address: ClaimAddress) => api.address(claim.id, address), onSuccess: onDone });
  const submit = (event: FormEvent) => {
    event.preventDefault();
    setTried(true);
    const bad = Object.keys(wrong(values))[0] ?? (agrees ? undefined : "agrees");
    if (bad !== undefined) {
      form.current?.querySelector<HTMLElement>(`[name="${bad}"]`)?.focus();
      return;
    }
    const v = Object.fromEntries(Object.entries(values).map(([k, x]) => [k, x.trim()])) as Record<Field, string>;
    save.mutate({ ...v, agrees: true });
  };
  return (
    <Dialog label="Where should we send it?" onClose={onClose} dismissable={values === EMPTY} className="la-address">
      <form ref={form} className="la-form" onSubmit={submit} noValidate>
        <h2>Where should we send it?</h2>
        <p>
          <b data-content="">{m.item!.title}</b>
        </p>
        <p className="la-quiet">Only the people who pack and send it see this address. We delete it soon after the parcel goes.</p>
        {FIELDS.map(([name, label, autoComplete, max]) => (
          <label key={name} className="ln-field">
            <span>{label}</span>
            {name === "lines" ? (
              <textarea className="ln-input" name={name} rows={3} maxLength={max} autoComplete={autoComplete} value={values.lines} onChange={(e) => setValues({ ...values, lines: e.target.value })} aria-invalid={problems[name] !== undefined} aria-describedby={problems[name] === undefined ? undefined : `${id}-${name}`} />
            ) : (
              <input
                className="ln-input"
                name={name}
                maxLength={max}
                autoComplete={autoComplete}
                inputMode={name === "pin" ? "numeric" : name === "phone" ? "tel" : undefined}
                value={values[name]}
                onChange={(e) => setValues({ ...values, [name]: e.target.value })}
                aria-invalid={problems[name] !== undefined}
                aria-describedby={problems[name] === undefined ? undefined : `${id}-${name}`}
              />
            )}
            {problems[name] === undefined ? null : (
              <small id={`${id}-${name}`} className="la-error">
                {problems[name]}
              </small>
            )}
          </label>
        ))}
        <label className="la-check">
          <input type="checkbox" name="agrees" checked={agrees} onChange={(e) => setAgrees(e.target.checked)} aria-invalid={tried && !agrees} />
          <span>I am 18 or older, or my parent or guardian agrees to this delivery.</span>
        </label>
        {tried && !agrees ? <p className="la-error">Tick this to go on</p> : null}
        {save.isError ? (
          <p className="la-error" role="alert">
            {whyNot(save.error)}
          </p>
        ) : null}
        <div className="la-form-acts">
          <button type="button" className="ln-btn" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="ln-btn ln-btn-pri" disabled={save.isPending}>
            Save address
          </button>
        </div>
      </form>
    </Dialog>
  );
}

const About = ({ onClose }: { readonly onClose: () => void }) => (
  <Dialog label="About rewards" onClose={onClose}>
    <div className="la-form">
      <h2>About rewards</h2>
      <ul className="la-about">
        <li>A milestone is reached once, by days in one unbroken streak. A day off neither counts nor breaks it.</li>
        <li>Coins, days off and badges come to you by themselves.</li>
        <li>An item is claimed: we check the streak, and ask for an address only after that.</li>
        <li>{CHECKED}</li>
      </ul>
      <div className="la-form-acts">
        <button type="button" className="ln-btn ln-btn-pri" onClick={onClose}>
          Got it
        </button>
      </div>
    </div>
  </Dialog>
);
