import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowDown, ArrowLeft, ArrowUp, Plus, Trash2 } from "lucide-react";
import type { PublicButton, PublicItem, PublicPage, PublicPageId, PublicSection, PublicSectionId, ReferralRules } from "@parikshaa/core/browser";
import type { ConsoleClient } from "../api.ts";
import { LearnPublicApi, type SavedPage } from "../learn-public-api.ts";
import { Gate, NEEDS, TwoStepBanner, type ContentCan } from "./content-kit.tsx";
import { SkeletonRows } from "./kit.tsx";
import { mayLeave, NONE, Preview, Refusal, useUnsaved, Words } from "./public-kit.tsx";

/**
 * One outside page's editor (lane H): its sections in order, each on or off, with a heading, words, up to two buttons and
 * its items; the words a search engine shows; the referral's numbers. Save keeps a draft; Publish puts the saved draft
 * out. The server checks everything and names what is wrong (core readPublicPage).
 */

export const PAGE_WORDS: Readonly<Record<PublicPageId, { readonly name: string; readonly note: string }>> = {
  landing: { name: "Landing page", note: "The first page a visitor sees. Sheets, numbers and stories are the site's own: a section with nothing real to show is left out." },
  blog: { name: "Blog front page", note: "The words above the posts, and the card beside them." },
  pricing: { name: "Pricing", note: "Plans and prices come from Commerce, Plus. Here are the words around them and the comparison." },
  "hall-of-fame": { name: "Hall of fame", note: "The words above the stories. Which stories show is in Community, Hall of fame." },
  terms: { name: "Terms", note: "The first words are a draft. Fill in every [to fill]: the page cannot be published while one is left." },
  privacy: { name: "Privacy policy", note: "The first words are a draft of what Learn keeps today. Fill in every [to fill]: the page cannot be published while one is left. When a new part of Learn is switched on, read this page again." },
  refund: { name: "Refund policy", note: "The first words are a draft. Fill in every [to fill]: the page cannot be published while one is left." },
  referral: { name: "Referral", note: "The words and the numbers. Publishing changes every invite code's discount; rewards already counted stay." },
};

/** The pages whose words bind the company: a lawyer reads them before they go out. */
const LEGAL: ReadonlySet<PublicPageId> = new Set(["terms", "privacy", "refund"]);

