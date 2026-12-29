import { lazy, memo, Suspense, useCallback, useEffect, useState, type FormEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowDown, ArrowUp } from "lucide-react";
import { LEARN_CONFIG_LIMITS, learnConfigProblems, normalizeLearnConfig, type CoinRules, type LearnConfig, type LearnFeatureId, type LearnScreenId, type LearnScreenSetting, type LevelNames, type PeerSolutionState, type ScreenState } from "@parikshaa/core/browser";
import { ConsoleError, type ConsoleClient } from "../api.ts";
import { SkeletonRows } from "./kit.tsx";

// The features, and the promo, topic and pattern lists (TP1 L5a): chunks of their own, loaded when the settings are.
const LearnSwitches = lazy(() => import("./LearnFeatures.tsx").then((m) => ({ default: m.LearnSwitches })));
const LearnLists = lazy(() => import("./LearnPromos.tsx").then((m) => ({ default: m.LearnLists })));

/**
 * Learn settings (migration 0097, TUF-PARITY-PLAN §4 TP0 lane D): which of Learn's screens a learner sees (on, off
 * or Soon), in what order, which need a signed-in learner, and the launch shell; and the streak, coin and
 * social-proof rules; and (TP1) whether content reads in Hinglish too, the difficulties' names, the video hosts played
 * inside Learn, peer solutions and the address "Report a mistake" writes to; and the promo cards, popular topics and
 * patterns (LearnPromos.tsx). Read by every learner's Learn from `GET /practice/<site>/learn-config` (kept up to 30 s).
 * An owner's to change (org:manage); every save is in the audit log with what changed.
 */

/** Learn's screens as staff know them (web `screens.ts` LEARN_SCREENS, in English): name and side-bar group. */
const SCREENS: Readonly<Record<LearnScreenId, readonly [name: string, group: string, note?: string]>> = {
  aaj: ["Today (Aaj)", "Today"],
  plan: ["My plan", "Today"],
  revision: ["Revision", "Today"],
  daily: ["Daily 10", "Today"],
  courses: ["Courses", "Learn"],
  roadmap: ["Roadmaps", "Learn"],
  "core-cs": ["Core CS", "Learn"],
  "ai-track": ["Work with AI", "Practice"],
  blog: ["Blog", "Learn"],
  practice: ["DSA Problems", "Practice"],
  ml: ["ML Problems", "Practice", "Machine learning and AI, stage by stage. Turn it on once its first problems are published."],
  web: ["Web Problems", "Practice", "HTML, CSS and JavaScript pages to build. Until it has problems, it says so and points to JavaScript."],
  fde: ["FDE Problems", "Practice", "Forward deployed engineering, stage by stage: customer data, APIs, AI apps, cases. Open it when its problems are published; its server problems also need Web problems (Code Studio) on."],
  lld: ["LLD Problems", "Practice", "Low-level design, stage by stage: classes, SOLID, design patterns, machine coding. Open it when its problems are published."],
  hld: ["HLD Problems", "Practice", "System design, stage by stage: scope, numbers, data, cache, queues, failure, case studies. Open it when its problems are published."],
  labs: ["Labs", "Practice", "Python notebooks over our own tables, run in the learner's browser: nothing of them is kept on the server yet."],
  "study-plans": ["Study plans", "Practice"],
  sheet: ["DSA sheet", "Practice"],
  sql: ["SQL", "Practice"],
  aptitude: ["Aptitude", "Practice"],
  potd: ["Problem of the day", "Practice"],
  contests: ["Contests", "Practice"],
  battles: ["Battles", "Practice", "Two learners, one problem, one clock; or one learner against the computer. The judge does more work while it is on."],
  leaderboard: ["Leaderboard", "Practice"],
  companies: ["Companies", "Career"],
  experiences: ["Interview experiences", "Career"],
  build: ["Build", "Career"],
  interview: ["Mock interview", "Career"],
  pramaan: ["Pramaan", "Career"],
  profile: ["Profile", "Career"],
  jobs: ["Jobs & resume", "Career"],
  achievements: ["Achievements", "Extras"],
  ide: ["Code editor", "Extras"],
  "hall-of-fame": ["Hall of fame", "Extras"],
  pricing: ["Plans", "Extras"],
  referral: ["Refer a friend", "Extras"],
  help: ["Help", "Extras"],
  lists: ["My lists", "My space"],
  notes: ["Notes", "My space"],
  "saved-code": ["Saved code", "My space"],
  reports: ["My reports", "My space"],
  posts: ["My posts", "My space"],
  community: ["Community", "My space"],
  account: ["Account", "My space"],
};

