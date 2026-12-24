import { Empty } from "@parikshaa/brand/kit";
import type { PlusOverview } from "../practice/client.ts";
import { usePricing } from "./api-public.ts";
import { ScreenLink } from "./context.tsx";
import { usePlus } from "./data.tsx";
import type { LanePageProps } from "./lane-pages.tsx";
import { Buttons, CompareTable, dayOf, inWords, Panel, PublicFrame, Questions, rupees, SectionHead, usePlusHref, useStart, Waiting } from "./public-parts.tsx";

/**
 * Plans and prices (TUF-PARITY-PLAN §2 row 84): the plan the learner holds, the plans on sale, free beside Plus, and
 * questions about paying. Words are staff's; plans and prices are the site's own (`GET /plus`), and paying happens on
 * the Plus page as it always has. Nothing here renews by itself, so nothing here says it does.
 */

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

function Plans({ plus }: { readonly plus: PlusOverview }) {
  const href = usePlusHref();
  const start = useStart();
  const plans = plus.products.filter((p) => p.kind !== "credits");
  if (!plus.enabled || plans.length === 0) {
    return (
      <Empty
        title="No plan is on sale now"
        body={plus.enabled ? "Free features stay free." : "Everything open on this site is free to use."}
        headingLevel={3}
        action={
          <ScreenLink to={start} className="ln-btn ln-btn-pri">
            Start learning
          </ScreenLink>
        }
      />
    );
  }
  // The most days for the money, said only where there is more than one plan to compare.
  const perDay = (p: (typeof plans)[number]) => p.pricePaise / Math.max(1, p.days);
  const best = plans.length < 2 ? null : plans.reduce((a, b) => (perDay(b) < perDay(a) ? b : a));
  return (
    <ul className="lh-plans">
      {plans.map((p) => (
        <li key={p.id} className={`ln-card ln-card-pad${p === best ? " lh-best" : ""}`}>
          <h3 className="ln-h3">{p.title}</h3>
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

/** `pricing`. */
export function Pricing(_: LanePageProps) {
  const page = usePricing();
  const plus = usePlus();
  if (page.data === undefined) return <Waiting title="Plans and pricing" query={page} />;
  if (plus.data === undefined) return <Waiting title="Plans and pricing" query={plus} />;
  const shown = page.data.sections.filter((s) => s.on && !((s.id === "compare" || s.id === "faq") && s.items.length === 0));
  return (
    <PublicFrame>
      {shown.length === 0 ? <h1 className="ln-page-h1">Plans and pricing</h1> : null}
      <Active plus={plus.data} />
      {shown.map((s, i) => (
        <section key={s.id} aria-label={inWords(s.title)} className="lh-sec">
          <SectionHead section={s} first={i === 0} />
          {s.id === "plans" ? <Plans plus={plus.data} /> : s.id === "compare" ? <CompareTable items={s.items} /> : s.id === "faq" ? <Questions items={s.items} /> : null}
          <Buttons buttons={s.buttons} />
        </section>
      ))}
    </PublicFrame>
  );
}
