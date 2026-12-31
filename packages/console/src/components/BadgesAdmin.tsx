import { useId, useState, type FormEvent } from "react";
import { useQuery } from "@tanstack/react-query";
import { TabPanel, Tabs } from "@parikshaa/brand/ui";
import { BadgeMark } from "@parikshaa/brand/engage";
import type { BadgeCategory, BadgeDraft, BadgeRule, BadgeTone, EngageRules } from "@parikshaa/core/browser";
import { LearnBadgesApi, shortDate, type BadgesView, type FoundLearner, type LearnerEngagement, type StaffBadge, type StreakFix } from "../learn-badges-api.ts";
import { Gate } from "./content-kit.tsx";
import { EmptyState } from "./kit.tsx";
import { ArtPicker, engageOf, NumberField, Problems, Read, ReasonForm, trimmed, useSave, WordsFields } from "./engage-kit.tsx";
import type { LaneTabProps } from "./lane-tabs.tsx";
import type { Allowed } from "./content-kit.tsx";
import { Award, UserSearch } from "lucide-react";

/**
 * Badges and streaks (lane A, TP2-PLAN §12.4, §12.6): the badge catalogue, what keeps a day, and one learner's streak and
 * badges, to put right. The owner's (`engage:manage`), with two-step sign-in; every save is in the audit log.
 */
type Page = "badges" | "rules" | "learner";
const PAGES: readonly { readonly id: Page; readonly label: string }[] = [
  { id: "badges", label: "Badges" },
  { id: "rules", label: "Streak rules" },
  { id: "learner", label: "One learner" },
];
const OWNER = "the owner";

export function BadgesAdmin({ client, can }: LaneTabProps) {
  const id = useId();
  const [page, setPage] = useState<Page>("badges");
  const may = engageOf(can);
  const api = new LearnBadgesApi(client);
  const query = useQuery({ queryKey: ["engage", "badges"], queryFn: api.badges, enabled: may === "yes" });
  return (
    <section className="card la-admin" aria-labelledby={id}>
      <h2 id={id}>Badges and streaks</h2>
      {may !== "yes" ? (
        <Gate allowed={may} needs={OWNER} className="la-fit">
          Open badges
        </Gate>
      ) : (
        <>
          <Tabs label="Badges and streaks" idBase={id} items={PAGES} value={page} onChange={setPage} />
          <TabPanel idBase={id} id={page} value={page}>
            {page === "learner" ? <OneLearner api={api} badges={query.data?.badges ?? []} /> : <Read query={query} label="badges">{(data) => (page === "badges" ? <Catalogue api={api} data={data} may={may} /> : <Rules key={data.rulesVersion} api={api} data={data} />)}</Read>}
          </TabPanel>
        </>
      )}
    </section>
  );
}

/** One learner's streak and badges, from their row in Learners (Practice.tsx). */
export function LearnerEngagement({ client, can, who, onBack }: LaneTabProps & { readonly who: FoundLearner; readonly onBack: () => void }) {
  const may = engageOf(can);
  const api = new LearnBadgesApi(client);
  const badges = useQuery({ queryKey: ["engage", "badges"], queryFn: api.badges, enabled: may === "yes" });
  return (
    <section className="card la-admin" aria-label={`${who.name}: streak and badges`}>
      {may === "yes" ? (
        <LearnerPanel api={api} who={who} badges={badges.data?.badges ?? []} onBack={onBack} back="← All learners" />
      ) : (
        <div className="row">
          <Gate allowed={may} needs={OWNER} className="la-fit">
            Open streak and badges
          </Gate>
          <button type="button" className="secondary" onClick={onBack}>
            Back
          </button>
        </div>
      )}
    </section>
  );
}

// --- the catalogue -------------------------------------------------------------------------------------------------------

const GROUPS: readonly (readonly [BadgeCategory, string])[] = [
  ["consistency", "Consistency"],
  ["solving", "Problem solving"],
  ["courses", "Courses"],
  ["taking-part", "Taking part"],
];