/** The screens' names alone, for the promo cards' screen choice. */
const SCREEN_NAMES = Object.fromEntries(Object.entries(SCREENS).map(([id, [name]]) => [id, name])) as Readonly<Record<LearnScreenId, string>>;

const STATE_NAME: Readonly<Record<ScreenState, string>> = { on: "On", soon: "Soon", off: "Off" };

const COIN_FIELDS: readonly (readonly [keyof CoinRules, string])[] = [
  ["checkin", "Daily check-in"],
  ["solveEasy", "Easy problem solved"],
  ["solveMedium", "Medium problem solved"],
  ["solveHard", "Hard problem solved"],
  ["mcq", "Quiz question right the first time"],
  ["potd", "Problem of the day, extra"],
  ["lesson", "Lesson finished"],
  ["quiz", "Sprint quiz passed"],
  ["module", "Module finished (milestone, from 30 minutes after its first item)"],
  ["track", "Track finished (milestone, over 7 days or more)"],
  ["dailyCap", "Most in a day (milestones aside)"],
];

const failure = (error: unknown, fallback: string) =>
  error instanceof ConsoleError ? (error.code === "stale" ? "Someone else saved these settings since you opened them. Reload and change them again." : (error.detail ?? fallback)) : fallback;

const whole = (value: string) => (value.trim() === "" ? Number.NaN : Number(value));

const LEVEL_FIELDS: readonly (readonly [keyof LevelNames, string])[] = [
  ["easy", "Easy problems are called"],
  ["medium", "Medium problems are called"],
  ["hard", "Hard problems are called"],
];

/** The video hosts as the box shows them, one a line; and back, without the blank lines. */
const hostsText = (config: LearnConfig) => config.video.hosts.join("\n");
const hostsOf = (text: string) => text.split("\n").map((h) => h.trim().toLowerCase()).filter((h) => h !== "");

type SetScreen = (id: LearnScreenId, change: Partial<{ state: ScreenState; signIn: boolean }>) => void;

/** One screen's row; drawn again only when it changed. */
const ScreenRow = memo(function ScreenRow({ screen, index, last, onSet, onMove }: { readonly screen: LearnScreenSetting; readonly index: number; readonly last: boolean; readonly onSet: SetScreen; readonly onMove: (index: number, by: -1 | 1) => void }) {
  const [name, group, note] = SCREENS[screen.id];
  return (
    <tr>
      <th scope="row">{name}</th>
      <td>
        {group}
        {note === undefined ? null : <p className="notice">{note}</p>}
      </td>
      <td>
        <select aria-label={`${name}: shown`} value={screen.state} onChange={(e) => onSet(screen.id, { state: e.target.value as ScreenState })}>
          {(["on", "soon", "off"] as const).map((state) => (
            <option key={state} value={state}>
              {STATE_NAME[state]}
            </option>
          ))}
        </select>
      </td>
      <td>
        <input type="checkbox" aria-label={`${name}: needs sign-in`} checked={screen.signIn} onChange={(e) => onSet(screen.id, { signIn: e.target.checked })} />
      </td>
      <td>
        <span className="row">
          <button type="button" className="quiet icon" aria-label={`Move ${name} up`} title="Move up" disabled={index === 0} onClick={() => onMove(index, -1)}>
            <ArrowUp aria-hidden="true" className="inline-icon" />
          </button>
          <button type="button" className="quiet icon" aria-label={`Move ${name} down`} title="Move down" disabled={last} onClick={() => onMove(index, 1)}>
            <ArrowDown aria-hidden="true" className="inline-icon" />
          </button>
        </span>
      </td>
    </tr>
  );
});

