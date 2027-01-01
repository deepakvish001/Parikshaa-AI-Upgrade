import { Suspense, useEffect, useState, type ReactNode } from "react";
import { CalendarDays, Flame, Lock, Medal, Trophy, Users } from "lucide-react";
import { lazy } from "../lazy-chunk.ts";
import type { ProfileBody, ProfileLink, ProfileSectionId } from "@parikshaa/core/browser";
import { useContestRating } from "./api-contests.ts";
import { useRatingBoard } from "./api-social.ts";
import { useMyProfile, useOpenProfile, type MyProfile, type ProfileBadge, type ProfileView } from "./api-space.ts";
import { BadgeHex } from "./badge-hex.tsx";
import { Bar, Box, toneClass, toneFor } from "./box.tsx";
import { ScreenLink, useLearn } from "./context.tsx";
import { Offline, SignedOut, useLearnData, useOnline, useProgress, useSettings } from "./data.tsx";
import type { LanePageProps } from "./lane-pages.tsx";
import { Face, RatingLine, SolvedLately, SolvedRing } from "./own-parts.tsx";
import { PageHead } from "./page-head.tsx";
import { Year } from "./profile-heat.tsx";
import { ToProfilePage, useProfilePath } from "./profile-page-link.tsx";
import { screenOn } from "./screen-on.ts";
import { count, LinkMark, monthOf, Nothing, Pen, pending, PlusMark } from "./space-parts.tsx";

import "@parikshaa/brand/engage.css";
import "./learn-badges.css";
import "./learn-profile.css";

const ShareCard = lazy(() => import("./profile-share.tsx").then((m) => ({ default: m.ProfileShare })));
const Editor = lazy(() => import("./profile-edit.tsx").then((m) => ({ default: m.ProfileEditor })));

/**
 * The learner's profile (lane D; TUF-PARITY-PLAN §2 items 74 to 77), as the approved mock's (docs/learn/mock-v7, pages.js
 * `Profile`): who they are, what they solved and their badges at the left; a year of days, topics, projects, work and
 * studies beside it. Their own shows it all, with a way to fill each part; `profile/<username>` is another learner's,
 * only while the site lets profiles open and its owner opened it, and holds only what they show. Numbers are the site's
 * own; what the learner wrote about themselves is marked as theirs.
 */
export function Profile({ sub }: LanePageProps) {
  return sub === null ? <Mine /> : <Theirs key={sub} username={sub.split("/")[0]!} />;
}

export type Editing = "about" | "open" | "projects" | "skills" | "work" | "education" | "coding" | "social" | "other";

/** What an address may open for writing. */
const EDITS: readonly Editing[] = ["about", "education", "skills"];

function Mine() {
  const { signedIn } = useLearnData();
  const query = useMyProfile();
  if (!signedIn) {
    return (
      <div className="vk-stack lpr-page">
        <PageHead title="Profile" sub="What you did here, and what you want to say about yourself." />
        <SignedOut title="Sign in to see your profile" />
      </div>
    );
  }
  const wait = pending(query, { title: "Profile", shape: "cards" });
  return wait !== null || query.data === undefined ? wait : <Own p={query.data} />;
}

function Own({ p }: { readonly p: MyProfile }) {
  const online = useOnline();
  const { href } = useLearn();
  // `?edit=about`: from what Today says is left to set up (first-steps.tsx), straight to writing it.
  const [editing, setEditing] = useState<Editing | null>(() => {
    const asked = new URLSearchParams(window.location.search).get("edit");
    return online ? (EDITS.find((e) => e === asked) ?? null) : null;
  });
  const { open } = p;
  const [sharing, setSharing] = useState(false);
  const page = open.on ? (open.page ?? null) : null;
  const address = `profile/${open.username ?? ""}`;
  return (
    <div className="vk-stack lpr-page">
      {online ? null : <Offline />}
      {open.closedByStaff === null ? null : <p className="lds-note">Our team closed your profile to others: {open.closedByStaff}</p>}
      {open.under18 ? <p className="lds-note">You told a contest that you are under 18, so your profile stays private.</p> : null}
      {open.was == null || open.username === null ? null : (
        <p className="lds-note">
          Your username is now {open.username}. {open.was} was in use on another site too, and a username is one person&apos;s everywhere. Links you shared before still open your profile, and you can choose another username at any time.
        </p>
      )}
      {open.on && open.noticeOld ? <p className="lds-note">Your page can now show more of what you did here. Others see the new parts only once you open Sharing and save.</p> : null}
      <Whole
        p={p}
        username={open.on ? open.username : null}
        edit={online ? setEditing : null}
        own
        card={
          <>
            <p className="lpr-quiet lpr-seen">
              {open.on ? <Users aria-hidden="true" /> : <Lock aria-hidden="true" />}
              <span>
                {open.on ? (
                  <>
                    Anyone with its address can open your profile: {page === null ? <ScreenLink to={address}>{`${window.location.host}${href(address)}`}</ScreenLink> : <a href={page}>{`${window.location.host}${page}`}</a>}. {count(open.views, "view", "views")} so far.
                  </>
                ) : (
                  "Only you can see this page"
                )}
              </span>
            </p>
            <div className="lpr-acts">
              <button type="button" className="ln-btn" aria-haspopup="dialog" disabled={!online} onClick={() => setEditing("about")}>
                Edit
              </button>
              {(open.allowed && !open.under18) || open.on ? (
                <button type="button" className="ln-btn" aria-haspopup="dialog" disabled={!online} onClick={() => setEditing("open")}>
                  <LinkMark aria-hidden="true" />
                  {open.on ? "Sharing" : "Share"}
                </button>
              ) : null}
              {page === null ? null : (
                <button type="button" className="ln-btn ln-btn-pri" aria-haspopup="dialog" disabled={!online} onClick={() => setSharing(true)}>
                  Share card
                </button>
              )}
            </div>
          </>
        }
      />
      {!sharing || page === null ? null : (
        <Suspense fallback={null}>
          <ShareCard
            name={p.name}
            page={page}
            onClose={() => setSharing(false)}
            onSettings={() => {
              setSharing(false);
              setEditing("open");
            }}
          />
        </Suspense>
      )}
      {editing === null ? null : (
        <Suspense fallback={null}>
          <Editor key={editing} what={editing} p={p} onClose={() => setEditing(null)} />
        </Suspense>
      )}
    </div>
  );
}

