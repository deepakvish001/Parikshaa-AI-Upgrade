import { useId, useState, type FormEvent } from "react";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { Gift, PackageCheck } from "lucide-react";
import { TabPanel, Tabs } from "@parikshaa/brand/ui";
import type { MilestoneDraft } from "@parikshaa/core/browser";
import { LearnBadgesApi, said, shortDate, type ItemKind, type Order, type OrderView, type RewardItem, type RewardItemDraft, type StaffMilestone } from "../learn-badges-api.ts";
import { Gate } from "./content-kit.tsx";
import { EmptyState } from "./kit.tsx";
import { engageOf, NumberField, Problems, Read, ReasonForm, trimmed, useSave, WordsFields } from "./engage-kit.tsx";
import type { LaneTabProps } from "./lane-tabs.tsx";

/**
 * Rewards (lane A, TP2-PLAN §12.1, §12.2): Finance checks and sends what learners claim and buy (`rewards:fulfil`); the owner also
 * sets the milestones and the items only they give (`engage:manage`). Both with two-step sign-in, both audit logged.
 */
type Page = "orders" | "milestones" | "items";

export function RewardsAdmin({ client, can }: LaneTabProps) {
  const id = useId();
  const [page, setPage] = useState<Page>("orders");
  const fulfil = can.desk?.fulfil ?? "no";
  const owner = engageOf(can) === "yes";
  const api = new LearnBadgesApi(client);
  const pages: readonly { readonly id: Page; readonly label: string }[] = [{ id: "orders", label: "Orders" }, ...(owner ? ([{ id: "milestones", label: "Milestones" }, { id: "items", label: "Items" }] as const) : [])];
  const show = page === "orders" ? <Orders api={api} /> : page === "milestones" ? <Milestones api={api} /> : <Items api={api} />;
  return (
    <section className="card la-admin" aria-labelledby={id}>
      <h2 id={id}>Rewards</h2>
      {fulfil !== "yes" ? (
        <Gate allowed={fulfil} needs="Finance or the owner" className="la-fit">
          Open orders
        </Gate>
      ) : pages.length === 1 ? (
        show
      ) : (
        <>
          <Tabs label="Rewards" idBase={id} items={pages} value={page} onChange={setPage} />
          <TabPanel idBase={id} id={page} value={page}>
            {show}
          </TabPanel>
        </>
      )}
    </section>
  );
}

// --- orders -----------------------------------------------------------------------------------------------------------------

const VIEWS: readonly (readonly [OrderView, string])[] = [
  ["check", "To check"],
  ["send", "To send"],
  ["sent", "Sent"],
  ["closed", "Closed"],
];
const NOTHING: Readonly<Record<OrderView, string>> = { check: "Nothing to check. Claims learners make appear here.", send: "Nothing to send.", sent: "Nothing sent yet.", closed: "No refused or cancelled orders." };
const KINDS: Readonly<Record<ItemKind, string>> = { digital: "Sent online", physical: "Posted", plus: "Days of Plus", coupon: "Coupon for Plus" };

