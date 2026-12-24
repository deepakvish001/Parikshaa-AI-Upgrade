import { useId, useState, type FormEvent, type ReactNode } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { TabPanel, Tabs } from "@parikshaa/brand/ui";
import { Trophy } from "lucide-react";
import { failed, LearnContestsApi, type ContestLearnView, type StaffContest, type StoredSettings } from "../learn-contests-api.ts";
import { Gate, TwoStepBanner, type Allowed } from "./content-kit.tsx";
import { EmptyState, SkeletonRows } from "./kit.tsx";
import type { LaneTabProps } from "./lane-tabs.tsx";
import "./learn-contests.css";

/**
 * "Rating and practice" (lane F; docs/learn/launch/tp-all/SEAM.md): what opens to learners once a contest is over (its
 * problems and editorials, taking it again), the rating proctored and practice contests share, and the words and coins
 * of Learn's contest list. Showing anything to learners is publishing (`content:publish`, two-step sign-in); every
 * step is in the audit log. A contest's own setup and results stay on Proctored contests.
 */
type Page = "after" | "rating" | "settings";
const PAGES: readonly { readonly id: Page; readonly label: string }[] = [
  { id: "after", label: "After a contest" },
  { id: "rating", label: "Rating" },
  { id: "settings", label: "Words and coins" },
];
const PUBLISHER = "Content reviewer or Owner";
const day = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });
const count = (n: number, one: string) => `${n.toLocaleString("en-IN")} ${n === 1 ? one : `${one}s`}`;
const KEY = ["contest-learn"];

export function ContestRating({ client, can }: LaneTabProps) {
  const id = useId();
  const [page, setPage] = useState<Page>("after");
  const [said, setSaid] = useState("");
  const api = new LearnContestsApi(client);
  const query = useQuery({ queryKey: KEY, queryFn: api.view });
  const may = can.content.publish;
  return (
    <section className="card lf-admin" aria-labelledby={id}>
      <h2 id={id}>Rating and practice</h2>
      <TwoStepBanner can={can.content} />
      <Tabs label="Rating and practice" idBase={id} items={PAGES} value={page} onChange={(next) => {
        setPage(next);
        setSaid("");
      }} />
      <p role="status" className="lf-said">
        {said}
      </p>
      {PAGES.map((p) => (
        <TabPanel key={p.id} idBase={id} id={p.id} value={page}>
          {p.id !== page ? null : query.isPending ? (
            <SkeletonRows label="Loading contests…" />
          ) : query.isError ? (
            <div role="alert" className="error">
              <p>{failed(query.error)}</p>
              <button type="button" className="secondary" onClick={() => void query.refetch()}>
                Try again
              </button>
            </div>
          ) : page === "after" ? (
            <AfterContests api={api} view={query.data} may={may} say={setSaid} />
          ) : page === "rating" ? (
            <Rating api={api} view={query.data} may={may} say={setSaid} />
          ) : (
            <Settings key={query.data.settings.version} api={api} settings={query.data.settings} may={may} say={setSaid} />
          )}
        </TabPanel>
      ))}
    </section>
  );
}

interface PartProps {
  readonly api: LearnContestsApi;
  readonly view: ContestLearnView;
  readonly may: Allowed;
  readonly say: (words: string) => void;
}

/** A switch of Learn that this page's work waits on, said where the work is. */
function OffNote({ on, name, children }: { readonly on: boolean; readonly name: string; readonly children: ReactNode }) {
  return on ? null : (
    <p className="notice lf-off">
      <strong>{name} is off.</strong> {children} Turn it on under Site settings, Learn, Features.
    </p>
  );
}

