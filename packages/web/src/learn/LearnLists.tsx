import { useId, useRef, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Seg } from "@parikshaa/brand/kit";
import { Dialog } from "@parikshaa/brand/ui";
import type { CompanyWindow, SmartRule } from "@parikshaa/core/browser";
import { ApiError } from "../api.ts";
import type { Difficulty } from "../practice/client.ts";
import { isOff, refusal, SpaceApi, useSpaceCompanies, useSpaceList, useSpaceLists, type ListCard, type ListsPage, type ListView, type ProblemRow, type SmartRecipe } from "./api-space.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { Offline, useDebounced, useLearnData, useLearnQuery, useOnline, useProblems, useSettings } from "./data.tsx";
import { Bookmark, Search, Sparkles } from "./icons.tsx";
import type { LanePageProps } from "./lane-pages.tsx";
import { Lists as OlderLists } from "./LearnMine.tsx";
import { screenOn } from "./screen-on.ts";
import type { Tone } from "./screens.ts";
import { Bin, count, Cross, dateOf, Head, LevelTag, LockedMore, Nothing, Pen, pending, PlusMark, ProblemTable, Wrong } from "./space-parts.tsx";

/**
 * My lists (lane D; TUF-PARITY-PLAN §2 item 65): every list with how much of it is solved, a list's own page
 * (`lists/<id>`), a list made empty, and smart lists, which fill themselves by a rule. The lists staff have not
 * opened yet (their screen off: the preview, or a server before 0110) are the older page's (LearnMine.tsx).
 */
export function MyLists({ sub }: LanePageProps) {
  const { signedIn } = useLearnData();
  const lists = useSpaceLists();
  // Once the older page is on show it stays while the question is asked again (a list changed), so what is chosen on
  // it is not lost; it gives way when the lists do come.
  const older = useRef(false);
  if (isOff(lists.error) || (lists.error instanceof ApiError && lists.error.status === 404)) older.current = true;
  if (lists.data !== undefined) older.current = false;
  if (!signedIn || older.current || (lists.data === undefined && lists.fetchStatus === "paused")) return <OlderLists />;
  return sub === null ? <All query={lists} /> : <One key={sub} id={sub} smartOn={lists.data?.recipes !== null} />;
}

const isSmart = { all: () => true, mine: (l: ListCard) => !l.smart, smart: (l: ListCard) => l.smart } as const;
type Which = keyof typeof isSmart;

function All({ query }: { readonly query: ReturnType<typeof useSpaceLists> }) {
  const online = useOnline();
  const [making, setMaking] = useState<"plain" | "smart" | null>(null);
  const [which, setWhich] = useState<Which>("all");
  const wait = pending(query, { title: "My lists", head: <Head title="My lists" tone="blue" picture="books" />, shape: "cards" });
  if (wait !== null || query.data === undefined) return wait;
  const { intro, lists, recipes } = query.data;
  const none = lists.every((l) => l.problems === 0 && !l.smart && l.name === "Bookmarks");
  const buttons = (
    <>
      <button type="button" className="ln-btn ln-btn-pri" aria-haspopup="dialog" disabled={!online} onClick={() => setMaking("plain")}>
        <PlusMark aria-hidden="true" />
        New list
      </button>
      {recipes === null || recipes.length === 0 ? null : (
        <button type="button" className="ln-btn" aria-haspopup="dialog" disabled={!online} onClick={() => setMaking("smart")}>
          <Sparkles aria-hidden="true" />
          Smart list
        </button>
      )}
    </>
  );
  const shown = lists.filter(isSmart[which]);
  return (
    <div className="ln-stack lds-page">
      {online ? null : <Offline />}
      <Head title="My lists" sub={intro} tone="blue" picture="books">
        {none ? null : buttons}
      </Head>
      {none ? (
        <Nothing of="cards" title="No lists yet" body="Group the problems you want to do together, or let a smart list pick them for you.">
          {buttons}
        </Nothing>
      ) : (
        <>
          {lists.some((l) => l.smart) ? (
            <Seg<Which>
              className="pk-tabs"
              label="Which lists"
              items={[
                { id: "all", label: "All" },
                { id: "mine", label: "Mine" },
                { id: "smart", label: "Smart" },
              ]}
              value={which}
              onChange={setWhich}
            />
          ) : null}
          <ul className="lds-cards" aria-label="Your lists">
            {shown.map((l) => (
              <li key={l.id}>
                <ListLink list={l} />
              </li>
            ))}
          </ul>
        </>
      )}
      {making === "plain" ? <Edit onClose={() => setMaking(null)} /> : null}
      {making === "smart" ? <Smart recipes={recipes ?? []} onClose={() => setMaking(null)} /> : null}
    </div>
  );
}

