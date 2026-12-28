import type { ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";
import type { ContestKind } from "@parikshaa/core/browser";
import { useSwitches } from "./after-api.ts";
import { contestKey, useContest } from "./context.tsx";
import { count, cx, plural } from "./parts.tsx";
import { lengthOf, whenOf } from "./time.ts";

/**
 * A round's top once it is over, its leaderboard's and its problems' (docs/learn/mock-v7, pages.js `Round`): the cup, its
 * name and day, how the learner did, and the two pages as one choice. The change to the learner's rating is their own
 * rating's (`GET /contest-rating`), asked for only while the site shows ratings.
 */
interface Rated {
  readonly history: readonly { readonly kind: ContestKind; readonly slug: string; readonly before: number; readonly after: number }[];
}

export interface RoundAbout {
  readonly kind: ContestKind;
  readonly slug: string;
  /** Null while it is not known: the page then has its own word for a name. */
  readonly title: string | null;
  readonly startsAt?: string;
  readonly endsAt?: string;
  readonly problems?: number;
  readonly people?: number | null;
}

/** To Learn's contests screen: a move inside its shell, a load from the contest app's own page (which has no such address). */
export function AllContests({ className, children }: { readonly className: string; readonly children?: ReactNode }) {
  const { href, follow, embedded } = useContest();
  return (
    <a className={className} href={href("contests")} {...(embedded ? { onClick: follow("contests") } : {})}>
      {children ?? "All contests"}
    </a>
  );
}

export function RoundHead({ about, mine, side }: { readonly about: RoundAbout; readonly mine?: { readonly rank: number; readonly solved: number } | null; /** Instead of the learner's numbers: what is known of the round itself. */ readonly side?: ReactNode }) {
  const { site, practice, token, signedIn } = useContest();
  const { contestRating } = useSwitches();
  const rated = useQuery({ queryKey: contestKey(site, "rating", token), queryFn: () => practice.request<Rated>("/contest-rating"), enabled: contestRating && signedIn && mine != null, staleTime: 60_000 });
  const point = rated.data?.history.find((h) => h.kind === about.kind && h.slug === about.slug);
  const change = point === undefined ? null : point.after - point.before;
  return (
    <header className="ct-round">
      <img src="/art/cp.webp" alt="" width="112" height="112" />
      <div className="ct-round-main">
        <AllContests className="ct-round-back">
          <ArrowLeft aria-hidden="true" />
          Contests
        </AllContests>
        <h1 data-content={about.title === null ? undefined : true}>{about.title ?? "Leaderboard"}</h1>
        {about.startsAt === undefined || about.endsAt === undefined ? null : (
          <p>
            {whenOf(about.startsAt)}. {lengthOf(Date.parse(about.startsAt), Date.parse(about.endsAt))}
            {about.problems === undefined ? null : `, ${plural(about.problems, "problem")}`}.{about.people == null ? null : ` ${count(about.people)} took part.`}
          </p>
        )}
        {side}
      </div>
      {mine == null ? null : (
        <dl className="ct-round-mine">
          <div>
            <dt>your rank</dt>
            <dd>{count(mine.rank)}</dd>
          </div>
          <div>
            <dt>solved</dt>
            <dd>{about.problems === undefined ? mine.solved : `${mine.solved}/${about.problems}`}</dd>
          </div>
          {change === null ? null : (
            <div>
              <dt>rating</dt>
              <dd className={change > 0 ? "ct-cell-tick" : change < 0 ? "ct-cell-red" : undefined}>{change > 0 ? `+${change}` : change < 0 ? `−${-change}` : "0"}</dd>
            </div>
          )}
        </dl>
      )}
    </header>
  );
}

/** The round's two pages, and the way to everyone's leaderboard. `problems`: null while a past round's problems have no page here. */
export function RoundTabs({ at, board, problems, children }: { readonly at: "board" | "problems"; readonly board: string; readonly problems: string | null; readonly children?: ReactNode }) {
  const { href, follow, embedded } = useContest();
  const { leaderboard } = useSwitches();
  const tab = (id: "board" | "problems", to: string, name: string) => (
    <a className={cx("ct-tab", at === id && "ct-on")} href={href(to)} aria-current={at === id ? "page" : undefined} onClick={follow(to)}>
      {name}
    </a>
  );
  return (
    <div className="ct-round-bar">
      <nav className="ct-tabs" aria-label="This round">
        {tab("board", board, "Leaderboard")}
        {problems === null ? null : tab("problems", problems, "Problems")}
      </nav>
      {children}
      {leaderboard && embedded ? (
        <a className="ct-btn" href={href("leaderboard")} onClick={follow("leaderboard")}>
          Global leaderboard
        </a>
      ) : null}
    </div>
  );
}