interface SectionWords {
  readonly name: string;
  readonly what: string;
  /** Which fields of an item this section draws; none: it has no items. */
  readonly items?: { readonly one: string; readonly tag?: string; readonly body?: string; readonly to?: string; readonly asked?: boolean; readonly code?: boolean; readonly cells?: boolean };
  readonly buttons?: boolean;
}
const SECTION: Readonly<Record<PublicSectionId, SectionWords>> = {
  hero: { name: "Top", what: "The main heading. On the landing page, four small cards below it; one that opens a Learn screen shows only while that screen is on.", buttons: true, items: { one: "Card", body: "Words", to: "Screen it is about" } },
  proof: { name: "Numbers", what: "Learners and problems solved, counted from the site and hidden while small (Learn settings). Items are links to your channels.", items: { one: "Link", to: "Address" } },
  numbers: { name: "What is here", what: "Four counts of the site's own: problems, timed rounds, labs, projects, then quiz questions and stages. One that is zero is left out." },
  tracks: { name: "Kinds of problems", what: "DSA, design, SQL, web, ML and forward deployed, each with its path and its first problems, live. One whose screen is off or empty is left out.", buttons: true },
  projects: { name: "Projects", what: "Seat Hold with some of its checks, and four more of the site's projects. Shown while Projects is on.", buttons: true },
  labs: { name: "Labs", what: "One small table to ask a question of. Shown while Labs is on and has a lab.", buttons: true },
  ai: { name: "Work with AI", what: "A few lines an AI wrote, one of them wrong: the visitor finds it. Shown while Work with AI is on.", buttons: true },
  battles: { name: "Battles", what: "A sample battle that plays itself. Shown while Battles is on.", buttons: true },
  plan: { name: "The plan", what: "The first problems of a study plan of the site's, as a learner sees them. Shown while My Prep is on.", buttons: true },
  moves: { name: "The plan moves", what: "A small plan that lays itself out again for holidays or an exam. Shown while My Prep is on.", buttons: true },
  courses: { name: "Courses", what: "Up to six of the site's published courses, live.", buttons: true },
  sahayak: { name: "Sahayak", what: "What Sahayak does, with a short example. It says Coming soon while the AI is not open.", buttons: true },
  rounds: { name: "Company rounds", what: "The companies the site has timed rounds in the style of. Shown while Mock Interview is on." },
  subjects: { name: "Aptitude and core CS", what: "The sections with questions, counted from the site." },
  contest: { name: "Next contest", what: "The next contest with its countdown. No contest coming up: no section." },
  stages: { name: "The stages", what: "The main course's stages with how many problems each has.", buttons: true },
  sheets: { name: "Sheets", what: "The site's published sheets, live.", buttons: true },
  demo: { name: "Workspace", what: "One small problem beside its code. Only the first item shows.", buttons: true, items: { one: "Problem", body: "Statement", to: "Screen it is about", code: true } },
  companies: { name: "Companies", what: "Questions under each company. List one only with a source for it. With the day it was asked, visitors can pick the last 30, 60 or 90 days. No question: no section.", items: { one: "Question", tag: "Company", body: "Where it is from", to: "Problem it opens", asked: true } },
  compare: { name: "Free and Plus", what: "What each has: yes, no, or a few words.", items: { one: "Feature", tag: "Kind", cells: true }, buttons: true },
  stories: { name: "Stories", what: "From the hall of fame: only learners who agreed." },
  features: { name: "Parts of Learn", what: "One card for each part. A card that opens a Learn screen shows only while that screen is on.", items: { one: "Part", body: "Words", to: "Screen it opens" }, buttons: true },
  free: { name: "Free now", what: "Shown only while no plan is sold (Commerce, Plus).", buttons: true },
  note: { name: "Why we built this", what: "Your own words, signed by the team. Write only what is true. Empty: no section." },
  clauses: { name: "Clauses", what: "Each heading with its words below it, in Markdown, in this order.", items: { one: "Clause", body: "Text" } },
  faq: { name: "Questions", what: "Each opens its answer. Search engines read these.", items: { one: "Question", tag: "Group", body: "Answer", to: "Screen it is about" } },
  cta: { name: "Closing", what: "The last call, with buttons.", buttons: true },
  callback: { name: "Callback", what: "A signed-in learner leaves their number. Turn it on only when someone rings back: the numbers are in Callback requests." },
  promo: { name: "Side card", what: "Beside the posts.", buttons: true },
  plans: { name: "Plans", what: "The plans on sale, from Commerce, Plus." },
  example: { name: "Worked sum", what: "Counted on the first plan on sale; no plan, no sum." },
  steps: { name: "Steps", what: "How it works, in order.", items: { one: "Step", body: "Words" } },
  terms: { name: "Rules", what: "What counts and what does not." },
};
const RULES: Readonly<Record<keyof ReferralRules, string>> = {
  friendPercent: "Off a friend's first plan, percent (1 to 50)",
  rewardPercent: "The inviter's share, percent of what is paid without GST (0 to 50)",
  holdDays: "Days before a reward is due (7 to 90)",
  newAccountDays: "A friend's account is at most this many days old (1 to 365)",
  monthlyCap: "Friends one link counts in a month (1 to 500)",
};
const EMPTY_ITEM: PublicItem = { tag: NONE, title: NONE, body: NONE, to: "", code: "", free: "", plus: "", asked: "" };
const EMPTY_BUTTON: PublicButton = { label: NONE, to: "practice" };
const TO_NOTE = "A Learn screen (practice, ml, sheet), an address on this site (/…) or https://…";