/** A list's colour: Bookmarks gold, a list that fills itself violet, the learner's own blue. */
const toneOfList = (l: Pick<ListCard, "smart" | "name">): Tone => (l.smart ? "violet" : l.name === "Bookmarks" ? "gold" : "blue");

function ListLink({ list: l }: { readonly list: ListCard }) {
  const percent = l.problems === 0 ? 0 : Math.round((l.solved / l.problems) * 100);
  return (
    <ScreenLink to={`lists/${l.id}`} className={`lds-card ln-tone ln-t-${toneOfList(l)}`}>
      <span className="lds-card-top">
        <span className="lds-card-ic" aria-hidden="true">
          {l.smart ? <Sparkles /> : <Bookmark />}
        </span>
        <b className="lds-card-name">{l.name}</b>
        {l.smart ? <span className="lds-chip">Smart</span> : null}
      </span>
      {l.note === "" ? null : <span className="lds-line">{l.note}</span>}
      {l.problems === 0 ? null : (
        <span className="lds-bar" aria-hidden="true">
          <i style={{ width: `${percent}%` }} />
        </span>
      )}
      <span className="lds-card-foot">
        <span>
          {[...(l.problems === 0 ? [] : [`${l.solved} of ${l.problems} solved`]), ...(l.quizzes === 0 ? [] : [count(l.quizzes, "quiz question", "quiz questions")])].join(", and ") || "Empty"}
        </span>{" "}
        {l.at === null ? null : <span className="ln-dated">{dateOf(l.at)}</span>}
      </span>
    </ScreenLink>
  );
}

/** Reads every screen's lists again after one changed. */
function useRefresh() {
  const { site } = useLearn();
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: ["practice", site] });
}

