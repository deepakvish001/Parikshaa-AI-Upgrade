import { useState, type FormEvent } from "react";
import type { PlusOverview } from "../practice/client.ts";
import { ApiError } from "../api.ts";
import { usePricing, usePublicChange, type PricingView } from "./api-public.ts";
import { ScreenLink } from "./context.tsx";
import { hereAsNext, useLearnData, useMe, usePlus } from "./data.tsx";
import type { LanePageProps } from "./lane-pages.tsx";
import { Buttons, CompareTable, dayOf, inWords, Panel, NothingYet, PublicFrame, PublicHead, Questions, rupees, SectionHead, usePlusHref, Waiting, type Look } from "./public-parts.tsx";

/**
 * Plans and prices (TUF-PARITY-PLAN §2 row 84): the plan the learner holds, the plans on sale, free beside Plus, and
 * questions about paying, and a number to be rung on while staff offer it. Words are staff's; plans and prices are the site's own (`GET /plus`), and paying happens on
 * the Plus page as it always has. Nothing here renews by itself, so nothing here says it does.
 *
 * With nothing on sale the page says that what is open is free, and no more: no table of limits, no GST, nothing about
 * paying. (While Plus is on with no plan listed, later lessons are locked, so it says only that the free ones stay free.) A number can still be left where staff offer to ring back.
 */

const LOOK: Look = { tone: "green", picture: "rocket" };
const forSale = (plus: PlusOverview) => (plus.enabled ? plus.products.filter((p) => p.kind !== "credits") : []);

function Active({ plus }: { readonly plus: PlusOverview }) {
  const until = plus.until ?? plus.dsaUntil;
  if (!plus.enabled || until === null) return null;
  return (
    <Panel title="Your plan" className="lh-active">
      <p className="lh-plan-n">{plus.active ? "Plus" : "DSA Pass"}</p>
      <p>Until {dayOf(until)}. Buying again adds days after that.</p>
    </Panel>
  );
}

