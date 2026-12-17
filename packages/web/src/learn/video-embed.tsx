import { useEffect, useRef, useState } from "react";
import { videoEmbeddable } from "@parikshaa/core/browser";
import { useLearn } from "./context.tsx";
import { icon } from "./icons.tsx";
import type { Tri } from "./screens.ts";
import { fill } from "./text.ts";
import "./video-embed.css";

/**
 * A lesson's or a problem's video (TP1 L3, #39; L4b reuses it for a problem's), played inside Learn only from the
 * hosts the site allows (learn-config `video.hosts`, admin; by default the privacy-friendly players
 * `www.youtube-nocookie.com` and `player.vimeo.com`), anything else a plain link that opens on the other site as
 * before.
 *
 * - An ordinary YouTube or Vimeo address (`youtube.com/watch?v=`, `youtu.be/`, `/shorts/`, `vimeo.com/<id>`) is
 *   turned into its privacy-friendly player's address first (`youtubeEmbed`, `vimeoEmbed`), with its start time.
 * - Nothing is fetched from the other site until the learner asks: a quiet 16:9 box with "Play the video" (and the
 *   host it plays from); pressed, the player's frame takes its place, plays, and has the focus. The frame: a title,
 *   `loading="lazy"`, a referrer of this origin only (the players refuse to play without one), the few powers a
 *   player needs, sandboxed.
 * - The page's content security policy lets frames come from the two default hosts only (api `page-headers.ts`),
 *   so only those of the site's hosts play inside (`videoEmbeddable`); one the admin adds beyond them opens as a link
 *   until that list is widened too.
 */

export const VE = {
  play: ["Play the video"],
  from: ["Plays from {host}"],
  frame: ["Video: {title}"],
  open: ["Watch the video"],
  openNote: ["Opens on another site"],
} as const satisfies Record<string, Tri>;

const Play = icon("play", <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />);

/** Only an http(s) address opens: anything else (a script, a data address) is not a link. */
export const safeVideo = (url: string | null | undefined): string | null => {
  if (url === null || url === undefined) return null;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:" ? parsed.href : null;
  } catch {
    return null;
  }
};

const YOUTUBE_ID = /^[A-Za-z0-9_-]{11}$/;
const YOUTUBE_HOSTS = new Set(["youtube.com", "www.youtube.com", "m.youtube.com", "music.youtube.com", "youtube-nocookie.com", "www.youtube-nocookie.com"]);

/** A start time as YouTube writes it (`90`, `90s`, `1m30s`, `1h2m3s`), in seconds; null for none or nonsense. */
export function startSeconds(raw: string | null): number | null {
  if (raw === null || raw === "") return null;
  if (/^\d{1,6}$/.test(raw)) return Number(raw) || null;
  const parts = /^(?:(\d{1,3})h)?(?:(\d{1,4})m)?(?:(\d{1,6})s)?$/.exec(raw);
  if (parts === null || parts[0] === "") return null;
  const seconds = Number(parts[1] ?? 0) * 3600 + Number(parts[2] ?? 0) * 60 + Number(parts[3] ?? 0);
  return seconds > 0 ? seconds : null;
}

/** A YouTube address as the privacy-friendly player's (`www.youtube-nocookie.com/embed/<id>`); null if it is not one. */
export function youtubeEmbed(u: URL): string | null {
  let id: string | null = null;
  if (u.hostname === "youtu.be") id = u.pathname.split("/")[1] ?? null;
  else if (YOUTUBE_HOSTS.has(u.hostname)) {
    const path = u.pathname.split("/").filter((p) => p !== "");
    if (path[0] === "watch") id = u.searchParams.get("v");
    else if (path.length >= 2 && ["embed", "shorts", "live", "v"].includes(path[0]!)) id = path[1]!;
  }
  if (id === null || !YOUTUBE_ID.test(id)) return null;
  const start = startSeconds(u.searchParams.get("t") ?? u.searchParams.get("start"));
  return `https://www.youtube-nocookie.com/embed/${id}?rel=0${start === null ? "" : `&start=${start}`}`;
}

/** A Vimeo address as its player's (`player.vimeo.com/video/<id>`, with an unlisted video's key); null if it is not one. */
export function vimeoEmbed(u: URL): string | null {
  const path = u.pathname.split("/").filter((p) => p !== "");
  let id: string | undefined;
  let key: string | null = u.searchParams.get("h");
  if (u.hostname === "vimeo.com" || u.hostname === "www.vimeo.com") {
    id = path[0];
    key ??= path[1] ?? null;
  } else if (u.hostname === "player.vimeo.com" && path[0] === "video") id = path[1];
  if (id === undefined || !/^\d{1,12}$/.test(id)) return null;
  const hash = key !== null && /^[0-9a-f]{6,20}$/i.test(key) ? `&h=${key}` : "";
  return `https://player.vimeo.com/video/${id}?dnt=1${hash}`;
}

/**
 * Where a video plays inside Learn: its player's address when that is https on one of `hosts`; null when it only
 * opens as a link (another host, not https, not an address).
 */
export function embedUrl(url: string | null | undefined, hosts: readonly string[]): string | null {
  if (url === null || url === undefined) return null;
  let u: URL;
  try {
    u = new URL(url);
  } catch {
    return null;
  }
  if (u.protocol !== "https:") return null;
  const player = youtubeEmbed(u) ?? vimeoEmbed(u) ?? u.href;
  return videoEmbeddable(player, { video: { hosts } }) ? player : null;
}

/** The player's address, playing now (the learner pressed play). */
const playing = (src: string): string => `${src}${src.includes("?") ? "&" : "?"}autoplay=1`;

export interface VideoProps {
  /** The video's address as the content gives it. */
  readonly url: string | null | undefined;
  /** What the video is of (the lesson's or the problem's title), for the frame's name. */
  readonly title: string;
  /** learn-config `video.hosts`. */
  readonly hosts: readonly string[];
  readonly className?: string;
}

/** The video: inside Learn from an allowed host, else a link out; nothing without a video (or one that is not an address). */
export function VideoEmbed({ url, title, hosts, className }: VideoProps) {
  const { t } = useLearn();
  const src = embedUrl(url, hosts);
  // The video the learner pressed play on: another one (the next lesson) starts as the quiet box again.
  const [played, setPlayed] = useState<string | null>(null);
  const on = src !== null && played === src;
  const frame = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    if (on) frame.current?.focus();
  }, [on]);
  const extra = className === undefined ? "" : ` ${className}`;
  if (src === null) {
    const link = safeVideo(url);
    if (link === null) return null;
    return (
      <div className={`ve-out${extra}`}>
        <a className="ln-btn ln-btn-sm" href={link} target="_blank" rel="noopener noreferrer">
          <Play aria-hidden="true" />
          {t(VE.open)}
          <span className="ln-sr"> ({t(VE.openNote)})</span>
        </a>
      </div>
    );
  }
  const host = new URL(src).hostname.replace(/^www\./, "");
  return (
    <div className={`ve${extra}`}>
      {on ? (
        <iframe
          ref={frame}
          className="ve-frame"
          src={playing(src)}
          title={fill(t(VE.frame), { title })}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
          sandbox="allow-scripts allow-same-origin allow-presentation allow-popups allow-popups-to-escape-sandbox"
        />
      ) : (
        <button type="button" className="ve-poster" onClick={() => setPlayed(src)}>
          <span className="ve-play" aria-hidden="true">
            <Play />
          </span>
          <span className="ve-words">
            <b>{t(VE.play)}</b>
            <span className="ve-host">{fill(t(VE.from), { host })}</span>
          </span>
        </button>
      )}
    </div>
  );
}
