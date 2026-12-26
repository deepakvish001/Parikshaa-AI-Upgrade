import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Check } from "lucide-react";
import { Meter } from "@parikshaa/brand/kit";
import { Dialog } from "@parikshaa/brand/ui";
import type { BadgeCategory, BadgeUnit, LearnScreenId } from "@parikshaa/core/browser";
import { BadgesApi, shortDay, useAchievements, type BadgeGroup, type LearnerBadge, progressText } from "./api-badges.ts";
import { BadgeHex } from "./badge-hex.tsx";
import { ScreenLink } from "./context.tsx";
import { Failed, Loading, Offline, SignedOut, useLearnData, useOnline, useSettings, waitingForNetwork } from "./data.tsx";
import { ArrowRight } from "./icons.tsx";
import { Section } from "./page-parts.tsx";
import { screenOn } from "./screen-on.ts";

const GROUPS: Readonly<Record<BadgeCategory, readonly [string, string]>> = {
  consistency: ["Consistency", "For the days you keep coming back."],
  solving: ["Problem solving", "For the code problems you solve."],
  courses: ["Courses", "For the lessons and courses you finish."],
  "taking-part": ["Taking part", "For the problem of the day, contests and what you share."],
};
const numberOf = (b: LearnerBadge) => (b.need > 1 && b.unit !== "steps" ? b.need : undefined);

/** Where the next one is worked for, by what the badge counts; the first of them that is on. */
const WAYS: readonly (readonly [units: readonly (BadgeUnit | null)[], to: LearnScreenId, words: string])[] = [
  [["days"], "potd", "See today's problem"],
  [["contests", "rating"], "contests", "See contests"],
  [["experiences"], "experiences", "Share an experience"],
  [["days", "problems", "patterns"], "practice", "Choose a problem"],
  [["days", "problems", "patterns", "lessons", "courses"], "courses", "Open your course"],
];

/** Achievements, first tab: the badge the learner is closest to, then every group with all of its badges, as the approved mock has them. */
export function Badges() {
  const { signedIn, client, site } = useLearnData();
  const online = useOnline();
  const query = useAchievements();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState<LearnerBadge | null>(null);
  const fresh = query.data?.groups.flatMap((g) => g.badges.filter((b) => b.isNew).map((b) => b.id)).join() ?? "";
  // Seen once this page has shown them; "New" stays until the page is opened again.
  useEffect(() => {
    if (fresh === "") return;
    new BadgesApi(client)
      .seen(fresh.split(","))
      .then(() => queryClient.invalidateQueries({ queryKey: ["practice", site, "streak"] }))
      .catch(() => undefined);
  }, [fresh, client, queryClient, site]);

  if (!signedIn) return <SignedOut title="Sign in to see your badges" />;
  if (waitingForNetwork(query)) return <Offline waiting />;
  if (query.data === undefined) return query.isError ? <Failed error={query.error} onRetry={() => void query.refetch()} retrying={query.isFetching} /> : <Loading />;
  const { groups } = query.data;
  const earned = groups.reduce((n, g) => n + g.earned, 0);
  return (
    <div className="la-badges">
      {online ? null : <Offline />}
      <Closest groups={groups} first={earned === 0} />
      {groups.map((g) => (
        <Group key={g.id} group={g} onOpen={setOpen} />
      ))}
      {open === null ? null : <BadgeDialog badge={open} onClose={() => setOpen(null)} />}
    </div>
  );
}

