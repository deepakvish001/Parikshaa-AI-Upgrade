import { useEffect, useRef, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Empty, Seg } from "@parikshaa/brand/kit";
import { Markdown } from "@parikshaa/brand/markdown";
import { Dialog } from "@parikshaa/brand/ui";
import type { FlagReason } from "../practice/client.ts";
import { PAGE_SIZE, refusal, SpaceApi, useExperience, useExperiences, type ExperienceFilter, type ExperienceView, type Verdict, type WriteUp } from "./api-space.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { isSecurityCheck, Offline, reloadPage, SignedOut, learnKey, useDebounced, useLearnData, useLearnQuery, useOnline, useProblems, useSettings } from "./data.tsx";
import { Flag, Search } from "./icons.tsx";
import type { LanePageProps } from "./lane-pages.tsx";
import { screenOn } from "./screen-on.ts";
import { Bin, count, Cross, dateOf, Head, LevelTag, monthOf, Nothing, Pager, Pen, pending, PlusMark, Thumb, VERDICT, VerdictTag, Wrong } from "./space-parts.tsx";
import { StoryLink } from "./story-link.tsx";

/**
 * Interview experiences (lane D; TUF-PARITY-PLAN §2 item 89): the published write-ups, filtered (company, result, round,
 * words) and a page at a time; one write-up round by round (`experiences/<id>`); and writing one's own
 * (`experiences/new`), kept as a draft while it is written. Staff read each before others do; the author's name shows
 * only if they choose it.
 */
export function Experiences({ sub }: LanePageProps) {
  return sub === null ? <All /> : sub === "new" ? <Write /> : <One key={sub} id={sub} />;
}

const ANY: ExperienceFilter = { company: "", verdict: "", round: "", q: "", sort: "recent", page: 0 };
const VERDICTS: readonly Verdict[] = ["offer", "reject", "waiting"];

/** The company in the address (`?company=acme`): what a company's page links to, and what the filter keeps there. */
const companyAsked = (): string => new URLSearchParams(window.location.search).get("company") ?? "";
function keepCompany(company: string): void {
  const query = new URLSearchParams(window.location.search);
  if (company === "") query.delete("company");
  else query.set("company", company);
  const rest = query.toString();
  window.history.replaceState(window.history.state, "", `${window.location.pathname}${rest === "" ? "" : `?${rest}`}`);
}

function All() {
  const online = useOnline();
  const [filter, setFilter] = useState<ExperienceFilter>(() => ({ ...ANY, company: companyAsked() }));
  useEffect(() => keepCompany(filter.company), [filter.company]);
  const [text, setText] = useState("");
  const q = useDebounced(text.trim(), 250);
  const query = useExperiences({ ...filter, q });
  const set = (change: Partial<ExperienceFilter>) => setFilter((f) => ({ ...f, page: 0, ...change }));
  const wait = pending(query, { title: "Interview experiences" });
  if (wait !== null || query.data === undefined) return wait;
  const d = query.data;
  const filtered = q !== "" || filter.company !== "" || filter.verdict !== "" || filter.round !== "";
  const write = (
    <ScreenLink to={`experiences/new${filter.company === "" ? "" : `?company=${encodeURIComponent(filter.company)}`}`} className="ln-btn ln-btn-pri">
      <Pen aria-hidden="true" />
      Write about yours
    </ScreenLink>
  );
  return (
    <div className="ln-stack lds-page">
      {online ? null : <Offline />}
      <Head
        title={d.title}
        sub={
          <>
            {d.intro}
            {d.counts.experiences === null ? null : ` ${count(d.counts.experiences, "write-up", "write-ups")}${d.counts.companies === null ? "" : ` about ${count(d.counts.companies, "company", "companies")}`}.`}
          </>
        }
      >
        {d.companies.length === 0 ? null : write}
      </Head>
      {d.companies.length === 0 ? (
        <Nothing of="letter" title="No write-ups yet" body="Be the first: say what each round of your interview was like.">
          {write}
        </Nothing>
      ) : (
        <>
          <div className="lds-tools">
            <label className="lds-search">
              <Search aria-hidden="true" />
              <span className="ln-sr">Search by role or company</span>
              <input
                className="ln-input"
                type="search"
                value={text}
                placeholder="Search by role or company"
                onChange={(event) => {
                  setText(event.target.value);
                  set({});
                }}
              />
            </label>
            <Pick label="Company" any="Every company" value={filter.company} onChange={(company) => set({ company })} options={d.companies.map((c) => [c.slug, d.counts.experiences === null ? c.name : `${c.name}, ${c.n}`])} />
            <Pick label="Result" any="Any result" value={filter.verdict} onChange={(verdict) => set({ verdict })} options={VERDICTS.map((v) => [v, VERDICT[v]])} />
            <Pick label="Round" any="Any round" value={filter.round} onChange={(round) => set({ round })} options={d.rounds.map((r) => [r, r])} />
            <Seg<"recent" | "helpful">
              label="Order"
              items={[
                { id: "recent", label: "Newest" },
                { id: "helpful", label: "Most helpful" },
              ]}
              value={filter.sort}
              onChange={(sort) => set({ sort })}
            />
          </div>
          <p className="ln-faint lds-hint" role="status">
            {filtered ? count(d.total, "write-up", "write-ups") : ""}
          </p>
          {d.items.length === 0 ? (
            <Empty
              title="None match"
              body="Clear a filter to see more."
              {...(filtered
                ? {
                    action: (
                      <button
                        type="button"
                        className="ln-btn"
                        onClick={() => {
                          setText("");
                          setFilter(ANY);
                        }}
                      >
                        Clear filters
                      </button>
                    ),
                  }
                : {})}
            />
          ) : (
            <ul className="lds-stories" aria-label="Write-ups">
              {d.items.map((e) => (
                <li key={e.id}>
                  <StoryLink e={e} />
                </li>
              ))}
            </ul>
          )}
          <Pager page={filter.page} pages={Math.ceil(d.total / PAGE_SIZE)} onPage={(page) => set({ page })} />
        </>
      )}
    </div>
  );
}