/** Asks search engines not to list the page while it is open; the API says so of its answer too. */
function useNoIndex() {
  useEffect(() => {
    const tag = document.createElement("meta");
    tag.name = "robots";
    tag.content = "noindex";
    document.head.append(tag);
    return () => tag.remove();
  }, []);
}

/** Another learner's: on its own page where it has one; else here, as before. */
function Theirs({ username }: { readonly username: string }) {
  const { client } = useLearnData();
  const { site } = useLearn();
  const to = useProfilePath(client, site, username, useSettings().features.profilePage);
  if (to === undefined) return null;
  return to === null ? <TheirsHere username={username} /> : <ToProfilePage to={to} />;
}

function TheirsHere({ username }: { readonly username: string }) {
  useNoIndex();
  const query = useOpenProfile(username);
  const online = useOnline();
  const wait = pending(query, {
    title: "Profile",
    shape: "cards",
    missing: <Nothing of="folder" title="No such profile" body="Its owner may have closed it, or the address is wrong." />,
  });
  if (wait !== null || query.data === undefined) return wait;
  return (
    <div className="vk-stack lpr-page">
      {online ? null : <Offline />}
      <Whole p={query.data} username={query.data.username} edit={null} />
    </div>
  );
}

/** One edits by naming a part; null on another learner's page, and offline. */
type Edit = ((what: Editing) => void) | null;
const LEFT: readonly ProfileSectionId[] = ["skills", "coding", "social", "other"];
const MAIN: readonly ProfileSectionId[] = ["projects", "work", "education"];

/**
 * The page: at its left who they are, what they solved by level, their badges, skills and links; beside it the year, the
 * rating and the topics, what they solved lately and the work and studies they wrote. The rating and what was solved last
 * are the learner's own to see: nobody was asked to show those to others.
 */
function Whole({ p, username, edit, own = false, card }: { readonly p: ProfileView; readonly username: string | null; readonly edit: Edit; readonly own?: boolean; readonly card?: ReactNode }) {
  const settings = useSettings();
  const shows = (id: ProfileSectionId) => p.sections.includes(id);
  const written = p.sections.filter(isWritten);
  const empty = written.filter((id) => p.body[id].length === 0);
  const rated = own && settings.features.contestRating;
  const topics = shows("topics") && p.topics.length > 0;
  const draw = (id: ProfileSectionId) => (shows(id) && isWritten(id) && p.body[id].length > 0 ? <Section key={id} id={id} p={p} edit={edit} /> : null);
  return (
    <div className="lpr-two">
      <div className="vk-stack">
        <Card p={p} username={username} own={own}>
          {card}
        </Card>
        {shows("progress") && p.levels !== null ? (
          <Box id="lds-progress" title="Solved">
            <SolvedRing levels={p.levels} names={settings.levelNames} />
          </Box>
        ) : null}
        {shows("badges") && (p.badges.length > 0 || own) ? <Badges badges={p.badges} own={own} /> : null}
        {LEFT.map(draw)}
      </div>
      <div className="vk-stack">
        {shows("consistency") ? <Year days={p.days} today={p.today} years={p.years ?? []} username={own ? null : username} /> : null}
        {rated || topics ? (
          <div className={rated && topics ? "lpr-half" : undefined}>
            {rated ? <Rating /> : null}
            {topics ? <Topics p={p} /> : null}
          </div>
        ) : null}
        {own ? <Lately /> : null}
        {MAIN.map(draw)}
        {empty.length === 0 || edit === null ? null : <FillIn empty={empty} of={written.length} edit={edit} />}
      </div>
    </div>
  );
}

