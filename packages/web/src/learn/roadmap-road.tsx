import { useId, useMemo, useState, type CSSProperties } from "react";
import { Meter } from "@parikshaa/brand/kit";
import type { CourseCard, HubView } from "@parikshaa/core/browser";
import { useCatalogIndex, useCourseRead } from "./catalog.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { C } from "./course-parts.tsx";
import { courseOf, followedCard, isCodeProblem, lastStage, moduleKeyOf, modulesOf, rememberedCourse, tabStore, twoParts, type CourseDef, type CourseStage, type CourseView } from "./courses.ts";
import { useLearnData, useTrack } from "./data.tsx";
import { deviceStore } from "./flag.ts";
import { ArrowRight } from "./icons.tsx";
import { LAUNCH_TRACK } from "./launch.ts";
import { art } from "./page-head.tsx";
import type { Tone, Tri } from "./screens.ts";
import { langOf, type TextLang } from "./text-lang.ts";
import { fill } from "./text.ts";
import "./roadmap-road.css";

/**
 * The approved mock's road (docs/learn/mock-v6, `roadmap`): one course of the roadmap that has every stage, its stages
 * as pins along a winding road, filled as far as the learner has come, and the stage picked under it. The stages, their
 * modules and every number are the course's own (`GET catalog/courses/<slug>` and its track), nothing is made up.
 */

export const RR = {
  label: ["The road, stage by stage"],
  here: ["You are here"],
  problemN: ["{n} problem"],
  problems: ["{n} problems"],
  stage: ["Stage {n}"],
  progress: ["{done} of {total} done"],
  carryOn: ["Carry on here"],
  open: ["Open this stage"],
  next: ["Next stage"],
  modules: ["What is in it"],
  chapterN: ["{n} chapter"],
  chapters: ["{n} chapters"],
  end: ["The end of the road"],
  endLine: ["Every stage done"],
  whole: ["The stages of {course}"],
} as const satisfies Record<string, Tri>;

/** Fewer stages than this is no road. */
const ROAD_FROM = 5;

/** Each stage of the launch track: its drawing, its colour, and what a learner is ready for after it. */
const STAGE_LOOK: Readonly<Record<string, readonly [picture: string, tone: Tone, after?: Tri]>> = {
  S0: ["first", "slate"],
  S1: ["c", "slate"],
  S2: ["strings", "green"],
  S3: ["books", "green", ["First contest"]],
  S4: ["arrays", "green"],
  S5: ["stack", "teal"],
  S6: ["tree", "teal"],
  S7: ["dp", "blue"],
  S8: ["bag", "blue", ["Ready for interviews"]],
  S9: ["target", "blue"],
  S10: ["graph", "violet"],
  S11: ["design", "pink"],
  S12: ["icpc", "red", ["ICPC regionals"]],
  S13: ["rocket", "gold"],
};
const ANY_LOOK: readonly (readonly [string, Tone])[] = [["book", "violet"], ["code", "blue"], ["bulb", "gold"], ["gear", "slate"], ["target", "red"]];
const lookAt = (course: CourseDef, stage: CourseStage, i: number) => (course.track === LAUNCH_TRACK ? STAGE_LOOK[stage.stage.id] : undefined) ?? ANY_LOOK[i % ANY_LOOK.length]!;

/** A stage's name on its pin: what stands before its colon, or after it where that is only a code ("CP 1: Pupil to Specialist (CF 1300-1600)"). */
function pinName(title: string): string {
  const [name, rest] = twoParts(title);
  return name.length <= 4 && rest !== "" ? rest.replace(/ \([^)]*\)$/, "") : name;
}

/* The road on a sheet 1180 wide: five pins a row, each row the other way, a half circle between two rows. */
const [W, LEFT, STEP, TOP, ROW, A_ROW] = [1180, 140, 225, 128, 230, 5];
const HALF = Math.PI * (ROW / 2);
const placeOf = (i: number): readonly [x: number, y: number] => {
  const row = Math.floor(i / A_ROW);
  const along = row % 2 === 0 ? i % A_ROW : A_ROW - 1 - (i % A_ROW);
  return [LEFT + along * STEP, TOP + row * ROW];
};
/** How far down the road a pin is, in its units. */
const farTo = (i: number): number => Math.floor(i / A_ROW) * ((A_ROW - 1) * STEP + HALF) + (i % A_ROW) * STEP;
function roadPath(pins: number): string {
  const last = pins - 1;
  let path = `M${placeOf(0).join(" ")}`;
  for (let row = 0; row <= Math.floor(last / A_ROW); row += 1) {
    path += `H${placeOf(Math.min(last, row * A_ROW + A_ROW - 1))[0]}`;
    if ((row + 1) * A_ROW <= last) path += `a${ROW / 2} ${ROW / 2} 0 0 ${row % 2 === 0 ? 1 : 0} 0 ${ROW}`;
  }
  return path;
}