function Orders({ api }: { readonly api: LearnBadgesApi }) {
  const [view, setView] = useState<OrderView>("check");
  const [open, setOpen] = useState<string | null>(null);
  const [words, setWords] = useState("");
  const list = useInfiniteQuery({ queryKey: ["engage", "orders", view], queryFn: ({ pageParam }) => api.orders(view, pageParam), initialPageParam: undefined as string | undefined, getNextPageParam: (last) => last.next ?? undefined });
  const counts = list.data?.pages[0]?.counts;
  if (open !== null)
    return (
      <OrderPanel
        api={api}
        id={open}
        onClose={(next) => {
          setOpen(null);
          setWords(next);
        }}
      />
    );
  return (
    <div className="la-stack">
      <div className="row" role="group" aria-label="Orders to show">
        {VIEWS.map(([id, name]) => (
          <button key={id} type="button" className={id === view ? undefined : "secondary"} aria-pressed={id === view} onClick={() => setView(id)}>
            {name}
            {counts !== undefined && (id === "check" || id === "send") ? ` (${counts[id]})` : ""}
          </button>
        ))}
      </div>
      <p role="status" className="la-said">
        {words}
      </p>
      <Read query={{ ...list, data: list.data?.pages.flatMap((p) => p.orders) }} label="orders">
        {(orders) =>
          orders.length === 0 ? (
            <EmptyState icon={PackageCheck} compact>
              {NOTHING[view]}
            </EmptyState>
          ) : (
            <ul className="la-rows">
              {orders.map((o) => (
                <li key={o.id}>
                  <div className="grow">
                    <strong>{o.title}</strong> <span className="pill">{o.source === "coins" ? `${o.priceCoins} coins` : "Milestone"}</span> {view === "send" && o.kind === "physical" && !o.hasAddress ? <span className="pill">Waiting for the address</span> : null}
                    <p className="notice">
                      {o.learnerName} · {KINDS[o.kind]} · {shortDate(o.createdAt)}
                    </p>
                  </div>
                  <button type="button" className="secondary" aria-label={`Open ${o.title} for ${o.learnerName}`} onClick={() => setOpen(o.id)}>
                    Open
                  </button>
                </li>
              ))}
            </ul>
          )
        }
      </Read>
      {list.hasNextPage ? (
        <button type="button" className="secondary la-fit" disabled={list.isFetchingNextPage} onClick={() => void list.fetchNextPage()}>
          Show more
        </button>
      ) : null}
    </div>
  );
}

const WAYS: Readonly<Record<string, string>> = { solve: "a problem solved", revision: "revision", quiz: "quiz questions", lab: "labs", lesson: "a lesson only", history: "kept before the ledger", day_off: "days off", staff_counted: "counted by our team", staff_kept: "kept by our team", removed: "taken out by our team" };
const STATE = { checking: "To check", approved: "To send", sent: "Sent", taken_back: "Taken back by the learner", refused: "Refused" } as const;