const swap = <T,>(list: readonly T[], i: number, by: -1 | 1): readonly T[] => {
  const out = [...list];
  [out[i], out[i + by]] = [out[i + by]!, out[i]!];
  return out;
};
const put = <T,>(list: readonly T[], i: number, next: T): readonly T[] => list.map((x, k) => (k === i ? next : x));
const without = <T,>(list: readonly T[], i: number): readonly T[] => list.filter((_, k) => k !== i);

function Order({ of, i, n, onMove }: { readonly of: string; readonly i: number; readonly n: number; readonly onMove: (by: -1 | 1) => void }) {
  return (
    <>
      <button type="button" className="quiet icon" aria-label={`Move ${of} up`} disabled={i === 0} onClick={() => onMove(-1)}>
        <ArrowUp aria-hidden="true" className="inline-icon" />
      </button>
      <button type="button" className="quiet icon" aria-label={`Move ${of} down`} disabled={i === n - 1} onClick={() => onMove(1)}>
        <ArrowDown aria-hidden="true" className="inline-icon" />
      </button>
    </>
  );
}

function Items({ section, words, onChange }: { readonly section: PublicSection; readonly words: NonNullable<SectionWords["items"]>; readonly onChange: (items: readonly PublicItem[]) => void }) {
  const { items } = section;
  return (
    <div className="lh-items">
      {items.map((item, i) => {
        const set = (patch: Partial<PublicItem>) => onChange(put(items, i, { ...item, ...patch }));
        const name = `${words.one} ${i + 1}`;
        return (
          <fieldset key={i} className="field">
            <legend>{name}</legend>
            <span className="row">
              <Order of={name} i={i} n={items.length} onMove={(by) => onChange(swap(items, i, by))} />
              <button type="button" className="quiet icon" aria-label={`Remove ${name}`} onClick={() => onChange(without(items, i))}>
                <Trash2 aria-hidden="true" className="inline-icon" />
              </button>
            </span>
            {words.tag === undefined ? null : <Words label={words.tag} value={item.tag} max={60} onChange={(tag) => set({ tag })} />}
            <Words label={words.one} value={item.title} max={160} onChange={(title) => set({ title })} />
            {words.body === undefined ? null : <Words label={words.body} value={item.body} max={1200} rows={3} onChange={(body) => set({ body })} />}
            {words.to === undefined ? null : (
              <label>
                {words.to}
                <input type="text" value={item.to} maxLength={300} onChange={(e) => set({ to: e.target.value })} />
                <small>{TO_NOTE}</small>
              </label>
            )}
            {words.asked === true ? (
              <label>
                Asked on (empty when nobody knows)
                <input type="date" value={item.asked} onChange={(e) => set({ asked: e.target.value })} />
              </label>
            ) : null}
            {words.code === true ? (
              <label>
                Code
                <textarea rows={6} className="lh-code" spellCheck={false} value={item.code} maxLength={1500} onChange={(e) => set({ code: e.target.value })} />
              </label>
            ) : null}
            {words.cells === true ? (
              <div className="lh-pair">
                <label>
                  Free (yes, no, or words)
                  <input type="text" value={item.free} maxLength={40} onChange={(e) => set({ free: e.target.value })} />
                </label>
                <label>
                  Plus (yes, no, or words)
                  <input type="text" value={item.plus} maxLength={40} onChange={(e) => set({ plus: e.target.value })} />
                </label>
              </div>
            ) : null}
          </fieldset>
        );
      })}
      <button type="button" className="secondary" disabled={items.length >= 60} onClick={() => onChange([...items, EMPTY_ITEM])}>
        <Plus aria-hidden="true" className="inline-icon" /> Add a {words.one.toLowerCase()}
      </button>
    </div>
  );
}

