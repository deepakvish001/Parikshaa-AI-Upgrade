import { useId } from "react";
import type { LearnConfig, PromoCount, PromoSetting } from "@parikshaa/core/browser";
import type { PublicCounts } from "../practice/client.ts";
import { ScreenLink } from "./context.tsx";
import { addressOn, screenOn } from "./dash.ts";
import { useCounts } from "./data.tsx";
import { ArrowRight } from "./icons.tsx";
import { DB, fill } from "./text.ts";
import "./learn-dash.css";

/**
 * Staff's promo cards on Aaj (TP1 L5a; TUF-PARITY-PLAN §2 item 23; learn-config `promos`, edited in the console):
 * English words, one action, and maybe one real count from `GET /counts`, which is null below the site's floor and
 * then not shown (never a made-up number, never faces). A card shows while it is on, its screen is on, and the
 * screen its action opens is on.
 */

const COUNT_WORDS: Record<PromoCount, string> = {
  plans: DB.countPlans,
  learners: DB.countLearners,
  problemsSolved: DB.countSolved,
};

const number = (n: number) => new Intl.NumberFormat("en-IN").format(n);

/** The cards that may show now, in staff's order. */
export function shownPromos(config: LearnConfig): readonly PromoSetting[] {
  return config.promos.filter((p) => p.enabled && screenOn(config, p.screen) && addressOn(config, p.cta?.to ?? p.screen));
}

/** A count in words, or null when the floor hides it (or it is not asked for). */
export function promoCount(promo: Pick<PromoSetting, "count">, counts: PublicCounts | undefined): string | null {
  if (promo.count === null || counts === undefined) return null;
  const n = counts[promo.count];
  return n === null ? null : fill(COUNT_WORDS[promo.count], { n: number(n) });
}

export function PromoCards({ config }: { readonly config: LearnConfig }) {
  const promos = shownPromos(config);
  if (promos.length === 0) return null;
  // The counts are asked for only when a card shows one.
  return promos.some((p) => p.count !== null) ? <Counted promos={promos} /> : <List promos={promos} counts={undefined} />;
}

function Counted({ promos }: { readonly promos: readonly PromoSetting[] }) {
  const counts = useCounts();
  return <List promos={promos} counts={counts.data} />;
}

function List({ promos, counts }: { readonly promos: readonly PromoSetting[]; readonly counts: PublicCounts | undefined }) {
  return (
    <div className="ld-promos">
      {promos.map((promo) => (
        <Promo key={promo.id} promo={promo} count={promoCount(promo, counts)} />
      ))}
    </div>
  );
}

function Promo({ promo, count }: { readonly promo: PromoSetting; readonly count: string | null }) {
  const id = useId();
  const to = promo.cta?.to ?? promo.screen;
  const label = promo.cta?.label ?? DB.promoOpen;
  return (
    <section className="ln-card ln-card-pad ld-promo" aria-labelledby={`${id}-h`}>
      <h2 className="ln-h3" id={`${id}-h`}>
        {promo.title}
      </h2>
      {promo.body === "" ? null : <p className="ln-faint">{promo.body}</p>}
      {count === null ? null : <p className="ld-promo-count">{count}</p>}
      <div>
        <ScreenLink to={to} className="ln-btn ln-btn-sm" label={`${label}: ${promo.title}`}>
          {label}
          <ArrowRight aria-hidden="true" />
        </ScreenLink>
      </div>
    </section>
  );
}