function OrderPanel({ api, id, onClose }: { readonly api: LearnBadgesApi; readonly id: string; readonly onClose: (said: string) => void }) {
  const query = useQuery({ queryKey: ["engage", "order", id], queryFn: () => api.order(id) });
  const [refusing, setRefusing] = useState(false);
  const [address, setAddress] = useState<string | null>(null);
  const [addressError, setAddressError] = useState<string | null>(null);
  const { save, problems } = useSave((v: { step: Parameters<LearnBadgesApi["move"]>[1]; body?: object; said: string }) => api.move(id, v.step, v.body).then(() => v.said), (words) => onClose(words));
  const [parcel, setParcel] = useState<{ courier: string; tracking: string } | null>(null);
  const read = async () => {
    setAddressError(null);
    try {
      setAddress(await api.address(id));
    } catch (error) {
      setAddressError(said(error, "The address could not be read."));
    }
  };
  const parcelBody = (p: { courier: string; tracking: string }) => ({ courier: p.courier.trim() === "" ? null : p.courier.trim(), tracking: p.tracking.trim() === "" ? null : p.tracking.trim() });
  return (
    <div className="la-stack">
      <button type="button" className="quiet la-fit" onClick={() => onClose("")}>
        ← All orders
      </button>
      <Read query={query} label="order">
        {({ order: o, learner, streak, ways, otherOrders }) => {
          const waiting = o.state === "approved" && o.kind === "physical" && !o.hasAddress;
          const p = parcel ?? { courier: o.courier ?? "", tracking: o.tracking ?? "" };
          return (
            <>
              <h3>
                {o.title} <span className="pill">{STATE[o.state]}</span>
              </h3>
              <dl className="la-facts">
                <dt>Learner</dt>
                <dd>{learner === null ? "The account is deleted" : `${learner.name}, joined ${shortDate(learner.joinedAt)}, email ${learner.verified ? "confirmed" : "not confirmed"}`}</dd>
                <dt>{o.source === "coins" ? "Paid" : "Claimed"}</dt>
                <dd>{o.source === "coins" ? `${o.priceCoins} coins, ${shortDate(o.createdAt)}` : shortDate(o.createdAt)}</dd>
                <dt>Streak</dt>
                <dd>
                  {streak.current} days, best {streak.longest}
                  {streak.lastKeptOn === null ? "" : `, last kept ${shortDate(streak.lastKeptOn)}`}
                </dd>
                <dt>How days were kept</dt>
                <dd>
                  {Object.entries(ways).length === 0
                    ? "No days"
                    : Object.entries(ways)
                        .map(([way, n]) => `${n} ${WAYS[way] ?? way}`)
                        .join(", ")}
                </dd>
                <dt>Other orders</dt>
                <dd>{otherOrders.length === 0 ? "None" : otherOrders.map((x) => `${x.title} (${STATE[x.state].toLowerCase()})`).join(", ")}</dd>
                {o.note === "" ? null : (
                  <>
                    <dt>Note</dt>
                    <dd>{o.note}</dd>
                  </>
                )}
              </dl>
              {!o.hasAddress ? null : address === null ? (
                <div className="row">
                  <button type="button" className="secondary" onClick={() => void read()}>
                    Show address
                  </button>
                  <span className="notice">Opening it is recorded.</span>
                </div>
              ) : (
                <pre className="la-address" aria-label="Address" tabIndex={0}>
                  {address}
                </pre>
              )}
              {addressError === null ? null : (
                <p className="error" role="alert">
                  {addressError}
                </p>
              )}
              {waiting ? <p className="notice">Waiting for the learner&apos;s address: they were asked when the claim was approved.</p> : null}
              {(o.state === "approved" && !waiting) || o.state === "sent" ? (
                <form
                  className="la-stack"
                  aria-label={o.state === "sent" ? "Correct the tracking" : "Mark it sent"}
                  onSubmit={(e) => {
                    e.preventDefault();
                    save.mutate(o.state === "sent" ? { step: "tracking", body: parcelBody(p), said: "Tracking corrected." } : { step: "sent", body: parcelBody(p), said: "Marked sent. The learner sees it now." });
                  }}
                >
                  {o.kind !== "physical" ? null : (
                    <div className="la-pair">
                      <label>
                        Courier (optional)
                        <input value={p.courier} maxLength={80} onChange={(e) => setParcel({ ...p, courier: e.target.value })} />
                      </label>
                      <label>
                        Tracking number (optional)
                        <input value={p.tracking} maxLength={120} onChange={(e) => setParcel({ ...p, tracking: e.target.value })} />
                      </label>
                    </div>
                  )}
                  {o.state === "sent" && o.kind !== "physical" ? null : (
                    <button type="submit" className="la-fit" disabled={save.isPending}>
                      {o.state === "sent" ? "Save tracking" : "Mark sent"}
                    </button>
                  )}
                </form>
              ) : null}
              {refusing ? (
                <ReasonForm title={o.source === "coins" ? "Cancel this order" : "Refuse this claim"} note={o.source === "coins" ? "The coins and the stock go back." : "The stock goes back. The learner cannot claim this milestone again unless you reopen it."} action={o.source === "coins" ? "Cancel the order" : "Refuse"} busy={save.isPending} problems={problems} onCancel={() => setRefusing(false)} onSubmit={(reason) => save.mutate({ step: "refuse", body: { reason }, said: "Closed. The learner sees the reason." })} />
              ) : (
                <>
                  <Problems of={problems} />
                  <OrderActs order={o} busy={save.isPending} onRefuse={() => setRefusing(true)} onMove={(step, words) => save.mutate({ step, said: words })} />
                </>
              )}
            </>
          );
        }}
      </Read>
    </div>
  );
}