export function ruleText(rule: BadgeRule): string {
  switch (rule.type) {
    case "streak":
      return `${rule.days} days in one streak`;
    case "solved":
      return `${rule.count} ${[rule.difficulty, rule.subject === "sql" ? "SQL" : rule.subject === "dsa" ? "DSA" : undefined].filter(Boolean).join(" ")} ${rule.count === 1 ? "problem" : "problems"} solved${rule.tag === undefined ? "" : `, tagged ${rule.tag}`}`.replace(/ {2}/g, " ");
    case "patterns":
      return `${rule.each} problems in each of ${rule.patterns} patterns`;
    case "lessons":
      return `${rule.count} lessons finished`;
    case "course":
      return `The course or sheet "${rule.slug}" finished`;
    case "courses":
      return `${rule.count} ${rule.count === 1 ? "course" : "courses"} finished`;
    case "potd":
      return `${rule.count} ${rule.count === 1 ? "problem" : "problems"} of the day, on the day`;
    case "contests":
      return `${rule.count} rated ${rule.count === 1 ? "contest" : "contests"}`;
    case "contest_rank":
      return `Rank ${rule.rank} or better among ${rule.field} or more`;
    case "rating":
      return `A contest rating of ${rule.rating}`;
    case "experiences":
      return `${rule.count} interview ${rule.count === 1 ? "experience" : "experiences"} published`;
    case "hand":
      return "Given by hand, or by a milestone";
  }
}

const numberOf = (rule: BadgeRule): number | undefined => {
  const n = rule.type === "streak" ? rule.days : "count" in rule ? rule.count : rule.type === "rating" ? rule.rating : undefined;
  return n === undefined || n < 2 ? undefined : n;
};
const draftOf = (b: StaffBadge): BadgeDraft => ({ category: b.category, rule: b.rule, title: b.title, line: b.line, translations: b.translations, art: b.art, tone: b.tone, enabled: b.enabled });
const NEW: BadgeDraft = { category: "solving", rule: { type: "solved", count: 25 }, title: "", line: "", translations: {}, art: "star", tone: "tick", enabled: true };