function Card({ p, username, own, children }: { readonly p: ProfileView; readonly username: string | null; readonly own: boolean; readonly children?: ReactNode }) {
  return (
    <section className="vk-box vk-bb lpr-card" aria-label={p.name}>
      <Face name={p.name} size="lg" me />
      <div>
        <h1>{p.name}</h1>
        {username === null ? null : <p className="lpr-quiet">@{username}</p>}
      </div>
      {p.body.headline === "" ? null : <p>{p.body.headline}</p>}
      {p.body.about === "" ? null : <p>{p.body.about}</p>}
      <ul className="lpr-facts">
        <li>
          <CalendarDays aria-hidden="true" />
          <span className="ln-dated">Joined {monthOf(p.joinedAt.slice(0, 7))}</span>
        </li>
        {own ? <Place /> : null}
        {p.totals === null ? null : (
          <li>
            <Flame aria-hidden="true" />
            {p.totals.currentRun} day streak, longest {p.totals.bestRun}
          </li>
        )}
        {p.totals === null || p.totals.contests === 0 ? null : (
          <li>
            <Trophy aria-hidden="true" />
            {count(p.totals.contests, "contest", "contests")} in the last year
          </li>
        )}
      </ul>
      {children}
    </section>
  );
}

/** The learner's place by contest rating, once they have one on the leaderboard. */
function Place() {
  const settings = useSettings();
  const on = settings.features.contestRating && settings.features.leaderboard && screenOn(settings, "leaderboard");
  const me = useRatingBoard({ page: 1, q: "", title: "" }, on).data?.me;
  if (!on || me === undefined || me.rank === null) return null;
  return (
    <li>
      <Medal aria-hidden="true" />
      <ScreenLink to="leaderboard">Global rank {me.rank.toLocaleString("en-IN")}</ScreenLink>
    </li>
  );
}

function Rating() {
  const view = useContestRating(true).data;
  if (view === undefined) return null;
  return (
    <Box id="lpr-rating" title="Contest rating" side={view.rating === null ? undefined : <b className="lpr-n">{view.rating}</b>}>
      {view.history.length === 0 ? <p className="lpr-quiet">Your rating starts with your first rated contest.</p> : <RatingLine history={view.history} />}
    </Box>
  );
}

const LATELY = 6;
function Lately() {
  const recent = useProgress().data?.recent ?? [];
  const names = useSettings().levelNames;
  if (recent.length === 0) return null;
  return (
    <Box id="lpr-lately" title="Solved lately" flush>
      <SolvedLately rows={recent.slice(0, LATELY)} names={names} />
    </Box>
  );
}

const TITLES: Readonly<Record<Written, string>> = {
  projects: "Projects",
  skills: "Skills",
  work: "Work",
  education: "Studies",
  coding: "Coding profiles",
  social: "Social links",
  other: "Other links",
};

function FillIn({ empty, of, edit }: { readonly empty: readonly Written[]; readonly of: number; readonly edit: (what: Editing) => void }) {
  return (
    <Box id="lds-fill" title="Fill in the rest" sub="A full profile says more when you share it." side={<span className="lpr-quiet">{`${of - empty.length} of ${of}`}</span>}>
      <div className="lpr-fill">
        {empty.map((id) => (
          <button key={id} type="button" className="ln-btn" aria-haspopup="dialog" onClick={() => edit(id)}>
            <PlusMark aria-hidden="true" />
            {FILL[id]}
          </button>
        ))}
      </div>
    </Box>
  );
}

type Written = "projects" | "skills" | "work" | "education" | "coding" | "social" | "other";
const FILL: Readonly<Record<Written, string>> = {
  projects: "Add a project",
  skills: "Add your skills",
  work: "Add an internship or a job",
  education: "Add where you study",
  coding: "Add a coding profile",
  social: "Add a social link",
  other: "Add a link",
};
/** The parts the learner writes, named one by one: a part the server adds of its own (`built`) is none of them. */
const isWritten = (id: ProfileSectionId): id is Written => Object.hasOwn(FILL, id);
function Section({ id, p, edit }: { readonly id: Written; readonly p: ProfileView; readonly edit: Edit }) {
  const name = TITLES[id];
  return (
    <Box
      id={`lds-${id}`}
      title={name}
      side={
        edit === null ? undefined : (
          <button type="button" className="ln-icon-btn ln-sm" aria-haspopup="dialog" aria-label={`Edit ${name.toLowerCase()}`} title={`Edit ${name.toLowerCase()}`} onClick={() => edit(id)}>
            <Pen aria-hidden="true" />
          </button>
        )
      }
    >
      <Entries id={id} body={p.body} />
    </Box>
  );
}

