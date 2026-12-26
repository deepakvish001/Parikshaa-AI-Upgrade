import { Suspense, useEffect, useState, type ReactNode } from "react";
import { lazy } from "../lazy-chunk.ts";
import { BadgeMark } from "@parikshaa/brand/engage";
import { Donut } from "@parikshaa/brand/kit";
import type { ProfileBody, ProfileLink, ProfileSectionId } from "@parikshaa/core/browser";
import { useMyProfile, useOpenProfile, type MyProfile, type ProfileBadge, type ProfileView } from "./api-space.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { Offline, SignedOut, useLearnData, useOnline, useSettings } from "./data.tsx";
import { ArrowRight, Bookmark, BookOpen, BriefcaseBusiness, CodeXml, Lock, Target, Users, type LearnIcon } from "./icons.tsx";
import type { LanePageProps } from "./lane-pages.tsx";
import { art, PageHead } from "./page-head.tsx";
import { Heat } from "./profile-heat.tsx";
import { screenOn } from "./screen-on.ts";
import type { Tone } from "./screens.ts";
import { count, initials, LinkMark, monthOf, Nothing, Pen, pending, PlusMark } from "./space-parts.tsx";

import "@parikshaa/brand/engage.css";
import "./learn-profile.css";

const Editor = lazy(() => import("./profile-edit.tsx").then((m) => ({ default: m.ProfileEditor })));

/**
 * The learner's profile (lane D; TUF-PARITY-PLAN §2 items 74 to 77): a cover, who they are, a year of activity with its
 * contests, badges, projects, work and studies, and beside them what they solved by level and topic, skills and
 * links. Their own shows it all, with a way to fill each part; `profile/<username>` is another learner's, only while the
 * site lets profiles open and its owner opened it, and holds only what they show. Numbers are the site's own; what
 * the learner wrote about themselves is marked as theirs.
 */
export function Profile({ sub }: LanePageProps) {
  return sub === null ? <Mine /> : <Theirs key={sub} username={sub.split("/")[0]!} />;
}

export type Editing = "about" | "open" | "projects" | "skills" | "work" | "education" | "coding" | "social" | "other";

