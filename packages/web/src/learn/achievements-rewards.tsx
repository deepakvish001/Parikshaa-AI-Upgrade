import { Suspense, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { EngageGlyph, MilestonePath } from "@parikshaa/brand/engage";
import { Empty, Seg } from "@parikshaa/brand/kit";
import { Dialog } from "@parikshaa/brand/ui";
import { lazy } from "../lazy-chunk.ts";
import { AddressDialog } from "./achievements-address.tsx";
import { BadgesApi, daysWord, gives, shortDay, useRewards, whyNot, type ClaimAddress, type RewardMilestone, type RewardsView } from "./api-badges.ts";
import { BadgeHex } from "./badge-hex.tsx";
import { useLearn } from "./context.tsx";
import { Failed, Loading, Offline, SignedOut, useLearnData, useOnline, waitingForNetwork } from "./data.tsx";

const CHECKED = "We check a streak before we send anything. A streak kept by a script or a second account is not approved.";

type Asked = { readonly kind: "claim" | "address" | "back"; readonly m: RewardMilestone } | { readonly kind: "about" };

// Read only by who opens it: the shop, its orders and the coins' history are a page of their own (`achievements/rewards/coins`).
const Spend = lazy(() => import("./achievements-spend.tsx").then((m) => ({ default: m.Spend })));
type Part = "milestones" | "coins";

/** Achievements, second tab: the streak's milestones, or what coins buy; each at its own address. */
export function Rewards({ part }: { readonly part: string | null }) {
  const { go } = useLearn();
  const shown: Part = part === "coins" ? "coins" : "milestones";
  return (
    <div className="la-rewards">
      <Seg<Part>
        label="Rewards"
        className="pp-seg la-parts"
        items={[
          { id: "milestones", label: "Milestones" },
          { id: "coins", label: "Spend coins" },
        ]}
        value={shown}
        onChange={(next) => go(next === "coins" ? "achievements/rewards/coins" : "achievements/rewards", true)}
      />
      {shown === "coins" ? (
        <Suspense fallback={<Loading />}>
          <Spend />
        </Suspense>
      ) : (
        <Milestones />
      )}
    </div>
  );
}

/** The streak path, what each stop gives, and the claims made at it. */
function Milestones() {
  const { signedIn, client, site } = useLearnData();
  const online = useOnline();
  const query = useRewards();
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
        <button type="button" className="ln-btn la-end" onClick={() => setAsked({ kind: "about" })}>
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
        <ClaimAddressDialog m={asked.m} api={api} onClose={() => setAsked(null)} onDone={() => done("Address saved. We will send it soon.")} />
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
          <BadgeHex art={m.item === null ? (m.coins > 0 ? "star" : "snow") : "gift"} tone="coin" number={m.days} earned={reached} size={64} />
        ) : (
          <BadgeHex art={m.badge.art} tone={m.badge.tone} number={m.days} earned={reached} size={64} />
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
      <div className="la-ask">
        <h2>{title}</h2>
        <p>
          <b data-content="">{m.item!.title}</b>
        </p>
        <p>{kind === "back" ? "You can claim it again while there is time and one is left." : m.item!.kind === "physical" ? "We check your streak first, then ask where to send it." : m.item!.kind === "digital" ? "We check your streak first, then send it to you." : "It is yours as soon as you claim it."}</p>
        {go.isError ? (
          <p className="la-wrong" role="alert">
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

/** The address of a claim that was approved. */
function ClaimAddressDialog({ m, api, onClose, onDone }: { readonly m: RewardMilestone; readonly api: BadgesApi; readonly onClose: () => void; readonly onDone: () => void }) {
  const save = useMutation({ mutationFn: (address: ClaimAddress) => api.address(m.claim!.id, address), onSuccess: onDone });
  return <AddressDialog title="Where should we send it?" item={m.item!.title} submit="Save address" busy={save.isPending} problem={save.isError ? whyNot(save.error) : null} onSend={(address) => save.mutate(address)} onClose={onClose} />;
}

const About = ({ onClose }: { readonly onClose: () => void }) => (
  <Dialog label="About rewards" onClose={onClose}>
    <div className="la-ask">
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