/** The badges held, as Achievements draws them; on one's own page with the way to all there are. */
const FIRST_BADGES = 8;
function Badges({ badges, own }: { readonly badges: readonly ProfileBadge[]; readonly own: boolean }) {
  const config = useSettings();
  const [all, setAll] = useState(false);
  return (
    <Box
      id="lds-badges"
      title="Badges"
      side={
        own && screenOn(config, "achievements") ? (
          <ScreenLink to="achievements" className="ln-btn ln-btn-sm">
            All
          </ScreenLink>
        ) : undefined
      }
    >
      {badges.length === 0 ? (
        <p className="lpr-quiet">No badge yet. The first is one solved problem away.</p>
      ) : (
        <ul className="lpr-badges">
          {(all ? badges : badges.slice(0, FIRST_BADGES)).map((b) => (
            <li key={b.id} title={`${b.title}: ${b.line}`}>
              <BadgeHex id={b.id} art={b.art} tone={b.tone} earned size={54} />
              <span>{b.title}</span>
            </li>
          ))}
        </ul>
      )}
      {badges.length <= FIRST_BADGES ? null : (
        <button type="button" className="ln-btn ln-btn-sm" aria-expanded={all} onClick={() => setAll(!all)}>
          {all ? "Show fewer" : `Show all ${badges.length}`}
        </button>
      )}
    </Box>
  );
}

const FIRST_TOPICS = 6;
function Topics({ p }: { readonly p: ProfileView }) {
  const [all, setAll] = useState(false);
  return (
    <Box
      id="lds-topics"
      title="Topics"
      side={
        p.topics.length <= FIRST_TOPICS ? undefined : (
          <button type="button" className="ln-btn ln-btn-sm" aria-expanded={all} onClick={() => setAll(!all)}>
            {all ? "Show fewer" : `Show all ${p.topics.length}`}
          </button>
        )
      }
    >
      <ul className="lpr-topics">
        {(all ? p.topics : p.topics.slice(0, FIRST_TOPICS)).map((t) => (
          <li key={t.tag} className={toneClass(toneFor(t.tag))}>
            <span>{t.tag}</span>
            <Bar done={t.solved} of={t.of} />
            <span className="lpr-quiet">
              {t.solved}/{t.of}
            </span>
          </li>
        ))}
      </ul>
    </Box>
  );
}

const span = (from: string, to: string | null) => `${monthOf(from)} to ${to === null ? "now" : monthOf(to)}`;
/** A link a learner gave: opened apart, and never vouched for. */
const Out = ({ to, children }: { readonly to: string; readonly children: ReactNode }) => (
  <a href={to} target="_blank" rel="noopener noreferrer nofollow ugc">
    {children}
    <span className="ln-sr"> (opens in a new tab)</span>
  </a>
);

function Entries({ id, body }: { readonly id: Written; readonly body: ProfileBody }) {
  if (id === "skills")
    return (
      <ul className="lds-chips">
        {body.skills.map((s) => (
          <li key={s} className="lds-chip">
            {s}
          </li>
        ))}
      </ul>
    );
  if (id === "projects")
    return (
      <ul className="lds-entries">
        {body.projects.map((x, i) => (
          <li key={i}>
            <b>{x.link === "" ? x.title : <Out to={x.link}>{x.title}</Out>}</b>
            {x.what === "" ? null : <p>{x.what}</p>}
            {x.tech.length === 0 ? null : <span className="ln-faint">{x.tech.join(", ")}</span>}
          </li>
        ))}
      </ul>
    );
  if (id === "work")
    return (
      <ul className="lds-entries">
        {body.work.map((x, i) => (
          <li key={i}>
            <b>{x.role === "" ? x.place : `${x.role}, ${x.place}`}</b>
            <span className="ln-faint">{span(x.from, x.to)}</span>
            {x.what === "" ? null : <p>{x.what}</p>}
          </li>
        ))}
      </ul>
    );
  if (id === "education")
    return (
      <ul className="lds-entries">
        {body.education.map((x, i) => (
          <li key={i}>
            <b>{x.place}</b>
            {x.course === "" ? null : <span>{x.course}</span>}
            <span className="ln-faint">{span(x.from, x.to)}</span>
          </li>
        ))}
      </ul>
    );
  const links: readonly ProfileLink[] = id === "coding" ? body.coding : id === "social" ? body.social : body.other;
  return (
    <ul className="lds-entries">
      {links.map((x) => (
        <li key={x.url}>
          <Out to={x.url}>{x.label}</Out>
        </li>
      ))}
    </ul>
  );
}