function Plans({ plus, level }: { readonly plus: PlusOverview; readonly level: 2 | 3 }) {
  const Title = `h${level}` as const;
  const href = usePlusHref();
  const plans = forSale(plus);
  // The most days for the money, said only where there is more than one plan to compare.
  const perDay = (p: (typeof plans)[number]) => p.pricePaise / Math.max(1, p.days);
  const best = plans.length < 2 ? null : plans.reduce((a, b) => (perDay(b) < perDay(a) ? b : a));
  return (
    <ul className="lh-plans">
      {plans.map((p) => (
        <li key={p.id} className={`pp-card lh-panel${p === best ? " lh-best" : ""}`}>
          <Title className="lh-panel-t">{p.title}</Title>
          {p === best ? <p className="lh-best-t">Lowest price per day</p> : null}
          <p className="lh-price">{rupees(p.pricePaise)}</p>
          <p className="ln-faint">
            For {p.days} days. Includes {rupees(p.taxPaise)} GST.
          </p>
          <a className={`ln-btn${p === best || plans.length === 1 ? " ln-btn-pri" : ""}`} href={href} aria-label={`Choose ${p.title}`}>
            Choose
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Ask to be rung: a name, a mobile number and what is not clear. The number is for that call alone, and can be taken back. */
function Callback({ asked }: { readonly asked: PricingView["callback"] }) {
  const { signedIn, site } = useLearnData();
  const me = useMe();
  const [draft, setDraft] = useState<{ readonly name: string | null; readonly phone: string; readonly question: string }>({ name: null, phone: "", question: "" });
  const name = draft.name ?? me.data?.name ?? "";
  const send = usePublicChange((api) => api.askCallback({ name, phone: draft.phone, question: draft.question }), "pricing");
  const drop = usePublicChange((api) => api.dropCallback(), "pricing");
  const next = hereAsNext(site);
  if (!signedIn)
    return (
      <ScreenLink to={next === null ? "signin" : `signin?next=${encodeURIComponent(next)}`} className="ln-btn lh-one">
        Sign in to ask for a call
      </ScreenLink>
    );
  const error = send.error ?? drop.error;
  const failed =
    error === null ? null : (
      <p className="lh-err" role="alert">
        {error instanceof ApiError && error.code === "invalid" ? "Write a mobile number of ten digits." : "That did not go through. Try again."}
      </p>
    );
  if (asked !== null)
    return (
      <div className="pp-card lh-panel" role="status">
        <p>
          Our team will ring {asked.phone}. You asked on {dayOf(asked.askedAt)}.
        </p>
        <button type="button" className="ln-btn" disabled={drop.isPending} onClick={() => drop.mutate()}>
          Take it back
        </button>
        {failed}
      </div>
    );
  return (
    <form
      className="pp-card lh-panel lh-form"
      aria-label="Ask for a call"
      onSubmit={(e: FormEvent) => {
        e.preventDefault();
        send.mutate();
      }}
    >
      <div className="lh-two">
        <label className="ln-field">
          Name
          <input className="ln-input" autoComplete="name" value={name} maxLength={80} required onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
        </label>
        <label className="ln-field">
          Mobile number
          <span className="lh-phone">
            <span aria-hidden="true">+91</span>
            <input className="ln-input" type="tel" inputMode="tel" autoComplete="tel-national" value={draft.phone} minLength={10} maxLength={20} required onChange={(e) => setDraft({ ...draft, phone: e.target.value })} />
          </span>
        </label>
      </div>
      <label className="ln-field">
        What do you want to ask?
        <textarea className="ln-input" rows={3} value={draft.question} maxLength={500} onChange={(e) => setDraft({ ...draft, question: e.target.value })} />
      </label>
      <p className="ln-faint">Used for this call only. We delete the number 30 days after it, or as soon as you take it back.</p>
      {failed}
      <div className="lh-acts">
        <button type="submit" className="ln-btn ln-btn-pri" disabled={send.isPending || name.trim() === "" || draft.phone.trim().length < 10}>
          {send.isPending ? "Sending…" : "Ask for a call"}
        </button>
      </div>
    </form>
  );
}

/** `pricing`. */
export function Pricing(_: LanePageProps) {
  const page = usePricing();
  const plus = usePlus();
  if (page.data === undefined) return <Waiting title="Plans" look={LOOK} query={page} />;
  if (plus.data === undefined) return <Waiting title="Plans" look={LOOK} query={plus} />;
  const shown = page.data.page.sections.filter((s) => s.on && !((s.id === "compare" || s.id === "faq") && s.items.length === 0));
  const callback = page.data.callback;
  if (forSale(plus.data).length === 0) {
    const call = shown.find((s) => s.id === "callback");
    return (
      <PublicFrame>
        <PublicHead title="Plans" look={LOOK} />
        <Active plus={plus.data} />
        {plus.data.enabled ? (
          <NothingYet title="No plan is on sale now" body="The free lessons and problems stay free, and your progress stays with your account." />
        ) : (
          <NothingYet title="Everything open here is free" body="There is no plan to buy now. Whatever is open on this site costs nothing to use, and your progress stays with your account." />
        )}
        {call === undefined ? null : (
          <section aria-label={inWords(call.title)} className="lh-sec">
            <SectionHead section={call} />
            <Callback asked={callback} />
          </section>
        )}
      </PublicFrame>
    );
  }
  return (
    <PublicFrame>
      <PublicHead title="Plans" section={shown[0] ?? null} look={LOOK} />
      <Active plus={plus.data} />
      {shown.map((s, i) => (
        <section key={s.id} aria-label={inWords(s.title)} className="lh-sec">
          {i === 0 ? null : <SectionHead section={s} />}
          {s.id === "plans" ? <Plans plus={plus.data} level={i === 0 ? 2 : 3} /> : s.id === "compare" ? <CompareTable items={s.items} /> : s.id === "faq" ? <Questions items={s.items} /> : s.id === "callback" ? <Callback asked={callback} /> : null}
          <Buttons buttons={s.buttons} />
        </section>
      ))}
    </PublicFrame>
  );
}
