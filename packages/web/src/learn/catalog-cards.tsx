import { useId, type ReactNode } from "react";
import type { CatalogStats, CourseCard, SheetCard } from "@parikshaa/core/browser";
import { lineOf, lookOf, mlPart } from "./catalog-look.ts";
import { Bar, toneClass } from "./box.tsx";
import { ScreenLink, useLearn } from "./context.tsx";
import { BookOpen } from "./icons.tsx";
import { art } from "./page-head.tsx";
import type { Tri } from "./screens.ts";
import { langOf } from "./text-lang.ts";
import { fill } from "./text.ts";
import "./catalog-cards.css";

/**
 * The approved mock's cards for a course or a plan (docs/learn/mock-v7, `.tc.pc`): our 3D drawing on its colour, the name,
 * a line, how much of it is done and its real size. The Courses page, Study Plans and the roadmap share them.
 */

export const CC = {
  progress: ["{done} of {size}"],
  progressBoth: ["{done} of {total} done"],
  soon: ["Coming soon"],
  outlined: ["Lessons coming soon"],
  popular: ["Most popular"],
  fresh: ["New"],
  done: ["Done"],
  part: ["Part {n}"],
  lessonN: ["{n} lesson"],
  lessons: ["{n} lessons"],
  problemN: ["{n} problem"],
  problems: ["{n} problems"],
  quizN: ["{n} quiz"],
  quizzes: ["{n} quizzes"],
} as const satisfies Record<string, Tri>;

/** A card's size: "6 lessons · 1,426 problems", without what it has none of (its quizzes only when it has nothing else). */
export function sizeOf(stats: CatalogStats, t: (tri: Tri) => string): string {
  const count = (n: number, one: Tri, many: Tri) => (n > 0 ? [fill(t(n === 1 ? one : many), { n: n.toLocaleString("en-IN") })] : []);
  const main = [...count(stats.lessons, CC.lessonN, CC.lessons), ...count(stats.problems, CC.problemN, CC.problems)];
  return (main.length > 0 ? main : count(stats.quizzes, CC.quizN, CC.quizzes)).join(" · ");
}

/** The cards of one part of a page, as a list. `label`: its name when no heading names it. `small`: the four after a course: a smaller drawing, no line. */
export function CardGrid({ cards, small = false, heading = "h3", labelledBy, label }: { readonly cards: readonly (CourseCard | SheetCard)[]; readonly small?: boolean; readonly heading?: "h2" | "h3" | "h4"; readonly labelledBy?: string; readonly label?: string }) {
  return (
    <ul className={`vk-cards cat-grid${small ? " cat-small" : ""}`} aria-labelledby={labelledBy} aria-label={label}>
      {cards.map((card) => (
        <li key={`${card.kind}-${card.slug}`}>
          <CatalogCard card={card} small={small} heading={heading} />
        </li>
      ))}
    </ul>
  );
}

/** A part of a page: its heading, what it is for, and what is in it (the mock's `sec`). */
export function CatalogSection({ title, about, right, children, content = false }: { readonly title: string; readonly about?: string; readonly right?: ReactNode; readonly children: ReactNode; readonly content?: boolean }) {
  const id = useId();
  return (
    <section className="cat-sec" aria-labelledby={id}>
      <div className="cat-sec-h">
        <div>
          <h2 id={id} data-content={content ? true : undefined}>
            {title}
          </h2>
          {about === undefined || about === "" ? null : <p>{about}</p>}
        </div>
        {right}
      </div>
      {children}
    </section>
  );
}

/**
 * One card; the whole of it is a link. One with nothing published yet is dashed and says so, and is no link; a course
 * whose chapters say what they will teach opens on them.
 */
export function CatalogCard({ card, heading: H = "h3", small = false }: { readonly card: CourseCard | SheetCard; readonly heading?: "h2" | "h3" | "h4"; readonly small?: boolean }) {
  const { t } = useLearn();
  const lang = langOf(card.textLanguage);
  const { picture, tone } = lookOf(card);
  const part = card.kind === "course" ? mlPart(card.slug) : null;
  const outlined = !card.live && card.kind === "course" && card.outlined === true;
  const badge = !card.live ? (outlined ? CC.outlined : CC.soon) : card.badge === "popular" ? CC.popular : card.badge === "new" ? CC.fresh : null;
  const progress = card.live && card.progress !== null && card.progress.done > 0 && card.progress.total > 0 ? card.progress : null;
  const size = sizeOf(card.stats, t);
  // Done counts lessons and problems alike, so where a card has both it is of all of them.
  const both = card.stats.lessons > 0 && card.stats.problems > 0;
  // The spaces between the parts are for the link's name, read as one line.
  const body = (
    <>
      <span className="cat-top">
        <img src={art(picture)} alt="" width="118" height="118" loading="lazy" />
        <span className="cat-words">
          {part === null ? null : (
            <>
              <span className="cat-part">{fill(t(CC.part), { n: part })}</span>{" "}
            </>
          )}
          <H className="cat-title" data-content lang={lang}>
            {card.title}
          </H>{" "}
          {small || card.subtitle === "" ? null : (
            <span className="cat-line" data-content lang={lang}>
              {lineOf(card.subtitle)}
            </span>
          )}
        </span>
      </span>{" "}
      {size === "" && badge === null && progress === null ? null : (
        <span className="cat-foot">
          {progress === null ? null : <Bar done={progress.done} of={progress.total} />}
          <span className="cat-size">
            <BookOpen aria-hidden="true" />
            {progress === null ? size : progress.done >= progress.total ? `${t(CC.done)}: ${size}` : both ? fill(t(CC.progressBoth), { done: progress.done.toLocaleString("en-IN"), total: progress.total.toLocaleString("en-IN") }) : fill(t(CC.progress), { done: progress.done.toLocaleString("en-IN"), size })}
          </span>{" "}
          {badge === null ? null : <span className="cat-tag">{t(badge)}</span>}
        </span>
      )}
    </>
  );
  const cls = `vk-tint cat-card ${toneClass(tone)}${card.live ? "" : " cat-is-soon"}`;
  if (!card.live && !outlined) return <div className={cls}>{body}</div>;
  return (
    <ScreenLink to={`${card.kind}/${encodeURIComponent(card.slug)}`} className={cls}>
      {body}
    </ScreenLink>
  );
}