function Pick({ label, any, value, onChange, options }: { readonly label: string; readonly any: string; readonly value: string; readonly onChange: (v: string) => void; readonly options: readonly (readonly [string, string])[] }) {
  return (
    <select className="ln-input" aria-label={label} value={value} onChange={(event) => onChange(event.target.value)}>
      <option value="">{any}</option>
      {options.map(([id, words]) => (
        <option key={id} value={id}>
          {words}
        </option>
      ))}
    </select>
  );
}

const STATE: Readonly<Record<ExperienceView["status"], string>> = {
  published: "",
  pending: "Our team is reading it. Only you see it until then.",
  rejected: "Our team did not publish this one. Only you see it.",
  held: "Some readers flagged it, so it is out of sight while our team looks.",
};

function One({ id }: { readonly id: string }) {
  const query = useExperience(id);
  const { client, signedIn } = useLearnData();
  const { site } = useLearn();
  const online = useOnline();
  const config = useSettings();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState<"flag" | "ask" | null>(null);
  const vote = useMutation({ mutationFn: () => client.vote(id, !(query.data?.voted ?? false)), onSettled: () => queryClient.invalidateQueries({ queryKey: ["practice", site, "space"] }) });
  const wait = pending(query, {
    title: "Interview experiences",
    shape: "doc",
    missing: (
      <Nothing of="letter" title="No such write-up" body="It may have been taken down.">
        <ScreenLink to="experiences" className="ln-btn ln-btn-pri">
          All write-ups
        </ScreenLink>
      </Nothing>
    ),
  });
  if (wait !== null || query.data === undefined) return wait;
  const e = query.data;
  return (
    <div className="ln-stack lds-page">
      {online ? null : <Offline />}
      <Head
        title={`${e.company.name}, ${e.role}`}
        back={{ to: "experiences", label: "All write-ups" }}
        sub={
          <span className="lds-meta">
            <VerdictTag verdict={e.verdict} /> <span>Interviewed {monthOf(e.interviewed)}</span> <span>{count(e.parts.length, "round", "rounds")}</span> <span>By {e.author}</span> <span className="ln-dated">{dateOf(e.at)}</span>
          </span>
        }
      >
        {screenOn(config, "companies") ? (
          <ScreenLink to={`companies/${e.company.slug}`} className="ln-btn">
            {e.company.name} problems
          </ScreenLink>
        ) : null}
      </Head>
      {STATE[e.status] === "" ? null : <p className="lds-note">{STATE[e.status]}</p>}
      <article className="lds-article">
        <ol className="lds-rounds">
          {e.parts.map((p, i) => (
            <li key={i} className="lds-round">
              <span className="lds-round-n" aria-hidden="true">
                {i + 1}
              </span>
              <h2 className="ln-h3">{p.kind}</h2>
              <div data-content>
                <Markdown source={p.asked} className="ln-md" />
              </div>
              {p.problems.length === 0 ? null : (
                <ul className="lds-pick" aria-label={`Problems like round ${i + 1}`}>
                  {p.problems.map((q) => (
                    <li key={q.slug}>
                      <ScreenLink to={`problems/${encodeURIComponent(q.slug)}`} className="lds-p ln-grow">
                        {q.title}
                      </ScreenLink>
                      <LevelTag level={q.difficulty} />
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
        {e.tips === "" ? null : (
          <section className="ln-card ln-card-pad" aria-labelledby="lds-tips">
            <h2 className="ln-h3" id="lds-tips">
              Advice for the next person
            </h2>
            <div data-content>
              <Markdown source={e.tips} className="ln-md" />
            </div>
          </section>
        )}
        {e.mine || e.status !== "published" ? null : (
          <div className="lds-acts">
            <button type="button" className="ln-btn" aria-pressed={e.voted} disabled={!online || vote.isPending} onClick={() => (signedIn ? vote.mutate() : setOpen("ask"))}>
              <Thumb aria-hidden="true" />
              Helpful{e.votes === 0 ? "" : `, ${e.votes}`}
            </button>
            <button type="button" className="ln-btn ln-btn-ghost" aria-haspopup="dialog" disabled={!online || e.flagged} onClick={() => setOpen(signedIn ? "flag" : "ask")}>
              <Flag aria-hidden="true" />
              {e.flagged ? "You flagged this" : "Something is wrong here"}
            </button>
          </div>
        )}
        {vote.isError ? <Wrong>{refusal(vote.error, "That did not go through. Try again.")}</Wrong> : null}
        {open === "ask" && !signedIn ? <SignedOut title="Sign in to do that" headingLevel={2} /> : null}
      </article>
      {open === "flag" ? <FlagIt id={id} onClose={() => setOpen(null)} /> : null}
    </div>
  );
}

const REASONS: readonly (readonly [FlagReason, string])[] = [
  ["fake", "It looks made up"],
  ["offensive", "It is rude or names someone"],
  ["wrong_company", "It is about another company"],
  ["other", "Something else"],
];

function FlagIt({ id, onClose }: { readonly id: string; readonly onClose: () => void }) {
  const { client } = useLearnData();
  const { site, notify } = useLearn();
  const queryClient = useQueryClient();
  const [reason, setReason] = useState<FlagReason>("fake");
  const [note, setNote] = useState("");
  const send = useMutation({
    mutationFn: () => client.flagExperience(id, reason, note),
    onSuccess: () => {
      onClose();
      notify({ tone: "ok", text: "Thank you. Our team will look at it." });
      void queryClient.invalidateQueries({ queryKey: ["practice", site, "space"] });
    },
  });
  return (
    <Dialog label="Tell us what is wrong" onClose={onClose} className="lds-dialog">
      <form
        className="lds-form"
        onSubmit={(event) => {
          event.preventDefault();
          send.mutate();
        }}
      >
        <h2 className="ln-h3">Tell us what is wrong</h2>
        <fieldset>
          <legend>Why</legend>
          {REASONS.map(([r, words]) => (
            <div key={r}>
              <label className="lds-tick">
                <input type="radio" name="lds-why" checked={reason === r} onChange={() => setReason(r)} />
                {words}
              </label>
            </div>
          ))}
        </fieldset>
        <label className="ln-field">
          <span>Anything to add (optional)</span>
          <textarea className="ln-input" maxLength={500} value={note} onChange={(event) => setNote(event.target.value)} />
        </label>
        {send.isError ? <Wrong>{refusal(send.error, "It was not sent. Try again.")}</Wrong> : null}
        <div className="lds-foot">
          <button type="button" className="ln-btn ln-btn-ghost" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="ln-btn ln-btn-pri" disabled={send.isPending}>
            Send
          </button>
        </div>
      </form>
    </Dialog>
  );
}

/* ================= writing one ================= */

const BLANK: WriteUp = { company: "", role: "", interviewed: "", verdict: "waiting", rounds: [{ kind: "", asked: "", problemSlugs: [] }], tips: "", anonymous: true };
/** How long after the last key a draft is kept. */
export const DRAFT_MS = 1500;

type Draft = Awaited<ReturnType<SpaceApi["draft"]>>;
/** Drafts go to the server one after another, so an older one never lands on a newer, nor on one thrown away. */
let line: Promise<unknown> = Promise.resolve();
function inLine<T>(send: () => Promise<T>): Promise<T> {
  const mine = line.then(send, send);
  line = mine.catch(() => undefined);
  return mine;
}

function Write() {
  const { signedIn } = useLearnData();
  const page = useExperiences(ANY);
  // Read once: from then on the form writes what it holds into this copy, so coming back opens on the last words.
  const draft = useLearnQuery(["space", "draft"], (c) => new SpaceApi(c).draft(), { staleTime: Infinity });
  if (!signedIn) {
    return (
      <div className="ln-stack lds-page">
        <Head title="Write about your interview" back={{ to: "experiences", label: "All write-ups" }} />
        <SignedOut title="Sign in to write about your interview" />
      </div>
    );
  }
  const wait = pending(page, { title: "Write about your interview", shape: "doc" }) ?? pending(draft, { title: "Write about your interview", shape: "doc" });
  if (wait !== null || page.data === undefined || draft.data === undefined) return wait;
  return <Form draft={draft.data} kinds={page.data.rounds} guide={page.data.guide} />;
}

function Form({ draft, kinds, guide }: { readonly draft: Draft; readonly kinds: readonly string[]; readonly guide: readonly string[] }) {
  const { client, token } = useLearnData();
  const { site, go, notify } = useLearn();
  const online = useOnline();
  const config = useSettings();
  const queryClient = useQueryClient();
  const start = draft.body;
  // Left before the server had it (`updatedAt` is null): it is sent now.
  const owed = start !== null && draft.updatedAt === null;
  // The companies' page may be off while this one is on: the older list has the names either way.
  const companies = useLearnQuery(["companies"], (c) => c.companies(), { session: false, enabled: true });
  const [w, setW] = useState<WriteUp>(() => start ?? { ...BLANK, company: companyAsked() });
  const [kept, setKept] = useState<"no" | "saving" | "yes" | "failed">(start === null || owed ? "no" : "yes");
  // The last save was stopped by the host's check of the browser: only a reload helps, and the words are not kept yet.
  const [stopped, setStopped] = useState(false);
  /** Written since it was last given to the server; and sent or thrown away, after which nothing is kept. */
  const touched = useRef(owed);
  const done = useRef(false);
  const words = useRef(w);
  words.current = w;
  const set = (change: Partial<WriteUp>) => {
    touched.current = true;
    setKept("no");
    setW((old) => ({ ...old, ...change }));
  };
  const round = (i: number, change: Partial<WriteUp["rounds"][number]>) => set({ rounds: w.rounds.map((r, at) => (at === i ? { ...r, ...change } : r)) });

  /** Keeps `body` on this device at once and on the server when it answers; false when the server did not take it. */
  const keep = async (): Promise<boolean> => {
    const body = words.current;
    touched.current = false;
    const key = learnKey(site, "space", "draft", token);
    queryClient.setQueryData<Draft>(key, { body, updatedAt: null });
    setKept("saving");
    try {
      const { updatedAt } = await inLine(() => new SpaceApi(client).saveDraft(body));
      // Unless more was written, or it was sent or thrown away, meanwhile.
      queryClient.setQueryData<Draft>(key, (now) => (now !== undefined && JSON.stringify(now.body) === JSON.stringify(body) ? { ...now, updatedAt } : now));
      setKept((k) => (k === "saving" ? "yes" : k));
      return true;
    } catch (error) {
      setStopped(isSecurityCheck(error));
      setKept((k) => (k === "saving" ? "failed" : k));
      touched.current = true;
      return false;
    }
  };
  useEffect(() => {
    if (!touched.current || !online) return;
    const timer = setTimeout(() => {
      // Sent or thrown away since: the draft stays gone.
      if (touched.current && !done.current) void keep();
    }, DRAFT_MS);
    return () => clearTimeout(timer);
    // `keep` is made anew each time; what it uses is listed.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [w, client, online]);
  // Left before the last words were kept: they are kept on the way out.
  const leaving = useRef<() => void>(() => undefined);
  leaving.current = () => {
    if (touched.current && !done.current) void keep();
  };
  useEffect(() => () => leaving.current(), []);

  const forget = () => queryClient.removeQueries({ queryKey: ["practice", site, "space", "draft"] });
  const send = useMutation({
    mutationFn: async () => {
      touched.current = false;
      const sent = await client.shareExperience(w);
      done.current = true;
      // Sent: the draft has done its work. If this fails, only a stale draft stays.
      await inLine(() => new SpaceApi(client).saveDraft(null)).catch(() => undefined);
      return sent;
    },
    // Not sent: the last words are kept now, and the message below says whether they were.
    onError: async () => {
      await keep();
    },
    onSuccess: (sent) => {
      forget();
      void queryClient.invalidateQueries({ queryKey: ["practice", site, "space"] });
      go(`experiences/${sent.id}`);
      notify({ tone: "ok", text: "Sent. Our team reads it before others see it." });
    },
  });
  const drop = useMutation({
    mutationFn: () => {
      done.current = true;
      return inLine(() => new SpaceApi(client).saveDraft(null));
    },
    onError: () => {
      done.current = false;
    },
    onSuccess: () => {
      forget();
      go("experiences");
    },
  });
  const ready = w.company !== "" && w.role.trim() !== "" && w.interviewed !== "" && w.rounds.length > 0 && w.rounds.every((r) => r.kind !== "" && r.asked.trim() !== "");
  const thisMonth = new Date().toISOString().slice(0, 7);
  return (
    <div className="ln-stack lds-page">
      {online ? null : <Offline />}
      <Head title="Write about your interview" sub="Our team reads it, then others can learn from it." back={{ to: "experiences", label: "All write-ups" }} />
      <div className="lds-two">
        <form
          className="lds-form"
          onSubmit={(event) => {
            event.preventDefault();
            if (ready) send.mutate();
          }}
        >
          <section className="ln-card ln-card-pad lds-form" aria-label="The interview">
            <div className="lds-grid2">
              <label className="ln-field">
                <span>Company</span>
                <select className="ln-input" required value={w.company} onChange={(e) => set({ company: e.target.value })}>
                  <option value="">Choose one</option>
                  {(companies.data ?? []).map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </label>
              <label className="ln-field">
                <span>Role</span>
                <input className="ln-input" required maxLength={120} value={w.role} placeholder="SDE intern" onChange={(e) => set({ role: e.target.value })} />
              </label>
              <label className="ln-field">
                <span>Month of the interview</span>
                <input className="ln-input" type="month" required max={thisMonth} value={w.interviewed} onChange={(e) => set({ interviewed: e.target.value })} />
              </label>
              <label className="ln-field">
                <span>How it went</span>
                <select className="ln-input" value={w.verdict} onChange={(e) => set({ verdict: e.target.value as Verdict })}>
                  {VERDICTS.map((v) => (
                    <option key={v} value={v}>
                      {VERDICT[v]}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </section>
          {w.rounds.map((r, i) => (
            <fieldset key={i} className="lds-round-edit">
              <legend className="ln-sr">Round {i + 1}</legend>
              <div className="lds-sec-h">
                <b className="ln-grow" aria-hidden="true">
                  Round {i + 1}
                </b>
                {w.rounds.length === 1 ? null : (
                  <button type="button" className="ln-icon-btn ln-sm" aria-label={`Remove round ${i + 1}`} title={`Remove round ${i + 1}`} onClick={() => set({ rounds: w.rounds.filter((_, at) => at !== i) })}>
                    <Cross aria-hidden="true" />
                  </button>
                )}
              </div>
              <label className="ln-field">
                <span>Kind of round</span>
                <select className="ln-input" required value={r.kind} onChange={(e) => round(i, { kind: e.target.value })}>
                  <option value="">Choose one</option>
                  {[...new Set([...kinds, ...(r.kind === "" ? [] : [r.kind])])].map((k) => (
                    <option key={k} value={k}>
                      {k}
                    </option>
                  ))}
                </select>
              </label>
              <label className="ln-field">
                <span>What was asked</span>
                <textarea className="ln-input" required maxLength={4000} rows={5} value={r.asked} onChange={(e) => round(i, { asked: e.target.value })} />
              </label>
              <Linked slugs={r.problemSlugs} onChange={(problemSlugs) => round(i, { problemSlugs })} round={i + 1} />
            </fieldset>
          ))}
          {w.rounds.length >= 10 ? null : (
            <button type="button" className="lds-add" onClick={() => set({ rounds: [...w.rounds, { kind: "", asked: "", problemSlugs: [] }] })}>
              <PlusMark aria-hidden="true" />
              Add a round
            </button>
          )}
          <section className="ln-card ln-card-pad lds-form" aria-label="Advice and your name">
            <label className="ln-field">
              <span>Advice for the next person (optional)</span>
              <textarea className="ln-input" maxLength={10_000} rows={4} value={w.tips} onChange={(e) => set({ tips: e.target.value })} />
            </label>
            <label className="lds-tick">
              <input type="checkbox" checked={!w.anonymous} onChange={(e) => set({ anonymous: !e.target.checked })} />
              Show my name on it
            </label>
            <p className="ln-faint lds-hint">{w.anonymous ? "Others see “Anonymous”. Our team knows it is yours." : "Everyone who reads it sees the name on your account."}</p>
          </section>
          {(kept === "failed" && stopped) || (kept !== "saving" && isSecurityCheck(send.error)) ? (
            <Wrong>
              A quick security check is needed.{" "}
              {kept === "yes" ? "Your draft is safe: reload the page, then send it." : "What you wrote last is not saved yet: copy it, then reload the page."}{" "}
              <button type="button" className="ln-btn ln-btn-sm" onClick={reloadPage}>
                Reload
              </button>
            </Wrong>
          ) : send.isError && !isSecurityCheck(send.error) ? <Wrong>{refusal(send.error, kept === "yes" ? "It was not sent. Your draft is safe; try again." : "It was not sent. Your words stay on this page; try again.")}</Wrong> : null}
          <div className="lds-foot">
            <span className="ln-faint ln-grow" role="status">
              {kept === "saving" ? "Keeping your draft…" : kept === "yes" ? "Draft kept" : kept === "failed" ? "The draft was not kept. It stays on this page." : ""}
            </span>
            <button type="button" className="ln-btn ln-btn-ghost" disabled={drop.isPending || send.isPending} onClick={() => drop.mutate()}>
              <Bin aria-hidden="true" />
              Throw away
            </button>
            <button type="submit" className="ln-btn ln-btn-pri" disabled={!ready || !online || send.isPending}>
              Send to our team
            </button>
          </div>
        </form>
        {guide.length === 0 ? null : (
          <aside className="ln-card ln-card-pad" aria-labelledby="lds-guide">
            <div className="lds-sec-h">
              <h2 className="ln-h3" id="lds-guide">
                A write-up that helps
              </h2>
            </div>
            <ul className="lds-guide">
              {guide.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
            {screenOn(config, "posts") ? (
              <p className="ln-faint lds-hint">
                You will find it later in <ScreenLink to="posts">My posts</ScreenLink>.
              </p>
            ) : null}
          </aside>
        )}
      </div>
    </div>
  );
}

/** The site's problems a round asked, or close to them: found by name, taken out one by one. */
function Linked({ slugs, onChange, round }: { readonly slugs: readonly string[]; readonly onChange: (slugs: readonly string[]) => void; readonly round: number }) {
  const problems = useProblems();
  const [text, setText] = useState("");
  const all = (problems.data ?? []).filter((p) => p.kind === "code");
  const q = text.trim().toLowerCase();
  const found = q.length < 2 ? [] : all.filter((p) => p.title.toLowerCase().includes(q) && !slugs.includes(p.slug)).slice(0, 5);
  return (
    <div className="lds-form">
      {slugs.length === 0 ? null : (
        <ul className="lds-chips" aria-label={`Problems linked to round ${round}`}>
          {slugs.map((s) => {
            const title = all.find((p) => p.slug === s)?.title ?? s;
            return (
              <li key={s}>
                <button type="button" className="ln-btn ln-btn-sm" aria-label={`Unlink ${title}`} onClick={() => onChange(slugs.filter((x) => x !== s))}>
                  {title}
                  <Cross aria-hidden="true" />
                </button>
              </li>
            );
          })}
        </ul>
      )}
      {slugs.length >= 10 ? null : (
        <label className="ln-field">
          <span>Problems on this site like it (optional)</span>
          <input className="ln-input" type="search" value={text} placeholder="Search by name" onChange={(e) => setText(e.target.value)} />
        </label>
      )}
      {found.length === 0 ? null : (
        <ul className="lds-pick" aria-label="Problems found">
          {found.map((p) => (
            <li key={p.slug}>
              <span className="ln-grow">{p.title}</span>
              <button
                type="button"
                className="ln-btn ln-btn-sm"
                aria-label={`Link ${p.title}`}
                onClick={() => {
                  onChange([...slugs, p.slug]);
                  setText("");
                }}
              >
                Link
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