function Mine() {
  const { signedIn } = useLearnData();
  const query = useMyProfile();
  if (!signedIn) {
    return (
      <div className="ln-stack lds-page lpr-page">
        <PageHead title="Profile" sub="What you did here, and what you want to say about yourself." tone="violet" picture="idcard" />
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
  const [editing, setEditing] = useState<Editing | null>(null);
  const { open } = p;
  return (
    <div className="ln-stack lds-page lpr-page">
      {online ? null : <Offline />}
      {open.closedByStaff === null ? null : <p className="lds-note">Our team closed your profile to others: {open.closedByStaff}</p>}
      {open.under18 ? <p className="lds-note">You told a contest that you are under 18, so your profile stays private.</p> : null}
      <Card
        p={p}
        handle={open.on ? open.username : null}
        facts={open.on ? [count(open.views, "view", "views")] : ["Only you can see this page"]}
        actions={
          <>
            <button type="button" className="ln-btn" aria-haspopup="dialog" disabled={!online} onClick={() => setEditing("about")}>
              <Pen aria-hidden="true" />
              Edit profile
            </button>
            {(open.allowed && !open.under18) || open.on ? (
              <button type="button" className="ln-btn ln-btn-pri" aria-haspopup="dialog" disabled={!online} onClick={() => setEditing("open")}>
                <LinkMark aria-hidden="true" />
                {open.on ? "Sharing" : "Share"}
              </button>
            ) : null}
          </>
        }
      />
      {open.on || p.intro !== "" ? (
        <div className="lds-note">
          <p>
            {open.on ? (
              <>
                Anyone with its address can open your profile: <ScreenLink to={`profile/${open.username ?? ""}`}>{`${window.location.origin}${href(`profile/${open.username ?? ""}`)}`}</ScreenLink>
              </>
            ) : (
              p.intro
            )}
          </p>
        </div>
      ) : null}
      <Sections p={p} edit={online ? setEditing : null} />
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

function Theirs({ username }: { readonly username: string }) {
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
    <div className="ln-stack lds-page lpr-page">
      {online ? null : <Offline />}
      <Card p={query.data} handle={query.data.username} facts={[]} />
      <Sections p={query.data} edit={null} />
    </div>
  );
}

function Card({ p, handle, facts, actions }: { readonly p: ProfileView; readonly handle: string | null; readonly facts: readonly string[]; readonly actions?: ReactNode }) {
  return (
    <section className="ln-card lpr-card" aria-label={p.name}>
      <div className={`lds-cover lds-cover-${p.body.cover}`} aria-hidden="true">
        <img src={art("scene-desk")} alt="" width="520" height="347" />
      </div>
      <div className="lds-who">
        <span className="lds-face" aria-hidden="true">
          {initials(p.name)}
        </span>
        <div className="lds-who-text">
          <h1 className="ln-page-h1">{p.name}</h1>
          {p.body.headline === "" ? null : <p>{p.body.headline}</p>}
          <ul className="lpr-facts">
            {facts.map((fact) => (
              <li key={fact}>
                {handle === null ? <Lock aria-hidden="true" /> : <Users aria-hidden="true" />}
                {fact}
              </li>
            ))}
            {handle === null ? null : <li>@{handle}</li>}
            <li className="ln-dated">Here since {monthOf(p.joinedAt.slice(0, 7))}</li>
          </ul>
        </div>
        {actions === undefined ? null : <div className="lds-acts">{actions}</div>}
      </div>
      {p.body.about === "" ? null : <p className="lpr-about">{p.body.about}</p>}
    </section>
  );
}

/** Four numbers of the site's own; one whose part is kept back is not there. */
function Four({ p }: { readonly p: ProfileView }) {
  const { totals, levels } = p;
  const solved = levels === null ? 0 : levels.easy.solved + levels.medium.solved + levels.hard.solved;
  const tiles: readonly { readonly tone: Tone; readonly picture: string; readonly n: number; readonly what: string; readonly more: string }[] = [
    ...(totals === null ? [] : [{ tone: "red", picture: "flame", n: totals.currentRun, what: "day streak", more: totals.currentRun > 0 && totals.currentRun >= totals.bestRun ? "Longest yet" : `Longest: ${totals.bestRun}` } as const]),
    ...(levels === null ? [] : [{ tone: "blue", picture: "target", n: solved, what: solved === 1 ? "problem solved" : "problems solved", more: `${levels.hard.solved} of them hard` } as const]),
    ...(totals === null ? [] : [{ tone: "violet", picture: "podium", n: totals.contests, what: totals.contests === 1 ? "contest" : "contests", more: "In the last year" } as const]),
    ...(p.badges.length === 0 ? [] : [{ tone: "gold", picture: "medal", n: p.badges.length, what: p.badges.length === 1 ? "badge" : "badges", more: "Earned here" } as const]),
  ];
  if (tiles.length === 0) return null;
  return (
    <ul className="lpr-four" aria-label="In numbers">
      {tiles.map((t) => (
        <li key={t.picture} className={`ln-tone ln-t-${t.tone}`}>
          <img src={art(t.picture)} alt="" width="66" height="66" />
          <span>
            <b>{t.n.toLocaleString("en-IN")}</b> {t.what} <small>{t.more}</small>
          </span>
        </li>
      ))}
    </ul>
  );
}

const TITLES: Readonly<Record<ProfileSectionId, string>> = {
  consistency: "The year",
  badges: "Trophy shelf",
  projects: "Projects",
  progress: "Problems solved",
  topics: "By topic",
  skills: "Skills",
  work: "Work",
  education: "Studies",
  coding: "Coding profiles",
  social: "Social links",
  other: "Other links",
};
const MAIN: readonly ProfileSectionId[] = ["badges", "projects", "work", "education"];

function Sections({ p, edit }: { readonly p: ProfileView; readonly edit: ((what: Editing) => void) | null }) {
  const draw = (id: ProfileSectionId) => <Section key={id} id={id} p={p} edit={edit} />;
  // The year has the page's whole width; what is still empty is in one card, at the end.
  const written = p.sections.filter(isWritten);
  const empty = edit === null ? [] : written.filter((id) => p.body[id].length === 0);
  const shown = p.sections.filter((id) => id !== "consistency" && !(isWritten(id) && empty.includes(id)));
  const wide = shown.filter((id) => MAIN.includes(id) && !(id === "badges" && p.badges.length === 0 && edit === null));
  const fill = empty.length === 0 || edit === null ? null : <FillIn empty={empty} of={written.length} edit={edit} />;
  return (
    <>
      <Four p={p} />
      {p.sections.includes("consistency") ? draw("consistency") : null}
      <div className="lds-two">
        {/* Nothing of theirs for the wide column yet: what they can add stands there. */}
        <div className="lds-col">{wide.length === 0 ? fill : wide.map(draw)}</div>
        <div className="lds-col">
          {shown.filter((id) => !MAIN.includes(id)).map(draw)}
          {wide.length === 0 ? null : fill}
        </div>
      </div>
    </>
  );
}

function FillIn({ empty, of, edit }: { readonly empty: readonly Written[]; readonly of: number; readonly edit: (what: Editing) => void }) {
  const done = of - empty.length;
  return (
    <section className="ln-card ln-card-pad lpr-fill" aria-labelledby="lds-fill">
      <h2 className="ln-h3" id="lds-fill">
        Fill in the rest
      </h2>
      <p className="ln-faint">
        {done} of {of} done. A full profile says more when you share it.
      </p>
      <span className="lpr-done" aria-hidden="true">
        {Array.from({ length: of }, (_, i) => (
          <i key={i} className={i < done ? "lpr-on" : undefined} />
        ))}
      </span>
      {empty.map((id) => {
        const Icon = FILL_ICON[id];
        return (
          <button key={id} type="button" className="lds-add" aria-haspopup="dialog" onClick={() => edit(id)}>
            <span className="lpr-tile ln-tone ln-t-slate" aria-hidden="true">
              <Icon />
            </span>
            {FILL[id]}
            <PlusMark aria-hidden="true" />
          </button>
        );
      })}
    </section>
  );
}

type Written = "projects" | "skills" | "work" | "education" | "coding" | "social" | "other";
const isWritten = (id: ProfileSectionId): id is Written => !["consistency", "badges", "progress", "topics"].includes(id);
const FILL: Readonly<Record<Written, string>> = {
  projects: "Add a project",
  skills: "Add your skills",
  work: "Add an internship or a job",
  education: "Add where you study",
  coding: "Add a coding profile",
  social: "Add a social link",
  other: "Add a link",
};
const FILL_ICON: Readonly<Record<Written, LearnIcon>> = { projects: Bookmark, skills: Target, work: BriefcaseBusiness, education: BookOpen, coding: CodeXml, social: Users, other: LinkMark };

function Section({ id, p, edit }: { readonly id: ProfileSectionId; readonly p: ProfileView; readonly edit: ((what: Editing) => void) | null }) {
  const written = isWritten(id);
  // What is not there is said once, under "Fill in the rest", and not at all on another learner's page.
  if (written && p.body[id].length === 0) return null;
  if (id === "badges" && p.badges.length === 0 && edit === null) return null;
  if (id === "topics" && p.topics.length === 0) return null;
  return (
    <section className="ln-card ln-card-pad" aria-labelledby={`lds-${id}`}>
      <div className="lds-sec-h">
        <h2 className="ln-h3" id={`lds-${id}`}>
          {TITLES[id]}
        </h2>
        {written && edit !== null ? (
          <button type="button" className="ln-icon-btn ln-sm" aria-haspopup="dialog" aria-label={`Edit ${TITLES[id].toLowerCase()}`} title={`Edit ${TITLES[id].toLowerCase()}`} onClick={() => edit(id)}>
            <Pen aria-hidden="true" />
          </button>
        ) : null}
      </div>
      {id === "consistency" ? (
        <Heat days={p.days} today={p.today} streak={p.totals} />
      ) : id === "badges" ? (
        <BadgeRow badges={p.badges} own={edit !== null} />
      ) : id === "progress" ? (
        <Levels p={p} />
      ) : id === "topics" ? (
        <Topics p={p} />
      ) : (
        <Entries id={id} body={p.body} />
      )}
    </section>
  );
}

/** Shown before "Show all": two rows on a laptop. */
const FIRST_BADGES = 8;
/** The badges held, as Achievements draws them. */
function BadgeRow({ badges, own }: { readonly badges: readonly ProfileBadge[]; readonly own: boolean }) {
  const config = useSettings();
  const [all, setAll] = useState(false);
  return (
    <>
      {badges.length === 0 ? (
        <p className="ln-faint">No badge yet. The first is one solved problem away.</p>
      ) : (
        <ul className="lds-badges">
          {(all ? badges : badges.slice(0, FIRST_BADGES)).map((b) => (
            <li key={b.id}>
              <BadgeMark art={b.art} tone={b.tone} earned size={72} />
              <b>{b.title}</b>
              <span className="ln-faint">{b.line}</span>
            </li>
          ))}
        </ul>
      )}
      {badges.length <= FIRST_BADGES ? null : (
        <button type="button" className="ln-btn ln-btn-ghost ln-btn-sm" aria-expanded={all} onClick={() => setAll(!all)}>
          {all ? "Show fewer" : `Show all ${badges.length}`}
        </button>
      )}
      {own && screenOn(config, "achievements") ? (
        <ScreenLink to="achievements" className="ln-btn ln-btn-ghost ln-btn-sm">
          All achievements
          <ArrowRight aria-hidden="true" />
        </ScreenLink>
      ) : null}
    </>
  );
}

function Levels({ p }: { readonly p: ProfileView }) {
  const names = useSettings().levelNames;
  if (p.levels === null) return null;
  const { easy, medium, hard } = p.levels;
  return (
    <Donut
      label="Problems solved by level"
      max={easy.of + medium.of + hard.of}
      parts={[
        { label: names.easy, value: easy.solved, of: easy.of, tone: "tick" },
        { label: names.medium, value: medium.solved, of: medium.of, tone: "coin" },
        { label: names.hard, value: hard.solved, of: hard.of, tone: "red" },
      ]}
    >
      <b>{easy.solved + medium.solved + hard.solved}</b>
    </Donut>
  );
}

const FIRST_TOPICS = 6;
const TOPIC_TONES: readonly Tone[] = ["blue", "red", "sky", "orange", "teal", "violet", "pink", "green"];
function Topics({ p }: { readonly p: ProfileView }) {
  const [all, setAll] = useState(false);
  const shown = all ? p.topics : p.topics.slice(0, FIRST_TOPICS);
  return (
    <>
      <ul className="lds-entries lpr-topics">
        {shown.map((t, i) => (
          <li key={t.tag} className={`lds-topic ln-tone ln-t-${TOPIC_TONES[i % TOPIC_TONES.length]}`}>
            <span className="lpr-tile" aria-hidden="true">
              {t.tag.slice(0, 1).toUpperCase()}
            </span>
            <span>{t.tag}</span>{" "}
            <span className="ln-faint">
              {t.solved} of {t.of}
            </span>
            <span className="lds-bar" aria-hidden="true">
              <i style={{ width: `${t.of === 0 ? 0 : Math.round((t.solved / t.of) * 100)}%` }} />
            </span>
          </li>
        ))}
      </ul>
      {p.topics.length <= FIRST_TOPICS ? null : (
        <button type="button" className="ln-btn ln-btn-ghost ln-btn-sm" aria-expanded={all} onClick={() => setAll(!all)}>
          {all ? "Show fewer" : `Show all ${p.topics.length}`}
        </button>
      )}
    </>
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

function Entries({ id, body }: { readonly id: ProfileSectionId; readonly body: ProfileBody }) {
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