const OrderActs = ({ order: o, busy, onRefuse, onMove }: { readonly order: Order; readonly busy: boolean; readonly onRefuse: () => void; readonly onMove: (step: "approve" | "reopen", said: string) => void }) =>
  o.state === "checking" || o.state === "approved" ? (
    <div className="row">
      {o.state !== "checking" ? null : (
        <button type="button" disabled={busy} onClick={() => onMove("approve", o.kind === "physical" ? "Approved. The learner is asked for an address." : "Approved. It is under To send.")}>
          Approve
        </button>
      )}
      <button type="button" className="secondary" disabled={busy} onClick={onRefuse}>
        {o.source === "coins" ? "Cancel the order" : "Refuse"}
      </button>
    </div>
  ) : o.state === "refused" && o.source === "milestone" ? (
    <button type="button" className="secondary la-fit" disabled={busy} onClick={() => onMove("reopen", "Open again, under To check.")}>
      Check it again
    </button>
  ) : null;

// --- milestones -------------------------------------------------------------------------------------------------------------------

const FRESH: MilestoneDraft = { days: 7, title: "", line: "", translations: {}, coins: 0, daysOff: 0, badgeId: null, itemId: null, claimDays: null, enabled: false };
const draftOf = (m: StaffMilestone): MilestoneDraft => ({ days: m.days, title: m.title, line: m.line, translations: m.translations, coins: m.coins, daysOff: m.daysOff, badgeId: m.badgeId, itemId: m.itemId, claimDays: m.claimDays, enabled: m.enabled });

function useMilestones(api: LearnBadgesApi) {
  return useQuery({ queryKey: ["engage", "milestones"], queryFn: api.milestones });
}

function Milestones({ api }: { readonly api: LearnBadgesApi }) {
  const query = useMilestones(api);
  const badges = useQuery({ queryKey: ["engage", "badges"], queryFn: api.badges });
  const [open, setOpen] = useState<StaffMilestone | "new" | null>(null);
  const [words, setWords] = useState("");
  return (
    <Read query={query} label="milestones">
      {({ milestones, items }) => {
        if (open !== null)
          return (
            <MilestoneEditor
              api={api}
              milestone={open === "new" ? null : open}
              items={items}
              badges={badges.data?.badges ?? []}
              onClose={(next) => {
                setOpen(null);
                setWords(next);
              }}
            />
          );
        const gives = (m: StaffMilestone) =>
          [m.coins === 0 ? null : `${m.coins} coins`, m.daysOff === 0 ? null : `${m.daysOff} ${m.daysOff === 1 ? "day" : "days"} off`, m.badgeId === null ? null : `badge "${badges.data?.badges.find((b) => b.id === m.badgeId)?.title ?? m.badgeId}"`, m.itemId === null ? null : (items.find((i) => i.id === m.itemId)?.title ?? "an item")].filter((x) => x !== null).join(", ");
        return (
          <div className="la-stack">
            <div className="bar">
              <p className="notice grow">Reached once in a lifetime, by days in one unbroken streak. Coins, days off and badges come by themselves; an item is claimed and checked.</p>
              <button type="button" onClick={() => setOpen("new")}>
                Add a milestone
              </button>
            </div>
            <p role="status" className="la-said">
              {words}
            </p>
            <ol className="la-rows">
              {milestones.map((m) => (
                <li key={m.id} className={m.enabled ? undefined : "la-off"}>
                  <span className="la-daycount">{m.days}</span>
                  <div className="grow">
                    <strong>{m.title}</strong> {m.enabled ? null : <span className="pill">Off</span>}
                    <p className="notice">
                      {gives(m)} · reached by {m.reached}
                    </p>
                  </div>
                  <button type="button" className="secondary" aria-label={`Edit ${m.title}`} onClick={() => setOpen(m)}>
                    Edit
                  </button>
                </li>
              ))}
            </ol>
          </div>
        );
      }}
    </Read>
  );
}

