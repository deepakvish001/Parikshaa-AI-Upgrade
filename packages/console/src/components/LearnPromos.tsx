import { useId, useState } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";
import {
  DEFAULT_PATTERNS,
  LEARN_CONFIG_LIMITS,
  PROMO_COUNTS,
  type LearnConfig,
  type LearnScreenId,
  type PatternSetting,
  type PopularTopic,
  type PromoCount,
  type PromoSetting,
} from "@parikshaa/core/browser";
import "./LearnPromos.css";

/**
 * Learn settings' three lists (TP1 lane L5a; learn-config `promos`, `popularTopics`, `patterns`), loaded with the
 * page only when it opens (its own chunk): the promo cards Aaj shows (at most 6, each pointing at a screen, with one
 * real count at most, shown from the public-count floor), the popular topics in the order Aaj lists them (none: Learn
 * picks the most practised), and the patterns the practice page groups problems by. Edits the settings' draft; the
 * page's one Save button saves them with everything else, and its problem list says what is wrong.
 */

type Draft = LearnConfig;
type SetDraft = (next: Draft) => void;

const L = LEARN_CONFIG_LIMITS;

const COUNT_NAME: Readonly<Record<PromoCount, string>> = { plans: "Plans made", learners: "Learners", problemsSolved: "Problems solved" };
const COUNT_PREVIEW: Readonly<Record<PromoCount, string>> = { plans: "N plans made", learners: "N learners", problemsSolved: "N problems solved" };

/** A list with one item moved by one place. */
function moved<T>(list: readonly T[], index: number, by: -1 | 1): readonly T[] {
  const next = [...list];
  const [item] = next.splice(index, 1);
  next.splice(index + by, 0, item!);
  return next;
}

/**
 * The screen a Learn address opens, read the way Learn reads it (web learn/dash.ts `screenOfAddress`):
 * `practice?topic=dp` is practice's, `course/cpp` is Courses'; a problem or a lesson always opens ("").
 */
