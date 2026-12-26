import { useId, type ReactNode } from "react";
import { Meter } from "@parikshaa/brand/kit";
import type { CatalogStats, CourseCard, SheetCard } from "@parikshaa/core/browser";
import { lineOf, lookOf } from "./catalog-look.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { BookOpen } from "./icons.tsx";
import { art } from "./page-head.tsx";
import type { Tri } from "./screens.ts";
import { langOf } from "./text-lang.ts";
import { fill } from "./text.ts";
import "./catalog-cards.css";

/**
 * The approved mock's cards for a course or a plan (docs/learn/mock-v6, Study Plans): our 3D drawing on its colour, the
 * name, a line and the real size. The Courses page, Study Plans, the roadmap and Core CS share them.
 */

export const CC = {
  progress: ["{title}: {done} of {total} done"],
  soon: ["Coming soon"],
  outlined: ["Lessons coming soon"],
  popular: ["Most popular"],
  fresh: ["New"],
  done: ["Done"],
  lessonN: ["{n} lesson"],
  lessons: ["{n} lessons"],
  problemN: ["{n} problem"],
  problems: ["{n} problems"],
  quizN: ["{n} quiz"],
  quizzes: ["{n} quizzes"],
} as const satisfies Record<string, Tri>;

/** How a card stands: `tile` (a language: its drawing over its name), `side` (the drawing beside the words) or `mini` (one row, no line). */
export type CardShape = "tile" | "side" | "mini";

/** A card's size: "6 lessons · 1,426 problems", without what it has none of (its quizzes only when it has nothing else). */
export function sizeOf(stats: CatalogStats, t: (tri: Tri) => string): string {
  const count = (n: number, one: Tri, many: Tri) => (n > 0 ? [fill(t(n === 1 ? one : many), { n: n.toLocaleString("en-IN") })] : []);
  const main = [...count(stats.lessons, CC.lessonN, CC.lessons), ...count(stats.problems, CC.problemN, CC.problems)];
  return (main.length > 0 ? main : count(stats.quizzes, CC.quizN, CC.quizzes)).join(" · ");
}

/** How many cards stand in a row on a wide page, so the last row is not left with one or two. */
export const cardsInRow = (n: number): 2 | 3 | 4 => (n === 2 ? 2 : n % 4 !== 0 && (n % 3 === 0 || (n % 4 === 1 && n % 3 === 2)) ? 3 : 4);

/** The cards of one part of a page, as a list. `label`: its name when no heading names it. */
export function CardGrid({ cards, shape = "side", heading = "h3", labelledBy, label }: { readonly cards: readonly (CourseCard | SheetCard)[]; readonly shape?: CardShape; readonly heading?: "h2" | "h3"; readonly labelledBy?: string; readonly label?: string }) {
  const row = shape === "tile" ? "tile" : shape === "mini" ? 3 : cardsInRow(cards.length);
  return (
    <ul className={`cat-grid cat-${row}`} aria-labelledby={labelledBy} aria-label={label}>
      {cards.map((card) => (
        <li key={`${card.kind}-${card.slug}`}>
          <CatalogCard card={card} shape={shape} heading={heading} />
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
export function CatalogCard({ card, heading: H = "h3", shape = "side" }: { readonly card: CourseCard | SheetCard; readonly heading?: "h2" | "h3"; readonly shape?: CardShape }) {
  const { t } = useLearn();
  const lang = langOf(card.textLanguage);
  const { picture, tone } = lookOf(card);
  const outlined = !card.live && card.kind === "course" && card.outlined === true;
  const badge = !card.live ? (outlined ? CC.outlined : CC.soon) : card.badge === "popular" ? CC.popular : card.badge === "new" ? CC.fresh : null;
  const progress = card.live && card.progress !== null && card.progress.done > 0 && card.progress.total > 0 ? card.progress : null;
  const size = sizeOf(card.stats, t);
  // The spaces between the parts are for the link's name, read as one line.
  const body = (
    <>
      <img src={art(picture)} alt="" width="118" height="118" loading="lazy" />
      <span className="cat-words">
        <H className="cat-title" data-content lang={lang}>
          {card.title}
        </H>{" "}
        {shape === "mini" || card.subtitle === "" ? null : (
          <span className="cat-line" data-content lang={lang}>
            {lineOf(card.subtitle)}
          </span>
        )}
      </span>{" "}
      {size === "" && badge === null && progress === null ? null : (
        <span className="cat-foot">
          {size === "" ? null : (
            <span className="cat-size">
              <BookOpen aria-hidden="true" />
              {size}
            </span>
          )}{" "}
          {badge === null ? null : <span className="cat-tag">{t(badge)}</span>}{" "}
          {progress === null ? null : (
            <span className="cat-prog">
              {/* For the eye: the percent beside it says the same, and a bar inside the link would put its bare value in the link's name. */}
              <span aria-hidden="true">
                <Meter label={fill(t(CC.progress), { title: card.title, ...progress })} value={progress.done} max={progress.total} size="thin" />
              </span>
              <span>{progress.done >= progress.total ? t(CC.done) : `${Math.round((100 * progress.done) / progress.total)}%`}</span>
            </span>
          )}
        </span>
      )}
    </>
  );
  const cls = `cat-card cat-is-${shape} ln-tone ln-t-${tone}${card.live ? "" : " cat-is-soon"}`;
  if (!card.live && !outlined) return <div className={cls}>{body}</div>;
  return (
    <ScreenLink to={`${card.kind}/${encodeURIComponent(card.slug)}`} className={cls}>
      {body}
    </ScreenLink>
  );
}