function Catalogue({ api, data, may }: { readonly api: LearnBadgesApi; readonly data: BadgesView; readonly may: Allowed }) {
  const [open, setOpen] = useState<StaffBadge | "new" | null>(null);
  const [saidNow, setSaid] = useState("");
  const { save: order, problems } = useSave((v: { category: BadgeCategory; ids: readonly string[] }) => api.orderBadges(v.category, v.ids), () => setSaid("Order saved."));
  if (open !== null)
    return (
      <BadgeEditor
        api={api}
        badge={open === "new" ? null : open}
        onClose={(words) => {
          setOpen(null);
          setSaid(words);
        }}
      />
    );
  const move = (group: readonly StaffBadge[], from: number, by: number) => {
    const ids = group.map((b) => b.id);
    const [id] = ids.splice(from, 1);
    ids.splice(from + by, 0, id!);
    order.mutate({ category: group[0]!.category, ids });
  };
  return (
    <div className="la-stack">
      <div className="bar">
        <p className="notice grow">A learner earns a badge once and keeps it, whatever its rule becomes. One added or changed reaches everyone who meets it within the hour.</p>
        <Gate allowed={may} needs={OWNER} onClick={() => setOpen("new")}>
          Add a badge
        </Gate>
      </div>
      <p role="status" className="la-said">
        {saidNow}
      </p>
      <Problems of={problems} />
      {GROUPS.map(([category, name]) => {
        const group = data.badges.filter((b) => b.category === category);
        return (
          <section key={category} aria-label={name}>
            <h3>{name}</h3>
            <ul className="la-rows">
              {group.map((b, i) => (
                <li key={b.id} className={b.enabled ? undefined : "la-off"}>
                  <BadgeMark art={b.art} tone={b.tone} number={numberOf(b.rule)} earned={b.enabled} size={48} />
                  <div className="grow">
                    <strong>{b.title}</strong> {b.enabled ? null : <span className="pill">Off</span>}
                    <p className="notice">
                      {ruleText(b.rule)} · {b.holders === 1 ? "1 learner has it" : `${b.holders} learners have it`}
                    </p>
                  </div>
                  <span className="row">
                    <button type="button" className="quiet" aria-label={`Move ${b.title} up`} disabled={i === 0 || order.isPending} onClick={() => move(group, i, -1)}>
                      ↑
                    </button>
                    <button type="button" className="quiet" aria-label={`Move ${b.title} down`} disabled={i === group.length - 1 || order.isPending} onClick={() => move(group, i, 1)}>
                      ↓
                    </button>
                    <button type="button" className="secondary" aria-label={`Edit ${b.title}`} onClick={() => setOpen(b)}>
                      Edit
                    </button>
                  </span>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

const TYPES: readonly (readonly [BadgeRule["type"], string, BadgeRule])[] = [
  ["streak", "Days in one streak", { type: "streak", days: 7 }],
  ["solved", "Problems solved", { type: "solved", count: 25 }],
  ["patterns", "Problems in several patterns", { type: "patterns", patterns: 5, each: 3 }],
  ["lessons", "Lessons finished", { type: "lessons", count: 10 }],
  ["course", "One course or sheet finished", { type: "course", slug: "" }],
  ["courses", "Courses finished", { type: "courses", count: 1 }],
  ["potd", "Problems of the day, on the day", { type: "potd", count: 5 }],
  ["contests", "Rated contests", { type: "contests", count: 1 }],
  ["contest_rank", "A place in a contest", { type: "contest_rank", rank: 10, field: 50 }],
  ["rating", "A contest rating", { type: "rating", rating: 1600 }],
  ["experiences", "Interview experiences published", { type: "experiences", count: 1 }],
  ["hand", "Given by hand, or by a milestone", { type: "hand" }],
];
const FIELD_NAMES: Readonly<Record<string, string>> = { days: "Days", count: "How many", patterns: "Patterns", each: "Problems in each", rank: "Rank or better", field: "People in the contest, at least", rating: "Rating" };

function RuleFields({ rule, onChange }: { readonly rule: BadgeRule; readonly onChange: (rule: BadgeRule) => void }) {
  const values = rule as unknown as Readonly<Record<string, unknown>>;
  const set = (key: string, value: unknown) => {
    const next: Record<string, unknown> = { ...values, [key]: value };
    if (value === "") delete next[key];
    onChange(next as unknown as BadgeRule);
  };
  return (
    <div className="la-pair">
      <label>
        Earned by
        <select value={rule.type} onChange={(e) => onChange(TYPES.find(([type]) => type === e.target.value)![2])}>
          {TYPES.map(([type, label]) => (
            <option key={type} value={type}>
              {label}
            </option>
          ))}
        </select>
      </label>
      {Object.keys(values)
        .filter((key) => typeof values[key] === "number")
        .map((key) => (
          <NumberField key={key} label={FIELD_NAMES[key] ?? key} value={values[key] as number} min={1} max={100_000} onChange={(v) => set(key, v)} />
        ))}
      {rule.type !== "solved" ? null : (
        <>
          <label>
            Difficulty
            <select value={rule.difficulty ?? ""} onChange={(e) => set("difficulty", e.target.value)}>
              <option value="">Any</option>
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </label>
          <label>
            Subject
            <select value={rule.subject ?? ""} onChange={(e) => set("subject", e.target.value)}>
              <option value="">Any</option>
              <option value="dsa">DSA</option>
              <option value="sql">SQL</option>
            </select>
          </label>
          <label>
            Tag (optional)
            <input value={rule.tag ?? ""} placeholder="dynamic-programming" onChange={(e) => set("tag", e.target.value.trim())} />
          </label>
        </>
      )}
      {rule.type !== "course" ? null : (
        <label>
          The course&apos;s address
          <input value={rule.slug} placeholder="track-cpp" onChange={(e) => onChange({ type: "course", slug: e.target.value.trim() })} />
          <small>The last part of its page&apos;s address.</small>
        </label>
      )}
    </div>
  );
}

function BadgeEditor({ api, badge, onClose }: { readonly api: LearnBadgesApi; readonly badge: StaffBadge | null; readonly onClose: (said: string) => void }) {
  const [draft, setDraft] = useState<BadgeDraft>(badge === null ? NEW : draftOf(badge));
  const { save, problems } = useSave((value: BadgeDraft) => api.saveBadge(badge?.id ?? null, value, badge?.version ?? 0), () => onClose("Badge saved."));
  const submit = (e: FormEvent) => {
    e.preventDefault();
    save.mutate(trimmed(draft));
  };
  return (
    <form className="la-stack" aria-label={badge === null ? "Add a badge" : `Edit ${badge.title}`} onSubmit={submit}>
      <div className="bar">
        <button type="button" className="quiet" onClick={() => onClose("")}>
          ← All badges
        </button>
      </div>
      <div className="la-preview" aria-hidden="true">
        <BadgeMark art={draft.art} tone={draft.tone} number={numberOf(draft.rule)} earned size={96} />
        <BadgeMark art={draft.art} tone={draft.tone} number={numberOf(draft.rule)} earned={false} size={96} />
      </div>
      <WordsFields value={draft} onChange={(w) => setDraft({ ...draft, ...w })} />
      <label>
        Group
        <select value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value as BadgeCategory })}>
          {GROUPS.map(([id, name]) => (
            <option key={id} value={id}>
              {name}
            </option>
          ))}
        </select>
      </label>
      <RuleFields rule={draft.rule} onChange={(rule) => setDraft({ ...draft, rule })} />
      {badge === null || badge.holders === 0 ? null : <p className="notice">{badge.holders === 1 ? "The learner who has it keeps it" : `The ${badge.holders} learners who have it keep it`}, whatever you change here.</p>}
      <ArtPicker value={draft.art} tone={draft.tone} onChange={(art) => setDraft({ ...draft, art })} />
      <label>
        Ink
        <select value={draft.tone} onChange={(e) => setDraft({ ...draft, tone: e.target.value as BadgeTone })}>
          <option value="pen">Blue</option>
          <option value="tick">Green</option>
          <option value="coin">Gold</option>
          <option value="ink">Grey</option>
        </select>
      </label>
      <label className="check">
        <input type="checkbox" checked={draft.enabled} onChange={(e) => setDraft({ ...draft, enabled: e.target.checked })} /> On: learners see it and can earn it
      </label>
      <Problems of={problems} />
      <div className="row">
        <button type="submit" disabled={save.isPending}>
          Save badge
        </button>
        <button type="button" className="secondary" onClick={() => onClose("")}>
          Cancel
        </button>
      </div>
    </form>
  );
}

// --- the rules ---------------------------------------------------------------------------------------------------------------

function Rules({ api, data }: { readonly api: LearnBadgesApi; readonly data: BadgesView }) {
  const [rules, setRules] = useState<EngageRules>(data.rules);
  const [done, setDone] = useState(false);
  const { save, problems } = useSave((value: EngageRules) => api.saveRules(value, data.rulesVersion), () => setDone(true));
  const set = (change: Partial<EngageRules>) => {
    setDone(false);
    setRules({ ...rules, ...change });
  };
  const check = (key: "lesson" | "revision" | "lateDayOff", words: string) => (
    <label className="check">
      <input type="checkbox" checked={rules[key]} onChange={(e) => set({ [key]: e.target.checked })} /> {words}
    </label>
  );
  return (
    <form
      className="la-stack"
      aria-label="Streak rules"
      onSubmit={(e) => {
        e.preventDefault();
        save.mutate({ ...rules, rewardsNote: rules.rewardsNote.trim() });
      }}
    >
      <h3>What keeps a day</h3>
      <p className="notice">A new problem solved always does. A change holds from now on: days already kept stay.</p>
      {check("lesson", "A lesson finished for the first time")}
      {check("revision", "A problem solved again after a week, at most three times each")}
      <NumberField label="Quiz questions right in a day (0: quizzes do not count)" value={rules.quizRight} min={0} max={50} onChange={(quizRight) => set({ quizRight })} />
      <NumberField label="Lab activities right in a day, without our answer (0: labs do not count)" value={rules.labRight} min={0} max={30} onChange={(labRight) => set({ labRight })} />
      <p className="notice">A lab finished keeps the day too, while labs count.</p>
      {check("lateDayOff", "A day off may be taken for yesterday, until midnight")}
      <p className="notice">How many days off a month has, and what each step pays, are in Learn settings.</p>
      <h3>Rewards</h3>
      <NumberField label="Days old an account must be to claim an item" value={rules.minAccountDays} min={0} max={365} onChange={(minAccountDays) => set({ minAccountDays })} />
      <NumberField label="Days an address is kept after the parcel goes" value={rules.addressKeepDays} min={7} max={180} onChange={(addressKeepDays) => set({ addressKeepDays })} />
      <label>
        The line above the rewards (empty: Learn&apos;s own)
        <textarea rows={2} maxLength={300} value={rules.rewardsNote} onChange={(e) => set({ rewardsNote: e.target.value })} />
      </label>
      <Problems of={problems} />
      <div className="row">
        <button type="submit" disabled={save.isPending}>
          Save rules
        </button>
        <span role="status">{done ? "Saved." : ""}</span>
      </div>
    </form>
  );
}

// --- one learner ----------------------------------------------------------------------------------------------------------------

function OneLearner({ api, badges }: { readonly api: LearnBadgesApi; readonly badges: readonly StaffBadge[] }) {
  const [q, setQ] = useState("");
  const [asked, setAsked] = useState("");
  const [who, setWho] = useState<FoundLearner | null>(null);
  const found = useQuery({ queryKey: ["engage", "find", asked], queryFn: () => api.find(asked), enabled: asked.length >= 2 });
  return (
    <div className="la-stack">
      <form
        className="row"
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          setWho(null);
          setAsked(q.trim());
        }}
      >
        <label className="grow">
          A learner&apos;s email, or the start of their name
          <input type="search" value={q} minLength={2} maxLength={120} onChange={(e) => setQ(e.target.value)} />
        </label>
        <button type="submit" disabled={q.trim().length < 2}>
          Find
        </button>
      </form>
      {who !== null ? (
        <LearnerPanel key={who.id} api={api} who={who} badges={badges} onBack={() => setWho(null)} />
      ) : asked === "" ? (
        <EmptyState icon={UserSearch} compact>
          Find a learner to see their streak and badges, and to put something right.
        </EmptyState>
      ) : (
        <Read query={found} label="learners">
          {(list) =>
            list.length === 0 ? (
              <p className="notice">No learner matches that.</p>
            ) : (
              <ul className="la-rows">
                {list.map((l) => (
                  <li key={l.id}>
                    <div className="grow">
                      <strong>{l.name}</strong>
                      <p className="notice">{l.email}</p>
                    </div>
                    <button type="button" className="secondary" aria-label={`Open ${l.name}, ${l.email}`} onClick={() => setWho(l)}>
                      Open
                    </button>
                  </li>
                ))}
              </ul>
            )
          }
        </Read>
      )}
    </div>
  );
}

const KIND: Readonly<Record<string, string>> = { solve: "solved a problem", revision: "revised a problem", quiz: "quiz questions", lab: "worked in a lab", lesson: "finished a lesson", history: "kept (before the ledger)", day_off: "day off", staff_counted: "counted by our team", staff_kept: "kept by our team", removed: "taken out by our team", none: "nothing" };
const dayWords = (d: LearnerEngagement["days"][number]) => KIND[d.kind === "practice" ? (d.way ?? "history") : d.kind]!;
const ORDER_WORDS = { checking: "being checked", approved: "to send", sent: "sent", taken_back: "taken back", refused: "refused" } as const;
const SOURCE = { rule: "earned", history: "earned earlier", milestone: "from a milestone", staff: "given" } as const;

function LearnerPanel({ api, who, badges, onBack, back = "← Results" }: { readonly back?: string; readonly api: LearnBadgesApi; readonly who: FoundLearner; readonly badges: readonly StaffBadge[]; readonly onBack: () => void }) {
  const query = useQuery({ queryKey: ["engage", "learner", who.id], queryFn: () => api.learner(who.id) });
  type Step = { readonly kind: "day"; readonly day: string } | { readonly kind: "give" } | { readonly kind: "take"; readonly badge: string; readonly title: string };
  const [step, setStep] = useState<Step | null>(null);
  const [to, setTo] = useState<StreakFix>("count");
  const [give, setGive] = useState("");
  const [words, setWords] = useState("");
  const { save, problems } = useSave(
    (reason: string): Promise<void> => (step?.kind === "day" ? api.fixDay(who.id, step.day, to, reason) : step?.kind === "give" ? api.give(who.id, give, reason) : api.takeBack(who.id, (step as { badge: string }).badge, reason)),
    () => {
      setWords("Done. The learner sees it on their next visit.");
      setStep(null);
    },
  );
  const ask = (next: Step) => {
    save.reset();
    setWords("");
    setStep(next);
  };
  return (
    <div className="la-stack">
      <div className="bar">
        <button type="button" className="quiet" onClick={onBack}>
          {back}
        </button>
        <strong>{who.name}</strong>
        <span className="notice">{who.email}</span>
      </div>
      <p role="status" className="la-said">
        {words}
      </p>
      <Read query={query} label="learner">
        {(l) => {
          const held = new Set(l.badges.filter((b) => b.revokedAt === null).map((b) => b.badgeId));
          const spare = badges.filter((b) => !held.has(b.id));
          const picked = step?.kind === "day" ? l.days.find((d) => d.day === step.day)! : null;
          return (
            <>
              <section aria-label="Streak">
                <h3>
                  {l.streak.current} {l.streak.current === 1 ? "day" : "days"} now, best {l.streak.longest}
                </h3>
                <p className="notice">The last 60 days. Choose one before today to correct it.</p>
                <div className="la-days" role="group" aria-label="The last 60 days">
                  {l.days.map((d) => (
                    <button key={d.day} type="button" className={`la-day la-day-${d.kind}`} disabled={d.day === l.today} aria-label={`${shortDate(d.day)}: ${dayWords(d)}`} title={`${shortDate(d.day)}: ${dayWords(d)}`} aria-pressed={picked?.day === d.day} onClick={() => ask({ kind: "day", day: d.day })}>
                      {Number(d.day.slice(8))}
                    </button>
                  ))}
                </div>
                {picked === null ? null : (
                  <ReasonForm title={`Correct ${shortDate(picked.day)}`} note={`Now: ${dayWords(picked)}${picked.note === null ? "" : `. ${picked.setBy}: "${picked.note}"`}. A correction may reach a milestone, which pays. Taking a day out never takes coins, badges or orders back.`} action="Correct the day" busy={save.isPending} problems={problems} onCancel={() => setStep(null)} onSubmit={(r) => save.mutate(r)}>
                    <label>
                      Make it
                      <select value={to} onChange={(e) => setTo(e.target.value as StreakFix)}>
                        <option value="count">A day that counts</option>
                        <option value="keep">Kept, without counting (as a day off)</option>
                        <option value="remove">Taken out, as if missed</option>
                        <option value="restore">What the learner did themselves</option>
                      </select>
                    </label>
                  </ReasonForm>
                )}
              </section>
              <section aria-label="Badges">
                <div className="bar">
                  <h3 className="grow">Badges</h3>
                  <button
                    type="button"
                    className="secondary"
                    disabled={spare.length === 0}
                    onClick={() => {
                      setGive(spare[0]!.id);
                      ask({ kind: "give" });
                    }}
                  >
                    Give a badge
                  </button>
                </div>
                {step?.kind !== "give" ? null : (
                  <ReasonForm title="Give a badge" action="Give it" busy={save.isPending} problems={problems} onCancel={() => setStep(null)} onSubmit={(r) => save.mutate(r)}>
                    <label>
                      Badge
                      <select value={give} onChange={(e) => setGive(e.target.value)}>
                        {spare.map((b) => (
                          <option key={b.id} value={b.id}>
                            {b.title}
                          </option>
                        ))}
                      </select>
                    </label>
                  </ReasonForm>
                )}
                {step?.kind !== "take" ? null : <ReasonForm title={`Take back ${step.title}`} note="Its rule will not give it again. You may give it back by hand." action="Take it back" busy={save.isPending} problems={problems} onCancel={() => setStep(null)} onSubmit={(r) => save.mutate(r)} />}
                {l.badges.length === 0 ? (
                  <EmptyState icon={Award} compact>
                    No badges yet.
                  </EmptyState>
                ) : (
                  <ul className="la-rows">
                    {l.badges.map((b) => (
                      <li key={b.badgeId} className={b.revokedAt === null ? undefined : "la-off"}>
                        <div className="grow">
                          <strong>{b.title}</strong>
                          <p className="notice">{b.revokedAt === null ? `${SOURCE[b.source]} ${shortDate(b.earnedAt)}${b.givenBy === null ? "" : ` by ${b.givenBy}: ${b.reason}`}` : `taken back ${shortDate(b.revokedAt)}: ${b.revokeReason}`}</p>
                        </div>
                        {b.revokedAt !== null ? null : (
                          <button type="button" className="quiet" aria-label={`Take back ${b.title}`} onClick={() => ask({ kind: "take", badge: b.badgeId, title: b.title })}>
                            Take back
                          </button>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
              <section aria-label="Milestones and orders">
                <h3>Milestones and orders</h3>
                {l.milestones.length + l.orders.length === 0 ? <p className="notice">None yet.</p> : null}
                <ul className="la-plain">
                  {l.milestones.map((m) => (
                    <li key={m.milestoneId}>
                      {m.title}, {shortDate(m.reachedOn)}: {m.source === "history" ? "passed before milestones began, nothing paid" : `${m.coinsPaid} coins${m.daysOffPaid === 0 ? "" : `, ${m.daysOffPaid} ${m.daysOffPaid === 1 ? "day" : "days"} off`}`}
                    </li>
                  ))}
                  {l.orders.map((o) => (
                    <li key={o.id}>
                      {o.title}, {shortDate(o.createdAt)}: {ORDER_WORDS[o.state]}
                    </li>
                  ))}
                </ul>
              </section>
            </>
          );
        }}
      </Read>
    </div>
  );
}