export function LearnSettings({ client, canManage }: { readonly client: ConsoleClient; readonly canManage: boolean }) {
  const queryClient = useQueryClient();
  const current = useQuery({ queryKey: ["practice", "learn-settings"], queryFn: () => client.learnSettings() });
  const [draft, setDraft] = useState<LearnConfig | null>(null);
  // The video hosts box keeps what is typed (a blank line on the way to the next host); the setting gets the hosts.
  const [hosts, setHosts] = useState("");
  useEffect(() => {
    if (current.data === undefined) return;
    // Whole, whatever the server left out: during a deploy an older one does not know the newest settings.
    const config = normalizeLearnConfig(current.data.config);
    setDraft(config);
    setHosts(hostsText(config));
  }, [current.data]);
  const save = useMutation({
    mutationFn: (config: LearnConfig) => client.saveLearnSettings(config, current.data?.version ?? 0),
    onSuccess: (view) => queryClient.setQueryData(["practice", "learn-settings"], view),
  });

  // Steady functions over the latest draft, so typing in one box does not draw every row again (ScreenRow, LearnFeatures).
  const change = useCallback((next: (draft: LearnConfig) => LearnConfig) => setDraft((d) => (d === null ? d : next(d))), []);
  const setScreen = useCallback<SetScreen>((id, to) => change((d) => ({ ...d, screens: d.screens.map((s) => (s.id === id ? { ...s, ...to } : s)) })), [change]);
  const move = useCallback(
    (index: number, by: -1 | 1) =>
      change((d) => {
        const screens = [...d.screens];
        const [screen] = screens.splice(index, 1);
        screens.splice(index + by, 0, screen!);
        return { ...d, screens };
      }),
    [change],
  );
  const setFeature = useCallback((id: LearnFeatureId, on: boolean) => change((d) => ({ ...d, features: { ...d.features, [id]: on } })), [change]);

  if (current.isError) {
    return (
      <section className="card" aria-label="Learn settings">
        <p className="error" role="alert">
          {failure(current.error, "Learn's settings could not be read.")}
        </p>
        <button type="button" onClick={() => void current.refetch()}>
          Try again
        </button>
      </section>
    );
  }
  if (draft === null || current.data === undefined) {
    return (
      <section className="card">
        <SkeletonRows rows={6} columns={4} label="Loading Learn's settings…" />
      </section>
    );
  }

  const problems = learnConfigProblems(draft);
  const changed = JSON.stringify(draft) !== JSON.stringify(current.data.config);
  const on = draft.screens.filter((s) => s.state !== "off").length;

  return (
    <form
      onSubmit={(e: FormEvent) => {
        e.preventDefault();
        save.mutate(draft);
      }}
    >
      <fieldset disabled={!canManage || save.isPending}>
        <section className="card" aria-label="Learn's screens">
          <div className="bar">
            <strong>Learn's screens</strong>
            <span className="pill">{on} shown</span>
          </div>
          <p className="notice">
            What a learner sees in Learn's side bar, the phone's menu and search. On: shown and opens. Soon: shown with a "Soon" mark; its page says it is coming.
            Off: not shown, and its address opens the home screen. The side bar keeps its groups; within a group, screens follow this order. A lesson, a problem
            and a course always open. Learners see a change within a minute.
          </p>
          <label className="check">
            <input type="checkbox" checked={draft.launch} onChange={(e) => setDraft({ ...draft, launch: e.target.checked })} /> Launch layout: Today shows the course
            the learner follows, Courses is home, and the account card has no profile link
          </label>
          <table>
            <thead>
              <tr>
                <th scope="col">Screen</th>
                <th scope="col">Group</th>
                <th scope="col">Shown</th>
                <th scope="col">Needs sign-in</th>
                <th scope="col">Order</th>
              </tr>
            </thead>
            <tbody>
              {draft.screens.map((screen, i) => (
                <ScreenRow key={screen.id} screen={screen} index={i} last={i === draft.screens.length - 1} onSet={setScreen} onMove={move} />
              ))}
            </tbody>
          </table>
        </section>

        <section className="card" aria-label="Streak, coins and public counts">
          <div className="bar">
            <strong>Streak, coins and public counts</strong>
          </div>
          <p className="notice">
            Coins are paid once per thing done. Milestones (a module or a track finished, a streak reached) are paid outside the daily most. A public count, such as
            learners online or plans made, stays hidden while it is below the floor.
          </p>
          <div className="row">
            <label>
              Days off a month that keep the streak
              <input type="number" min={0} max={31} step={1} value={Number.isNaN(draft.freezesPerMonth) ? "" : draft.freezesPerMonth} onChange={(e) => setDraft({ ...draft, freezesPerMonth: whole(e.target.value) })} />
            </label>
            <label>
              Public counts shown from
              <input type="number" min={0} max={1000000} step={1} value={Number.isNaN(draft.socialProofFloor) ? "" : draft.socialProofFloor} onChange={(e) => setDraft({ ...draft, socialProofFloor: whole(e.target.value) })} />
            </label>
          </div>
          <div className="row">
            {COIN_FIELDS.map(([key, label]) => (
              <label key={key}>
                {label}
                <input
                  type="number"
                  min={0}
                  max={100000}
                  step={1}
                  value={Number.isNaN(draft.coins[key]) ? "" : draft.coins[key]}
                  onChange={(e) => setDraft({ ...draft, coins: { ...draft.coins, [key]: whole(e.target.value) } })}
                />
              </label>
            ))}
          </div>
        </section>

        <section className="card" aria-label="Reading, levels, videos and help">
          <div className="bar">
            <strong>Reading, levels, videos and help</strong>
          </div>
          <p className="notice">
            Learn's menus and buttons are in English. Lessons, problems and course pages can also be read in Hinglish where they have it; off, everyone reads
            English.
          </p>
          <label className="check">
            <input type="checkbox" checked={draft.reading.hinglish} onChange={(e) => setDraft({ ...draft, reading: { hinglish: e.target.checked } })} /> Content can be
            read in Hinglish
          </label>
          <div className="row">
            {LEVEL_FIELDS.map(([key, label]) => (
              <label key={key}>
                {label}
                <input
                  type="text"
                  maxLength={LEARN_CONFIG_LIMITS.levelName}
                  value={draft.levelNames[key]}
                  onChange={(e) => setDraft({ ...draft, levelNames: { ...draft.levelNames, [key]: e.target.value } })}
                />
              </label>
            ))}
          </div>
          <label>
            Video hosts played inside Learn, one a line (a video from any other host opens in a new tab; only www.youtube-nocookie.com and player.vimeo.com can play inside until the page security policy allows more)
            <textarea
              rows={3}
              spellCheck={false}
              value={hosts}
              onChange={(e) => {
                setHosts(e.target.value);
                setDraft({ ...draft, video: { hosts: hostsOf(e.target.value) } });
              }}
            />
          </label>
          <div className="row">
            <label>
              Peer solutions
              <select value={draft.peerSolutions} onChange={(e) => setDraft({ ...draft, peerSolutions: e.target.value as PeerSolutionState })}>
                <option value="off">Off</option>
                <option value="on">On: learners may list their accepted code for others</option>
              </select>
            </label>
            <label>
              Help address, for "Report a mistake" and, while this server sends no email, for signing in
              <input
                type="email"
                maxLength={LEARN_CONFIG_LIMITS.supportEmail}
                placeholder="None: the button is hidden"
                value={draft.supportEmail ?? ""}
                onChange={(e) => setDraft({ ...draft, supportEmail: e.target.value.trim() === "" ? null : e.target.value.trim() })}
              />
            </label>
          </div>
          <p className="notice">
            Peer solutions stay off until you decide: some learners are under 18, and a listed solution shows the learner's name to others. You can hide any
            listed solution later.
          </p>
        </section>

        <Suspense fallback={<SkeletonRows rows={5} columns={2} label="Loading Learn's features…" />}>
          <LearnSwitches draft={draft} setDraft={setDraft} onSet={setFeature} />
        </Suspense>

        <Suspense fallback={<SkeletonRows rows={3} columns={3} label="Loading the promo cards, topics and patterns…" />}>
          <LearnLists draft={draft} setDraft={setDraft} screens={SCREEN_NAMES} />
        </Suspense>

        <section className="card" aria-label="Save Learn's settings">
          {problems.length > 0 ? (
            <ul className="error" role="alert">
              {problems.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          ) : null}
          {save.isError ? (
            <p className="error" role="alert">
              {failure(save.error, "The settings were not saved.")}
            </p>
          ) : null}
          {save.isSuccess && !changed ? (
            <p className="notice" role="status">
              Saved. Learners see it within a minute.
            </p>
          ) : null}
          <div className="row">
            <button type="submit" disabled={!changed || problems.length > 0}>
              Save Learn settings
            </button>
            <button
              type="button"
              className="secondary"
              disabled={!changed}
              onClick={() => {
                setDraft(current.data.config);
                setHosts(hostsText(current.data.config));
              }}
            >
              Undo changes
            </button>
          </div>
          <p className="notice">
            {current.data.version === 0
              ? "Never saved: Learn shows its launch default (Today, Courses and Contests)."
              : `Last saved by ${current.data.updatedBy ?? "someone"}${current.data.updatedAt === null ? "" : ` on ${new Date(current.data.updatedAt).toLocaleString("en-IN")}`}.`}
          </p>
        </section>
      </fieldset>
      {canManage ? null : <p className="notice">Only an owner can change Learn's settings.</p>}
    </form>
  );
}
