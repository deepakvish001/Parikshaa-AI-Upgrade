import { useId, useState, type ReactNode } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Empty, Meter } from "@parikshaa/brand/kit";
import { Dialog } from "@parikshaa/brand/ui";
import { AddressDialog } from "./achievements-address.tsx";
import { shortDay, whyNot, type ClaimAddress } from "./api-badges.ts";
import { buy, takeOrderBack, useCoinHistory, useCoinStore, type CoinItem, type CoinOrder, type CoinStore } from "./api-coins.ts";
import { Failed, Loading, Offline, SignedOut, useLearnData, useOnline, useSettings, waitingForNetwork } from "./data.tsx";
import { TextLangSwitch } from "./TextLang.tsx";

const n = (value: number) => value.toLocaleString("en-IN");
const coins = (value: number) => `${n(value)} ${value === 1 ? "coin" : "coins"}`;

/** Each line of the coins' history, by the rule that wrote it. */
const RULES: Readonly<Record<string, string>> = {
  checkin: "Daily visit",
  solve: "Problem solved",
  solve_after_solution: "Problem solved once its solution was open (half)",
  mcq: "Quiz question right the first time",
  quiz: "Sprint quiz passed",
  potd: "Problem of the day",
  lesson: "Lesson finished",
  module: "Module finished",
  track: "Track finished",
  streak: "Streak",
  milestone: "Streak milestone",
  experience: "Interview experience published",
  store: "Bought with coins",
  store_refund: "Order not sent, coins returned",
  grant: "Given by our team",
  contest_rank: "Top ten in a contest",
  project: "All 100 points in a project",
};

type Asked = { readonly kind: "buy"; readonly item: CoinItem; readonly key: string } | { readonly kind: "back"; readonly order: CoinOrder };
const newKey = () => (typeof crypto.randomUUID === "function" ? crypto.randomUUID() : Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, "0")).join(""));
/** As the console prints it on a parcel, one part a line. */
const addressText = (a: ClaimAddress) => [a.name, a.lines, `${a.city}, ${a.state} ${a.pin}`, ...(a.phone === "" ? [] : [`Phone ${a.phone}`])].join("\n");

/** Spend coins: the balance, what staff sell for coins, the learner's orders, and what the coins were for. */
export function Spend() {
  const { signedIn, client, site } = useLearnData();
  const { features } = useSettings();
  const online = useOnline();
  const query = useCoinStore();
  const queryClient = useQueryClient();
  const [asked, setAsked] = useState<Asked | null>(null);
  const [said, setSaid] = useState("");
  if (!signedIn) return <SignedOut title="Sign in to spend your coins" />;
  if (waitingForNetwork(query)) return <Offline waiting />;
  if (query.data === undefined) return query.isError ? <Failed error={query.error} onRetry={() => void query.refetch()} retrying={query.isFetching} /> : <Loading shape="cards" />;
  const store = query.data;
  // Rewards switched off while an order is under way: the order can be followed, and nothing more is bought.
  const items = features.rewards ? store.items : [];
  // The dialog says what the item costs now: a price staff changed is read again, not kept from when it opened.
  const buying = asked?.kind === "buy" ? (store.items.find((i) => i.id === asked.item.id) ?? asked.item) : null;
  const done = (words: string) => {
    setAsked(null);
    setSaid(words);
    void queryClient.invalidateQueries({ queryKey: ["practice", site] });
  };
  return (
    <div className="la-rewards">
      {online ? null : <Offline />}
      <header className="la-head">
        <h2>Spend coins</h2>
        <span className="la-pill">
          <CoinMark />
          {coins(store.balance)}
        </span>
        <div className="la-end">{store.textLanguages.includes("hi-Latn") && items.length > 0 ? <TextLangSwitch languages={store.textLanguages} /> : null}</div>
      </header>
      <p className="la-quiet" role="status">
        {said}
      </p>
      {store.opensAt === null || items.length === 0 ? null : <p className="la-first">You can buy from {shortDay(store.opensAt)}: accounts open to spending after a few days. Your coins stay yours until then.</p>}
      {items.length === 0 ? (
        <Empty title={features.rewards ? "Nothing to buy yet" : "Buying is closed for now"} body={store.balance > 0 ? "Your coins stay yours. What they buy shows here." : "Solve a problem or finish a lesson to earn coins. What they buy shows here."} />
      ) : (
        <ul className="la-shop" aria-label="What coins buy">
          {items.map((item) => (
            <Item key={item.id} item={item} store={store} online={online} onBuy={() => setAsked({ kind: "buy", item, key: newKey() })} />
          ))}
        </ul>
      )}
      <Orders orders={store.orders} online={online} onBack={(order) => setAsked({ kind: "back", order })} />
      <History />
      {asked === null ? null : asked.kind === "buy" ? (
        <Buy item={buying ?? asked.item} balance={store.balance} send={(address) => buy(client, buying ?? asked.item, address, asked.key)} onRefused={() => void query.refetch()} onClose={() => setAsked(null)} onDone={(r) => done(`${r.order.status === "fulfilled" ? "It is yours." : "Ordered. You can follow it here."} ${coins(r.balance)} left.`)} />
      ) : (
        <TakeBack order={asked.order} send={() => takeOrderBack(client, asked.order.id)} onClose={() => setAsked(null)} onDone={() => done(`Order taken back. ${coins(asked.order.priceCoins)} returned.`)} />
      )}
    </div>
  );
}