export function screenOfAddress(to: string): string {
  const head = to.split(/[/?#]/, 1)[0] ?? "";
  return head === "course" ? "courses" : head === "problems" || head === "lessons" ? "" : head;
}

/**
 * Why learners would not see a card, in the order Learn checks (web learn/promo-card.tsx `shownPromos`): its own
 * screen is off, or the screen its button opens is off or is not a Learn screen. Empty: nothing stops it.
 */
export function promoHidden(promo: PromoSetting, screens: Readonly<Record<LearnScreenId, string>>, on: (id: string) => boolean): readonly string[] {
  const why: string[] = [];
  if (!on(promo.screen)) why.push(`${screens[promo.screen]} is not on, so learners do not see this card.`);
  const to = promo.cta?.to ?? "";
  const opens = to === "" ? "" : screenOfAddress(to);
  if (opens === "" || opens === promo.screen) return why;
  if (!(opens in screens)) why.push(`The button opens "${to}", which is not a Learn screen, so learners do not see this card.`);
  else if (!on(opens)) why.push(`${screens[opens as LearnScreenId]} (where the button goes) is not on, so learners do not see this card.`);
  return why;
}

const replaced = <T,>(list: readonly T[], index: number, item: T): readonly T[] => list.map((x, i) => (i === index ? item : x));
const without = <T,>(list: readonly T[], index: number): readonly T[] => list.filter((_, i) => i !== index);

/** A new card's id: free, short, of the allowed letters. */
export function freshPromoId(promos: readonly Pick<PromoSetting, "id">[]): string {
  const taken = new Set(promos.map((p) => p.id));
  let n = promos.length + 1;
  while (taken.has(`card-${n}`)) n += 1;
  return `card-${n}`;
}

/** Words as typed ("dp, knapsack, "), kept with an empty last word while typing; cleaned on leaving the box. */
const wordsOf = (text: string): readonly string[] => text.split(",").map((w) => w.trim().toLowerCase());
const cleanWords = (words: readonly string[]): readonly string[] => words.filter((w) => w !== "");

function Order({
  name,
  index,
  count,
  onMove,
  onRemove,
}: {
  readonly name: string;
  readonly index: number;
  readonly count: number;
  readonly onMove: (by: -1 | 1) => void;
  readonly onRemove: () => void;
}) {
  return (
    <span className="row">
      <button type="button" className="quiet icon" aria-label={`Move ${name} up`} title="Move up" disabled={index === 0} onClick={() => onMove(-1)}>
        <ArrowUp aria-hidden="true" className="inline-icon" />
      </button>
      <button type="button" className="quiet icon" aria-label={`Move ${name} down`} title="Move down" disabled={index === count - 1} onClick={() => onMove(1)}>
        <ArrowDown aria-hidden="true" className="inline-icon" />
      </button>
      <button type="button" className="secondary" aria-label={`Remove ${name}`} onClick={onRemove}>
        Remove
      </button>
    </span>
  );
}

export function LearnLists({ draft, setDraft, screens }: { readonly draft: Draft; readonly setDraft: SetDraft; readonly screens: Readonly<Record<LearnScreenId, string>> }) {
  return (
    <>
      <Promos draft={draft} setDraft={setDraft} screens={screens} />
      <Topics draft={draft} setDraft={setDraft} />
      <Patterns draft={draft} setDraft={setDraft} />
    </>
  );
}

function Promos({ draft, setDraft, screens }: { readonly draft: Draft; readonly setDraft: SetDraft; readonly screens: Readonly<Record<LearnScreenId, string>> }) {
  const promos = draft.promos;
  const set = (next: readonly PromoSetting[]) => setDraft({ ...draft, promos: next });
  const on = (id: string) => draft.screens.find((s) => s.id === id)?.state === "on";
  return (
    <section className="card" aria-label="Promo cards">
      <div className="bar">
        <strong>Promo cards</strong>
        <span className="pill">
          {promos.length} of {L.promos}
        </span>
      </div>
      <p className="notice">
        Cards on a learner's Today, in this order. Each points at a screen and shows only while that screen is on. A card may show one real count; it stays hidden while the count is below the
        public-count floor. Learn never shows made-up numbers or faces.
      </p>
      {promos.length === 0 ? <p className="notice">No cards. Today shows none.</p> : null}
      {promos.map((promo, i) => (
        <PromoEditor
          key={promo.id}
          promo={promo}
          index={i}
          count={promos.length}
          screens={screens}
          hidden={promoHidden(promo, screens, on)}
          onChange={(next) => set(replaced(promos, i, next))}
          onMove={(by) => set(moved(promos, i, by))}
          onRemove={() => set(without(promos, i))}
        />
      ))}
      <div className="row">
        <button
          type="button"
          className="secondary"
          disabled={promos.length >= L.promos}
          onClick={() => set([...promos, { id: freshPromoId(promos), enabled: false, screen: "plan", title: "New card", body: "", cta: null, count: null }])}
        >
          Add a card
        </button>
        {promos.length >= L.promos ? <span className="notice">{L.promos} cards is the most.</span> : null}
      </div>
    </section>
  );
}

function PromoEditor({
  promo,
  index,
  count,
  screens,
  hidden,
  onChange,
  onMove,
  onRemove,
}: {
  readonly promo: PromoSetting;
  readonly index: number;
  readonly count: number;
  readonly screens: Readonly<Record<LearnScreenId, string>>;
  /** Why learners would not see it (promoHidden); empty while nothing stops it. */
  readonly hidden: readonly string[];
  readonly onChange: (next: PromoSetting) => void;
  readonly onMove: (by: -1 | 1) => void;
  readonly onRemove: () => void;
}) {
  const id = useId();
  const name = `card ${index + 1}`;
  const cta = promo.cta ?? { label: "", to: "" };
  const setCta = (next: { label: string; to: string }) => onChange({ ...promo, cta: next.label === "" && next.to === "" ? null : next });
  return (
    <fieldset className="promo-editor">
      <legend>
        Card {index + 1}: {promo.title}
      </legend>
      <div className="row">
        <label className="check">
          <input type="checkbox" checked={promo.enabled} onChange={(e) => onChange({ ...promo, enabled: e.target.checked })} /> Shown
        </label>
        <Order name={name} index={index} count={count} onMove={onMove} onRemove={onRemove} />
      </div>
      <div className="row">
        <label>
          Title
          <input type="text" maxLength={L.promoTitle} value={promo.title} onChange={(e) => onChange({ ...promo, title: e.target.value })} />
        </label>
        <label>
          Screen
          <select value={promo.screen} onChange={(e) => onChange({ ...promo, screen: e.target.value as LearnScreenId })} aria-describedby={hidden.length === 0 ? undefined : `${id}-off`}>
            {(Object.keys(screens) as LearnScreenId[]).map((s) => (
              <option key={s} value={s}>
                {screens[s]}
              </option>
            ))}
          </select>
        </label>
        <label>
          Count
          <select value={promo.count ?? ""} onChange={(e) => onChange({ ...promo, count: e.target.value === "" ? null : (e.target.value as PromoCount) })}>
            <option value="">None</option>
            {PROMO_COUNTS.map((c) => (
              <option key={c} value={c}>
                {COUNT_NAME[c]}
              </option>
            ))}
          </select>
        </label>
      </div>
      {hidden.length === 0 ? null : (
        <div className="notice" id={`${id}-off`}>
          {hidden.map((why) => (
            <p key={why}>{why}</p>
          ))}
        </div>
      )}
      <label>
        Words
        <textarea rows={2} maxLength={L.promoBody} value={promo.body} onChange={(e) => onChange({ ...promo, body: e.target.value })} />
      </label>
      <div className="row">
        <label>
          Button
          <input type="text" maxLength={L.ctaLabel} placeholder="Open" value={cta.label} onChange={(e) => setCta({ ...cta, label: e.target.value })} />
        </label>
        <label>
          Button opens (a Learn address)
          <input type="text" maxLength={L.ctaTo} spellCheck={false} placeholder={promo.screen} value={cta.to} onChange={(e) => setCta({ ...cta, to: e.target.value.trim() })} />
        </label>
      </div>
      <div className="promo-preview" aria-label={`Preview of ${name}`} role="group">
        <span className="notice small">Preview</span>
        <strong>{promo.title}</strong>
        {promo.body === "" ? null : <span>{promo.body}</span>}
        {promo.count === null ? null : <span className="notice">{COUNT_PREVIEW[promo.count]} (once N reaches the floor)</span>}
        <span className="pill">{promo.cta?.label || "Open"} →</span>
      </div>
    </fieldset>
  );
}

function Topics({ draft, setDraft }: { readonly draft: Draft; readonly setDraft: SetDraft }) {
  const topics = draft.popularTopics;
  const set = (next: readonly PopularTopic[]) => setDraft({ ...draft, popularTopics: next });
  return (
    <section className="card" aria-label="Popular topics">
      <div className="bar">
        <strong>Popular topics</strong>
        <span className="pill">
          {topics.length} of {L.popularTopics}
        </span>
      </div>
      <p className="notice">
        The topics Today lists, in this order, each opening the practice list on its tag. With none here, Learn lists the patterns (below) most practised in the last 30 days. A topic with no published problem
        is left out. Shown while Practice is on.
      </p>
      {topics.length === 0 ? null : (
        <table>
          <thead>
            <tr>
              <th scope="col">Tag</th>
              <th scope="col">Shown as</th>
              <th scope="col">Order</th>
            </tr>
          </thead>
          <tbody>
            {topics.map((topic, i) => (
              <tr key={i}>
                <td>
                  <input
                    type="text"
                    aria-label={`Topic ${i + 1}: tag`}
                    spellCheck={false}
                    maxLength={L.word}
                    value={topic.tag}
                    onChange={(e) => set(replaced(topics, i, { ...topic, tag: e.target.value.trim().toLowerCase() }))}
                  />
                </td>
                <td>
                  <input
                    type="text"
                    aria-label={`Topic ${i + 1}: shown as`}
                    maxLength={L.topicLabel}
                    value={topic.label}
                    onChange={(e) => set(replaced(topics, i, { ...topic, label: e.target.value }))}
                  />
                </td>
                <td>
                  <Order name={`topic ${i + 1}`} index={i} count={topics.length} onMove={(by) => set(moved(topics, i, by))} onRemove={() => set(without(topics, i))} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <div className="row">
        <button type="button" className="secondary" disabled={topics.length >= L.popularTopics} onClick={() => set([...topics, { tag: "", label: "" }])}>
          Add a topic
        </button>
        {topics.length === 0 ? null : (
          <button type="button" className="secondary" onClick={() => set([])}>
            Let Learn pick
          </button>
        )}
      </div>
    </section>
  );
}

function Patterns({ draft, setDraft }: { readonly draft: Draft; readonly setDraft: SetDraft }) {
  const patterns = draft.patterns;
  const set = (next: readonly PatternSetting[]) => setDraft({ ...draft, patterns: next });
  const [open, setOpen] = useState(false);
  const isDefault = JSON.stringify(patterns) === JSON.stringify(DEFAULT_PATTERNS);
  return (
    <section className="card" aria-label="Patterns">
      <div className="bar">
        <strong>Patterns</strong>
        <span className="pill">
          {patterns.length} of {L.patterns}
        </span>
      </div>
      <p className="notice">
        The practice page groups problems by pattern: a problem is in a pattern when one of its tags is one of the pattern's words (a-z, 0-9 and -, comma between words). A pattern written in a problem
        itself comes first.
      </p>
      <div className="row">
        <button type="button" className="secondary" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "Hide the patterns" : "Edit the patterns"}
        </button>
        <button type="button" className="secondary" disabled={isDefault} onClick={() => set(DEFAULT_PATTERNS)}>
          Back to the default list
        </button>
      </div>
      {open ? (
        <>
          <table>
            <thead>
              <tr>
                <th scope="col">Name</th>
                <th scope="col">Tag words</th>
                <th scope="col">Order</th>
              </tr>
            </thead>
            <tbody>
              {patterns.map((pattern, i) => (
                <tr key={i}>
                  <td>
                    <input
                      type="text"
                      aria-label={`Pattern ${i + 1}: name`}
                      maxLength={L.patternName}
                      value={pattern.name}
                      onChange={(e) => set(replaced(patterns, i, { ...pattern, name: e.target.value }))}
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      aria-label={`Pattern ${i + 1}: tag words`}
                      spellCheck={false}
                      value={pattern.words.join(", ")}
                      onChange={(e) => set(replaced(patterns, i, { ...pattern, words: wordsOf(e.target.value) }))}
                      onBlur={() => set(replaced(patterns, i, { ...pattern, words: cleanWords(pattern.words) }))}
                    />
                  </td>
                  <td>
                    <Order name={`pattern ${i + 1}`} index={i} count={patterns.length} onMove={(by) => set(moved(patterns, i, by))} onRemove={() => set(without(patterns, i))} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="row">
            <button type="button" className="secondary" disabled={patterns.length >= L.patterns} onClick={() => set([...patterns, { name: "", words: [] }])}>
              Add a pattern
            </button>
          </div>
        </>
      ) : null}
    </section>
  );
}
