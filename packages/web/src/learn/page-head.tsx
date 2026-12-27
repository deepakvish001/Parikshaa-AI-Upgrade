import type { ReactNode, Ref } from "react";
import { ScreenLink } from "./context.tsx";
import { ArrowRight } from "./icons.tsx";
import type { Tone } from "./screens.ts";
import "./page-head.css";

/** Our own 3D drawings in the web app's `/art/` (docs/learn/mock-v6/art, made with its tools/art.html). */
export const art = (name: string): string => `/art/${name}.webp`;

/**
 * The top of a page, as the approved mock has it (docs/learn/mock-v7): its name, a line on what it is for, and at the end
 * of the line what a page adds (`children`: buttons, a few numbers). With a `picture` it is a box in its section's colour
 * with one of our 3D drawings at its start (`.hdr`: Achievements, Revision, a course); most pages have none.
 */
export function PageHead({
  title,
  sub,
  tone = "blue",
  picture,
  eyebrow,
  lang,
  content = false,
  id,
  headingRef,
  children,
}: {
  readonly title: ReactNode;
  readonly sub?: ReactNode;
  readonly tone?: Tone;
  /** The drawing's name in `/art/`. */
  readonly picture?: string;
  readonly eyebrow?: ReactNode;
  /** The language of a title that is content. */
  readonly lang?: string;
  /** The title is content (a course's, a post's), not Learn's own words. */
  readonly content?: boolean;
  readonly id?: string;
  readonly headingRef?: Ref<HTMLHeadingElement>;
  readonly children?: ReactNode;
}) {
  return (
    <div className={`ph-head ln-tone ln-t-${tone}${picture === undefined ? "" : " ph-boxed"}`}>
      {picture === undefined ? null : <img className="ph-art" src={art(picture)} alt="" width="124" height="124" />}
      <div className="ph-words">
        {eyebrow === undefined ? null : <p className="ph-eyebrow">{eyebrow}</p>}
        <h1 className="ln-page-h1" id={id} ref={headingRef} tabIndex={headingRef === undefined ? undefined : -1} lang={lang} data-content={content ? true : undefined}>
          {title}
        </h1>
        {sub === undefined || sub === null ? null : <p className="ph-sub">{sub}</p>}
      </div>
      {children === undefined || children === null ? null : <div className="ph-more">{children}</div>}
    </div>
  );
}

/** A way on, as the mock's rows have it: a tile in its section's colour, a name (and a line), an arrow. The whole of it is the link. */
export function Way({ to, tone, icon, sub, children }: { readonly to: string; readonly tone: Tone; readonly icon: ReactNode; readonly sub?: ReactNode; readonly children: ReactNode }) {
  return (
    <ScreenLink to={to} className={`ph-way ln-tone ln-t-${tone}`}>
      <span className="ph-tile">{icon}</span>
      <span className="ph-way-w">
        <b>{children}</b>
        {sub === undefined ? null : (
          <>
            {" "}
            <small>{sub}</small>
          </>
        )}
      </span>
      <ArrowRight aria-hidden="true" />
    </ScreenLink>
  );
}