/**
 * The course a roadmap's road is drawn from: among its live courses the one with the most stages to it, in the code
 * language of the course this device follows. Null where none has a road's worth: the roadmap shows its steps alone.
 */
export function roadCourse(view: HubView, followed: Pick<CourseCard, "codeLang"> | null): CourseCard | null {
  const courses = (view.roadmap?.steps ?? []).flatMap((s) => s.cards.flatMap((c) => (c.kind === "course" && c.live && c.group === "track" ? [c] : [])));
  return courses.find((c) => c.codeLang === followed?.codeLang) ?? courses[0] ?? null;
}

/** The road of the hub's roadmap, when one of its courses has one; nothing while it loads or when it does not come. */
export function Road({ view }: { readonly view: HubView }) {
  const { site } = useLearn();
  const { index } = useCatalogIndex();
  const card = index === undefined ? null : roadCourse(view, followedCard(index.courses, rememberedCourse(deviceStore(), site)));
  const { course } = useCourseRead(card?.slug ?? null);
  const track = useTrack(card?.track ?? null);
  const laid = useMemo(() => (course === undefined || track.data === undefined ? null : courseOf(track.data, course)), [course, track.data]);
  if (card === null || track.isError) return null;
  // Its room is kept while it comes, so the steps under it do not move.
  if (course === undefined || laid === null) return <div className="rr rr-wait" aria-hidden="true" />;
  return laid.stages.length < ROAD_FROM ? null : <RoadOf course={course} laid={laid} />;
}

const problemsIn = (stage: CourseStage): number => stage.modules.reduce((n, m) => n + m.chapters.reduce((k, c) => k + c.problems.filter(isCodeProblem).length, 0), 0);

function RoadOf({ course, laid }: { readonly course: CourseDef; readonly laid: CourseView }) {
  const { t } = useLearn();
  const { signedIn } = useLearnData();
  const lang = langOf(course.textLanguage as TextLang);
  const stages = laid.stages;
  // Where the learner is: the stage of the next thing to do. Signed out, nowhere yet.
  const at = stages.indexOf(laid.next?.stage ?? lastStage(laid)!);
  const here = signedIn && at >= 0 ? at : null;
  const [picked, setPicked] = useState<number | null>(null);
  const shown = picked ?? here ?? 0;
  const height = TOP * 2 + Math.floor(stages.length / A_ROW) * ROW;
  const spot = (i: number) => {
    const [x, y] = placeOf(i);
    return { "--x": `${(100 * x) / W}%`, "--y": `${(100 * y) / height}%` } as CSSProperties;
  };
  const path = roadPath(stages.length + 1);
  const all = farTo(stages.length);
  const count = (n: number, one: Tri, many: Tri) => fill(t(n === 1 ? one : many), { n: n.toLocaleString("en-IN") });
  return (
    <section aria-label={fill(t(RR.whole), { course: t(course.title) })}>
      <div className="rr">
        <ol className="rr-road" aria-label={t(RR.label)} style={{ "--rr-ratio": W / height } as CSSProperties}>
          <li className="rr-svg" aria-hidden="true">
            <svg viewBox={`0 0 ${W} ${height}`}>
              <path className="rr-edge" d={path} />
              <path className="rr-lane" d={path} />
              {here === null || here === 0 ? null : <path className="rr-done" d={path} pathLength="100" strokeDasharray={`${((100 * farTo(here)) / all).toFixed(2)} 100`} />}
              <path className="rr-dash" d={path} />
            </svg>
          </li>
          {stages.map((stage, i) => {
            const [picture, tone, after] = lookAt(course, stage, i);
            const n = problemsIn(stage);
            return (
              <li key={`${i}-${stage.stage.id}`} style={spot(i)} className="rr-stop">
                <button type="button" className={`rr-pin ln-tone ln-t-${tone}${i === shown ? " rr-on" : ""}`} aria-pressed={i === shown} onClick={() => setPicked(i)}>
                  {i === here ? <span className="rr-here">{t(RR.here)}</span> : null}{" "}
                  <span className="rr-drop">
                    <img src={art(picture)} alt="" width="110" height="110" loading="lazy" />
                    <em>{i}</em>
                  </span>{" "}
                  <span className="rr-name">
                    <b data-content lang={lang}>
                      {pinName(t(stage.stage.title))}
                    </b>{" "}
                    <small>{stage.total === 0 ? t(C.soon) : n === 0 ? count(stage.chapters, RR.chapterN, RR.chapters) : count(n, RR.problemN, RR.problems)}</small>{" "}
                    {after === undefined ? null : <i>{t(after)}</i>}
                  </span>
                </button>
              </li>
            );
          })}
          <li style={spot(stages.length)} className="rr-stop">
            <span className="rr-pin ln-tone ln-t-gold">
              <span className="rr-drop">
                <img src={art("cp")} alt="" width="110" height="110" loading="lazy" />
              </span>{" "}
              <span className="rr-name">
                <b>{t(RR.end)}</b> <small>{t(RR.endLine)}</small>
              </span>
            </span>
          </li>
        </ol>
      </div>
      <Stage course={course} laid={laid} at={shown} here={here} onPick={setPicked} />
    </section>
  );
}

