import { useId, useMemo } from "react";
import { ChevronRight, Folder as FolderIcon, FolderOpen } from "lucide-react";
import type { CourseCard, HubView } from "@parikshaa/core/browser";
import { useAddress, withQuery } from "./address.ts";
import { toneClass, TONES } from "./box.tsx";
import { useCatalogIndex, useCourseRead } from "./catalog.ts";
import { useLearn } from "./context.tsx";
import { C } from "./course-parts.tsx";
import { SOON } from "./course-folders.ts";
import { chapterPath, courseOf, followedCard, isCodeProblem, lastStage, modulesOf, rememberedCourse, twoParts, type CourseDef, type CourseModule, type CourseStage, type CourseView } from "./courses.ts";
import { useLearnData, useTrack } from "./data.tsx";
import { deviceStore } from "./flag.ts";
import { FolderCards, type FolderCard } from "./folder-read.tsx";
import { useMode } from "./folder-parts.tsx";
import { Check } from "./page-kit.tsx";
import { LAUNCH_TRACK } from "./launch.ts";
import { art } from "./page-head.tsx";
import type { Tone, Tri } from "./screens.ts";
import { SideFolders } from "./side-folders.tsx";
import { langOf, type TextLang } from "./text-lang.ts";
import { fill } from "./text.ts";
import "./roadmap-road.css";

/**
 * The approved mock's roadmap (docs/learn/mock-v7, `roadmap`): one course of the roadmap that has every stage, its stages in
 * a row, ticked as far as the learner has come; the stages and their modules as folders in the side bar; and the stage
 * picked, with one module's chapters as cards. The stages, their modules and every number are the course's own
 * (`GET catalog/courses/<slug>` and its track), nothing is made up. The stage and the module on show are in the address.
 */

export const RR = {
  label: ["The stages, in order"],
  here: ["you are here"],
  done: ["done"],
  problemN: ["{n} problem"],
  problems: ["{n} problems"],
  stage: ["Stage {n}"],
  stageName: ["Stage {n} {name}"],
  progress: ["{done} of {total} done"],
  open: ["Open the sheet"],
  chapterN: ["{n} chapter"],
  chapters: ["{n} chapters"],
  whole: ["The stages of {course}"],
  folders: ["Roadmap"],
  stages: ["{n} stages"],
} as const satisfies Record<string, Tri>;

/** Fewer stages than this is no road. */
const ROAD_FROM = 5;

/** Each stage of the launch track: its drawing and its colour. */
const STAGE_LOOK: readonly (readonly [picture: string, tone: Tone])[] = [
  ["first", "sky"],
  ["l1", "sky"],
  ["arrays", "sky"],
  ["gear", "sky"],
  ["search", "blue"],
  ["stack", "blue"],
  ["graph", "blue"],
  ["dp", "violet"],
  ["design", "violet"],
  ["l2", "gold"],
  ["math", "gold"],
  ["l3", "gold"],
  ["icpc", "red"],
  ["cp", "red"],
];
const ANY_PICTURE = ["book", "code", "bulb", "gear", "target"] as const;
const lookAt = (course: CourseDef, i: number): readonly [string, Tone] => (course.track === LAUNCH_TRACK ? STAGE_LOOK[i] : undefined) ?? [ANY_PICTURE[i % ANY_PICTURE.length]!, TONES[i % TONES.length]!];

/** A stage's name: what stands before its colon, or after it where that is only a code ("CP 1: Pupil to Specialist (CF 1300-1600)"). */
function nameOf(title: string): readonly [name: string, rest: string] {
  const [name, rest] = twoParts(title);
  return name.length <= 4 && rest !== "" ? [rest.replace(/ \([^)]*\)$/, ""), ""] : [name, rest];
}

/**
 * The course a roadmap's stages are drawn from: among its live courses the one with the most stages to it, in the code
 * language of the course this device follows. Null where none has a road's worth: the roadmap shows its steps alone.
 */
export function roadCourse(view: HubView, followed: Pick<CourseCard, "codeLang"> | null): CourseCard | null {
  const courses = (view.roadmap?.steps ?? []).flatMap((s) => s.cards.flatMap((c) => (c.kind === "course" && c.live && c.group === "track" ? [c] : [])));
  return courses.find((c) => c.codeLang === followed?.codeLang) ?? courses[0] ?? null;
}

