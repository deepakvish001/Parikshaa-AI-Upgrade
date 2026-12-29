import { useEffect, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Camera, Monitor, Smartphone, type LucideIcon } from "lucide-react";
import type { SeenBy, TestTimeline } from "./hire-api.ts";
import "./test-timeline.css";
import { Btn, count, Note, useHire, wordsOf } from "./hire-kit.tsx";

/**
 * The test on one line of time (the mock's `c-case`): what the camera, the screen and the phone showed at a moment, and
 * when what lies behind the signs was seen. It is there to be looked at. It says nothing of anyone.
 */

/** What was seen, by the sign's code (EVENT_REASONS in the API's hire-integrity.ts). */
export const MOMENT: Readonly<Record<string, string>> = {
  left_tab: "Left the test's tab",
  left_full_screen: "Left full screen",
  pasted: "Pasted",
  stopped_sharing: "Stopped sharing the screen",
  second_screen: "A second screen was connected",
  camera_off: "The camera went off",
  voice: "Speech was heard",
  no_face: "Nobody was in view",
  many_faces: "More than one face in view",
  virtual_camera: "A camera made by software",
  devtools: "The browser's developer tools were opened",
  device_changed: "Went on with the test on another device",
  phone_lost: "The phone camera dropped",
  typing_burst: "Code appeared faster than anyone types",
  handed_in_by_rule: "Handed in by itself, at a limit",
  paste_refused: "Tried to paste something from outside",
  drop_refused: "Tried to drag something in",
  devtools_keys: "Pressed the developer tools' keys",
  print_screen: "Pressed the screenshot key",
  face_turned: "Looked away from the screen",
  camera_covered: "The camera's picture went dark",
  frozen_camera: "The same picture came again and again",
  photos_stopped: "Photos from the camera stopped coming",
  screen_missing: "Pictures of the screen stopped coming",
  face_check_silent: "The page said nothing of the face check",
  went_offline: "Lost contact with the test",
  two_devices: "Moved the test to another device or tab",
  device_cloned: "Used from two places by turns",
  phone_covered: "The phone's camera stopped",
  phone_used: "The phone showed something else",
};
const SEEN_BY: Readonly<Record<SeenBy, string>> = { camera: "the camera", screen: "the screen", phone: "the phone", page: "the test's page" };
const PANES = [
  ["camera", "Camera", Camera],
  ["screen", "Screen", Monitor],
  ["phone", "Phone", Smartphone],
] as const satisfies readonly (readonly [Exclude<SeenBy, "page">, string, LucideIcon])[];
const FIRST = 8;

/** "09:52" into the test; "1:09:52" in one of more than an hour. */
export function clock(seconds: number): string {
  const s = Math.max(0, Math.round(seconds));
  const two = (n: number) => String(n).padStart(2, "0");
  return `${s >= 3600 ? `${Math.floor(s / 3600)}:` : ""}${two(Math.floor((s % 3600) / 60))}:${two(s % 60)}`;
}
/** The photo closest to a moment. */
export function nearest<T extends { readonly at: string }>(photos: readonly T[], at: number): T | null {
  let best: T | null = null;
  for (const p of photos) if (best === null || Math.abs(Date.parse(p.at) - at) < Math.abs(Date.parse(best.at) - at)) best = p;
  return best;
}

export default function TimelineBox({ applicationId, name }: { applicationId: string; name: string }) {
  const { api, can } = useHire();
  const query = useQuery({ queryKey: ["hire", "timeline", applicationId], queryFn: () => api.testTimeline(applicationId), enabled: can("attempt:review") });
  if (query.error !== null) return <Note tone="bad">What was seen in the test could not be read. {wordsOf(query.error)}</Note>;
  const t = query.data ?? null;
  if (t === null || (t.moments.length === 0 && PANES.every(([k]) => t.photos[k].length === 0))) return null;
  return <Timeline key={t.attemptId} t={t} name={name} />;
}

