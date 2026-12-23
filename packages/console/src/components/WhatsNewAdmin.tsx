import { useId, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Newspaper } from "lucide-react";
import { EngageGlyph } from "@parikshaa/brand/engage";
import type { WhatsNewDraft, WhatsNewSlide } from "@parikshaa/core/browser";
import { LearnBadgesApi, shortDate, type WhatsNewRow } from "../learn-badges-api.ts";
import { EmptyState } from "./kit.tsx";
import { ArtPicker, Problems, Read, useSave } from "./engage-kit.tsx";
import type { LaneTabProps } from "./lane-tabs.tsx";

/**
 * "What's new" (lane A, TP2-PLAN §12.9): a window of one to three pages about a new part of Learn, shown once to each learner between
 * a start and an end. Read with the site's other pages (`exam:read`), written by an author or the owner (`exam:write`).
 */
const PAGE: WhatsNewSlide = { title: "", body: "", art: "star" };
const NEW: WhatsNewDraft = { name: "", slides: [PAGE], audience: "signed_in", startsAt: null, endsAt: null, enabled: false };

/** An ISO time as the browser's own time box takes it, and back. */
const local = (iso: string | null) => (iso === null ? "" : new Date(Date.parse(iso) - new Date(iso).getTimezoneOffset() * 60_000).toISOString().slice(0, 16));
const iso = (value: string) => (value === "" ? null : new Date(value).toISOString());

export function phaseOf(w: Pick<WhatsNewDraft, "enabled" | "startsAt" | "endsAt">, now = Date.now()): string {
  if (!w.enabled) return "Off";
  if (w.endsAt !== null && Date.parse(w.endsAt) <= now) return "Over";
  return w.startsAt !== null && Date.parse(w.startsAt) > now ? `From ${shortDate(w.startsAt)}` : "Showing";
}

