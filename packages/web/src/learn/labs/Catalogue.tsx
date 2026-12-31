import { ArrowRight, BarChart3, Brain, ChevronRight, CircleCheck, Database, FlaskConical, Grid3x3, Sigma, SquareTerminal, Table2, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import type { LabCard, LabLevel, LabSubject, LabTrack } from "@parikshaa/core/browser";
import { LAB_LEVELS, LAB_SUBJECTS, LAB_TRACKS } from "@parikshaa/core/lab";
import { Dialog } from "@parikshaa/brand/ui";
import { labPath } from "../api-labs.ts";
import { Bar, Box, Tag, toneClass } from "../box.tsx";
import { ScreenLink } from "../context.tsx";
import type { Tone } from "../screens.ts";
import { langOf, useTextLang } from "../text-lang.ts";

/**
 * The labs as the mock lays them out (docs/learn/mock-v7, labs.js): the one to do next, then every track by subject and
 * level. A track no lab is in yet is not drawn, nor a level or subject without one: the page promises nothing.
 */
const LOOK: Readonly<Record<LabSubject, { readonly tone: Tone; readonly icon: ReactNode }>> = {
  python: { tone: "blue", icon: <SquareTerminal /> },
  numpy: { tone: "sky", icon: <Grid3x3 /> },
  pandas: { tone: "pink", icon: <Table2 /> },
  sql: { tone: "gold", icon: <Database /> },
  charts: { tone: "teal", icon: <BarChart3 /> },
  statistics: { tone: "violet", icon: <Sigma /> },
  ml: { tone: "green", icon: <Brain /> },
};
const levels = Object.keys(LAB_LEVELS) as LabLevel[];
const finished = (l: LabCard): boolean => l.done === l.activities;
const labsIn = (n: number): string => (n === 1 ? "1 lab" : `${n} labs`);
const far = (l: LabCard): string => (l.done === null || l.done === 0 ? `${l.activities} activities, about ${l.minutes} minutes` : finished(l) ? "Done" : `${l.done} of ${l.activities} activities done`);

/** The lab to open next: of those begun the one last worked in, or else the easiest not done. */
export const nextLab = (labs: readonly LabCard[]): LabCard | undefined =>
  [...labs].filter((l) => (l.lastAt ?? null) !== null && !finished(l)).sort((a, b) => b.lastAt!.localeCompare(a.lastAt!))[0] ?? [...labs].sort((a, b) => a.level.localeCompare(b.level)).find((l) => !finished(l));

export function Catalogue({ labs }: { readonly labs: readonly LabCard[] }) {
  const [shown, setShown] = useState<LabTrack | null>(null);
  const next = nextLab(labs);
  const tracks = LAB_TRACKS.map((t) => ({ ...t, labs: labs.filter((l) => l.track === t.id) })).filter((t) => t.labs.length > 0);
  const columns = levels.filter((v) => tracks.some((t) => t.level === v));
  // One published before there were tracks still has its place.
  const loose = labs.filter((l) => !tracks.some((t) => t.id === l.track));
  return (
    <>
      {next === undefined ? null : <Next lab={next} />}
      {tracks.length === 0 ? null : (
        <Box title="All tracks" id="dl-tracks" side={<span className="dl-of">{`${labs.filter(finished).length} of ${labsIn(labs.length)} done`}</span>} flush>
          <table className="dl-grid">
            <thead>
              <tr>
                <th scope="col">
                  <span className="ln-sr">Subject</span>
                </th>
                {columns.map((v) => (
                  <th key={v} scope="col">
                    {LAB_LEVELS[v]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(Object.keys(LAB_SUBJECTS) as LabSubject[])
                .filter((s) => tracks.some((t) => t.subject === s))
                .map((s) => (
                  <tr key={s} className={toneClass(LOOK[s].tone)}>
                    <th scope="row">
                      <span className="vk-tile" aria-hidden="true">
                        {LOOK[s].icon}
                      </span>
                      {LAB_SUBJECTS[s]}
                    </th>
                    {columns.map((v) => {
                      const here = tracks.filter((t) => t.subject === s && t.level === v);
                      return (
                        <td key={v} data-level={LAB_LEVELS[v]} className={here.length === 0 ? "dl-none" : undefined}>
                          {here.map((t) => (
                            <TrackButton key={t.id} track={t} labs={t.labs} onOpen={() => setShown(t)} />
                          ))}
                        </td>
                      );
                    })}
                  </tr>
                ))}
            </tbody>
          </table>
        </Box>
      )}
      {loose.length === 0 ? null : (
        <Box title="More labs" id="dl-loose" flush>
          <ul className="dl-list">
            {loose.map((l) => (
              <Row key={l.slug} lab={l} />
            ))}
          </ul>
        </Box>
      )}
      {shown === null ? null : <TrackDialog track={shown} labs={labs.filter((l) => l.track === shown.id)} onClose={() => setShown(null)} />}
    </>
  );
}

function Next({ lab: l }: { readonly lab: LabCard }) {
  const lang = langOf(l.textLanguage);
  const begun = l.done !== null;
  const { tone, icon } = LOOK[l.subject];
  return (
    <section className={`vk-tint dl-next ${toneClass(tone)}`} aria-labelledby="dl-next">
      <p>
        <Tag tone={tone}>
          <span aria-hidden="true">{icon}</span>
          {LAB_SUBJECTS[l.subject]}
        </Tag>
        <Tag tone={tone}>{LAB_LEVELS[l.level]}</Tag>
      </p>
      <h2 id="dl-next" lang={lang} data-content>
        {l.title}
      </h2>
      <p lang={lang} data-content>
        {l.summary}
      </p>
      <div className="dl-count">
        <span>{far(l)}</span>
        {begun ? <Bar done={l.done!} of={l.activities} /> : null}
      </div>
      <ScreenLink to={labPath(l.slug)} className="ln-btn ln-btn-pri">
        {begun ? "Go on" : "Start"} <span className="ln-sr">{l.title}</span>
        <ArrowRight aria-hidden="true" />
      </ScreenLink>
    </section>
  );
}

/** A track's name in the language the learner reads in. */
function Name({ track }: { readonly track: LabTrack }) {
  const { textLang } = useTextLang();
  return (
    <span lang={langOf(textLang)} data-content>
      {textLang === "hi-Latn" ? track.name.hg : track.name.en}
    </span>
  );
}

function TrackButton({ track, labs, onOpen }: { readonly track: LabTrack; readonly labs: readonly LabCard[]; readonly onOpen: () => void }) {
  const done = labs.filter(finished).length;
  const begun = labs.some((l) => l.done !== null && l.done > 0);
  return (
    <button type="button" className="dl-track" aria-haspopup="dialog" onClick={onOpen}>
      <b>
        <Name track={track} />
      </b>{" "}
      <small>{begun ? `${done} of ${labsIn(labs.length)} done` : labsIn(labs.length)}</small>
      {begun ? <Bar done={labs.reduce((n, l) => n + (l.done ?? 0) / l.activities, 0)} of={labs.length} /> : null}
    </button>
  );
}

function TrackDialog({ track, labs, onClose }: { readonly track: LabTrack; readonly labs: readonly LabCard[]; readonly onClose: () => void }) {
  const { tone, icon } = LOOK[track.subject];
  return (
    <Dialog label={track.name.en} onClose={onClose} className="dl-pop">
      <div className={`dl-pop-head ${toneClass(tone)}`}>
        <span className="vk-tile" aria-hidden="true">
          {icon}
        </span>
        <div className="ln-grow">
          <p>{`${LAB_SUBJECTS[track.subject]}, ${LAB_LEVELS[track.level]}`}</p>
          <h2>
            <Name track={track} />
          </h2>
        </div>
        <button type="button" className="ln-icon-btn" aria-label="Close" onClick={onClose}>
          <X aria-hidden="true" />
        </button>
      </div>
      <ul className="dl-list">
        {labs.map((l) => (
          <Row key={l.slug} lab={l} />
        ))}
      </ul>
    </Dialog>
  );
}

/** A lab by what it teaches, then its own name. */
function Row({ lab: l }: { readonly lab: LabCard }) {
  const lang = langOf(l.textLanguage);
  return (
    <li>
      <ScreenLink to={labPath(l.slug)} className="vk-row dl-lab">
        {finished(l) ? <CircleCheck className="dl-yes-i" aria-hidden="true" /> : <FlaskConical aria-hidden="true" />}
        <span className="ln-grow">
          <span lang={lang} data-content>
            {l.skill ?? l.title}
          </span>{" "}
          <small>
            {l.skill === null ? null : (
              <>
                <span lang={lang} data-content>
                  {l.title}
                </span>
                {". "}
              </>
            )}
            {far(l)}
          </small>
        </span>
        <ChevronRight aria-hidden="true" />
      </ScreenLink>
    </li>
  );
}