function Section({ section, i, n, onChange, onMove }: { readonly section: PublicSection; readonly i: number; readonly n: number; readonly onChange: (next: PublicSection) => void; readonly onMove: (by: -1 | 1) => void }) {
  const words = SECTION[section.id];
  return (
    <li className="lh-section">
      <div className="bar">
        <label className="check">
          <input type="checkbox" checked={section.on} aria-label={`Show ${words.name}`} onChange={(e) => onChange({ ...section, on: e.target.checked })} /> <strong>{words.name}</strong>
        </label>
        <span className={section.on ? "pill tone-ok" : "pill"}>{section.on ? "On" : "Off"}</span>
        <span className="grow" />
        <Order of={words.name} i={i} n={n} onMove={onMove} />
      </div>
      <p className="notice">{words.what}</p>
      <details>
        <summary>Edit {words.name}</summary>
        <Words label="Line above" value={section.eyebrow} max={60} onChange={(eyebrow) => onChange({ ...section, eyebrow })} />
        <Words label="Heading" value={section.title} max={140} onChange={(title) => onChange({ ...section, title })} />
        <Words label="Words, in Markdown" value={section.body} max={3000} rows={4} onChange={(body) => onChange({ ...section, body })} />
        {words.buttons === true ? (
          <div className="lh-items">
            {section.buttons.map((b, k) => (
              <fieldset key={k} className="field">
                <legend>Button {k + 1}</legend>
                <Words label="Label" value={b.label} max={40} onChange={(label) => onChange({ ...section, buttons: put(section.buttons, k, { ...b, label }) })} />
                <label>
                  Opens
                  <input type="text" value={b.to} maxLength={300} onChange={(e) => onChange({ ...section, buttons: put(section.buttons, k, { ...b, to: e.target.value }) })} />
                  <small>{TO_NOTE}</small>
                </label>
                <button type="button" className="quiet" aria-label={`Remove button ${k + 1}`} onClick={() => onChange({ ...section, buttons: without(section.buttons, k) })}>
                  Remove
                </button>
              </fieldset>
            ))}
            {section.buttons.length >= 2 ? null : (
              <button type="button" className="secondary" onClick={() => onChange({ ...section, buttons: [...section.buttons, EMPTY_BUTTON] })}>
                <Plus aria-hidden="true" className="inline-icon" /> Add a button
              </button>
            )}
          </div>
        ) : null}
        {words.items === undefined ? null : <Items section={section} words={words.items} onChange={(items) => onChange({ ...section, items })} />}
      </details>
    </li>
  );
}

export function PageEditor({ id, client, can, onBack }: { readonly id: PublicPageId; readonly client: ConsoleClient; readonly can: ContentCan; readonly onBack: () => void }) {
  const page = useQuery({ queryKey: ["practice", "public-page", id], queryFn: () => new LearnPublicApi(client).page(id), staleTime: Number.POSITIVE_INFINITY, gcTime: 0 });
  if (page.data === undefined)
    return (
      <section className="card" aria-label={PAGE_WORDS[id].name}>
        <button type="button" className="quiet" onClick={onBack}>
          <ArrowLeft aria-hidden="true" className="inline-icon" /> Landing and blog
        </button>
        {page.isError ? (
          <>
            <p className="error" role="alert">
              The page could not be read.
            </p>
            <button type="button" onClick={() => void page.refetch()}>
              Try again
            </button>
          </>
        ) : (
          <SkeletonRows rows={5} columns={2} label="Loading the page…" />
        )}
      </section>
    );
  return <Loaded start={page.data} client={client} can={can} onBack={onBack} />;
}

