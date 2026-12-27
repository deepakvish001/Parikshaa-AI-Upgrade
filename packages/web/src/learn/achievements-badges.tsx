import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { CircleCheck } from "lucide-react";
import { Meter } from "@parikshaa/brand/kit";
import { Dialog } from "@parikshaa/brand/ui";
import type { BadgeCategory } from "@parikshaa/core/browser";
import { BadgesApi, shortDay, useAchievements, type BadgeGroup, type LearnerBadge, progressText } from "./api-badges.ts";
import { BadgeHex, badgeTone } from "./badge-hex.tsx";
import { Bar, toneClass } from "./box.tsx";
import { Failed, Loading, Offline, SignedOut, useLearnData, useOnline, waitingForNetwork } from "./data.tsx";

const GROUPS: Readonly<Record<BadgeCategory, readonly [string, string]>> = {
  consistency: ["Consistency", "For the days you keep coming back."],
  solving: ["Problem solving", "For the code problems you solve."],
  courses: ["Courses", "For the lessons and courses you finish."],
  "taking-part": ["Taking part", "For the problem of the day, contests and what you share."],
};
const numberOf = (b: LearnerBadge) => (b.need > 1 && b.unit !== "steps" ? b.need : undefined);

/** Achievements, first tab: every group with all of its badges, a card each on the badge's colour, as the approved mock has them (docs/learn/mock-v7, more.js). */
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
  return (
    <div className="la-badges">
      {online ? null : <Offline />}
      {groups.map((g) => (
        <Group key={g.id} group={g} onOpen={setOpen} />
      ))}
      {open === null ? null : <BadgeDialog badge={open} onClose={() => setOpen(null)} />}
    </div>
  );
}

function Group({ group: g, onOpen }: { readonly group: BadgeGroup; readonly onOpen: (badge: LearnerBadge) => void }) {
  const [title, line] = GROUPS[g.id];
  return (
    <section className="la-group" aria-labelledby={`la-${g.id}`}>
      <header>
        <h2 id={`la-${g.id}`}>{title}</h2>
        <p>{line}</p>
        <span>{`${g.earned} of ${g.total}`}</span>
      </header>
      <ul className="vk-cards">
        {g.badges.map((b) => {
          const progress = progressText(b);
          return (
            <li key={b.id}>
              <button type="button" className={`vk-tint la-badge ${toneClass(badgeTone(b.tone))}`} onClick={() => onOpen(b)}>
                <span className="la-badge-top">
                  <BadgeHex id={b.id} art={b.art} tone={b.tone} number={numberOf(b)} unit={b.unit} earned={b.state === "earned"} size={84} />
                  <span>
                    <b data-content="">{b.title}</b> <small data-content="">{b.line}</small>
                  </span>
                </span>{" "}
                {b.state === "earned" ? (
                  <span className="la-got">
                    <CircleCheck aria-hidden="true" />
                    Earned {shortDay(b.earnedAt!)}
                  </span>
                ) : progress === null || b.have === 0 ? (
                  <small>Not earned yet</small>
                ) : (
                  <span className="la-so-far">
                    <Bar done={b.have} of={b.need} />
                    <small>{progress}</small>
                  </span>
                )}
                {b.isNew ? <span className="la-new">New</span> : null}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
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
