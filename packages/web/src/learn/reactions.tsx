import { useState } from "react";
import type { ReactionView } from "../practice/client.ts";
import { useLearn } from "./context.tsx";
import { useLearnData, useOnline, useReaction } from "./data.tsx";
import { icon } from "./icons.tsx";
import type { Tri } from "./screens.ts";
import { fill } from "./text.ts";
import "./reactions.css";

/**
 * Like and dislike (TP1 L3, #40; L4b reuses it on a problem, #48): two toggles, `PUT …/reaction {value}` through
 * data.tsx `useReaction`, the page's view read again after.
 *
 * - The like count only as the API gives it: through the site's floor (`socialProof`), null below it, then no
 *   number at all (DESIGN-SYSTEM §9: real numbers, hidden while small). A dislike is never counted in view.
 * - Pressed again, a reaction is taken back (`value 0`). The press shows at once; if the API refuses, it goes back
 *   and says so above the page.
 * - Signed out, a press asks to sign in (back to `next`); offline both wait.
 */

export const RX = {
  group: ["Was this useful?"],
  like: ["Like"],
  dislike: ["Dislike"],
  likes: ["{n} likes"],
  oneLike: ["1 like"],
  failed: ["That did not save. Try again in a moment."],
} as const satisfies Record<string, Tri>;

const ThumbsUp = icon(
  "thumbs-up",
  <>
    <path d="M7 10v12" />
    <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" />
  </>,
);
const ThumbsDown = icon(
  "thumbs-down",
  <>
    <path d="M17 14V2" />
    <path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z" />
  </>,
);

type Value = ReactionView["mine"];

/** The view after the learner's press: their own value, and the like count moved by it (none stays none). */
export function pressed(view: ReactionView, mine: Value): ReactionView {
  if (view.up === null) return { up: null, mine };
  const up = view.up + (mine === 1 ? 1 : 0) - (view.mine === 1 ? 1 : 0);
  return { up: Math.max(0, up), mine };
}

export interface ReactionsProps {
  readonly kind: "problem" | "lesson";
  readonly slug: string;
  /** The page's view; undefined (a server from before reactions) reads as none yet. */
  readonly view: ReactionView | undefined;
  /** Where signing in comes back to (this page). */
  readonly next: string;
  readonly className?: string;
}

const NONE: ReactionView = { up: null, mine: 0 };

export function Reactions({ kind, slug, view, next, className }: ReactionsProps) {
  const { t, go, notify } = useLearn();
  const { signedIn } = useLearnData();
  const online = useOnline();
  const react = useReaction(kind, slug);
  const served = view ?? NONE;
  // The press on show until the page's view catches up (or the API refuses it).
  const [shown, setShown] = useState<{ readonly from: ReactionView; readonly now: ReactionView } | null>(null);
  const now = shown !== null && shown.from === served ? shown.now : served;
  // While a press is on its way the buttons only say they are busy (aria-disabled): a real `disabled` would drop the
  // focus of a keyboard or screen-reader learner to the page's top.
  const busy = react.isPending;
  const press = (value: Exclude<Value, 0>) => {
    if (busy) return;
    if (!signedIn) {
      go(`signin?next=${encodeURIComponent(next)}`);
      return;
    }
    const mine: Value = now.mine === value ? 0 : value;
    const was = now;
    setShown({ from: served, now: pressed(was, mine) });
    react.mutate(mine, {
      onSuccess: (answer) => setShown({ from: served, now: answer }),
      onError: () => {
        setShown({ from: served, now: was });
        notify({ tone: "error", text: t(RX.failed) });
      },
    });
  };
  const count = now.up;
  return (
    <div className={`rx${className === undefined ? "" : ` ${className}`}`} role="group" aria-label={t(RX.group)}>
      <button type="button" className={`ln-btn ln-btn-sm ln-btn-ghost rx-btn${now.mine === 1 ? " rx-on" : ""}`} aria-pressed={now.mine === 1} title={t(RX.like)} disabled={!online} aria-disabled={busy || undefined} onClick={() => press(1)}>
        <ThumbsUp aria-hidden="true" />
        <span className="ln-sr">{t(RX.like)}</span>
        {count === null ? null : (
          <>
            <span aria-hidden="true">{count}</span>
            <span className="ln-sr">{`, ${count === 1 ? t(RX.oneLike) : fill(t(RX.likes), { n: count })}`}</span>
          </>
        )}
      </button>
      <button type="button" className={`ln-btn ln-btn-sm ln-btn-ghost rx-btn${now.mine === -1 ? " rx-on" : ""}`} aria-pressed={now.mine === -1} title={t(RX.dislike)} disabled={!online} aria-disabled={busy || undefined} onClick={() => press(-1)}>
        <ThumbsDown aria-hidden="true" />
        <span className="ln-sr">{t(RX.dislike)}</span>
      </button>
    </div>
  );
}
