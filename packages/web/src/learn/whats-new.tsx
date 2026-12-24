import { useEffect, useState } from "react";
import { EngageGlyph } from "@parikshaa/brand/engage";
import { Dialog } from "@parikshaa/brand/ui";
import "@parikshaa/brand/engage.css";
import { BadgesApi, type WhatsNewWindow } from "./api-badges.ts";
import { useLearnData, useLearnQuery } from "./data.tsx";
import "./learn-badges.css";

/** Where this device keeps the windows closed on a site (the last 50). */
const seenKey = (site: string) => `parikshaa.learn.whats-new.${site}`;
function seenHere(site: string): readonly string[] {
  try {
    const kept = JSON.parse(localStorage.getItem(seenKey(site)) ?? "[]") as unknown;
    return Array.isArray(kept) ? kept.filter((id): id is string => typeof id === "string") : [];
  } catch {
    return [];
  }
}

/** Opened already in this load of the page: outside the component, since the shell's slots mount again on a move. */
let opened = false;
/** For the tests. */
export const forgetOpened = (): void => {
  opened = false;
};

/**
 * The "What's new" window (migration 0101), while the `whatsNew` feature is on: one to three pages staff wrote, shown once to
 * each learner. It waits until the page is quiet and no other dialog is open, opens at most once per page load, and any way
 * of closing it closes it for good: on this device and, signed in, on the learner's others. A read that fails shows nothing.
 */
export function WhatsNew() {
  const { site, client, signedIn } = useLearnData();
  const query = useLearnQuery(["whats-new"], (c) => new BadgesApi(c).whatsNew(), { session: false, staleTime: 300_000 });
  const [shown, setShown] = useState<WhatsNewWindow | null>(null);
  const waiting = query.data ?? null;
  useEffect(() => {
    if (waiting === null || opened || seenHere(site).includes(waiting.id)) return;
    const timer = setInterval(() => {
      if (opened) return clearInterval(timer);
      if (document.querySelector('[role="dialog"]') !== null) return;
      opened = true;
      clearInterval(timer);
      setShown(waiting);
    }, 600);
    return () => clearInterval(timer);
  }, [waiting, site]);
  if (shown === null) return null;
  const close = () => {
    setShown(null);
    try {
      localStorage.setItem(seenKey(site), JSON.stringify([...seenHere(site), shown.id].slice(-50)));
    } catch {
      // Not kept: closed for this page only.
    }
    if (signedIn) new BadgesApi(client).whatsNewSeen(shown.id).catch(() => undefined);
  };
  return <Pages slides={shown.slides} onClose={close} />;
}

/** The window itself; the console's preview draws the same shape. */
export function Pages({ slides, onClose }: { readonly slides: WhatsNewWindow["slides"]; readonly onClose: () => void }) {
  const [at, setAt] = useState(0);
  const slide = slides[at]!;
  const last = at === slides.length - 1;
  return (
    <Dialog label="What's new" onClose={onClose} className="la-new-window">
      <div className="la-new-top">
        <span className="la-new-label">What&apos;s new</span>
        <button type="button" className="ln-icon-btn ln-sm" aria-label="Close" onClick={onClose}>
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      </div>
      <div aria-live="polite">
        <div className="la-new-art">
          <EngageGlyph art={slide.art} />
        </div>
        <h2 data-content="">{slide.title}</h2>
        <p data-content="">{slide.body}</p>
      </div>
      <div className="la-new-foot">
        {slides.length === 1 ? null : (
          <>
            <span className="la-dots" aria-hidden="true">
              {slides.map((_, i) => (
                <i key={i} className={i === at ? "la-on" : undefined} />
              ))}
            </span>
            <span className="eng-sr">{`Page ${at + 1} of ${slides.length}`}</span>
          </>
        )}
        <span className="la-end">
          {at === 0 ? null : (
            <button type="button" className="ln-btn" onClick={() => setAt(at - 1)}>
              Back
            </button>
          )}
          <button type="button" className="ln-btn ln-btn-pri" onClick={last ? onClose : () => setAt(at + 1)}>
            {last ? "Done" : "Next"}
          </button>
        </span>
      </div>
    </Dialog>
  );
}