function MilestoneEditor({ api, milestone: m, items, badges, onClose }: { readonly api: LearnBadgesApi; readonly milestone: StaffMilestone | null; readonly items: readonly RewardItem[]; readonly badges: readonly { readonly id: string; readonly title: string }[]; readonly onClose: (said: string) => void }) {
  const [draft, setDraft] = useState<MilestoneDraft>(m === null ? FRESH : draftOf(m));
  const { save, problems } = useSave((value: MilestoneDraft) => api.saveMilestone(m?.id ?? null, value, m?.version ?? 0), () => onClose("Milestone saved."));
  const fixed = (m?.reached ?? 0) > 0;
  // How many it would reach now, before it is switched on.
  const turningOn = draft.enabled && m?.enabled !== true && draft.days >= 2 && draft.days <= 3650;
  const about = useQuery({ queryKey: ["engage", "estimate", draft.days], queryFn: () => api.estimate(draft.days), enabled: turningOn });
  const set = (change: Partial<MilestoneDraft>) => setDraft({ ...draft, ...change });
  return (
    <form
      className="la-stack"
      aria-label={m === null ? "Add a milestone" : `Edit ${m.title}`}
      onSubmit={(e: FormEvent) => {
        e.preventDefault();
        save.mutate(trimmed(draft));
      }}
    >
      <button type="button" className="quiet la-fit" onClick={() => onClose("")}>
        ← All milestones
      </button>
      {fixed ? <p className="notice">Learners have reached this one, so its days and its item stay as they are. To give something more, add a second milestone at {m!.days} days.</p> : null}
      <NumberField label="Days in one streak" value={draft.days} min={2} max={3650} disabled={fixed} onChange={(days) => set({ days })} />
      <WordsFields value={draft} onChange={(w) => set(w)} lineLabel="Line (optional)" />
      <div className="la-pair">
        <NumberField label="Coins" value={draft.coins} min={0} max={100_000} onChange={(coins) => set({ coins })} />
        <NumberField label="Extra days off" value={draft.daysOff} min={0} max={10} onChange={(daysOff) => set({ daysOff })} hint="Kept until used, beside the month's own." />
        <label>
          Badge
          <select value={draft.badgeId ?? ""} onChange={(e) => set({ badgeId: e.target.value === "" ? null : e.target.value })}>
            <option value="">None</option>
            {badges.map((b) => (
              <option key={b.id} value={b.id}>
                {b.title}
              </option>
            ))}
          </select>
        </label>
        <label>
          Item to claim
          <select value={draft.itemId ?? ""} disabled={fixed} onChange={(e) => set(e.target.value === "" ? { itemId: null, claimDays: null } : { itemId: e.target.value })}>
            <option value="">None</option>
            {items.map((i) => (
              <option key={i.id} value={i.id}>
                {i.title}
                {i.milestoneOnly ? "" : " (coin store)"}
              </option>
            ))}
          </select>
          {items.length === 0 ? <small>No items yet: add one under Items.</small> : null}
        </label>
        {draft.itemId === null ? null : (
          <label>
            Days to claim it (empty: no end)
            <input type="number" min={1} max={365} value={draft.claimDays ?? ""} onChange={(e) => set({ claimDays: e.target.value === "" ? null : Number(e.target.value) })} />
          </label>
        )}
      </div>
      <label className="check">
        <input type="checkbox" checked={draft.enabled} onChange={(e) => set({ enabled: e.target.checked })} /> On
      </label>
      {turningOn && about.data !== undefined ? <p className="notice">About {about.data === 1 ? "1 learner has" : `${about.data} learners have`} a streak this long now: each reaches it on their next kept day.</p> : null}
      <Problems of={problems} />
      <div className="row">
        <button type="submit" disabled={save.isPending}>
          Save milestone
        </button>
        <button type="button" className="secondary" onClick={() => onClose("")}>
          Cancel
        </button>
      </div>
    </form>
  );
}

// --- items ----------------------------------------------------------------------------------------------------------------------------

const NEW_ITEM: RewardItemDraft = { title: "", description: "", kind: "digital", plusDays: 0, couponPercent: 0, stock: null, translations: {} };

