import { useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useQuery } from "@tanstack/react-query";
import { ErrorState, Skeleton } from "@parikshaa/brand/kit";
import { ApiError } from "../api.ts";
import type { Problem } from "../practice/client.ts";
import { useLearn } from "./context.tsx";
import { useVisual } from "./data.tsx";
import type { Tri } from "./screens.ts";
import { langOf } from "./text-lang.ts";
import { altIn, useNear, useRichSources } from "./visuals.tsx";
import "./problem-scene.css";

/**
 * The interactive picture under a problem's statement (docs/learn/ML-WEB-BUILD.md): a box between the statement and
 * the examples, open at first, folded by its own head. The fold is remembered on the device, for every problem alike.
 * The player (`@parikshaa/brand/scene`, a chunk of its own) and the doc are fetched when the open box comes near the
 * screen; until then, and wherever the picture cannot be drawn, its alt text says what it shows.
 *
 * The problem lists it with its statement (`visuals`, kind `scene`), never behind the editorial's lock. One that staff
 * took down is not shown at all: the statement stands without it.
 */

const L = {
  title: ["See it work"],
  loading: ["Loading the picture…"],
  failedTitle: ["The picture did not load"],
  failedBody: ["What it shows is written above. Try again in a moment."],
  retry: ["Try again"],
  offline: ["The picture opens once you are back online."],
} as const satisfies Record<string, Tri>;

/** "0" while the learner keeps it folded. */
export const SCENE_OPEN_KEY = "parikshaa.learn.scene";
const wasOpen = (): boolean => {
  try {
    return localStorage.getItem(SCENE_OPEN_KEY) !== "0";
  } catch {
    return true;
  }
};
const keepOpen = (open: boolean): void => {
  try {
    if (open) localStorage.removeItem(SCENE_OPEN_KEY);
    else localStorage.setItem(SCENE_OPEN_KEY, "0");
  } catch {
    // Private windows keep nothing: it opens again next time.
  }
};

const loadPlayer = () => Promise.all([import("@parikshaa/brand/scene"), import("@parikshaa/brand/scene.css")]).then(([m]) => m);

/** The problem's live scene; undefined when it has none, or staff took it down. */
export const sceneOf = (problem: Pick<Problem, "visuals">) => problem.visuals?.find((v) => v.kind === "scene" && !v.takenDown);

export default function ProblemScene({ problem }: { readonly problem: Problem }) {
  const { t } = useLearn();
  const [open, setOpen] = useState(wasOpen);
  const [slot, setSlot] = useState<HTMLElement | null>(null);
  const box = useRef<HTMLElement>(null);
  const id = useId();
  const scene = sceneOf(problem);
  const near = useNear(box, scene !== undefined && open);
  const player = useQuery({ queryKey: ["learn", "chunk", "scene"], queryFn: loadPlayer, enabled: near, staleTime: Infinity, gcTime: Infinity, networkMode: "always", retry: false, refetchOnReconnect: true });
  // The page's own owner: in a stage test the doc is read through the attempt.
  const owner = useRichSources()?.owner ?? { kind: "problem", slug: problem.slug };
  const doc = useVisual(owner, scene?.key ?? "scene", scene?.hash ?? "", near && scene !== undefined);
  if (scene === undefined) return null;
  // Taken down since the page was read: nothing to show.
  if (doc.error instanceof ApiError && doc.error.status === 404) return null;
  const lang = problem.textLanguage ?? "en";
  const alt = altIn(scene.alt, lang);
  const offline = doc.isPending && doc.fetchStatus === "paused";
  const failed = !offline && (player.isError || doc.isError);
  return (
    <section ref={box} className={open ? "lsc lsc-open" : "lsc"} aria-labelledby={`${id}-t`}>
      <div className="lsc-head">
        <h3 className="lsc-h" id={`${id}-t`}>
          <button
            type="button"
            className="lsc-fold"
            aria-expanded={open}
            aria-controls={`${id}-b`}
            onClick={() => {
              keepOpen(!open);
              setOpen(!open);
            }}
          >
            <svg className="lsc-chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 5l7 7-7 7" />
            </svg>
            {t(L.title)}
          </button>
        </h3>
        <div className="lsc-slot" ref={setSlot} hidden={!open} />
      </div>
      <div id={`${id}-b`} className="lsc-body" hidden={!open}>
        {player.data !== undefined && doc.data !== undefined ? (
          <player.data.Scene doc={doc.data.doc} alt={alt} lang={lang} place={(controls) => (slot === null ? null : createPortal(controls, slot))} />
        ) : (
          <div className="lsc-wait">
            <p lang={langOf(lang)} data-content>
              {alt}
            </p>
            {failed ? (
              <ErrorState
                title={t(L.failedTitle)}
                body={t(L.failedBody)}
                retryLabel={t(L.retry)}
                retrying={player.isFetching || doc.isFetching}
                headingLevel={4}
                onRetry={() => {
                  if (player.isError) void player.refetch();
                  if (doc.isError) void doc.refetch();
                }}
              />
            ) : offline ? (
              <p className="ln-faint">{t(L.offline)}</p>
            ) : near ? (
              <Skeleton label={t(L.loading)} className="lv-skel">
                <span className="lv-bar" />
              </Skeleton>
            ) : null}
          </div>
        )}
      </div>
    </section>
  );
}