function Timeline({ t, name }: { t: TestTimeline; name: string }) {
  const from = Date.parse(t.startedAt);
  const length = Math.max(1, Math.round((Date.parse(t.endedAt) - from) / 1000));
  const into = (at: string) => Math.min(length, Math.max(0, Math.round((Date.parse(at) - from) / 1000)));
  const [picked, setPicked] = useState<number | null>(t.moments.length > 0 ? 0 : null);
  const [at, setAt] = useState(t.moments.length > 0 ? into(t.moments[0]!.at) : 0);
  const [all, setAll] = useState(false);
  const moment = picked === null ? undefined : t.moments[picked];
  const panes = PANES.filter(([k]) => t.photos[k].length > 0);
  return (
    <section className="hr-box" aria-labelledby="hd-line">
      {panes.length === 0 ? null : (
        <div className="hd-panes">
          {panes.map(([k, title, Icon]) => (
            <Pane key={k} attemptId={t.attemptId} photo={nearest(t.photos[k], from + at * 1000)} into={into} title={title} icon={Icon} of={name} />
          ))}
        </div>
      )}
      <div className="hd-line">
        <span className="num hr-mut">{clock(0)}</span>
        <div>
          <span className="hd-ticks" aria-hidden="true">
            {t.moments.map((m, i) => (
              <i key={i} style={{ left: `${(100 * into(m.at)) / length}%` }} />
            ))}
          </span>
          <input
            type="range"
            aria-label="Moment in the test"
            aria-valuetext={`${clock(at)} into the test`}
            min={0}
            max={length}
            step={5}
            value={at}
            onChange={(e) => {
              setAt(Number(e.target.value));
              setPicked(null);
            }}
          />
        </div>
        <span className="num hr-mut">{clock(length)}</span>
      </div>
      <div className="hr-pad hd-seen" role="status">
        <h2 id="hd-line">{moment === undefined ? `The test at ${clock(at)}` : (MOMENT[moment.code] ?? "Something to look at")}</h2>
        <p className="hr-mut hr-sm">
          {moment === undefined
            ? "The photos nearest to this moment."
            : `Seen by ${SEEN_BY[moment.seenBy]}, at ${clock(into(moment.at))}${moment.seconds === null ? "" : `, for ${moment.seconds < 60 ? `${moment.seconds} seconds` : clock(moment.seconds)}`}. A reason to look, never a finding.`}
        </p>
      </div>
      {t.moments.length === 0 ? null : (
        <ol className="hd-moments" aria-label="Moments to look at">
          {(all ? t.moments : t.moments.slice(0, FIRST)).map((m, i) => (
            <li key={i}>
              <button
                type="button"
                aria-pressed={i === picked}
                onClick={() => {
                  setPicked(i);
                  setAt(into(m.at));
                }}
              >
                <span className="num hr-mut">{clock(into(m.at))}</span>
                <b>{MOMENT[m.code] ?? "Something to look at"}</b>
              </button>
            </li>
          ))}
        </ol>
      )}
      {t.moments.length <= FIRST ? null : (
        <div className="hr-pad hr-row hr-wrap">
          <Btn small onClick={() => setAll(!all)}>
            {all ? "Show fewer" : `Show all ${count(t.moments.length)}`}
          </Btn>
          {t.more === 0 ? null : <span className="hr-mut hr-sm">{count(t.more)} more are not listed.</span>}
        </div>
      )}
    </section>
  );
}

/** One of the three, at the moment looked at. The photo before stays until the next is there. */
function Pane({ attemptId, photo, into, title, icon: Icon, of }: { attemptId: string; photo: { readonly id: string; readonly at: string } | null; into: (at: string) => number; title: string; icon: LucideIcon; of: string }) {
  const { client } = useHire();
  const [shown, setShown] = useState<{ readonly url: string; readonly at: string } | null>(null);
  const [gone, setGone] = useState(false);
  const id = photo?.id ?? null;
  const at = photo?.at ?? "";
  const last = useRef<string | null>(null);
  useEffect(() => () => void (last.current !== null && URL.revokeObjectURL(last.current)), []);
  useEffect(() => {
    if (id === null) return undefined;
    let here = true;
    // Dragging along the line asks only for where it stops.
    const wait = setTimeout(() => {
      client.photoUrl(attemptId, id).then(
        (url) => {
          if (!here) return URL.revokeObjectURL(url);
          setGone(false);
          if (last.current !== null) URL.revokeObjectURL(last.current);
          last.current = url;
          setShown({ url, at });
        },
        () => here && setGone(true),
      );
    }, 150);
    return () => {
      here = false;
      clearTimeout(wait);
    };
  }, [client, attemptId, id, at]);
  return (
    <figure className="hd-pane">
      {gone ? <span className="hd-shot hd-none">Could not be opened</span> : shown === null ? <span className="hd-shot hd-none">Opening…</span> : <img className="hd-shot" src={shown.url} alt={`${of}: ${title.toLowerCase()}, ${clock(into(shown.at))} into the test`} />}
      <figcaption>
        <Icon aria-hidden="true" />
        {title}
        {shown === null ? null : <span className="num">{clock(into(shown.at))}</span>}
      </figcaption>
    </figure>
  );
}
