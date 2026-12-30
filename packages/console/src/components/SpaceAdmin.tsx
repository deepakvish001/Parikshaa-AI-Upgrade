import { useEffect, useState, type FormEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowDown, ArrowUp } from "lucide-react";
import type { CompanyWindow } from "@parikshaa/core/browser";
import { ConsoleError } from "../api.ts";
import { LearnSpaceApi, type OpenedProfile, type ProfileSectionId, type Recipe, type SmartRule, type SpaceSettings, type SpaceView } from "../learn-space-api.ts";
import { Gate } from "./content-kit.tsx";
import { SkeletonRows } from "./kit.tsx";
import type { LaneTabProps } from "./lane-tabs.tsx";
import "./learn-space.css";

/**
 * "Lists and profiles" (lane D; docs/learn/launch/tp-all/SEAM.md, migration 0110): what Learn's profile, lists, posts,
 * companies and interview experiences pages show and say; the smart lists learners may start from; and the profiles
 * learners opened, which a moderator can hide. The pages themselves, public profiles and smart lists are switched on in
 * "Learn settings"; write-ups are read in Experiences, companies and their reports in Companies.
 */

const SECTIONS: Readonly<Record<ProfileSectionId, string>> = {
  proof: "Verified solves and the Pramaan Score (the page at /u/<username>)",
  contests: "Contests and rating (the page at /u/<username>)",
  consistency: "Consistency: the year's days, contests ringed",
  badges: "Badges",
  built: "Projects done here, with their points (the page at /u/<username>)",
  projects: "Projects they list themselves",
  progress: "Problems solved, by level",
  topics: "Problems solved, by topic",
  skills: "Skills",
  work: "Work",
  education: "Studies",
  coding: "Coding profiles (links)",
  social: "Social links",
  other: "Other links",
};
const WINDOWS: readonly (readonly [CompanyWindow, string])[] = [
  ["30", "30 days"],
  ["60", "60 days"],
  ["90", "90 days"],
  ["all", "All time"],
];
const failure = (error: unknown, fallback: string) =>
  error instanceof ConsoleError ? (error.code === "stale" ? "Someone else saved these settings since you opened them. Reload to see theirs, then make your change again." : (error.detail ?? fallback)) : fallback;
const lines = (text: string) =>
  text
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l !== "");
/** An item one place up or down. */
function moved<T>(items: readonly T[], index: number, by: -1 | 1): readonly T[] {
  const next = [...items];
  const [item] = next.splice(index, 1);
  next.splice(index + by, 0, item!);
  return next;
}

function Move({ name, index, last, onMove }: { readonly name: string; readonly index: number; readonly last: boolean; readonly onMove: (by: -1 | 1) => void }) {
  return (
    <span className="row">
      <button type="button" className="quiet icon" aria-label={`Move ${name} up`} title="Move up" disabled={index === 0} onClick={() => onMove(-1)}>
        <ArrowUp aria-hidden="true" className="inline-icon" />
      </button>
      <button type="button" className="quiet icon" aria-label={`Move ${name} down`} title="Move down" disabled={last} onClick={() => onMove(1)}>
        <ArrowDown aria-hidden="true" className="inline-icon" />
      </button>
    </span>
  );
}

export function SpaceAdmin({ client, can }: LaneTabProps) {
  const api = new LearnSpaceApi(client);
  const view = useQuery({ queryKey: ["practice", "space"], queryFn: () => api.view() });
  return (
    <div className="ld-admin">
      {view.isError ? (
        <section className="card" aria-label="Lists and profiles">
          <p className="error" role="alert">
            {failure(view.error, "These settings could not be read.")}
          </p>
          <button type="button" onClick={() => void view.refetch()}>
            Try again
          </button>
        </section>
      ) : view.data === undefined ? (
        <section className="card">
          <SkeletonRows rows={6} columns={3} label="Loading lists and profiles…" />
        </section>
      ) : (
        <>
          <Pages view={view.data} api={api} canManage={can.manage} />
          <Recipes view={view.data} api={api} canManage={can.manage} client={client} />
        </>
      )}
      <Opened api={api} moderate={can.desk?.moderate ?? "no"} />
    </div>
  );
}

