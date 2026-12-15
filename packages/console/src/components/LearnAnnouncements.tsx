import { useState, type FormEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Megaphone, Pencil, Plus, Trash2 } from "lucide-react";
import {
  ANNOUNCEMENT_LIMITS,
  announcementPhase,
  announcementProblems,
  EMPTY_ANNOUNCEMENT,
  missingLanguages,
  type Announcement,
  type AnnouncementDraft,
  type AnnouncementLang,
  type AnnouncementPhase,
  type AnnouncementText,
} from "@parikshaa/core/browser";
import { ConsoleError, type ConsoleClient } from "../api.ts";
import { EmptyState, SkeletonRows } from "./kit.tsx";

/**
 * Learn's announcements (migration 0098, TUF-PARITY-PLAN §2 item 4): one quiet line at the top of Learn's pages.
 * Written in English (required), Hinglish and Hindi (flagged while missing; Learn shows English in their place),
 * shown between a start and an end, to everyone or signed-in learners only, closable or not. When several are live,
 * Learn shows the one that started last. Learners see a change within a minute. An author's (`exam:write`); every
 * save is in the audit log.
 */

const KEY = ["practice", "learn-announcements"];
const LANG_NAME: Readonly<Record<AnnouncementLang, string>> = { en: "English", hg: "Hinglish", hi: "Hindi" };
const PHASE_NAME: Readonly<Record<AnnouncementPhase, string>> = { off: "Off", scheduled: "Scheduled", live: "Live", ended: "Ended" };
const PHASE_TONE: Readonly<Record<AnnouncementPhase, string>> = { off: "pill", scheduled: "pill", live: "pill tone-ok", ended: "pill" };

const failure = (error: unknown, fallback: string) =>
  error instanceof ConsoleError ? (error.code === "stale" ? "Someone else saved this announcement since you opened it. Close it, open it again, and make your change." : (error.detail ?? fallback)) : fallback;

/** An ISO time as a `datetime-local` value, in this browser's time zone. */
export function toLocalInput(iso: string | null): string {
  if (iso === null) return "";
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
const fromLocalInput = (value: string): string | null => (value === "" ? null : new Date(value).toISOString());
const when = (iso: string | null) => (iso === null ? null : new Date(iso).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }));

function draftOf(a: Announcement): AnnouncementDraft {
  return { text: a.text, link: a.link, startsAt: a.startsAt, endsAt: a.endsAt, audience: a.audience, dismissible: a.dismissible, enabled: a.enabled };
}

export function LearnAnnouncements({ client, canWrite }: { readonly client: ConsoleClient; readonly canWrite: boolean }) {
  const list = useQuery({ queryKey: KEY, queryFn: () => client.learnAnnouncements() });
  // null: no editor open; "new": writing one; else the announcement being changed.
  const [editing, setEditing] = useState<"new" | Announcement | null>(null);
  const [said, setSaid] = useState<string | null>(null);

  if (list.isError) {
    return (
      <section className="card" aria-label="Announcements">
        <p className="error" role="alert">
          {failure(list.error, "The announcements could not be read.")}
        </p>
        <button type="button" onClick={() => void list.refetch()}>
          Try again
        </button>
      </section>
    );
  }
  if (list.data === undefined) {
    return (
      <section className="card">
        <SkeletonRows rows={3} columns={5} label="Loading announcements…" />
      </section>
    );
  }

  const now = Date.now();
  const open = (next: "new" | Announcement) => {
    setSaid(null);
    setEditing(next);
  };
  return (
    <>
      <section className="card" aria-label="Announcements">
        <div className="bar">
          <strong>Announcements</strong>
          <span className="pill">{list.data.filter((a) => announcementPhase(a, now) === "live").length} live</span>
          <span className="grow" />
          {canWrite && editing === null ? (
            <button type="button" onClick={() => open("new")}>
              <Plus aria-hidden="true" className="inline-icon" /> New announcement
            </button>
          ) : null}
        </div>
        <p className="notice">
          One line at the top of Learn's pages. Write it in English; Hinglish and Hindi can follow, and Learn shows English until they do. When several are live, Learn
          shows the one that started last. Learners see a change within a minute.
        </p>
        {said === null ? null : (
          <p className="notice" role="status">
            {said}
          </p>
        )}
        {list.data.length === 0 ? (
          <EmptyState icon={Megaphone} compact action={canWrite && editing === null ? { label: "New announcement", onClick: () => open("new"), icon: Plus } : undefined}>
            No announcements yet. Learners see nothing above their pages.
          </EmptyState>
        ) : (
          <AnnouncementTable items={list.data} now={now} canWrite={canWrite && editing === null} onEdit={open} client={client} onDeleted={() => setSaid("Deleted. Learners stop seeing it within a minute.")} />
        )}
      </section>
      {editing === null ? null : (
        <AnnouncementEditor
          key={editing === "new" ? "new" : editing.id}
          client={client}
          editing={editing}
          onClose={(message) => {
            setEditing(null);
            setSaid(message);
          }}
        />
      )}
      {canWrite ? null : <p className="notice">Only an author or an owner can write announcements.</p>}
    </>
  );
}