const CoinMark = () => (
  <svg className="la-coin" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="5.5" />
  </svg>
);

/** What the item is, in one line each; the server says no more than it knows. */
function facts(item: CoinItem): readonly string[] {
  return [
    ...(item.kind === "plus" ? [`${item.plusDays} ${item.plusDays === 1 ? "day" : "days"} of Plus, from the moment you buy it`] : []),
    ...(item.kind === "coupon" ? [`A code for ${item.couponPercent}% off a Plus plan, for you alone`] : []),
    ...(item.kind === "physical" ? ["Posted to you"] : []),
    ...(item.perMonth === null ? [] : [`At most ${item.perMonth} a month`]),
    ...(item.perLearner > 1 ? [`Up to ${item.perLearner} each${item.bought > 0 ? `, you have ${item.bought}` : ""}`] : []),
    ...(!item.soldOut && item.left !== null ? [`${n(item.left)} left`] : []),
  ];
}

function Item({ item, store, online, onBuy }: { readonly item: CoinItem; readonly store: CoinStore; readonly online: boolean; readonly onBuy: () => void }) {
  const id = useId();
  const short = item.priceCoins - store.balance;
  const why = item.bought >= item.perLearner ? (item.perLearner === 1 ? "You have this" : "You have all you can buy") : item.soldOut ? "None left right now" : null;
  return (
    <li className="ln-card la-item" aria-labelledby={id}>
      <h3 id={id} data-content="">
        {item.title}
      </h3>
      {item.description === "" ? null : (
        <p className="la-quiet" data-content="">
          {item.description}
        </p>
      )}
      <ul className="la-gives" aria-label="About it">
        {facts(item).map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      <div className="la-item-foot">
        <span className="la-price">
          <CoinMark />
          {coins(item.priceCoins)}
        </span>
        {why !== null ? (
          <b className="la-why">{why}</b>
        ) : store.opensAt !== null ? null : short > 0 ? (
          <span className="la-short">
            <Meter value={store.balance} max={item.priceCoins} label={`Coins towards ${item.title}`} tone="coin" />
            <small>{coins(short)} to go</small>
          </span>
        ) : (
          <button type="button" className="ln-btn ln-btn-pri ln-btn-sm" aria-describedby={id} disabled={!online} onClick={onBuy}>
            Buy
          </button>
        )}
      </div>
    </li>
  );
}

function Buy({ item, balance, send, onRefused, onClose, onDone }: { readonly item: CoinItem; readonly balance: number; /** What is on show may be out of date: another price, or none left. */ readonly onRefused: () => void; readonly send: (address: string) => Promise<{ readonly order: CoinOrder; readonly balance: number }>; readonly onClose: () => void; readonly onDone: (result: { readonly order: CoinOrder; readonly balance: number }) => void }) {
  const go = useMutation({ mutationFn: send, onSuccess: onDone, onError: onRefused });
  const problem = go.isError ? whyNot(go.error) : null;
  const cost = (
    <p>
      {coins(item.priceCoins)}. {balance < item.priceCoins ? `You need ${coins(item.priceCoins - balance)} more.` : `You will have ${coins(balance - item.priceCoins)} left.`}
    </p>
  );
  if (item.kind === "physical")
    return (
      <AddressDialog title="Where should we send it?" item={item.title} submit={`Buy for ${coins(item.priceCoins)}`} busy={go.isPending} problem={problem} onSend={(address) => go.mutate(addressText(address))} onClose={onClose}>
        {cost}
      </AddressDialog>
    );
  return (
    <Ask title="Buy this with coins?" what={item.title} no="Not now" yes="Buy" busy={go.isPending} problem={problem} onYes={() => go.mutate("")} onClose={onClose}>
      {cost}
      <p>{item.kind === "digital" ? "Our team sends it to you. You can take the order back until then." : "It is yours at once, so it cannot be taken back."}</p>
    </Ask>
  );
}

function TakeBack({ order, send, onClose, onDone }: { readonly order: CoinOrder; readonly send: () => Promise<void>; readonly onClose: () => void; readonly onDone: () => void }) {
  const go = useMutation({ mutationFn: send, onSuccess: onDone });
  return (
    <Ask title="Take this order back?" what={order.title} no="Keep it" yes="Take back" busy={go.isPending} problem={go.isError ? whyNot(go.error) : null} onYes={() => go.mutate()} onClose={onClose}>
      <p>{coins(order.priceCoins)} come back to you. The item goes back on sale, so another learner may take the last one.</p>
    </Ask>
  );
}

function Ask({ title, what, no, yes, busy, problem, onYes, onClose, children }: { readonly title: string; readonly what: string; readonly no: string; readonly yes: string; readonly busy: boolean; readonly problem: string | null; readonly onYes: () => void; readonly onClose: () => void; readonly children: ReactNode }) {
  return (
    <Dialog label={title} onClose={onClose}>
      <div className="la-ask">
        <h2>{title}</h2>
        <p>
          <b data-content="">{what}</b>
        </p>
        {children}
        {problem === null ? null : (
          <p className="la-wrong" role="alert">
            {problem}
          </p>
        )}
        <div className="la-form-acts">
          <button type="button" className="ln-btn" onClick={onClose}>
            {no}
          </button>
          <button type="button" className="ln-btn ln-btn-pri" disabled={busy} onClick={onYes}>
            {yes}
          </button>
        </div>
      </div>
    </Dialog>
  );
}

function Orders({ orders, online, onBack }: { readonly orders: readonly CoinOrder[]; readonly online: boolean; readonly onBack: (order: CoinOrder) => void }) {
  const id = useId();
  if (orders.length === 0) return null;
  return (
    <section className="ln-card la-list la-orders" aria-labelledby={id}>
      <h3 id={id}>My orders</h3>
      <ul>
        {orders.map((o) => {
          const sent = [o.courier, o.tracking].filter(Boolean).join(" · ");
          return (
            <li key={o.id}>
              <span>
                <b data-content="">{o.title}</b>
                <small>
                  {coins(o.priceCoins)}, {shortDay(o.createdAt)}
                </small>
              </span>
              <span>
                <b>{o.status === "placed" ? "Getting it ready" : o.status === "cancelled" ? "Not sent, coins returned" : `${sent === "" ? "Done" : "Sent"} ${shortDay(o.closedAt ?? o.createdAt)}`}</b>
                {sent === "" ? null : <small data-content="">{sent}</small>}
                {o.note === "" ? null : <small data-content="">{o.note}</small>}
              </span>
              {o.status !== "placed" ? null : (
                <button type="button" className="ln-btn ln-btn-ghost ln-btn-sm" aria-label={`Take back ${o.title}`} disabled={!online} onClick={() => onBack(o)}>
                  Take back
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** What the coins were for: read when it is opened. */
function History() {
  const id = useId();
  const [open, setOpen] = useState(false);
  const query = useCoinHistory(open);
  return (
    <section className="ln-card la-list">
      <h3>
        <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
          Coin history
          <svg className="la-arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="m9 6 6 6-6 6" />
          </svg>
        </button>
      </h3>
      <div id={id} hidden={!open}>
        {!open ? null : waitingForNetwork(query) ? (
          <Offline waiting />
        ) : query.data === undefined ? (
          query.isError ? (
            <Failed error={query.error} headingLevel={3} onRetry={() => void query.refetch()} retrying={query.isFetching} />
          ) : (
            <Loading />
          )
        ) : (
          <>
            <p className="la-quiet">Up to {coins(query.data.dailyCap)} a day from practice. Finished modules and tracks, and streak milestones, come on top.</p>
            {query.data.history.length === 0 ? (
              <p className="la-quiet">No coins yet.</p>
            ) : (
              <ul>
                {query.data.history.map((h, i) => (
                  <li key={`${h.at}-${i}`}>
                    <span>
                      {RULES[h.rule] ?? "Coins"}
                      <small>{shortDay(h.at)}</small>
                    </span>
                    <b className={h.amount > 0 ? "la-plus" : undefined}>
                      {h.amount > 0 ? "+" : "−"}
                      {n(Math.abs(h.amount))}
                    </b>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>
    </section>
  );
}
