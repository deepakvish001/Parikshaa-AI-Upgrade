import { useEffect, useId, useState } from "react";
import { Meter, Skel } from "@parikshaa/brand/kit";
import { Dialog } from "@parikshaa/brand/ui";
import type { LearnConfig } from "@parikshaa/core/browser";
import { ScreenLink, useLearn } from "./context.tsx";
import { useCatalog, useOnline } from "./data.tsx";
import { deviceStore } from "./flag.ts";
import { ArrowRight, icon } from "./icons.tsx";
import { isPlan, MAX_PINS, pinnable, pinnedCards, pinOf, pinPath, pinsKey, readPins, startingPins, togglePin, writePins, type PinCard } from "./pins.ts";
import { DB, fill } from "./text.ts";
import "./learn-dash.css";

/**
 * Aaj's pinned courses and sheets (TP1 L5a; TUF-PARITY-PLAN §2 item 22, pins.ts): each a card with the learner's
 * progress and a link, then a dashed "Pin a course" card that opens the list to pin from. Signed out too (the pins
 * are this device's; progress shows signed in). Hidden when nothing may be pinned (no live pinnable card, or their
 * screens off: staff's choice); a quiet skeleton while the catalog loads, and a retry when it fails.
 */

const Plus = icon(
  "plus",
  <>
    <path d="M12 5v14" />
    <path d="M5 12h14" />
  </>,
);

/** The pins of this device for the site, kept in step with other tabs; a starting list with something in it is written down once. */
function usePins(site: string, start: readonly string[] | null): readonly [readonly string[], (next: readonly string[]) => void] {
  const [pins, setPins] = useState<readonly string[] | null>(() => readPins(deviceStore(), site));
  useEffect(() => {
    if (pins !== null || start === null || start.length === 0) return;
    writePins(deviceStore(), site, start);
    setPins(start);
  }, [pins, start, site]);
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === pinsKey(site)) setPins(readPins(deviceStore(), site));
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [site]);
  const set = (next: readonly string[]) => {
    writePins(deviceStore(), site, next);
    setPins(next);
  };
  return [pins ?? start ?? [], set] as const;
}

export function PinnedCards({ config }: { readonly config: LearnConfig }) {
  const { site } = useLearn();
  const catalog = useCatalog();
  const online = useOnline();
  const id = useId();
  const cards = catalog.data === undefined ? null : pinnable(catalog.data, config);
  const start = catalog.data === undefined || cards === null ? null : startingPins(deviceStore(), site, catalog.data, cards);
  const [pins, setPins] = usePins(site, start);
  const [picking, setPicking] = useState(false);
  if (catalog.isPending) {
    if (!online) return null;
    return (
      <section className="ln-card ln-card-pad ld-pins-wrap" aria-labelledby={`${id}-h`} aria-busy="true">
        <h2 className="ln-h3" id={`${id}-h`}>
          {DB.pinned}
        </h2>
        <div className="ld-pins-skel" aria-hidden="true">
          <Skel height={72} />
          <Skel height={72} />
        </div>
      </section>
    );
  }
  if (catalog.isError) {
    return (
      <section className="ln-card ln-card-pad ld-pins-wrap" aria-labelledby={`${id}-h`}>
        <h2 className="ln-h3" id={`${id}-h`}>
          {DB.pinned}
        </h2>
        <p className="ld-failed">
          <span className="ln-grow">{DB.sectionFailed}</span>
          <button type="button" className="ln-btn ln-btn-sm" onClick={() => void catalog.refetch()} disabled={catalog.isFetching}>
            {DB.retry}
          </button>
        </p>
      </section>
    );
  }
  if (cards === null || cards.length === 0) return null;
  const shown = pinnedCards(pins, cards);
  return (
    <section className="ln-card ln-card-pad ld-pins-wrap" aria-labelledby={`${id}-h`}>
      <div className="ld-sec-h">
        <h2 className="ln-h3 ln-grow" id={`${id}-h`}>
          {DB.pinned}
        </h2>
        {shown.length === 0 ? null : (
          <button type="button" className="ln-btn ln-btn-ghost ln-btn-sm" onClick={() => setPicking(true)}>
            {DB.pinEdit}
          </button>
        )}
      </div>
      {shown.length === 0 ? <p className="ln-faint">{DB.pinFirst}</p> : null}
      <ul className="ld-pins">
        {shown.map((card) => (
          <li key={pinOf(card)}>
            <PinnedCard card={card} />
          </li>
        ))}
        {shown.length >= MAX_PINS ? null : (
          <li>
            <button type="button" className="ld-pin-add" onClick={() => setPicking(true)}>
              <Plus aria-hidden="true" />
              {DB.pinAdd}
            </button>
          </li>
        )}
      </ul>
      {picking ? <PinPicker cards={cards} pins={pins} setPins={setPins} onClose={() => setPicking(false)} /> : null}
    </section>
  );
}