function One({ id, smartOn }: { readonly id: string; readonly smartOn: boolean }) {
  const list = useSpaceList(id);
  const online = useOnline();
  const { go, notify } = useLearn();
  const { client } = useLearnData();
  const refresh = useRefresh();
  const [open, setOpen] = useState<"edit" | "add" | "delete" | null>(null);
  const remove = useMutation({
    mutationFn: ({ slug }: { readonly slug: string; readonly title: string }) => client.removeFrom(list.data!.name, slug),
    onSuccess: (_, { title }) => notify({ tone: "ok", text: `${title} is out of ${list.data?.name ?? "the list"}.` }),
    onError: () => notify({ tone: "error", text: "That did not go through. Try again." }),
    onSettled: refresh,
  });
  const wait = pending(list, {
    title: "My lists",
    head: <Head title="My lists" back={{ to: "lists", label: "All lists" }} tone="blue" picture="books" />,
    missing: (
      <Nothing of="cards" title="No such list" body="It may have been renamed or deleted.">
        <ScreenLink to="lists" className="ln-btn ln-btn-pri">
          All lists
        </ScreenLink>
      </Nothing>
    ),
  });
  if (wait !== null || list.data === undefined) return wait;
  const l = list.data;
  const solved = l.problems.filter((p) => p.status === "solved").length;
  // A list of quiz questions alone has no problems to count, nor to say are missing.
  const quizOnly = l.problems.length === 0 && l.quizzes.length > 0 && l.rule === null && l.locked === 0;
  const left = l.problems.filter((p) => p.status !== "solved");
  const takeOut =
    l.rule !== null
      ? {}
      : {
          extra: {
            head: "Take out",
            quiet: true,
            cell: (p: ProblemRow) => (
              <button type="button" className="ln-icon-btn ln-sm" aria-label={`Take ${p.title} out`} title={`Take ${p.title} out`} disabled={!online || remove.isPending} onClick={() => remove.mutate(p)}>
                <Cross aria-hidden="true" />
              </button>
            ),
          },
        };
  return (
    <div className="ln-stack lds-page">
      {online ? null : <Offline />}
      <Head title={l.name} content sub={l.note} back={{ to: "lists", label: "All lists" }} tone={toneOfList({ name: l.name, smart: l.rule !== null })} picture="books">
        {left.length === 0 ? null : (
          <button type="button" className="ln-btn" onClick={() => go(`problems/${encodeURIComponent(left[Math.floor(Math.random() * left.length)]!.slug)}`)}>
            Pick one for me
          </button>
        )}
        {l.rule === null ? (
          <button type="button" className="ln-btn ln-btn-pri" aria-haspopup="dialog" disabled={!online} onClick={() => setOpen("add")}>
            <PlusMark aria-hidden="true" />
            Add problems
          </button>
        ) : null}
        <button type="button" className="ln-btn" aria-haspopup="dialog" disabled={!online || (l.rule !== null && !smartOn)} onClick={() => setOpen("edit")}>
          <Pen aria-hidden="true" />
          Edit
        </button>
        {l.fixed ? null : (
          <button type="button" className="ln-btn ln-btn-ghost lds-danger" aria-haspopup="dialog" disabled={!online} onClick={() => setOpen("delete")}>
            <Bin aria-hidden="true" />
            Delete
          </button>
        )}
      </Head>
      {quizOnly ? null : (
        <section aria-label="Problems in this list">
          {l.problems.length === 0 && l.rule === null ? null : (
            <div className="lds-tablehead">
              {l.problems.length === 0 ? null : (
                <span>
                  <b>{solved}</b> / {l.problems.length} solved
                </span>
              )}
              {l.rule === null ? null : <span className="ln-faint">{ruleWords(l.rule)}</span>}
            </div>
          )}
          {l.problems.length === 0 ? (
            <Nothing
              of="cards"
              title={l.rule === null ? "Nothing in this list yet" : "Nothing matches right now"}
              body={l.rule === null ? "Add problems here, or save one from its page." : "It fills itself as you practise. Change its rule to widen it."}
              headingLevel={3}
            />
          ) : (
            <ProblemTable label={l.name} rows={l.problems} {...takeOut} />
          )}
          <LockedMore n={l.locked} />
        </section>
      )}
      {l.quizzes.length === 0 ? null : (
        <section aria-labelledby="lds-quizzes">
          <div className="lds-tablehead">
            <h2 className="ln-h3" id="lds-quizzes">
              Quiz questions
            </h2>
            <span className="ln-faint">{l.quizzes.length}</span>
          </div>
          <ProblemTable label={`Quiz questions in ${l.name}`} noun="Question" rows={l.quizzes} {...takeOut} />
        </section>
      )}
      {open === "edit" && l.rule === null ? <Edit list={l} onClose={() => setOpen(null)} /> : null}
      {open === "edit" && l.rule !== null ? <Smart list={{ ...l, rule: l.rule }} recipes={[]} onClose={() => setOpen(null)} /> : null}
      {open === "add" ? <Add list={l} onClose={() => setOpen(null)} /> : null}
      {open === "delete" ? <Delete list={l} onClose={() => setOpen(null)} /> : null}
    </div>
  );
}

/** A new list's name and line, or a list's own. */
function Edit({ list, onClose }: { readonly list?: ListView; readonly onClose: () => void }) {
  const { go } = useLearn();
  const { client } = useLearnData();
  const refresh = useRefresh();
  const [name, setName] = useState(list?.name ?? "");
  const [note, setNote] = useState(list?.note ?? "");
  const save = useMutation({
    mutationFn: () => (list === undefined ? new SpaceApi(client).makeList({ name, note, rule: null }) : new SpaceApi(client).changeList(list.id, { name, note })),
    onSuccess: (made) => {
      onClose();
      void refresh();
      go(`lists/${made.id}`, list !== undefined);
    },
  });
  const title = list === undefined ? "New list" : "Edit list";
  return (
    <Dialog label={title} onClose={onClose} className="lds-dialog">
      <form
        className="lds-form"
        onSubmit={(event) => {
          event.preventDefault();
          save.mutate();
        }}
      >
        <h2 className="ln-h3">{title}</h2>
        <NameFields name={name} setName={setName} note={note} setNote={setNote} fixed={list?.fixed ?? false} />
        {save.isError ? <Wrong>{refusal(save.error, "The list was not saved. Try again.")}</Wrong> : null}
        <div className="lds-foot">
          <button type="button" className="ln-btn ln-btn-ghost" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="ln-btn ln-btn-pri" disabled={name.trim() === "" || save.isPending}>
            {list === undefined ? "Make the list" : "Save"}
          </button>
        </div>
      </form>
    </Dialog>
  );
}

