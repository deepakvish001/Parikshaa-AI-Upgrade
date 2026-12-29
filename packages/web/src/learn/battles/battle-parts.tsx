import type { ReactNode } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { BattleLevel, BattleResult, BattleRow, BattleView, FriendState } from "@parikshaa/core/browser";
import { BATTLE_WORDS } from "@parikshaa/core/battles";
import { ScreenLink, useLearn } from "../context.tsx";
import { Failed, Loading, Offline, useLearnData, waitingForNetwork } from "../data.tsx";
import { icon } from "../icons.tsx";
import { NewCount, useBell } from "../news.tsx";
import { clockOf } from "../run-clock.tsx";
import { BattlesApi, battleKey, playPath, refusedBattle, type Battle } from "./api-battles.ts";
import { FriendsApi, refusedFriend, useFriendsChanged } from "./api-friends.ts";
import "./battles.css";

/** What the battle's pages share: the icons, the row of tests, the words, and the stage's two halves. */

export const Swords = icon(
  "swords",
  <>
    <path d="M14.5 17.5 3 6V3h3l11.5 11.5" />
    <path d="m13 19 6-6" />
    <path d="m16 16 4 4" />
    <path d="m19 21 2-2" />
    <path d="M14.5 6.5 18 3h3v3l-3.5 3.5" />
    <path d="m5 14 4 4" />
    <path d="m7 17-3 3" />
    <path d="m3 19 2 2" />
  </>,
);
export const Bot = icon(
  "bot",
  <>
    <path d="M12 8V4H8" />
    <rect width="16" height="12" x="4" y="8" rx="2" />
    <path d="M2 14h2" />
    <path d="M20 14h2" />
    <path d="M15 13v2" />
    <path d="M9 13v2" />
  </>,
);
export const LinkIcon = icon(
  "link",
  <>
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
  </>,
);
export const SendIcon = icon("send-horizontal", <path d="M3.714 3.048a.498.498 0 0 0-.683.627l2.843 7.627a2 2 0 0 1 0 1.396l-2.842 7.627a.498.498 0 0 0 .682.627l18-8.5a.5.5 0 0 0 0-.904zM6 12h16" />);
export const UserPlus = icon(
  "user-plus",
  <>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M19 8v6M22 11h-6" />
  </>,
);
export const Left = icon("arrow-left", <path d="m12 19-7-7 7-7M19 12H5" />);
export const Copy = icon(
  "copy",
  <>
    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
  </>,
);
export const Moon = icon("moon", <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />);
export const Sun = icon(
  "sun",
  <>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
  </>,
);

export type Who = "me" | "them";
const CELLS = 18;

/**
 * A side's tests as a row of cells, mine from the left and theirs from the right, so the two run toward the clock. A
 * problem has 4 tests or 90: the row has at most 18 cells, and is full only when every test passed.
 */
export function Lane({ who, best, tests, stopped = false, className }: { readonly who: Who; readonly best: number; readonly tests: number; /** The last try failed at the test after `best`. */ readonly stopped?: boolean; readonly className?: string }) {
  const cells = Math.max(1, Math.min(CELLS, tests));
  const full = tests > 0 && best >= tests;
  const lit = full ? cells : best <= 0 ? 0 : Math.min(cells - 1, Math.max(1, Math.floor((best / tests) * cells)));
  return (
    <span className={`lbt-lane lbt-${who}${className === undefined ? "" : ` ${className}`}`} role="img" aria-label={tests === 0 ? "No tests yet" : `${best} of ${tests} tests passed`}>
      {Array.from({ length: cells }, (_, i) => (
        <i key={i} className={i < lit ? "lbt-y" : i === lit && stopped && !full ? "lbt-n" : undefined} />
      ))}
    </span>
  );
}

export const initialsOf = (name: string): string => {
  const words = name.split(/[\s._-]+/).filter((w) => w !== "");
  // "Player 48211": a number of theirs, not a letter everyone has.
  const number = /^Player (\d{2})/.exec(name);
  return number !== null ? number[1]! : words.slice(0, 2).map((w) => [...w][0]!.toUpperCase()).join("");
};

/** "0:50", for a try or an end. */
export const atWords = (seconds: number): string => clockOf(Math.floor(seconds));
export const askWords = (ask: { readonly topic: string | null; readonly minutes: number }, level: string): string => `${ask.topic ?? "Any topic"}, ${level}, ${ask.minutes} min`;
export const signed = (n: number): string => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : "0");
export const OUTCOME: Readonly<Record<BattleResult["outcome"], string>> = { won: "Won", lost: "Lost", draw: "Draw" };
export const saidOf = (side: { readonly said: { readonly words: number } | null } | null): string | null => (side?.said == null ? null : (BATTLE_WORDS[side.said.words] ?? null));