function Items({ api }: { readonly api: LearnBadgesApi }) {
  const query = useMilestones(api);
  const [open, setOpen] = useState<RewardItem | "new" | null>(null);
  const [words, setWords] = useState("");
  return (
    <Read query={query} label="items">
      {({ items }) => {
        if (open !== null)
          return (
            <ItemEditor
              api={api}
              item={open === "new" ? null : open}
              onClose={(next) => {
                setOpen(null);
                setWords(next);
              }}
            />
          );
        const own = items.filter((i) => i.milestoneOnly);
        const add = (
          <button type="button" className="la-fit" onClick={() => setOpen("new")}>
            Add an item
          </button>
        );
        return (
          <div className="la-stack">
            <p className="notice">Items only a milestone gives: no price, never on sale. What coins buy is under Coin store.</p>
            <p role="status" className="la-said">
              {words}
            </p>
            {own.length === 0 ? (
              <EmptyState icon={Gift} compact>
                No items yet. Add one when you have something to give.
              </EmptyState>
            ) : (
              <ul className="la-rows">
                {own.map((i) => (
                  <li key={i.id}>
                    <div className="grow">
                      <strong>{i.title}</strong>
                      <p className="notice">
                        {KINDS[i.kind]} · {i.stock === null ? "no limit" : `${i.stock} left`}
                      </p>
                    </div>
                    <button type="button" className="secondary" aria-label={`Edit ${i.title}`} onClick={() => setOpen(i)}>
                      Edit
                    </button>
                  </li>
                ))}
              </ul>
            )}
            {add}
          </div>
        );
      }}
    </Read>
  );
}

function ItemEditor({ api, item, onClose }: { readonly api: LearnBadgesApi; readonly item: RewardItem | null; readonly onClose: (said: string) => void }) {
  const [draft, setDraft] = useState<RewardItemDraft>(item === null ? NEW_ITEM : { title: item.title, description: item.description, kind: item.kind, plusDays: item.plusDays, couponPercent: item.couponPercent, stock: item.stock, translations: item.translations });
  const { save, problems } = useSave((value: RewardItemDraft) => api.saveItem(item?.id ?? null, value, item?.version ?? 0), () => onClose("Item saved."));
  return (
    <form
      className="la-stack"
      aria-label={item === null ? "Add an item" : `Edit ${item.title}`}
      onSubmit={(e) => {
        e.preventDefault();
        const { title, line, translations } = trimmed({ title: draft.title, line: draft.description, translations: draft.translations });
        save.mutate({ ...draft, title, description: line, translations });
      }}
    >
      <button type="button" className="quiet la-fit" onClick={() => onClose("")}>
        ← All items
      </button>
      <WordsFields value={{ title: draft.title, line: draft.description, translations: draft.translations }} titleMax={120} lineMax={2000} lineLabel="Description (optional)" onChange={(w) => setDraft({ ...draft, title: w.title, description: w.line, translations: w.translations })} />
      <div className="la-pair">
        <label>
          How it reaches the learner
          <select value={draft.kind} onChange={(e) => setDraft({ ...draft, kind: e.target.value as ItemKind, plusDays: e.target.value === "plus" ? 30 : 0, couponPercent: e.target.value === "coupon" ? 25 : 0 })}>
            <option value="digital">Sent online, by our team</option>
            <option value="physical">Posted, by our team</option>
            <option value="plus">Days of Plus, at once</option>
            <option value="coupon">A coupon for Plus, at once</option>
          </select>
        </label>
        {draft.kind === "plus" ? <NumberField label="Days of Plus" value={draft.plusDays} min={1} max={400} onChange={(plusDays) => setDraft({ ...draft, plusDays })} /> : null}
        {draft.kind === "coupon" ? <NumberField label="Percent off" value={draft.couponPercent} min={1} max={90} onChange={(couponPercent) => setDraft({ ...draft, couponPercent })} /> : null}
        <label>
          How many there are (empty: no limit)
          <input type="number" min={0} value={draft.stock ?? ""} onChange={(e) => setDraft({ ...draft, stock: e.target.value === "" ? null : Number(e.target.value) })} />
        </label>
      </div>
      <Problems of={problems} />
      <div className="row">
        <button type="submit" disabled={save.isPending}>
          Save item
        </button>
        <button type="button" className="secondary" onClick={() => onClose("")}>
          Cancel
        </button>
      </div>
    </form>
  );
}
