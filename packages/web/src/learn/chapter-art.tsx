import { useEffect, useState } from "react";
import type { Tone } from "./screens.ts";
import "./chapter-art.css";

/** The colours a row of chapters goes through, in the mock's order. */
const TONES: readonly Tone[] = ["blue", "red", "green", "violet", "orange", "sky", "pink", "gold", "slate", "teal"];

/** The colour of a module's chapter: the module's place moves the start, so two modules side by side differ. */
export const chapterTone = (module: number, chapter: number): Tone => TONES[(module * 5 + chapter) % TONES.length]!;

type Draw = typeof import("./chapter-drawings.ts").drawingOf;
let loaded: Draw | null = null;

/**
 * A chapter's drawing on its colour: `names` are the chapters' slugs (or modules' titles) of the page, `at` which of them
 * this is, so no two on a page are alike. For the eye only. The drawings are a chunk of their own; until they come (or
 * when they do not) the ground stands alone.
 */
export function ChapterArt({ names, at = 0, tone, className }: { readonly names: readonly string[]; readonly at?: number; readonly tone: Tone; readonly className?: string }) {
  const [draw, setDraw] = useState<Draw | null>(() => loaded);
  useEffect(() => {
    if (draw !== null) return undefined;
    let on = true;
    import("./chapter-drawings.ts").then(
      (m) => {
        loaded = m.drawingOf;
        if (on) setDraw(() => m.drawingOf);
      },
      () => undefined,
    );
    return () => {
      on = false;
    };
  }, [draw]);
  return (
    <div className={`ca ln-tone ln-t-${tone}${className === undefined ? "" : ` ${className}`}`} aria-hidden="true">
      {/* Our own constant shapes (chapter-drawings.ts), never anyone's text. */}
      {draw === null ? null : <svg viewBox="0 0 240 135" dangerouslySetInnerHTML={{ __html: draw(names, at) }} />}
    </div>
  );
}