function Pages({ view, api, canManage }: { readonly view: SpaceView; readonly api: LearnSpaceApi; readonly canManage: boolean }) {
  const queryClient = useQueryClient();
  const [draft, setDraft] = useState<SpaceSettings>(view.config);
  // What is typed in the two boxes of lines, blank lines on the way included.
  const [rounds, setRounds] = useState(view.config.experiences.rounds.join("\n"));
  const [guide, setGuide] = useState(view.config.experiences.guide.join("\n"));
  useEffect(() => {
    setDraft(view.config);
    setRounds(view.config.experiences.rounds.join("\n"));
    setGuide(view.config.experiences.guide.join("\n"));
  }, [view.version, view.config]);
  const next: SpaceSettings = { ...draft, experiences: { ...draft.experiences, rounds: lines(rounds), guide: lines(guide) } };
  const save = useMutation({ mutationFn: () => api.save(next, view.version), onSuccess: (saved) => queryClient.setQueryData(["practice", "space"], saved) });
  const changed = JSON.stringify(next) !== JSON.stringify(view.config);
  const ready = changed && next.companies.windows.length > 0 && next.experiences.rounds.length > 0;
  const { profile, companies, experiences } = draft;
  const setCompanies = (to: Partial<SpaceSettings["companies"]>) => setDraft({ ...draft, companies: { ...companies, ...to } });
  const setExperiences = (to: Partial<SpaceSettings["experiences"]>) => setDraft({ ...draft, experiences: { ...experiences, ...to } });
  const setWindow = (w: CompanyWindow, on: boolean) => {
    const windows = WINDOWS.map(([id]) => id).filter((id) => (id === w ? on : companies.windows.includes(id)));
    setCompanies({ windows, first: windows.includes(companies.first) ? companies.first : (windows[0] ?? companies.first) });
  };
  return (
    <form
      onSubmit={(e: FormEvent) => {
        e.preventDefault();
        if (ready) save.mutate();
      }}
    >
      <fieldset disabled={!canManage || save.isPending} className="ld-admin">
        <section className="card" aria-label="Profile page">
          <div className="bar">
            <strong>Profile page</strong>
          </div>
          <p className="notice">
            A learner always sees their own profile alone. Others see it only while Public profiles is on in Learn settings and the learner opened it. A section off
            here shows to nobody. Consistency, badges (while Achievements is on) and projects stand in the wide column; the rest beside them.
          </p>
          <label>
            Line at the top
            <input type="text" maxLength={200} value={profile.intro} onChange={(e) => setDraft({ ...draft, profile: { ...profile, intro: e.target.value } })} />
          </label>
          <table>
            <thead>
              <tr>
                <th scope="col">Section</th>
                <th scope="col">Shown</th>
                <th scope="col">Order</th>
              </tr>
            </thead>
            <tbody>
              {profile.sections.map((s, i) => (
                <tr key={s.id}>
                  <th scope="row">{SECTIONS[s.id]}</th>
                  <td>
                    <input
                      type="checkbox"
                      aria-label={`${SECTIONS[s.id]}: shown`}
                      checked={s.on}
                      onChange={(e) => setDraft({ ...draft, profile: { ...profile, sections: profile.sections.map((x) => (x.id === s.id ? { ...x, on: e.target.checked } : x)) } })}
                    />
                  </td>
                  <td>
                    <Move name={SECTIONS[s.id]} index={i} last={i === profile.sections.length - 1} onMove={(by) => setDraft({ ...draft, profile: { ...profile, sections: moved(profile.sections, i, by) } })} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="card" aria-label="Companies page">
          <div className="bar">
            <strong>Companies page</strong>
          </div>
          <div className="row">
            <label>
              Title
              <input type="text" maxLength={80} value={companies.title} onChange={(e) => setCompanies({ title: e.target.value })} />
            </label>
            <label>
              Opens on
              <select value={companies.first} onChange={(e) => setCompanies({ first: e.target.value as CompanyWindow })}>
                {WINDOWS.filter(([id]) => companies.windows.includes(id)).map(([id, words]) => (
                  <option key={id} value={id}>
                    {words}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <label>
            Companies: line under the title
            <input type="text" maxLength={200} value={companies.intro} onChange={(e) => setCompanies({ intro: e.target.value })} />
          </label>
          <fieldset className="ld-checks">
            <legend>Learners may look back</legend>
            {WINDOWS.map(([id, words]) => (
              <label key={id} className="check">
                <input type="checkbox" checked={companies.windows.includes(id)} onChange={(e) => setWindow(id, e.target.checked)} /> {words}
              </label>
            ))}
          </fieldset>
          {companies.windows.length === 0 ? (
            <p className="error" role="alert">
              Keep at least one.
            </p>
          ) : null}
        </section>

        <section className="card" aria-label="Interview experiences page">
          <div className="bar">
            <strong>Interview experiences page</strong>
          </div>
          <div className="row">
            <label>
              Title, on the page and the home card
              <input type="text" maxLength={80} value={experiences.title} onChange={(e) => setExperiences({ title: e.target.value })} />
            </label>
            <label>
              Write-ups named on the home card
              <input type="number" min={0} max={6} step={1} value={experiences.cardCount} onChange={(e) => setExperiences({ cardCount: Math.min(6, Math.max(0, Math.round(Number(e.target.value) || 0))) })} />
            </label>
          </div>
          <label className="check">
            <input type="checkbox" checked={experiences.card} onChange={(e) => setExperiences({ card: e.target.checked })} /> Show the card on the home page while the page is on
          </label>
          <label>
            Experiences: line under the title
            <input type="text" maxLength={300} value={experiences.intro} onChange={(e) => setExperiences({ intro: e.target.value })} />
          </label>
          <div className="row">
            <label>
              Kinds of round in the form, one a line (up to 12)
              <textarea rows={6} value={rounds} onChange={(e) => setRounds(e.target.value)} />
            </label>
            <label>
              Beside the form: what a good write-up has, one a line (up to 8)
              <textarea rows={6} value={guide} onChange={(e) => setGuide(e.target.value)} />
            </label>
          </div>
        </section>

        <section className="card" aria-label="My lists and My posts pages">
          <div className="bar">
            <strong>My lists and My posts pages</strong>
          </div>
          <label>
            My lists: line under the title
            <input type="text" maxLength={200} value={draft.lists.intro} onChange={(e) => setDraft({ ...draft, lists: { intro: e.target.value } })} />
          </label>
          <label>
            My posts: line under the title
            <input type="text" maxLength={200} value={draft.posts.intro} onChange={(e) => setDraft({ ...draft, posts: { intro: e.target.value } })} />
          </label>
          {save.isError ? (
            <p className="error" role="alert">
              {failure(save.error, "The pages could not be saved.")}
            </p>
          ) : null}
          <div className="row">
            <button type="submit" disabled={!ready}>
              Save these pages
            </button>
            <span role="status">{save.isPending ? "Saving…" : save.isSuccess && !changed ? "Saved. Learners see it within a minute." : ""}</span>
          </div>
          {canManage ? null : <p className="notice">Only the owner changes these.</p>}
        </section>
      </fieldset>
    </form>
  );
}

const STATUS: readonly (readonly [SmartRule["status"], string])[] = [
  ["unsolved", "Not solved yet"],
  ["tried", "Tried, not solved"],
  ["solved", "Solved"],
  ["saved", "Saved in their lists"],
  ["any", "Any"],
];
const ORDER: readonly (readonly [SmartRule["order"], string])[] = [
  ["usual", "The site's order"],
  ["easy_first", "Easiest first"],
  ["hard_first", "Hardest first"],
  ["longest_ago", "Longest ago first"],
  ["most_asked", "Most asked first"],
];
const LEVELS = ["easy", "medium", "hard"] as const;
const NEW: Recipe = { title: "", what: "", rule: { status: "unsolved", levels: [], topics: [], company: null, window: "all", daysAgo: 0, order: "usual", limit: 25 }, shown: true };

function Recipes({ view, api, canManage, client }: { readonly view: SpaceView; readonly api: LearnSpaceApi; readonly canManage: boolean; readonly client: LaneTabProps["client"] }) {
  const queryClient = useQueryClient();
  const companies = useQuery({ queryKey: ["practice", "companies"], queryFn: () => client.companies() });
  const [rows, setRows] = useState<readonly Recipe[]>(view.recipes);
  useEffect(() => setRows(view.recipes), [view.recipes]);
  const save = useMutation({ mutationFn: () => api.saveRecipes(rows, view.recipesMark), onSuccess: (saved) => queryClient.setQueryData(["practice", "space"], (old: SpaceView | undefined) => (old === undefined ? old : { ...old, ...saved })) });
  const set = (i: number, to: Partial<Recipe>) => setRows(rows.map((r, at) => (at === i ? { ...r, ...to } : r)));
  const setRule = (i: number, to: Partial<SmartRule>) => set(i, { rule: { ...rows[i]!.rule, ...to } });
  const number = (value: string, min: number, max: number) => Math.min(max, Math.max(min, Math.round(Number(value) || min)));
  const changed = JSON.stringify(rows) !== JSON.stringify(view.recipes);
  const ready = changed && rows.every((r) => r.title.trim() !== "");
  return (
    <form
      onSubmit={(e: FormEvent) => {
        e.preventDefault();
        if (ready) save.mutate();
      }}
    >
      <fieldset disabled={!canManage || save.isPending}>
        <section className="card ld-admin" aria-label="Smart lists to start from">
          <div className="bar">
            <strong>Smart lists to start from</strong>
            <span className="pill">{rows.filter((r) => r.shown).length} offered</span>
          </div>
          <p className="notice">
            A learner picks one, changes it if they like, and the list fills itself with code problems. Smart lists is switched on in Learn settings. A list a learner
            already made keeps its own rule.
          </p>
          {rows.map((r, i) => {
            const name = r.title.trim() === "" ? `Smart list ${i + 1}` : r.title;
            return (
              <fieldset key={r.id ?? `new-${i}`} className="ld-recipe">
                <legend>{name}</legend>
                <div className="row">
                  <label>
                    Name
                    <input type="text" required maxLength={60} value={r.title} onChange={(e) => set(i, { title: e.target.value })} />
                  </label>
                  <label>
                    What it is for
                    <input type="text" maxLength={200} value={r.what} onChange={(e) => set(i, { what: e.target.value })} />
                  </label>
                </div>
                <div className="row">
                  <label>
                    Problems that are
                    <select value={r.rule.status} onChange={(e) => setRule(i, { status: e.target.value as SmartRule["status"] })}>
                      {STATUS.map(([id, words]) => (
                        <option key={id} value={id}>
                          {words}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    Order
                    <select value={r.rule.order} onChange={(e) => setRule(i, { order: e.target.value as SmartRule["order"] })}>
                      {ORDER.map(([id, words]) => (
                        <option key={id} value={id}>
                          {words}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    Last done at least (days ago)
                    <input type="number" min={0} max={365} value={r.rule.daysAgo} onChange={(e) => setRule(i, { daysAgo: number(e.target.value, 0, 365) })} />
                  </label>
                  <label>
                    At most
                    <input type="number" min={1} max={100} value={r.rule.limit} onChange={(e) => setRule(i, { limit: number(e.target.value, 1, 100) })} />
                  </label>
                  <label>
                    Asked by
                    <select value={r.rule.company ?? ""} onChange={(e) => setRule(i, { company: e.target.value === "" ? null : e.target.value })}>
                      <option value="">Any company, or none</option>
                      {[...new Set([...(r.rule.company === null ? [] : [r.rule.company]), ...(companies.data ?? []).map((c) => c.slug)])].map((slug) => (
                        <option key={slug} value={slug}>
                          {companies.data?.find((c) => c.slug === slug)?.name ?? slug}
                        </option>
                      ))}
                    </select>
                  </label>
                  {r.rule.company === null ? null : (
                    <label>
                      Asked within
                      <select value={r.rule.window} onChange={(e) => setRule(i, { window: e.target.value as CompanyWindow })}>
                        {WINDOWS.map(([id, words]) => (
                          <option key={id} value={id}>
                            {words}
                          </option>
                        ))}
                      </select>
                    </label>
                  )}
                  <label>
                    Topics, commas between (empty: all)
                    <input
                      type="text"
                      defaultValue={r.rule.topics.join(", ")}
                      onBlur={(e) =>
                        setRule(i, {
                          topics: e.target.value
                            .split(",")
                            .map((t) => t.trim())
                            .filter((t) => t !== "")
                            .slice(0, 10),
                        })
                      }
                    />
                  </label>
                </div>
                <div className="row">
                  {LEVELS.map((l) => (
                    <label key={l} className="check">
                      <input type="checkbox" checked={r.rule.levels.includes(l)} onChange={(e) => setRule(i, { levels: LEVELS.filter((x) => (x === l ? e.target.checked : r.rule.levels.includes(x))) })} />{" "}
                      {l === "easy" ? "Easy" : l === "medium" ? "Medium" : "Hard"}
                    </label>
                  ))}
                  <span className="notice">None ticked: every level.</span>
                </div>
                <div className="row">
                  <label className="check">
                    <input type="checkbox" checked={r.shown} onChange={(e) => set(i, { shown: e.target.checked })} /> Offered to learners
                  </label>
                  <Move name={name} index={i} last={i === rows.length - 1} onMove={(by) => setRows(moved(rows, i, by))} />
                  <button type="button" className="quiet" aria-label={`Remove ${name}`} disabled={rows.length === 1} onClick={() => setRows(rows.filter((_, at) => at !== i))}>
                    Remove
                  </button>
                </div>
              </fieldset>
            );
          })}
          {save.isError ? (
            <p className="error" role="alert">
              {failure(save.error, "The smart lists could not be saved.")}
            </p>
          ) : null}
          <div className="row">
            <button type="button" disabled={rows.length >= 20} onClick={() => setRows([...rows, NEW])}>
              Add a smart list
            </button>
            <button type="submit" disabled={!ready}>
              Save smart lists
            </button>
            <span role="status">{save.isPending ? "Saving…" : save.isSuccess && !changed ? "Saved." : ""}</span>
          </div>
        </section>
      </fieldset>
    </form>
  );
}

const day = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" });

/** On the Moderation page too (Moderation.tsx), where a Moderator finds it. */
export function Opened({ api, moderate }: { readonly api: LearnSpaceApi; readonly moderate: NonNullable<LaneTabProps["can"]["desk"]>["moderate"] }) {
  const queryClient = useQueryClient();
  const allowed = moderate === "yes";
  const profiles = useQuery({ queryKey: ["practice", "space", "profiles"], queryFn: () => api.profiles(), enabled: allowed });
  const [hiding, setHiding] = useState<OpenedProfile | null>(null);
  const [reason, setReason] = useState("");
  const act = useMutation({
    mutationFn: ({ p, hidden }: { readonly p: OpenedProfile; readonly hidden: boolean }) => api.hide(p.learnerId, hidden, hidden ? reason.trim() : ""),
    onSuccess: () => {
      setHiding(null);
      setReason("");
      return queryClient.invalidateQueries({ queryKey: ["practice", "space", "profiles"] });
    },
  });
  const rows = profiles.data?.profiles ?? [];
  return (
    <section className="card ld-admin" aria-label="Profiles learners opened">
      <div className="bar">
        <strong>Profiles learners opened</strong>
        {profiles.data === undefined ? null : <span className="pill">{rows.length}</span>}
      </div>
      <p className="notice">Hide one that breaks the rules: others get "no such profile", and the learner sees your reason. Hiding also closes their profile on the older pages.</p>
      {!allowed ? (
        <Gate allowed={moderate} needs="a moderator">
          See the open profiles
        </Gate>
      ) : profiles.isError ? (
        <p className="error" role="alert">
          {failure(profiles.error, "The profiles could not be read.")}{" "}
          <button type="button" onClick={() => void profiles.refetch()}>
            Try again
          </button>
        </p>
      ) : profiles.data === undefined ? (
        <SkeletonRows rows={3} columns={4} label="Loading the open profiles…" />
      ) : rows.length === 0 ? (
        <p>No learner has opened a profile.</p>
      ) : (
        <div className="scroll" tabIndex={0} role="region" aria-label="Open profiles table">
          <table>
            <thead>
              <tr>
                <th scope="col">Learner</th>
                <th scope="col">Address</th>
                <th scope="col">Opened</th>
                <th scope="col">Views</th>
                <th scope="col">
                  <span className="visually-hidden">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((p) => (
                <tr key={p.learnerId}>
                  <th scope="row">{p.name}</th>
                  <td>{p.username}</td>
                  <td>{p.openedAt === null ? "" : day.format(new Date(p.openedAt))}</td>
                  <td>{p.views}</td>
                  <td>
                    {p.hiddenAt === null ? (
                      <button type="button" className="quiet" aria-label={`Hide ${p.name}'s profile`} disabled={act.isPending} onClick={() => setHiding(p)}>
                        Hide
                      </button>
                    ) : (
                      <>
                        <span>Hidden{p.hiddenReason === "" ? "" : `: ${p.hiddenReason}`}</span>{" "}
                        <button type="button" className="quiet" aria-label={`Show again: ${p.name}'s profile`} disabled={act.isPending} onClick={() => act.mutate({ p, hidden: false })}>
                          Show again
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {hiding === null ? null : (
        <form
          className="ld-recipe"
          aria-label={`Hide ${hiding.name}'s profile`}
          onSubmit={(e: FormEvent) => {
            e.preventDefault();
            act.mutate({ p: hiding, hidden: true });
          }}
        >
          <label>
            Why {hiding.name}'s profile is hidden (they see this)
            <input type="text" required maxLength={300} value={reason} onChange={(e) => setReason(e.target.value)} autoFocus />
          </label>
          <div className="row">
            <button type="submit" disabled={reason.trim() === "" || act.isPending}>
              Hide the profile
            </button>
            <button type="button" className="quiet" onClick={() => setHiding(null)}>
              Cancel
            </button>
          </div>
        </form>
      )}
      {act.isError ? (
        <p className="error" role="alert">
          {failure(act.error, "That did not go through.")}
        </p>
      ) : null}
    </section>
  );
}
