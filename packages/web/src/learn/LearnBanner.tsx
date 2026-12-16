import { useCallback, useState, type MouseEvent } from "react";
import { Megaphone, X } from "lucide-react";
import { announcementIn, type AnnouncementLang, type LiveAnnouncement } from "@parikshaa/core/browser";
import { useLearn } from "./context.tsx";
import { useLearnData, useLearnQuery } from "./data.tsx";
import { useTextLang } from "./text-lang.ts";
import { T } from "./text.ts";
import "./learn-banner.css";

/**
 * Learn's announcement (migration 0098, TUF-PARITY-PLAN §2 item 4): one quiet line above the page, as staff wrote
 * it in the console. Its own chunk (with its CSS), so the shell stays light.
 *
 * - Words in the learner's reading language (text-lang.ts): Hinglish when they read Hinglish and staff wrote it,
 *   else English. (Hindi is kept for when Learn reads Devanagari.)
 * - The five states (DESIGN-SYSTEM §9), quietly: loading, nothing to say and a failed read show nothing (no
 *   skeleton, no error: it is not the page's content); offline keeps the one read on this page; else the line.
 * - Closed: kept on this device at once (signed out, that is all), and for a signed-in learner on the server too,
 *   so it stays closed on their other devices. One staff did not let learners close has no close button.
 * - Past its end it goes, even from a copy read before.
 */

/** Where this device keeps the announcements closed on a site (newest last, the last 50). */
export const closedKey = (site: string) => `parikshaa.learn.closed.${site}`;

function closedHere(site: string): readonly string[] {
  try {
    const kept = JSON.parse(localStorage.getItem(closedKey(site)) ?? "[]") as unknown;
    return Array.isArray(kept) ? kept.filter((id): id is string => typeof id === "string") : [];
  } catch {
    return [];
  }
}

function keepClosed(site: string, ids: readonly string[]): void {
  try {
    localStorage.setItem(closedKey(site), JSON.stringify(ids.slice(-50)));
  } catch {
    // Not kept: closed for this page only.
  }
}

const READ_AS: Readonly<Record<AnnouncementLang, string>> = { en: "en", hg: "en-IN", hi: "hi" };

export function LearnBanner() {
  const { site, client, signedIn } = useLearnData();
  const { t, go } = useLearn();
  const { textLang } = useTextLang();
  const query = useLearnQuery(["announcement"], (c) => c.announcement(), { session: false, staleTime: 30_000 });
  const [closed, setClosed] = useState(() => closedHere(site));
  const close = useCallback(
    (a: LiveAnnouncement) => {
      const next = [...closed.filter((id) => id !== a.id), a.id];
      setClosed(next);
      keepClosed(site, next);
      // Kept on the device either way; a failed save there only means other devices still show it.
      if (signedIn) client.dismissAnnouncement(a.id).catch(() => undefined);
    },
    [closed, site, signedIn, client],
  );

  const a = query.data ?? null;
  if (a === null) return null;
  if (a.dismissible && closed.includes(a.id)) return null;
  if (a.endsAt !== null && Date.parse(a.endsAt) <= Date.now()) return null;

  const { words, lang } = announcementIn(a.text, textLang === "hi-Latn" ? "hg" : "en");
  const label = a.link === null ? null : announcementIn(a.link.label, lang);
  // Any address on this site (`/…`) opens in this tab; only one inside Learn (`/practice/<site>` with or without
  // more) is followed without a page load. An https address opens apart.
  const href = a.link?.href ?? "";
  const home = `/practice/${site}`;
  const onSite = href.startsWith("/");
  const inLearn = href === home || href.startsWith(`${home}/`);
  const follow = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!inLearn || event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    go(href.slice(home.length).replace(/^\//, ""));
  };
  return (
    <aside className="ln-notice ln-notice-info ln-banner" aria-label={t(T.announcement)}>
      <Megaphone aria-hidden="true" />
      <p className="ln-grow ln-banner-text" data-content="" lang={READ_AS[lang]}>
        {words}
        {a.link === null || label === null ? null : (
          <>
            {" "}
            <a href={a.link.href} lang={READ_AS[label.lang]} onClick={follow} {...(onSite ? {} : { target: "_blank", rel: "noopener noreferrer" })}>
              {label.words}
            </a>
          </>
        )}
      </p>
      {a.dismissible ? (
        <button type="button" className="ln-icon-btn ln-sm ln-banner-close" aria-label={t(T.closeAnnouncement)} title={t(T.closeAnnouncement)} onClick={() => close(a)}>
          <X aria-hidden="true" />
        </button>
      ) : null}
    </aside>
  );
}