function NameFields({ name, setName, note, setNote, fixed }: { readonly name: string; readonly setName: (v: string) => void; readonly note: string; readonly setNote: (v: string) => void; readonly fixed: boolean }) {
  const id = useId();
  return (
    <>
      <label className="ln-field">
        <span>Name</span>
        <input className="ln-input" value={name} maxLength={60} readOnly={fixed} required onChange={(event) => setName(event.target.value)} aria-describedby={`${id}-h`} />
      </label>
      <p className="ln-faint lds-hint" id={`${id}-h`}>
        {fixed ? "Bookmarks keeps its name." : "Letters, digits and spaces, up to 60."}
      </p>
      <label className="ln-field">
        <span>What it is for (optional)</span>
        <input className="ln-input" value={note} maxLength={200} onChange={(event) => setNote(event.target.value)} />
      </label>
    </>
  );
}

function Delete({ list, onClose }: { readonly list: ListView; readonly onClose: () => void }) {
  const { go, notify } = useLearn();
  const { client } = useLearnData();
  const refresh = useRefresh();
  const del = useMutation({
    mutationFn: () => new SpaceApi(client).deleteList(list.id),
    onSuccess: () => {
      onClose();
      go("lists", true);
      notify({ tone: "ok", text: `${list.name} is deleted.` });
      void refresh();
    },
  });
  return (
    <Dialog label="Delete list" onClose={onClose} className="lds-dialog">
      <h2 className="ln-h3">Delete “{list.name}”?</h2>
      <p>The list goes; what you solved stays solved.</p>
      {del.isError ? <Wrong>{refusal(del.error, "The list was not deleted. Try again.")}</Wrong> : null}
      <div className="lds-foot">
        <button type="button" className="ln-btn ln-btn-ghost" onClick={onClose}>
          Keep it
        </button>
        <button type="button" className="ln-btn ln-btn-pri lds-danger-btn" disabled={del.isPending} onClick={() => del.mutate()}>
          Delete list
        </button>
      </div>
    </Dialog>
  );
}

/** Search the site's code problems and put them in, one press each. */
function Add({ list, onClose }: { readonly list: ListView; readonly onClose: () => void }) {
  const { client } = useLearnData();
  const problems = useProblems();
  const refresh = useRefresh();
  const [text, setText] = useState("");
  const q = useDebounced(text.trim().toLowerCase(), 150);
  const has = new Set(list.problems.map((p) => p.slug));
  const words = q.split(/\s+/);
  const found = (problems.data ?? []).filter((p) => p.kind === "code" && words.every((w) => p.title.toLowerCase().includes(w) || p.tags.some((t) => t.toLowerCase().includes(w)))).slice(0, 30);
  const add = useMutation({ mutationFn: (slug: string) => client.saveTo(list.name, slug), onSettled: refresh });
  return (
    <Dialog label="Add problems" onClose={onClose} className="lds-dialog">
      <h2 className="ln-h3">Add problems</h2>
      <label className="lds-search">
        <Search aria-hidden="true" />
        <span className="ln-sr">Search by name or topic</span>
        <input className="ln-input" type="search" value={text} placeholder="Search by name or topic" onChange={(event) => setText(event.target.value)} />
      </label>
      {add.isError ? <Wrong>{refusal(add.error, "That problem was not added. Try again.")}</Wrong> : null}
      {problems.isError ? <Wrong>The problems did not load. Close this and try again.</Wrong> : null}
      {problems.isPending ? <p className="ln-faint">Loading the problems…</p> : null}
      {problems.isSuccess && found.length === 0 ? <p className="ln-faint">No problem has these words.</p> : null}
      <ul className="lds-pick" aria-label="Problems found">
        {found.map((p) => (
          <li key={p.slug}>
            <span className="ln-grow">{p.title}</span>
            <LevelTag level={p.difficulty} />
            {has.has(p.slug) ? (
              <span className="ln-faint lds-in">In the list</span>
            ) : (
              <button type="button" className="ln-btn ln-btn-sm" aria-label={`Add ${p.title}`} disabled={add.isPending} onClick={() => add.mutate(p.slug)}>
                Add
              </button>
            )}
          </li>
        ))}
      </ul>
      <div className="lds-foot">
        <button type="button" className="ln-btn ln-btn-pri" onClick={onClose}>
          Done
        </button>
      </div>
    </Dialog>
  );
}