/** A step, its question first when it cannot be undone from here, and what went wrong beside it. */
function Step({ label, ask, may, run, done }: { readonly label: string; readonly ask?: string; readonly may: Allowed; readonly run: () => Promise<string>; readonly done: (words: string) => void }) {
  const [asking, setAsking] = useState(false);
  const queryClient = useQueryClient();
  const step = useMutation({
    mutationFn: run,
    onSuccess: async (words) => {
      setAsking(false);
      done(words);
      await queryClient.invalidateQueries({ queryKey: KEY });
    },
  });
  return (
    <span className="lf-step">
      {asking ? (
        <span className="lf-ask">
          <span>{ask}</span>
          <button type="button" disabled={step.isPending} onClick={() => step.mutate()}>
            {step.isPending ? "Working…" : `Yes, ${label.charAt(0).toLowerCase()}${label.slice(1)}`}
          </button>
          <button type="button" className="secondary" onClick={() => setAsking(false)}>
            Not now
          </button>
        </span>
      ) : (
        <Gate allowed={may} needs={PUBLISHER} className="secondary" disabled={step.isPending} onClick={() => (ask === undefined ? step.mutate() : setAsking(true))}>
          {step.isPending ? "Working…" : label}
        </Gate>
      )}
      {step.isError ? (
        <span role="alert" className="error">
          {failed(step.error)}
        </span>
      ) : null}
    </span>
  );
}

const Kind = ({ contest }: { readonly contest: StaffContest }) => <span className="pill">{contest.kind === "proctored" ? "Proctored" : "Practice"}</span>;