export function WhatsNewAdmin({ client, can }: LaneTabProps) {
  const id = useId();
  const api = new LearnBadgesApi(client);
  const query = useQuery({ queryKey: ["engage", "whats-new"], queryFn: api.windows });
  const [open, setOpen] = useState<WhatsNewRow | "new" | null>(null);
  const [words, setWords] = useState("");
  const { save: remove, problems } = useSave((w: WhatsNewRow) => api.removeWindow(w.id), () => setWords("Deleted."));
  const [asking, setAsking] = useState<string | null>(null);
  return (
    <section className="card la-admin" aria-labelledby={id}>
      <h2 id={id}>What&apos;s new</h2>
      {open !== null ? (
        <Editor
          api={api}
          row={open === "new" ? null : open}
          onClose={(next) => {
            setOpen(null);
            setWords(next);
          }}
        />
      ) : (
        <Read query={query} label="windows">
          {(windows) => (
            <div className="la-stack">
              <p className="notice">Shown once to each learner while the What&apos;s new feature is on in Learn settings. If two are showing, the newer one comes first.</p>
              <p role="status" className="la-said">
                {words}
              </p>
              <Problems of={problems} />
              {windows.length === 0 ? (
                <EmptyState icon={Newspaper} compact>
                  Nothing written yet.
                </EmptyState>
              ) : (
                <ul className="la-rows">
                  {windows.map((w) => (
                    <li key={w.id}>
                      <div className="grow">
                        <strong>{w.name}</strong> <span className="pill">{phaseOf(w)}</span>
                        <p className="notice">
                          {w.slides.length === 1 ? "1 page" : `${w.slides.length} pages`} · {w.audience === "all" ? "everyone" : "signed-in learners"} · saved by {w.updatedBy}
                        </p>
                      </div>
                      {!can.write ? null : asking === w.id ? (
                        <span className="row">
                          <button type="button" className="danger" disabled={remove.isPending} onClick={() => remove.mutate(w)}>
                            Delete for good
                          </button>
                          <button type="button" className="secondary" onClick={() => setAsking(null)}>
                            Keep
                          </button>
                        </span>
                      ) : (
                        <span className="row">
                          <button type="button" className="secondary" aria-label={`Edit ${w.name}`} onClick={() => setOpen(w)}>
                            Edit
                          </button>
                          <button type="button" className="quiet" aria-label={`Delete ${w.name}`} onClick={() => setAsking(w.id)}>
                            Delete
                          </button>
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              )}
              {can.write ? (
                <button type="button" className="la-fit" onClick={() => setOpen("new")}>
                  Write a window
                </button>
              ) : (
                <p className="notice">Only an author or an owner can write these.</p>
              )}
            </div>
          )}
        </Read>
      )}
    </section>
  );
}

function Editor({ api, row, onClose }: { readonly api: LearnBadgesApi; readonly row: WhatsNewRow | null; readonly onClose: (said: string) => void }) {
  const [draft, setDraft] = useState<WhatsNewDraft>(row === null ? NEW : { name: row.name, slides: row.slides, audience: row.audience, startsAt: row.startsAt, endsAt: row.endsAt, enabled: row.enabled });
  const [at, setAt] = useState(0);
  const { save, problems } = useSave((value: WhatsNewDraft) => api.saveWindow(row?.id ?? null, value, row?.version ?? 0), () => onClose("Saved."));
  const slide = draft.slides[at]!;
  const setSlide = (change: Partial<WhatsNewSlide>) => setDraft({ ...draft, slides: draft.slides.map((s, i) => (i === at ? { ...s, ...change } : s)) });
  return (
    <form
      className="la-stack"
      aria-label={row === null ? "Write a window" : `Edit ${row.name}`}
      onSubmit={(e) => {
        e.preventDefault();
        save.mutate({ ...draft, name: draft.name.trim(), slides: draft.slides.map((s) => ({ ...s, title: s.title.trim(), body: s.body.trim() })) });
      }}
    >
      <label>
        Name, for our team
        <input value={draft.name} maxLength={80} onChange={(e) => setDraft({ ...draft, name: e.target.value })} required />
      </label>
      <div className="row" role="group" aria-label="Pages">
        {draft.slides.map((_, i) => (
          <button key={i} type="button" className={i === at ? undefined : "secondary"} aria-pressed={i === at} onClick={() => setAt(i)}>
            Page {i + 1}
          </button>
        ))}
        {draft.slides.length === 3 ? null : (
          <button
            type="button"
            className="quiet"
            onClick={() => {
              setDraft({ ...draft, slides: [...draft.slides, PAGE] });
              setAt(draft.slides.length);
            }}
          >
            Add a page
          </button>
        )}
        {draft.slides.length === 1 ? null : (
          <button
            type="button"
            className="quiet"
            onClick={() => {
              setDraft({ ...draft, slides: draft.slides.filter((_s, i) => i !== at) });
              setAt(Math.max(0, at - 1));
            }}
          >
            Remove page {at + 1}
          </button>
        )}
      </div>
      <div className="la-window">
        <div className="la-stack">
          <label>
            Title of page {at + 1}
            <input value={slide.title} maxLength={80} onChange={(e) => setSlide({ title: e.target.value })} />
          </label>
          <label>
            Words, in English
            <textarea rows={4} maxLength={400} value={slide.body} onChange={(e) => setSlide({ body: e.target.value })} />
            <small>Three short sentences at most.</small>
          </label>
          <ArtPicker value={slide.art} tone="coin" onChange={(art) => setSlide({ art })} />
        </div>
        <figure className="la-shown" aria-label="Preview">
          <div>
            <EngageGlyph art={slide.art} />
          </div>
          <strong>{slide.title === "" ? "Title" : slide.title}</strong>
          <p>{slide.body === "" ? "Words" : slide.body}</p>
        </figure>
      </div>
      <div className="la-pair">
        <label>
          Show from (empty: at once)
          <input type="datetime-local" value={local(draft.startsAt)} onChange={(e) => setDraft({ ...draft, startsAt: iso(e.target.value) })} />
        </label>
        <label>
          Show until (empty: no end)
          <input type="datetime-local" value={local(draft.endsAt)} onChange={(e) => setDraft({ ...draft, endsAt: iso(e.target.value) })} />
        </label>
        <label>
          Shown to
          <select value={draft.audience} onChange={(e) => setDraft({ ...draft, audience: e.target.value as WhatsNewDraft["audience"] })}>
            <option value="signed_in">Signed-in learners</option>
            <option value="all">Everyone</option>
          </select>
        </label>
      </div>
      <label className="check">
        <input type="checkbox" checked={draft.enabled} onChange={(e) => setDraft({ ...draft, enabled: e.target.checked })} /> On
      </label>
      <Problems of={problems} />
      <div className="row">
        <button type="submit" disabled={save.isPending}>
          Save
        </button>
        <button type="button" className="secondary" onClick={() => onClose("")}>
          Cancel
        </button>
      </div>
    </form>
  );
}