const STATUS: readonly (readonly [SmartRule["status"], string])[] = [
  ["unsolved", "Not solved yet"],
  ["tried", "Tried, not solved"],
  ["solved", "Solved"],
  ["saved", "Saved in my lists"],
  ["any", "Any"],
];
const ORDER: readonly (readonly [SmartRule["order"], string])[] = [
  ["usual", "The site's order"],
  ["easy_first", "Easiest first"],
  ["hard_first", "Hardest first"],
  ["longest_ago", "Longest ago first"],
  ["most_asked", "Most asked first"],
];
export const WINDOW_WORDS: Readonly<Record<CompanyWindow, string>> = { "30": "30 days", "60": "60 days", "90": "90 days", all: "All time" };
const LEVELS: readonly Difficulty[] = ["easy", "medium", "hard"];
const PLAIN: SmartRule = { status: "unsolved", levels: [], topics: [], company: null, window: "all", daysAgo: 0, order: "usual", limit: 25 };

/** A rule in words, beside the list it fills. */
export function ruleWords(rule: SmartRule): string {
  const parts: string[] = [STATUS.find(([id]) => id === rule.status)?.[1] ?? ""];
  if (rule.topics.length > 0) parts.push(rule.topics.join(", "));
  if (rule.company !== null) parts.push(`asked by ${rule.company}${rule.window === "all" ? "" : ` in ${WINDOW_WORDS[rule.window]}`}`);
  if (rule.daysAgo > 0) parts.push(`${rule.daysAgo}+ days ago`);
  parts.push(`up to ${rule.limit}`);
  return parts.join(" · ");
}