/** The stages of the hub's roadmap, when one of its courses has them; nothing while they load or when they do not come. */
export function Road({ view }: { readonly view: HubView }) {
  const { site } = useLearn();
  const { index } = useCatalogIndex();
  const card = index === undefined ? null : roadCourse(view, followedCard(index.courses, rememberedCourse(deviceStore(), site)));
  const { course } = useCourseRead(card?.slug ?? null);
  const track = useTrack(card?.track ?? null);
  const laid = useMemo(() => (course === undefined || track.data === undefined ? null : courseOf(track.data, course)), [course, track.data]);
  if (card === null || track.isError) return null;
  // Its room is kept while it comes, so the steps under it do not move.
  if (course === undefined || laid === null) return <div className="rr-wait" aria-hidden="true" />;
  return laid.stages.length < ROAD_FROM ? null : <RoadOf course={course} laid={laid} />;
}

const chaptersIn = (module: CourseModule) => module.chapters.filter((c) => c.lesson !== null || c.toCome !== null);
const problemsOf = (modules: readonly CourseModule[]): number => modules.reduce((n, m) => n + m.chapters.reduce((k, c) => k + c.problems.filter(isCodeProblem).length, 0), 0);

function RoadOf({ course, laid }: { readonly course: CourseDef; readonly laid: CourseView }) {
  const { t } = useLearn();
  const { signedIn } = useLearnData();
  const [query, setQuery] = useAddress();
  const lang = langOf(course.textLanguage as TextLang);
  const { stages } = laid;
  // Where the learner is: the stage of the next thing to do. Signed out, nowhere yet.
  const next = stages.indexOf(laid.next?.stage ?? lastStage(laid)!);
  const here = signedIn && next >= 0 ? next : null;
  const asked = /^(\d{1,2})(?:\.(\d{1,2}))?$/.exec(query.get("stage") ?? "");
  const shown = Math.min(asked === null ? (here ?? 0) : Number(asked[1]), stages.length - 1);
  const stage = stages[shown]!;
  // The module on show: the one asked for, else the one with the next thing to do, else the first.
  const own = laid.next === null ? -1 : stage.modules.indexOf(laid.next.module);
  const at = Math.min(asked?.[2] === undefined ? Math.max(0, own) : Number(asked[2]), Math.max(0, stage.modules.length - 1));
  const pick = (to: string) => setQuery({ stage: to });
  const count = (n: number, one: Tri, many: Tri) => fill(t(n === 1 ? one : many), { n: n.toLocaleString("en-IN") });
  const sizeOf = (s: CourseStage) => {
    const n = problemsOf(s.modules);
    return s.modules.length === 0 ? t(C.soon) : n === 0 ? count(s.planned, RR.chapterN, RR.chapters) : count(n, RR.problemN, RR.problems);
  };
  return (
    <section className="rr" aria-label={fill(t(RR.whole), { course: t(course.title) })}>
      <ol className="vk-box rr-row" aria-label={t(RR.label)}>
        {stages.map((s, i) => {
          const done = s.total > 0 && s.done === s.total && s.state === "full";
          const past = done || (here !== null && i < here);
          const [name] = nameOf(t(s.stage.title));
          return (
            <li key={`${i}-${s.stage.id}`} className={`${toneClass(lookAt(course, i)[1])}${past ? " rr-done" : i === here ? " rr-now" : ""}`}>
              <button type="button" aria-pressed={i === shown} onClick={() => pick(String(i))} aria-label={`${fill(t(RR.stageName), { n: i, name })}, ${sizeOf(s)}${i === here ? `, ${t(RR.here)}` : done ? `, ${t(RR.done)}` : ""}`}>
                <i>{past ? <Check aria-hidden="true" /> : i}</i>{" "}
                <span data-content lang={lang}>
                  {name.split(" to ")[0]}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      <SideFolders title={t(RR.folders)} sub={fill(t(RR.stages), { n: stages.length })}>
        <ul>
          {stages.map((s, i) => {
            const n = problemsOf(s.modules);
            const open = i === shown;
            return (
              <li key={`${i}-${s.stage.id}`} className={toneClass(lookAt(course, i)[1])}>
                <button type="button" className={`sf-row${open ? " fo-open" : ""}`} aria-expanded={open} onClick={() => pick(String(i))}>
                  <ChevronRight aria-hidden="true" className="sf-caret" />
                  {open ? <FolderOpen aria-hidden="true" /> : <FolderIcon aria-hidden="true" />}
                  <span className="sf-name" data-content lang={lang}>
                    {i}. {nameOf(t(s.stage.title))[0]}
                  </span>
                  {n === 0 ? null : <span className="sf-n">{n.toLocaleString("en-IN")}</span>}
                </button>
                {!open || s.modules.length === 0 ? null : (
                  <ul className="sf-in">
                    {s.modules.map((m, j) => (
                      <li key={`${j}-${m.title}`}>
                        <button type="button" className="sf-row" aria-current={j === at ? "true" : undefined} onClick={() => pick(`${i}.${j}`)}>
                          <FolderIcon aria-hidden="true" />
                          <span className="sf-name" data-content>
                            {m.title}
                          </span>
                          <span className="sf-n">{chaptersIn(m).length > 0 ? chaptersIn(m).length : m.total}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </SideFolders>
      <Stage course={course} laid={laid} at={shown} module={stage.modules[at] ?? null} moduleAt={at} size={sizeOf(stage)} />
    </section>
  );
}

/** The stage picked: what it is about, how far the learner is, the way into its sheet, and one of its modules' chapters. */
function Stage({ course, laid, at, module, moduleAt, size }: { readonly course: CourseDef; readonly laid: CourseView; readonly at: number; readonly module: CourseModule | null; readonly moduleAt: number; readonly size: string }) {
  const { t, go } = useLearn();
  const [, setMode] = useMode();
  const id = useId();
  const lang = langOf(course.textLanguage as TextLang);
  const stage = laid.stages[at]!;
  const [picture, tone] = lookAt(course, at);
  const [name, rest] = nameOf(t(stage.stage.title));
  const place = modulesOf(laid).find((p) => p.module === module);
  const here = place === undefined ? `course/${course.id}` : `course/${course.id}${withQuery("", { at: place.key })}`;
  const from = TONES.indexOf(tone);
  const cards: readonly FolderCard[] = module === null ? [] : module.chapters.flatMap((c, i): readonly FolderCard[] => {
    const item = c.lesson ?? c.toCome;
    const problems = c.problems.filter(isCodeProblem).length;
    const line = problems === 0 ? "" : fill(t(problems === 1 ? RR.problemN : RR.problems), { n: problems });
    if (item === null) return problems === 0 ? [] : [{ key: `p${i}`, art: module.title, name: module.title, line, tone: TONES[(from + i) % TONES.length]!, to: here }];
    return [{ key: item.slug, art: item.slug, name: twoParts(item.title)[0], line: line === "" ? (c.lesson === null ? SOON : fill(t(C.minutes), { n: c.lesson.estMinutes })) : line, tone: TONES[(from + i) % TONES.length]!, to: chapterPath(item.slug, course.id, course.track) }];
  });
  return (
    <>
      <header className={`vk-tint rr-stage ${toneClass(tone)}`}>
        <img src={art(picture)} alt="" width="84" height="84" />
        <div className="ln-grow">
          <p>{fill(t(RR.stage), { n: at })}</p>
          <h2 id={id} data-content lang={lang}>
            {name}
          </h2>
          {rest === "" ? null : (
            <p data-content lang={lang}>
              {rest.charAt(0).toUpperCase() + rest.slice(1)}
            </p>
          )}
        </div>
        <span className="rr-size">
          <b>{size}</b>
          {stage.total === 0 ? null : <small>{fill(t(RR.progress), { done: stage.done.toLocaleString("en-IN"), total: stage.total.toLocaleString("en-IN") })}</small>}
        </span>
        {stage.modules.length === 0 ? null : (
          <button
            type="button"
            className="ln-btn ln-btn-pri"
            onClick={() => {
              setMode("practise");
              go(here);
            }}
          >
            {t(RR.open)}
          </button>
        )}
      </header>
      {module === null ? null : (
        <section className="rr-mod" aria-labelledby={`${id}-${moduleAt}`}>
          <h2 className="vk-h rr-mod-h" id={`${id}-${moduleAt}`} data-content>
            {module.title}
          </h2>
          <FolderCards heading="h3" cards={cards} onOpen={() => undefined} />
        </section>
      )}
    </>
  );
}