/** "You won", "kite_zoya won", "A draw". */
export const headline = (battle: BattleView): string => (battle.result === null ? "" : battle.result.outcome === "draw" ? "A draw" : battle.result.outcome === "won" ? "You won" : `${battle.them?.name ?? "They"} won`);

/** Why, in one line. */
export function reasonOf(battle: BattleView): string {
  const { result, me, them, total: tests } = battle;
  if (result === null) return "";
  const name = them?.name ?? "They";
  const when = atWords(result.seconds);
  const won = result.outcome === "won";
  if (result.by === "solved") return won ? `You passed all ${tests} tests at ${when}. ${name} had ${them?.best ?? 0}.` : `${name} passed all ${tests} tests at ${when}. You had ${me.best}.`;
  if (result.by === "quit") return won ? `${name} gave up at ${when}.` : `You gave up at ${when}.`;
  if (result.by === "away") return won ? `${name} left the battle.` : "Your page was away for too long.";
  if (result.outcome === "draw") return `Time ran out with ${me.best} ${me.best === 1 ? "test" : "tests"} each.`;
  return `Time ran out. You had ${me.best} of ${tests} tests, ${name} had ${them?.best ?? 0}.`;
}

/** Battles' pages. `friends` may show how much waits there. */
export function Tabs({ at }: { readonly at: "battles" | "battles/board" | "battles/friends" | "battles/history" | "battles/rules" }) {
  const bell = useBell();
  const waits = bell === null ? 0 : bell.asks + bell.unread;
  return (
    <nav className="lbt-tabs" aria-label="Battles">
      {([["battles", "Play"], ["battles/board", "Leaderboard"], ["battles/friends", "Friends"], ["battles/history", "Your battles"], ["battles/rules", "How it works"]] as const).map(([to, name]) => (
        <ScreenLink key={to} to={to} current={to === at}>
          {name}
          {to === "battles/friends" ? <NewCount n={waits} /> : null}
        </ScreenLink>
      ))}
    </nav>
  );
}

/** Two learners who are not friends yet: asks, or says yes. Nothing where there is nothing to ask. */
export function Befriend({ person, name, state, small = false }: { readonly person: string; readonly name: string; readonly state: FriendState; readonly small?: boolean }) {
  const { client } = useLearnData();
  const changed = useFriendsChanged();
  const ask = useMutation({ mutationFn: () => new FriendsApi(client).ask(person), onSuccess: changed });
  const now = ask.data?.state ?? state;
  const size = small ? "ln-btn ln-btn-sm" : "ln-btn";
  if (now === "asked") return <span className="lbt-asked">Asked</span>;
  if (now !== "none" && now !== "asks") return null;
  return (
    <>
      <button type="button" className={now === "asks" ? `${size} ln-btn-pri` : size} disabled={ask.isPending} onClick={() => ask.mutate()} aria-label={now === "asks" ? `Accept ${name}` : `Add friend: ${name}`}>
        {now === "asks" ? null : <UserPlus aria-hidden="true" />}
        {now === "asks" ? "Accept" : "Add friend"}
      </button>
      {ask.isError ? (
        <span className="lbt-low" role="alert">
          {refusedFriend(ask.error)}
        </span>
      ) : null}
    </>
  );
}

export const LEVELS: readonly BattleLevel[] = ["easy", "medium", "hard"];

/** A battle that is over, as a line of the list: the whole of it opens its result. */
export function Row({ row }: { readonly row: BattleRow }) {
  return (
    <ScreenLink to={`battles/result/${row.id}`} className="lbt-row">
      <span className={`lbt-tag lbt-tag-${row.outcome}`}>{OUTCOME[row.outcome]}</span>
      <span className="lbt-row-w">
        <b>{row.them}</b>
        <span data-content>{row.problem}</span>
      </span>
      <span className="lbt-row-l">
        <Lane who="me" best={row.mine} tests={row.total} />
        <Lane who="them" best={row.theirs} tests={row.total} />
      </span>
      <span className={`lbt-row-c${row.change === null || row.change === 0 ? "" : row.change > 0 ? " lbt-up" : " lbt-down"}`}>{row.change === null ? "Not rated" : signed(row.change)}</span>
    </ScreenLink>
  );
}