/** A smart list: start from one of the site's, change what it picks, see what it holds, keep it. */
function Smart({ recipes, list, onClose }: { readonly recipes: NonNullable<ListsPage["recipes"]>; readonly list?: ListView & { readonly rule: SmartRule }; readonly onClose: () => void }) {
  const { go } = useLearn();
  const { client } = useLearnData();
  const config = useSettings();
  const refresh = useRefresh();
  const problems = useProblems();
  const [from, setFrom] = useState<string | null>(null);
  const [name, setName] = useState(list?.name ?? "");
  const [note, setNote] = useState(list?.note ?? "");
  const [rule, setRule] = useState<SmartRule>(list?.rule ?? PLAIN);
  const set = (change: Partial<SmartRule>) => setRule((r) => ({ ...r, ...change }));
  const asked = useDebounced(JSON.stringify(rule), 400);
  const preview = useLearnQuery(["space", "preview", asked], (c) => new SpaceApi(c).preview(JSON.parse(asked) as SmartRule), { keepAt: 2 });
  const topics = [...new Set((problems.data ?? []).filter((p) => p.kind === "code").flatMap((p) => p.tags))].sort((a, b) => a.localeCompare(b));
  const save = useMutation({
    mutationFn: () => (list === undefined ? new SpaceApi(client).makeList({ name, note, rule }) : new SpaceApi(client).changeList(list.id, { name, note, rule })),
    onSuccess: (made) => {
      onClose();
      void refresh();
      go(`lists/${made.id}`, list !== undefined);
    },
  });
  const pick = (r: SmartRecipe) => {
    setFrom(r.id);
    setRule(r.rule);
    setName((n) => (n === "" || recipes.some((x) => x.title === n) ? r.title : n));
  };
  const title = list === undefined ? "New smart list" : "Edit smart list";
  return (
    <Dialog label={title} onClose={onClose} className="lds-dialog lds-wide">
      <form
        className="lds-form"
        onSubmit={(event) => {
          event.preventDefault();
          save.mutate();
        }}
      >
        <h2 className="ln-h3">{title}</h2>
        <p className="ln-faint lds-hint">It fills itself each time you open it.</p>
        {recipes.length === 0 ? null : (
          <fieldset className="lds-recipes">
            <legend>Start from</legend>
            {recipes.map((r) => (
              <button key={r.id} type="button" className="lds-recipe" aria-pressed={from === r.id} onClick={() => pick(r)}>
                <b>{r.title}</b> <span className="ln-faint">{r.what}</span>
              </button>
            ))}
          </fieldset>
        )}
        <div className="lds-grid2">
          <label className="ln-field">
            <span>Problems that are</span>
            <select className="ln-input" value={rule.status} onChange={(e) => set({ status: e.target.value as SmartRule["status"] })}>
              {STATUS.map(([id, words]) => (
                <option key={id} value={id}>
                  {words}
                </option>
              ))}
            </select>
          </label>
          <label className="ln-field">
            <span>Topic</span>
            <select className="ln-input" value={rule.topics[0] ?? ""} onChange={(e) => set({ topics: e.target.value === "" ? [] : [e.target.value] })}>
              <option value="">Every topic</option>
              {[...new Set([...rule.topics, ...topics])].map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </label>
          <label className="ln-field">
            <span>Order</span>
            <select className="ln-input" value={rule.order} onChange={(e) => set({ order: e.target.value as SmartRule["order"] })}>
              {ORDER.map(([id, words]) => (
                <option key={id} value={id}>
                  {words}
                </option>
              ))}
            </select>
          </label>
          <label className="ln-field">
            <span>At most</span>
            <input className="ln-input" type="number" min={1} max={100} value={rule.limit} onChange={(e) => set({ limit: Math.min(100, Math.max(1, Math.round(Number(e.target.value) || 1))) })} />
          </label>
          <label className="ln-field">
            <span>Last done at least (days ago)</span>
            <input className="ln-input" type="number" min={0} max={365} value={rule.daysAgo} onChange={(e) => set({ daysAgo: Math.min(365, Math.max(0, Math.round(Number(e.target.value) || 0))) })} />
          </label>
          {screenOn(config, "companies") ? <CompanyPick rule={rule} set={set} /> : null}
        </div>
        <fieldset className="lds-checks">
          <legend>Levels</legend>
          {LEVELS.map((l) => (
            <label key={l}>
              <input type="checkbox" checked={rule.levels.includes(l)} onChange={(e) => set({ levels: LEVELS.filter((x) => (x === l ? e.target.checked : rule.levels.includes(x))) })} />
              {config.levelNames[l]}
            </label>
          ))}
          <span className="ln-faint">None ticked: every level.</span>
        </fieldset>
        <p className="lds-preview" role="status">
          {preview.isError ? "Could not check what it holds. You can still save it." : preview.data === undefined ? "Checking what it holds…" : preview.data.total === 0 ? "Nothing matches right now." : `Holds ${preview.data.total} now: ${preview.data.problems.map((p) => p.title).join(", ")}${preview.data.total > preview.data.problems.length ? " and more" : ""}.`}
          {preview.data === undefined || preview.data.locked === 0 ? "" : ` ${count(preview.data.locked, "more problem", "more problems")} with company access.`}
        </p>
        <NameFields name={name} setName={setName} note={note} setNote={setNote} fixed={false} />
        {save.isError ? <Wrong>{refusal(save.error, "The list was not saved. Try again.")}</Wrong> : null}
        <div className="lds-foot">
          <button type="button" className="ln-btn ln-btn-ghost" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="ln-btn ln-btn-pri" disabled={name.trim() === "" || save.isPending}>
            {list === undefined ? "Make the list" : "Save"}
          </button>
        </div>
      </form>
    </Dialog>
  );
}

function CompanyPick({ rule, set }: { readonly rule: SmartRule; readonly set: (change: Partial<SmartRule>) => void }) {
  const companies = useSpaceCompanies();
  return (
    <>
      <label className="ln-field">
        <span>Asked by</span>
        <select className="ln-input" value={rule.company ?? ""} onChange={(e) => set({ company: e.target.value === "" ? null : e.target.value })}>
          <option value="">Any company, or none</option>
          {(companies.data?.companies ?? []).map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
      </label>
      {rule.company === null ? null : (
        <label className="ln-field">
          <span>Asked within</span>
          <select className="ln-input" value={rule.window} onChange={(e) => set({ window: e.target.value as CompanyWindow })}>
            {(companies.data?.windows ?? (["all"] as const)).map((w) => (
              <option key={w} value={w}>
                {WINDOW_WORDS[w]}
              </option>
            ))}
          </select>
        </label>
      )}
    </>
  );
}