const kindOf = (card: PinCard): string => (card.kind === "course" ? DB.pinCourse : isPlan(card) ? DB.pinPlan : DB.pinSheet);

function PinnedCard({ card }: { readonly card: PinCard }) {
  return (
    <ScreenLink to={pinPath(card)} className="ld-pin">
      <span className="ld-pin-kind">{kindOf(card)}</span>
      <span className="ld-pin-title" data-content="" lang={card.textLanguage}>
        {card.title}
      </span>
      {card.progress === null || card.progress.total === 0 ? null : (
        <>
          <Meter
            label={fill(DB.pinProgress, {
              done: card.progress.done,
              total: card.progress.total,
            })}
            value={card.progress.done}
            max={card.progress.total}
            tone="pen"
            size="thin"
          />
          <span className="ld-pin-num ln-faint" aria-hidden="true">
            {fill(DB.pinProgress, {
              done: card.progress.done,
              total: card.progress.total,
            })}
          </span>
        </>
      )}
      <ArrowRight aria-hidden="true" className="ld-pin-go" />
    </ScreenLink>
  );
}

function PinPicker({
  cards,
  pins,
  setPins,
  onClose,
}: {
  readonly cards: readonly PinCard[];
  readonly pins: readonly string[];
  readonly setPins: (next: readonly string[]) => void;
  readonly onClose: () => void;
}) {
  const id = useId();
  const full = pins.length >= MAX_PINS;
  const plans = cards.filter(isPlan);
  const [plansOpen] = useState(() => plans.some((card) => pins.includes(pinOf(card))));
  const row = (card: PinCard) => {
    const pin = pinOf(card);
    const on = pins.includes(pin);
    return (
      <label key={pin} className="ld-pick-row">
        <input type="checkbox" checked={on} disabled={!on && full} onChange={() => setPins(togglePin(pins, pin))} />
        <span className="ln-grow" data-content="" lang={card.textLanguage}>
          {card.title}
        </span>
        <span className="ln-faint">{kindOf(card)}</span>
      </label>
    );
  };
  return (
    <Dialog label={DB.pinTitle} onClose={onClose} className="ld-dialog">
      <h2 className="ln-h3">{DB.pinTitle}</h2>
      <fieldset className="ld-pick" aria-describedby={`${id}-hint`}>
        <legend className="ln-sr">{DB.pinTitle}</legend>
        <p className="ln-faint" id={`${id}-hint`} aria-live="polite">
          {full ? fill(DB.pinFull, { n: MAX_PINS }) : fill(DB.pinHint, { n: MAX_PINS })}
        </p>
        {cards.filter((card) => !isPlan(card)).map(row)}
        {/* There are dozens of these: folded away, unless one is pinned already. */}
        {plans.length === 0 ? null : (
          <details className="ld-pick-plans" open={plansOpen}>
            <summary>{fill(DB.pinPlans, { n: plans.length })}</summary>
            {plans.map(row)}
          </details>
        )}
      </fieldset>
      <div className="ld-dialog-f">
        <button type="button" className="ln-btn ln-btn-pri" onClick={onClose}>
          {DB.pinDone}
        </button>
      </div>
    </Dialog>
  );
}