function Loaded({ start, client, can, onBack }: { readonly start: SavedPage; readonly client: ConsoleClient; readonly can: ContentCan; readonly onBack: () => void }) {
  const queries = useQueryClient();
  const { id } = start;
  const [saved, setSaved] = useState(start);
  const [draft, setDraft] = useState<PublicPage>(start.draft);
  const [said, setSaid] = useState("");
  const dirty = draft !== saved.draft;
  useUnsaved(dirty);
  const took = (next: SavedPage, words: string) => {
    setSaved(next);
    setDraft(next.draft);
    setSaid(words);
    void queries.invalidateQueries({ queryKey: ["practice", "public-pages"] });
  };
  const save = useMutation({ mutationFn: () => new LearnPublicApi(client).savePage(id, draft, saved.version), onSuccess: (next) => took(next, "Saved as a draft. Visitors still see what was published.") });
  const live = useMutation({
    mutationFn: (on: boolean) => new LearnPublicApi(client).setPageLive(id, on, saved.version),
    onSuccess: (next, on) => took(next, on ? "Published. Visitors see it within a minute, while its switch is on." : "Taken down."),
  });
  const busy = save.isPending || live.isPending;
  const change = (next: PublicPage) => {
    setDraft(next);
    setSaid("");
  };
  const up = saved.liveVersion !== null;
  return (
    <div className="lh-admin">
      <TwoStepBanner can={can} />
      <section className="card" aria-label={PAGE_WORDS[id].name}>
        <div className="bar">
          <button type="button" className="quiet" onClick={() => mayLeave(dirty) && onBack()}>
            <ArrowLeft aria-hidden="true" className="inline-icon" /> Landing and blog
          </button>
          <h2>{PAGE_WORDS[id].name}</h2>
          <span className={up ? "pill tone-ok" : "pill"}>{up ? (saved.liveVersion === saved.version ? "Published" : "Published, changed since") : "Not published"}</span>
          <span className="grow" />
          <Gate allowed={can.edit} needs={NEEDS.edit} disabled={busy || (!dirty && saved.version > 0)} onClick={() => save.mutate()}>
            {save.isPending ? "Saving…" : "Save draft"}
          </Gate>
          <Gate allowed={can.publish} needs={NEEDS.publish} disabled={busy || dirty || saved.version === 0 || saved.liveVersion === saved.version} onClick={() => live.mutate(true)}>
            Publish
          </Gate>
          {up ? (
            <Gate allowed={can.publish} needs={NEEDS.publish} className="secondary" disabled={busy} onClick={() => live.mutate(false)}>
              Take down
            </Gate>
          ) : null}
        </div>
        <p className="notice">{PAGE_WORDS[id].note}</p>
        {LEGAL.has(id) ? (
          <p className="notice">
            <strong>A lawyer must read this page before you publish it.</strong> The draft was not written by one.
          </p>
        ) : null}
        <p className="notice" role="status">
          {said !== "" ? said : dirty ? "Not saved yet." : ""}
        </p>
        <Refusal error={save.error ?? live.error} fallback="That did not go through. Try again." />
        {draft.referral === null ? null : (
          <fieldset className="field">
            <legend>Numbers</legend>
            {(Object.keys(RULES) as (keyof ReferralRules)[]).map((key) => (
              <label key={key}>
                {RULES[key]}
                <input type="number" step={1} value={Number.isNaN(draft.referral![key]) ? "" : draft.referral![key]} onChange={(e) => change({ ...draft, referral: { ...draft.referral!, [key]: e.target.valueAsNumber } })} />
              </label>
            ))}
          </fieldset>
        )}
        <ol className="lh-sections">
          {draft.sections.map((s, i) => (
            <Section
              key={s.id}
              section={s}
              i={i}
              n={draft.sections.length}
              onChange={(next) => change({ ...draft, sections: put(draft.sections, i, next) })}
              onMove={(by) => change({ ...draft, sections: swap(draft.sections, i, by) })}
            />
          ))}
        </ol>
        <fieldset className="field">
          <legend>Search and link previews</legend>
          <Words label="Title" value={draft.seo.title} max={70} onChange={(title) => change({ ...draft, seo: { ...draft.seo, title } })} />
          <Words label="Description" value={draft.seo.description} max={180} rows={2} onChange={(description) => change({ ...draft, seo: { ...draft.seo, description } })} />
          <small>Empty: the page's own heading and first words.</small>
        </fieldset>
      </section>
      {id === "referral" ? null : <Preview client={client} kind={id} draft={draft} />}
    </div>
  );
}