function AfterContests({ api, view, may, say }: PartProps) {
  return (
    <div className="lf-stack">
      <p className="notice">
        When a contest is over, release its problems: each opens in practice with its editorial, and learners can take the contest again against its own clock. Until then only
        its results are there.
      </p>
      <OffNote on={view.features.runs} name="Practise a past contest">
        Releasing works; learners reach the problems in practice, but the contest's own page stays shut.
      </OffNote>
      {view.contests.length === 0 ? (
        <EmptyState icon={Trophy}>No contest has ended yet. Each one shows here once it does.</EmptyState>
      ) : (
        <ul className="lf-rows" aria-label="Contests that are over">
          {view.contests.map((c) => {
            const { total, inBank, shown, noEditorial } = c.problems;
            return (
              <li key={`${c.kind}-${c.id}`}>
                <div className="lf-row-head">
                  <strong>{c.title}</strong>
                  <Kind contest={c} />
                  {c.releasedAt === null ? <span className="pill">Not released</span> : <span className="pill tone-ok">Released {day(c.releasedAt)}</span>}
                </div>
                <p className="notice">
                  {day(c.startsAt)} · {shown} of {count(total, "problem")} open in practice
                  {inBank < total ? ` · ${count(total - inBank, "problem")} not in the bank, so it cannot be practised` : ""}
                  {c.kind === "proctored" && c.state !== "published" ? " · results not published yet" : ""}
                </p>
                {noEditorial.length === 0 ? null : <p className="notice">No editorial written: {noEditorial.join(", ")}.</p>}
                <div className="lf-acts">
                  {c.releasedAt === null || shown < inBank ? (
                    <Step
                      label="Release problems and editorials"
                      ask={`This shows ${count(inBank - shown, "problem")} to everyone in practice. They cannot be used in a rated contest afterwards.`}
                      may={may}
                      run={async () => {
                        const done = await api.release(c);
                        return `${c.title}: ${count(done.problems, "problem")} open in practice.`;
                      }}
                      done={say}
                    />
                  ) : null}
                  <Step
                    label={c.runsOpen ? "Stop learners taking it again" : "Let learners take it again"}
                    may={may}
                    run={async () => {
                      await api.setRuns(c, !c.runsOpen);
                      return `${c.title}: learners ${c.runsOpen ? "cannot take it again now" : "can take it again once its problems are released"}.`;
                    }}
                    done={say}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function Rating({ api, view, may, say }: PartProps) {
  const [open, setOpen] = useState<string | null>(null);
  const rated = view.contests.filter((c) => c.kind === "proctored" && c.rated);
  // The latest one rated: the only one whose rating can be taken back.
  const latest = rated.reduce<StaffContest | null>((a, c) => (c.ratedAt !== null && (a === null || c.ratedAt > a.ratedAt!) ? c : a), null);
  const most = Math.max(1, ...view.spread.map((s) => s.learners));
  return (
    <div className="lf-stack">
      <p className="notice">
        Practice and proctored contests share one rating, starting at 1500. A practice contest is rated when it ends; a proctored one once its results are published. A learner
        sees their own rating only.
      </p>
      <OffNote on={view.features.rating} name="Contest rating">
        No proctored contest is rated until it is on.
      </OffNote>
      {view.spread.length === 0 ? null : (
        <figure className="lf-spread">
          <figcaption>Learners by rating</figcaption>
          <ul>
            {view.spread.map((s) => (
              <li key={s.from}>
                <span>
                  {s.from} to {s.from + 99}
                </span>
                <span className="lf-bar" aria-hidden="true">
                  <span style={{ inlineSize: `${(s.learners / most) * 100}%` }} />
                </span>
                <b>{s.learners}</b>
              </li>
            ))}
          </ul>
        </figure>
      )}
      {rated.length === 0 ? (
        <EmptyState icon={Trophy}>No rated proctored contest has ended yet.</EmptyState>
      ) : (
        <ul className="lf-rows" aria-label="Rated proctored contests">
          {rated.map((c) => (
            <li key={c.id}>
              <div className="lf-row-head">
                <strong>{c.title}</strong>
                {c.ratedAt !== null ? (
                  <span className="pill tone-ok">{c.ratedField === 0 ? "Too few took part" : `Rated, ${count(c.ratedField ?? 0, "learner")}`}</span>
                ) : c.ratingHeld ? (
                  <span className="pill tone-warn">Held</span>
                ) : (
                  <span className="pill">{c.state === "published" ? "Due" : "Waits for its results"}</span>
                )}
              </div>
              <div className="lf-acts">
                {c.ratedAt === null && c.state === "published" && view.features.rating ? (
                  <Step
                    label="Rate it now"
                    may={may}
                    run={async () => {
                      const { field } = await api.rate(c.id);
                      return field === 0 ? `${c.title}: too few took part to change a rating.` : `${c.title}: ${count(field, "learner")} rated.`;
                    }}
                    done={say}
                  />
                ) : null}
                {c.ratedAt !== null && (c.ratedField ?? 0) > 0 ? (
                  <button type="button" className="secondary" aria-expanded={open === c.id} onClick={() => setOpen(open === c.id ? null : c.id)}>
                    {open === c.id ? "Hide changes" : "See changes"}
                  </button>
                ) : null}
                {latest?.id === c.id ? (
                  <Step
                    label="Take the rating back"
                    ask="Every rating goes back to what it was before this contest, and it stays unrated until you rate it again. Coins already given stay."
                    may={may}
                    run={async () => `${c.title}: ${count((await api.undo(c.id)).learners, "rating")} taken back.`}
                    done={say}
                  />
                ) : null}
              </div>
              {open === c.id ? <Changes api={api} contest={c} /> : null}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Changes({ api, contest }: { readonly api: LearnContestsApi; readonly contest: StaffContest }) {
  const query = useQuery({ queryKey: [...KEY, contest.id, contest.ratedAt], queryFn: () => api.changes(contest.id) });
  if (query.isPending) return <p className="notice">Loading…</p>;
  if (query.isError)
    return (
      <p role="alert" className="error">
        {failed(query.error)}
      </p>
    );
  return (
    <div className="scroll" tabIndex={0} role="region" aria-label={`Rating changes of ${contest.title}`}>
      <table>
        <thead>
          <tr>
            <th scope="col">Place</th>
            <th scope="col">Learner</th>
            <th scope="col">Before</th>
            <th scope="col">After</th>
            <th scope="col">Change</th>
          </tr>
        </thead>
        <tbody>
          {query.data.changes.map((r, i) => (
            <tr key={i}>
              <td>{r.rank}</td>
              <th scope="row">{r.name}</th>
              <td>{r.before}</td>
              <td>{r.after}</td>
              <td>{r.after > r.before ? `+${r.after - r.before}` : r.after - r.before}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Settings({ api, settings, may, say }: { readonly api: LearnContestsApi; readonly settings: StoredSettings; readonly may: Allowed; readonly say: (words: string) => void }) {
  const id = useId();
  const queryClient = useQueryClient();
  const [title, setTitle] = useState(settings.title);
  const [lede, setLede] = useState(settings.lede);
  const [autoRate, setAutoRate] = useState(settings.autoRate);
  const [minField, setMinField] = useState(String(settings.minField));
  const [coins, setCoins] = useState(settings.rankCoins.join(", "));
  const [wrong, setWrong] = useState<string | null>(null);
  const save = useMutation({
    mutationFn: (rankCoins: readonly number[]) => api.saveSettings({ title: title.trim(), lede: lede.trim(), autoRate, minField: Number(minField), rankCoins }, settings.version),
    onSuccess: async () => {
      say("Saved.");
      await queryClient.invalidateQueries({ queryKey: KEY });
    },
  });
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const parts = coins.split(",").map((c) => c.trim()).filter((c) => c !== "");
    const problem =
      title.trim() === ""
        ? "Write a heading."
        : !/^\d+$/.test(minField) || Number(minField) < 2 || Number(minField) > 1000
          ? "The smallest field is a number from 2 to 1000."
          : parts.some((c) => !/^\d+$/.test(c) || Number(c) < 1 || Number(c) > 1000)
            ? "Coins are numbers from 1 to 1000, with commas between them."
            : parts.length > 50
              ? "At most 50 places get coins."
              : parts.some((c, i) => i > 0 && Number(c) > Number(parts[i - 1]))
                ? "A lower place never gets more coins than a higher one."
                : null;
    setWrong(problem);
    if (problem === null) save.mutate(parts.map(Number));
  };
  return (
    <form className="lf-stack" onSubmit={submit}>
      <div className="field">
        <label htmlFor={`${id}-title`}>Heading of the contest list</label>
        <input id={`${id}-title`} maxLength={60} value={title} onChange={(e) => setTitle(e.target.value)} />
      </div>
      <div className="field">
        <label htmlFor={`${id}-lede`}>Line under it</label>
        <textarea id={`${id}-lede`} rows={2} maxLength={240} value={lede} onChange={(e) => setLede(e.target.value)} />
      </div>
      <div className="field">
        <label className="check">
          <input type="checkbox" checked={autoRate} onChange={(e) => setAutoRate(e.target.checked)} /> Rate a proctored contest once its results are published
        </label>
      </div>
      <div className="field">
        <label htmlFor={`${id}-field`}>Fewest learners for a contest to be rated</label>
        <input id={`${id}-field`} inputMode="numeric" value={minField} onChange={(e) => setMinField(e.target.value)} />
      </div>
      <div className="field">
        <label htmlFor={`${id}-coins`}>Coins for the first places of a rated proctored contest</label>
        <input id={`${id}-coins`} value={coins} aria-describedby={`${id}-coins-note`} onChange={(e) => setCoins(e.target.value)} />
        <p className="notice" id={`${id}-coins-note`}>
          First place first, with commas. Leave it empty for none. Each learner is paid once for a contest, whatever is rated again.
        </p>
      </div>
      {wrong !== null || save.isError ? (
        <p role="alert" className="error">
          {wrong ?? failed(save.error)}
        </p>
      ) : null}
      <div className="row">
        <Gate allowed={may} needs={PUBLISHER} type="submit" disabled={save.isPending}>
          {save.isPending ? "Saving…" : "Save"}
        </Gate>
        {settings.updatedBy === null || settings.updatedAt === null ? null : (
          <span className="notice">
            Last saved by {settings.updatedBy}, {day(settings.updatedAt)}
          </span>
        )}
      </div>
    </form>
  );
}