/** The stage picked: what it is about, how far the learner is, its modules, and the way into it. */
function Stage({ course, laid, at, here, onPick }: { readonly course: CourseDef; readonly laid: CourseView; readonly at: number; readonly here: number | null; readonly onPick: (at: number) => void }) {
  const { t, site } = useLearn();
  const id = useId();
  const lang = langOf(course.textLanguage as TextLang);
  const stage = laid.stages[at]!;
  const [picture, tone] = lookAt(course, stage, at);
  const [name, rest] = twoParts(t(stage.stage.title));
  // The course's page opens on this stage's first module, or on the next thing to do where the learner is.
  const module = modulesOf(laid).find((p) => p.stage === stage);
  const count = (n: number, one: Tri, many: Tri) => fill(t(n === 1 ? one : many), { n });
  return (
    <section className={`rr-stage ln-tone ln-t-${tone}`} aria-labelledby={id}>
      <div className="rr-stage-art">
        <span>{fill(t(RR.stage), { n: at })}</span>
        <img src={art(picture)} alt="" width="190" height="190" />
      </div>
      <div className="rr-stage-b">
        <h2 id={id} data-content lang={lang}>
          {name}
        </h2>
        {rest === "" ? null : (
          <p data-content lang={lang}>
            {rest.charAt(0).toUpperCase() + rest.slice(1)}
          </p>
        )}
        {stage.total === 0 ? (
          <p>{t(C.soon)}</p>
        ) : (
          <div className="rr-prog">
            <Meter label={fill(t(C.partProgress), { title: name, done: stage.done, total: stage.total })} value={stage.done} max={stage.total} size="thick" tone="coin" />
            <span aria-hidden="true">{fill(t(RR.progress), { done: stage.done.toLocaleString("en-IN"), total: stage.total.toLocaleString("en-IN") })}</span>
          </div>
        )}
        <div className="rr-acts">
          {module === undefined ? null : (
            <ScreenLink to={`course/${course.id}`} className="ln-btn ln-btn-pri" onFollow={() => tabStore.set(moduleKeyOf(site, course.id), at === here ? "" : module.key)}>
              {t(at === here ? RR.carryOn : RR.open)}
              <ArrowRight aria-hidden="true" />
            </ScreenLink>
          )}
          {at + 1 < laid.stages.length ? (
            <button type="button" className="ln-btn" onClick={() => onPick(at + 1)}>
              {t(RR.next)}
            </button>
          ) : null}
        </div>
      </div>
      {stage.modules.length === 0 ? null : (
        <ul aria-label={t(RR.modules)}>
          {stage.modules.map((m, i) => {
            const chapters = m.chapters.filter((c) => c.lesson !== null || c.toCome !== null).length;
            return (
              <li key={`${i}-${m.title}`}>
                <span data-content>{m.title}</span> <small>{chapters > 0 ? count(chapters, RR.chapterN, RR.chapters) : count(m.total, RR.problemN, RR.problems)}</small>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