function AnnouncementTable({
  items,
  now,
  canWrite,
  onEdit,
  client,
  onDeleted,
}: {
  readonly items: readonly Announcement[];
  readonly now: number;
  readonly canWrite: boolean;
  readonly onEdit: (a: Announcement) => void;
  readonly client: ConsoleClient;
  readonly onDeleted: () => void;
}) {
  const queryClient = useQueryClient();
  const remove = useMutation({
    mutationFn: (id: string) => client.deleteLearnAnnouncement(id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: KEY });
      onDeleted();
    },
  });
  return (
    <>
      {remove.isError ? (
        <p className="error" role="alert">
          {failure(remove.error, "The announcement was not deleted.")}
        </p>
      ) : null}
      <table>
        <thead>
          <tr>
            <th scope="col">Announcement</th>
            <th scope="col">Languages</th>
            <th scope="col">Shown to</th>
            <th scope="col">When</th>
            <th scope="col">
              <span className="visually-hidden">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {items.map((a) => {
            const phase = announcementPhase(a, now);
            const missing = missingLanguages(a);
            const from = when(a.startsAt);
            const until = when(a.endsAt);
            return (
              <tr key={a.id}>
                <th scope="row">{a.text.en}</th>
                <td>{missing.length === 0 ? <span className="pill tone-ok">All three</span> : <span className="pill tone-warn">Missing: {missing.map((l) => LANG_NAME[l]).join(", ")}</span>}</td>
                <td>
                  {a.audience === "all" ? "Everyone" : "Signed-in learners"}
                  {a.dismissible ? "" : ", can't be closed"}
                </td>
                <td>
                  <span className={PHASE_TONE[phase]}>{PHASE_NAME[phase]}</span> {from === null && until === null ? "No end" : `${from ?? "now"} to ${until ?? "no end"}`}
                </td>
                <td>
                  {canWrite ? (
                    <span className="row">
                      <button type="button" className="quiet icon" aria-label={`Change "${a.text.en}"`} title="Change" onClick={() => onEdit(a)}>
                        <Pencil aria-hidden="true" className="inline-icon" />
                      </button>
                      <button
                        type="button"
                        className="quiet icon"
                        aria-label={`Delete "${a.text.en}"`}
                        title="Delete"
                        disabled={remove.isPending}
                        onClick={() => {
                          if (window.confirm(`Delete "${a.text.en}"? Learners stop seeing it.`)) remove.mutate(a.id);
                        }}
                      >
                        <Trash2 aria-hidden="true" className="inline-icon" />
                      </button>
                    </span>
                  ) : null}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
}

function Words({ legend, value, max, onChange, multiline }: { readonly legend: string; readonly value: AnnouncementText; readonly max: number; readonly onChange: (next: AnnouncementText) => void; readonly multiline: boolean }) {
  return (
    <fieldset className="row">
      <legend>{legend}</legend>
      {(["en", "hg", "hi"] as const).map((lang) => {
        const label = `${legend}, ${LANG_NAME[lang]}${lang === "en" ? " (required)" : ""}`;
        const props = { "aria-label": label, value: value[lang], maxLength: max, lang: lang === "hi" ? "hi" : "en", onChange: (e: { target: { value: string } }) => onChange({ ...value, [lang]: e.target.value }) };
        return (
          <label key={lang}>
            {LANG_NAME[lang]}
            {lang !== "en" && value[lang].trim() === "" ? <span className="pill tone-warn">Missing</span> : null}
            {multiline ? <textarea rows={2} {...props} /> : <input type="text" {...props} />}
            <small>
              {value[lang].length} / {max}
            </small>
          </label>
        );
      })}
    </fieldset>
  );
}

function AnnouncementEditor({ client, editing, onClose }: { readonly client: ConsoleClient; readonly editing: "new" | Announcement; readonly onClose: (said: string | null) => void }) {
  const queryClient = useQueryClient();
  const [draft, setDraft] = useState<AnnouncementDraft>(editing === "new" ? EMPTY_ANNOUNCEMENT : draftOf(editing));
  const save = useMutation({
    mutationFn: (next: AnnouncementDraft) => (editing === "new" ? client.createLearnAnnouncement(next) : client.saveLearnAnnouncement(editing.id, next, editing.version)),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: KEY });
      onClose("Saved. Learners see it within a minute.");
    },
  });
  const problems = announcementProblems(draft);
  const missing = missingLanguages(draft);
  const name = editing === "new" ? "New announcement" : "Change announcement";
  return (
    <form
      className="card"
      aria-label={name}
      onSubmit={(e: FormEvent) => {
        e.preventDefault();
        save.mutate(draft);
      }}
    >
      <div className="bar">
        <strong>{name}</strong>
        {missing.length === 0 ? null : <span className="pill tone-warn">Missing: {missing.map((l) => LANG_NAME[l]).join(", ")}</span>}
      </div>
      <fieldset disabled={save.isPending}>
        <Words legend="Words" value={draft.text} max={ANNOUNCEMENT_LIMITS.text} multiline onChange={(text) => setDraft({ ...draft, text })} />
        <label className="check">
          <input
            type="checkbox"
            checked={draft.link !== null}
            onChange={(e) => setDraft({ ...draft, link: e.target.checked ? { href: "", label: { en: "", hg: "", hi: "" } } : null })}
          />{" "}
          With a link
        </label>
        {draft.link === null ? null : (
          <>
            <label>
              Link address (/practice/… on this site, or https://…)
              <input type="text" value={draft.link.href} maxLength={ANNOUNCEMENT_LIMITS.href} onChange={(e) => setDraft({ ...draft, link: { ...draft.link!, href: e.target.value } })} />
            </label>
            <Words legend="Link words" value={draft.link.label} max={ANNOUNCEMENT_LIMITS.label} multiline={false} onChange={(label) => setDraft({ ...draft, link: { ...draft.link!, label } })} />
          </>
        )}
        <div className="row">
          <label>
            Shown from (empty: now)
            <input type="datetime-local" value={toLocalInput(draft.startsAt)} onChange={(e) => setDraft({ ...draft, startsAt: fromLocalInput(e.target.value) })} />
          </label>
          <label>
            Shown until (empty: no end)
            <input type="datetime-local" value={toLocalInput(draft.endsAt)} onChange={(e) => setDraft({ ...draft, endsAt: fromLocalInput(e.target.value) })} />
          </label>
          <label>
            Shown to
            <select value={draft.audience} onChange={(e) => setDraft({ ...draft, audience: e.target.value as AnnouncementDraft["audience"] })}>
              <option value="all">Everyone who opens Learn</option>
              <option value="signed_in">Signed-in learners only</option>
            </select>
          </label>
        </div>
        <label className="check">
          <input type="checkbox" checked={draft.dismissible} onChange={(e) => setDraft({ ...draft, dismissible: e.target.checked })} /> Learners can close it (closed, it stays
          closed for them)
        </label>
        <label className="check">
          <input type="checkbox" checked={draft.enabled} onChange={(e) => setDraft({ ...draft, enabled: e.target.checked })} /> On (off keeps it here, shown to no one)
        </label>
        {problems.length > 0 ? (
          <div role="alert">
            <ul className="error">
              {problems.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        ) : null}
        {save.isError ? (
          <p className="error" role="alert">
            {failure(save.error, "The announcement was not saved.")}
          </p>
        ) : null}
        <div className="row">
          <button type="submit" disabled={problems.length > 0}>
            Save announcement
          </button>
          <button type="button" className="secondary" onClick={() => onClose(null)}>
            Cancel
          </button>
        </div>
      </fieldset>
    </form>
  );
}
