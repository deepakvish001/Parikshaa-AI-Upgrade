import { useEffect, useId, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { BadgeMark, EngageGlyph } from "@parikshaa/brand/engage";
import { Meter } from "@parikshaa/brand/kit";
import { Dialog } from "@parikshaa/brand/ui";
import type { BadgeCategory, BadgeUnit } from "@parikshaa/core/browser";
import { BadgesApi, shortDay, useAchievements, type BadgeGroup, type LearnerBadge } from "./api-badges.ts";
import { ScreenLink } from "./context.tsx";
import { Failed, Loading, Offline, SignedOut, useLearnData, useOnline, useSettings, waitingForNetwork } from "./data.tsx";
import { screenOn } from "./screen-on.ts";
import { TextLangSwitch } from "./TextLang.tsx";
import { langOf, useTextLang } from "./text-lang.ts";

const GROUPS: Readonly<Record<BadgeCategory, readonly [string, string]>> = {
  consistency: ["Consistency", "For the days you keep coming back."],
  solving: ["Problem solving", "For the code problems you solve."],
  courses: ["Courses", "For the lessons and courses you finish."],
  "taking-part": ["Taking part", "For the problem of the day, contests and what you share."],
};
const UNITS: Readonly<Record<BadgeUnit, readonly [string, string]>> = {
  days: ["day", "days"],
  problems: ["problem", "problems"],
  patterns: ["pattern", "patterns"],
  lessons: ["lesson", "lessons"],
  steps: ["step", "steps"],
  courses: ["course", "courses"],
  contests: ["contest", "contests"],
  rating: ["point", "points"],
  experiences: ["experience", "experiences"],
};
const count = (n: number) => `${n} ${n === 1 ? "badge" : "badges"} earned`;
const progressText = (b: LearnerBadge) => (b.unit === null ? null : `${b.have} of ${b.need} ${UNITS[b.unit][b.need === 1 ? 0 : 1]}`);
const numberOf = (b: LearnerBadge) => (b.need > 1 && b.unit !== "steps" ? b.need : undefined);

/** Achievements, first tab: four long cards, one for each group of badges, each opening to all of its badges. */
export function Badges() {
  const { signedIn, client, site } = useLearnData();
  const { textLang } = useTextLang();
  const online = useOnline();
  const query = useAchievements(textLang);
  const queryClient = useQueryClient();
  const [open, setOpen] = useState<LearnerBadge | null>(null);
  const settings = useSettings();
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
  const { groups, textLanguages } = query.data;
  const earned = groups.reduce((n, g) => n + g.earned, 0);
  return (
    <div className="la-badges">
      {online ? null : <Offline />}
      <header className="la-head">
        <h2>Your badges</h2>
        <span className="la-pill">
          <EngageGlyph art="star" />
          {count(earned)}
        </span>
        <TextLangSwitch className="la-end" languages={textLanguages} />
      </header>
      {earned > 0 ? null : (
        <p className="la-first">
          Your first badge is one solved problem away.{" "}
          {screenOn(settings, "practice") ? <ScreenLink to="practice">Choose a problem</ScreenLink> : <ScreenLink to="courses">Open your course</ScreenLink>}
        </p>
      )}
      <ul className="la-groups">
        {groups.map((g) => (
          <Group key={g.id} group={g} onOpen={setOpen} />
        ))}
      </ul>
      {open === null ? null : <BadgeDialog badge={open} onClose={() => setOpen(null)} />}
    </div>
  );
}

function Group({ group: g, onOpen }: { readonly group: BadgeGroup; readonly onOpen: (badge: LearnerBadge) => void }) {
  const id = useId();
  const [open, setOpen] = useState(g.badges.some((b) => b.isNew));
  const [title, line] = GROUPS[g.id];
  // The one shown at the right: the next to earn, else the last earned.
  const next = g.badges.find((b) => b.state !== "earned") ?? g.badges.at(-1)!;
  const done = g.earned === g.total;
  const state = done ? "All earned" : next.state === "started" ? (progressText(next) ?? "Started") : g.earned > 0 ? "Next one" : "Not started yet";
  return (
    <li className="ln-card la-group">
      <h3>
        <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
          <span className="la-group-text">
            <span className="la-group-title">
              {title} <small>· {count(g.earned)}</small>
            </span>
            <span className="la-group-line">{line}</span>
          </span>
          <span className="la-group-next">
            <BadgeMark art={next.art} tone={next.tone} number={numberOf(next)} earned={next.state === "earned"} size={64} />
            <span>
              <span data-content="">{next.title}</span>
              <small>{state}</small>
            </span>
          </span>
          <svg className="la-arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="m9 6 6 6-6 6" />
          </svg>
        </button>
      </h3>
      <ul id={id} className="la-stamps" hidden={!open}>
        {g.badges.map((b) => (
          <li key={b.id}>
            <button type="button" className="la-stamp" onClick={() => onOpen(b)}>
              <BadgeMark art={b.art} tone={b.tone} number={numberOf(b)} earned={b.state === "earned"} />
              <span className="la-stamp-title" data-content="">
                {b.title}
              </span>
              <small>{b.state === "earned" ? `Earned ${shortDay(b.earnedAt!)}` : (progressText(b) ?? "Not earned yet")}</small>
              {b.isNew ? <span className="la-new">New</span> : null}
            </button>
          </li>
        ))}
      </ul>
    </li>
  );
}

function BadgeDialog({ badge: b, onClose }: { readonly badge: LearnerBadge; readonly onClose: () => void }) {
  const { textLang } = useTextLang();
  const progress = progressText(b);
  return (
    <Dialog label={b.title} onClose={onClose} className="la-dialog">
      <div className="la-dialog-badge">
        <BadgeMark art={b.art} tone={b.tone} number={numberOf(b)} earned={b.state === "earned"} size={112} />
        <h2 data-content="" lang={langOf(textLang)}>
          {b.title}
        </h2>
        <p data-content="" lang={langOf(textLang)}>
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