/* ---------------- the stage: two halves and the clock between them ---------------- */

export function Half({ who, name, sub, mark, seeking = false, won = false, coming = false, children }: { readonly who: Who; readonly name: string; readonly sub: ReactNode; /** In the round: letters, or an icon. */ readonly mark: ReactNode; readonly seeking?: boolean; readonly won?: boolean; readonly coming?: boolean; readonly children?: ReactNode }) {
  return (
    <section className={`lbt-half lbt-${who}${won ? " lbt-win" : ""}${coming ? " lbt-coming" : ""}`} aria-label={name}>
      <span className={`lbt-round${seeking ? " lbt-seek" : ""}`} aria-hidden="true">
        {mark}
      </span>
      <div className="lbt-names">
        <h2>{name}</h2>
        <p>{sub}</p>
      </div>
      {children}
    </section>
  );
}

/** The whole window: what is going on, the two halves, the round between them, and what may be done. */
export function Scene({ title, me, core, them, foot, split, hideTitle = false }: { readonly title: string; readonly me: ReactNode; readonly core: ReactNode; readonly them: ReactNode; readonly foot: ReactNode; readonly split?: Who; readonly hideTitle?: boolean }) {
  return (
    <div className={`lbt-stage${split === undefined ? "" : ` lbt-w-${split}`}`}>
      <StageHead title={title} hide={hideTitle} />
      <div className="lbt-vs">
        {me}
        <div className="lbt-core">{core}</div>
        {them}
      </div>
      <div className="lbt-foot">{foot}</div>
    </div>
  );
}

export function StageHead({ title, hide = false, children }: { readonly title: string; readonly hide?: boolean; readonly children?: ReactNode }) {
  const { theme, setTheme } = useLearn();
  return (
    <header className="lbt-head">
      <ScreenLink to="battles" className="ln-icon-btn" label="Back to Battles">
        <Left aria-hidden="true" />
      </ScreenLink>
      <h1 className={hide ? "ln-sr" : undefined}>{title}</h1>
      <span className="ln-grow" />
      {children}
      <button type="button" className="ln-icon-btn" aria-label={theme === "dark" ? "Light theme" : "Dark theme"} onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
        {theme === "dark" ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
      </button>
    </header>
  );
}

/** The seconds from now to a moment of the server's. */
export const until = (battle: Pick<Battle, "ahead">, iso: string): number => (Date.parse(iso) - Date.now() - battle.ahead) / 1000;

/* ---------------- what is not there, not yet, or not allowed ---------------- */

export function Before({ query }: { readonly query: { readonly isPending: boolean; readonly fetchStatus: "fetching" | "paused" | "idle"; readonly error: unknown; readonly isFetching: boolean; readonly refetch: () => unknown } }) {
  if (waitingForNetwork(query)) return <Offline waiting />;
  if (query.isPending) return <Loading shape="list" />;
  return <Failed error={query.error} onRetry={() => void query.refetch()} retrying={query.isFetching} />;
}

export const Refused = ({ error }: { readonly error: unknown }) =>
  error === null ? null : (
    <p className="ln-notice ln-notice-error" role="alert">
      {refusedBattle(error) ?? "The battle could not be started just now. Try again in a moment."}
    </p>
  );

/** Again: another against the computer; a learner is asked, or their asking taken. */
export function Rematch({ battle, primary = false }: { readonly battle: Battle; readonly primary?: boolean }) {
  const { site, go } = useLearn();
  const { client, token } = useLearnData();
  const queryClient = useQueryClient();
  const again = useMutation({
    mutationFn: () => new BattlesApi(client).act(battle.id, "rematch"),
    onSuccess: (next) => {
      queryClient.setQueryData(battleKey(site, next.id, token), next);
      go(playPath(next.id));
    },
  });
  const asked = battle.rematch !== null && !battle.rematch.mine;
  // Their account is gone: there is nobody to ask.
  if (battle.them === null || battle.them.name === "A former learner") return null;
  return (
    <>
      <button type="button" className={primary || asked ? "ln-btn ln-btn-pri" : "ln-btn"} disabled={again.isPending} onClick={() => again.mutate()}>
        {battle.kind === "computer" ? "Play again" : asked ? `Accept ${battle.them.name}'s rematch` : "Ask for a rematch"}
      </button>
      {again.error === null ? null : <Refused error={again.error} />}
    </>
  );
}