function Closest({ groups, first }: { readonly groups: readonly BadgeGroup[]; readonly first: boolean }) {
  const settings = useSettings();
  const open = groups.flatMap((g) => g.badges).filter((b) => b.state !== "earned");
  // Nearest by the share of it done; a badge of one problem is the first anyone can have.
  const near = first ? (open.find((b) => b.unit === "problems" && b.need === 1) ?? open[0]) : [...open].sort((a, b) => b.have / b.need - a.have / a.need)[0];
  if (near === undefined) return null;
  const progress = progressText(near);
  const way = WAYS.find(([units, to]) => units.includes(near.unit) && screenOn(settings, to));
  return (
    <section className="la-near ln-tone ln-t-gold" aria-labelledby="la-near-h">
      <BadgeHex id={near.id} art={near.art} tone={near.tone} number={numberOf(near)} unit={near.unit} earned size={120} />
      <div>
        <p>{first ? "Your first badge is one solved problem away." : "Closest to you now"}</p>
        <h2 id="la-near-h" data-content="">
          {near.title}
        </h2>
        <p>
          <span data-content="">{near.line}</span>
          {progress === null || near.have === 0 ? null : `. ${progress}.`}
        </p>
        {near.have === 0 ? null : <Meter value={near.have} max={near.need} tone="coin" label={`Progress to ${near.title}`} valueText={progress ?? ""} />}
      </div>
      {way === undefined ? null : (
        <ScreenLink to={way[1]} className="ln-btn ln-btn-pri">
          {way[2]}
          <ArrowRight aria-hidden="true" />
        </ScreenLink>
      )}
    </section>
  );
}

function Group({ group: g, onOpen }: { readonly group: BadgeGroup; readonly onOpen: (badge: LearnerBadge) => void }) {
  const [title, line] = GROUPS[g.id];
  return (
    <Section id={`la-${g.id}`} title={title} sub={line} side={`${g.earned} of ${g.total}`}>
      <ul className="la-stamps">
        {g.badges.map((b) => {
          const progress = progressText(b);
          return (
            <li key={b.id}>
              <button type="button" className="la-stamp" onClick={() => onOpen(b)}>
                <BadgeHex id={b.id} art={b.art} tone={b.tone} number={numberOf(b)} unit={b.unit} earned={b.state === "earned"} />
                <span className="la-stamp-title" data-content="">
                  {b.title}
                </span>
                <small data-content="">{b.line}</small>
                {b.state === "earned" ? (
                  <small className="la-got">
                    <Check aria-hidden="true" />
                    Earned {shortDay(b.earnedAt!)}
                  </small>
                ) : progress === null || b.have === 0 ? (
                  <small>Not earned yet</small>
                ) : (
                  <>
                    <span className="la-so-far" aria-hidden="true">
                      <i style={{ inlineSize: `${Math.min(100, (100 * b.have) / b.need)}%` }} />
                    </span>
                    <small>{progress}</small>
                  </>
                )}
                {b.isNew ? <span className="la-new">New</span> : null}
              </button>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

function BadgeDialog({ badge: b, onClose }: { readonly badge: LearnerBadge; readonly onClose: () => void }) {
  const progress = progressText(b);
  return (
    <Dialog label={b.title} onClose={onClose} className="la-dialog">
      <div className="la-dialog-badge">
        <BadgeHex id={b.id} art={b.art} tone={b.tone} number={numberOf(b)} unit={b.unit} earned={b.state === "earned"} size={120} />
        <h2 data-content="">
          {b.title}
        </h2>
        <p data-content="">
          {b.line}
        </p>
        {b.state === "earned" ? (
          <p className="la-quiet">Earned {shortDay(b.earnedAt!)}</p>
        ) : progress === null ? (
          <p className="la-quiet">Not earned yet</p>
        ) : (
          <div className="la-dialog-meter">
            <Meter value={b.have} max={b.need} tone={b.tone === "ink" ? "pen" : b.tone} label={`Progress to ${b.title}`} valueText={progress} />
            <p className="la-quiet">{progress}</p>
          </div>
        )}
        {b.reason === null ? null : (
          <p className="la-quiet">
            Given by our team: <span data-content="">{b.reason}</span>
          </p>
        )}
        <button type="button" className="ln-btn" onClick={onClose}>
          Close
        </button>
      </div>
    </Dialog>
  );
}
