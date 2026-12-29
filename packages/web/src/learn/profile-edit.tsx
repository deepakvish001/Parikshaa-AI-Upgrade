import { useState, type ReactNode } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Dialog } from "@parikshaa/brand/ui";
import type { ProfileBody, ProfileSectionId } from "@parikshaa/core/browser";
import { refusal, SpaceApi, type MyProfile } from "./api-space.ts";
import { useLearn } from "./context.tsx";
import { useLearnData } from "./data.tsx";
import type { Editing } from "./LearnProfile.tsx";
import { Bin, PlusMark, Wrong } from "./space-parts.tsx";

/** The profile's dialogs (lane D): who you are, each part you write yourself, and opening the page to others. */


export function ProfileEditor({ what, p, onClose }: { readonly what: Editing; readonly p: MyProfile; readonly onClose: () => void }) {
  if (what === "open") return <Open p={p} onClose={onClose} />;
  if (what === "about") return <About p={p} onClose={onClose} />;
  if (what === "skills") return <Skills p={p} onClose={onClose} />;
  return <Rows what={what} p={p} onClose={onClose} />;
}

function useSave(onClose: () => void) {
  const { client } = useLearnData();
  const { site } = useLearn();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (body: ProfileBody) => new SpaceApi(client).saveProfile(body),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["practice", site, "space", "profile"] });
      onClose();
    },
  });
}

function Shell({ title, hint, onClose, onSave, save, ready = true, children }: { readonly title: string; readonly hint?: string; readonly onClose: () => void; readonly onSave: () => void; readonly save: { readonly isError: boolean; readonly isPending: boolean; readonly error: unknown }; readonly ready?: boolean; readonly children: ReactNode }) {
  return (
    <Dialog label={title} onClose={onClose} className="lds-dialog">
      <form
        className="lds-form"
        onSubmit={(event) => {
          event.preventDefault();
          if (ready) onSave();
        }}
      >
        <h2 className="ln-h3">{title}</h2>
        {hint === undefined ? null : <p className="ln-faint lds-hint">{hint}</p>}
        {children}
        {save.isError ? <Wrong>{refusal(save.error, "It was not saved. Try again.")}</Wrong> : null}
        <div className="lds-foot">
          <button type="button" className="ln-btn ln-btn-ghost" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="ln-btn ln-btn-pri" disabled={!ready || save.isPending}>
            Save
          </button>
        </div>
      </form>
    </Dialog>
  );
}

function About({ p, onClose }: { readonly p: MyProfile; readonly onClose: () => void }) {
  const save = useSave(onClose);
  const [headline, setHeadline] = useState(p.body.headline);
  const [about, setAbout] = useState(p.body.about);
  return (
    <Shell title="Edit profile" hint="Your name is the one on your account." onClose={onClose} save={save} onSave={() => save.mutate({ ...p.body, headline, about })}>
      <label className="ln-field">
        <span>One line about you</span>
        <input className="ln-input" value={headline} maxLength={80} placeholder="Third year, CSE. Looking for a backend internship." onChange={(e) => setHeadline(e.target.value)} />
      </label>
      <label className="ln-field">
        <span>A little more</span>
        <textarea className="ln-input" value={about} maxLength={400} rows={4} onChange={(e) => setAbout(e.target.value)} />
      </label>
      <p className="ln-faint lds-hint">Keep your phone number and address out of it.</p>
    </Shell>
  );
}

const words = (text: string): readonly string[] =>
  text
    .split(/[,\n]/)
    .map((s) => s.trim())
    .filter((s) => s !== "");

function Skills({ p, onClose }: { readonly p: MyProfile; readonly onClose: () => void }) {
  const save = useSave(onClose);
  const [text, setText] = useState(p.body.skills.join(", "));
  const skills = words(text)
    .map((s) => s.slice(0, 30))
    .slice(0, 30);
  return (
    <Shell title="Skills" onClose={onClose} save={save} onSave={() => save.mutate({ ...p.body, skills })}>
      <label className="ln-field">
        <span>Skills, with commas between them</span>
        <textarea className="ln-input" value={text} rows={4} placeholder="C++, SQL, React" onChange={(e) => setText(e.target.value)} />
      </label>
      <p className="ln-faint lds-hint">Up to 30. You have {skills.length}.</p>
    </Shell>
  );
}

type Row = Readonly<Record<string, string>>;
interface Field {
  readonly key: string;
  readonly label: string;
  readonly type?: "month" | "url" | "area";
  readonly max?: number;
  readonly need?: boolean;
  readonly hint?: string;
}
interface Kind {
  readonly title: string;
  readonly one: string;
  readonly most: number;
  readonly fields: readonly Field[];
  readonly read: (body: ProfileBody) => readonly Row[];
  readonly write: (rows: readonly Row[]) => Partial<ProfileBody>;
}
const FROM_TO: readonly Field[] = [
  { key: "from", label: "From", type: "month", need: true },
  { key: "to", label: "To (empty: still there)", type: "month" },
];
const links = (key: "coding" | "social" | "other", title: string, one: string): Kind => ({
  title,
  one,
  most: 8,
  fields: [
    { key: "label", label: "Name", max: 40, need: true },
    { key: "url", label: "Address", type: "url", max: 300, need: true, hint: "It starts with https://" },
  ],
  read: (b) => b[key].map((l) => ({ label: l.label, url: l.url })),
  write: (rows) => ({ [key]: rows.map((r) => ({ label: r["label"] ?? "", url: r["url"] ?? "" })) }),
});
const v = (r: Row, key: string) => r[key] ?? "";
const KINDS: Readonly<Record<Exclude<Editing, "about" | "open" | "skills">, Kind>> = {
  projects: {
    title: "Projects",
    one: "project",
    most: 8,
    fields: [
      { key: "title", label: "Name", max: 100, need: true },
      { key: "what", label: "What it does, and your part in it", type: "area", max: 400 },
      { key: "link", label: "Link", type: "url", max: 300, hint: "It starts with https://" },
      { key: "tech", label: "Made with, commas between", max: 200 },
    ],
    read: (b) => b.projects.map((x) => ({ title: x.title, what: x.what, link: x.link, tech: x.tech.join(", ") })),
    write: (rows) => ({ projects: rows.map((r) => ({ title: v(r, "title"), what: v(r, "what"), link: v(r, "link"), tech: words(v(r, "tech")).map((t) => t.slice(0, 30)).slice(0, 8) })) }),
  },
  work: {
    title: "Work",
    one: "job or internship",
    most: 10,
    fields: [{ key: "place", label: "Where", max: 100, need: true }, { key: "role", label: "Role", max: 100 }, ...FROM_TO, { key: "what", label: "What you did", type: "area", max: 400 }],
    read: (b) => b.work.map((x) => ({ place: x.place, role: x.role, from: x.from, to: x.to ?? "", what: x.what })),
    write: (rows) => ({ work: rows.map((r) => ({ place: v(r, "place"), role: v(r, "role"), from: v(r, "from"), to: v(r, "to") === "" ? null : v(r, "to"), what: v(r, "what") })) }),
  },
  education: {
    title: "Studies",
    one: "place",
    most: 6,
    fields: [{ key: "place", label: "School or college", max: 100, need: true }, { key: "course", label: "Course", max: 100 }, ...FROM_TO],
    read: (b) => b.education.map((x) => ({ place: x.place, course: x.course, from: x.from, to: x.to ?? "" })),
    write: (rows) => ({ education: rows.map((r) => ({ place: v(r, "place"), course: v(r, "course"), from: v(r, "from"), to: v(r, "to") === "" ? null : v(r, "to") })) }),
  },
  coding: links("coding", "Coding profiles", "profile"),
  social: links("social", "Social links", "link"),
  other: links("other", "Other links", "link"),
};

/** One part's entries, each with the same fields: added, changed and taken out here, saved together. */
function Rows({ what, p, onClose }: { readonly what: keyof typeof KINDS; readonly p: MyProfile; readonly onClose: () => void }) {
  const kind = KINDS[what];
  const save = useSave(onClose);
  const [rows, setRows] = useState<readonly Row[]>(() => {
    const had = kind.read(p.body);
    return had.length === 0 ? [{}] : had;
  });
  const set = (i: number, key: string, value: string) => setRows(rows.map((r, at) => (at === i ? { ...r, [key]: value } : r)));
  return (
    <Shell title={kind.title} onClose={onClose} save={save} onSave={() => save.mutate({ ...p.body, ...kind.write(rows) })}>
      {rows.map((r, i) => (
        <fieldset key={i} className="lds-round-edit">
          <legend className="ln-sr">
            {kind.title}, {i + 1}
          </legend>
          {kind.fields.map((f) => (
            <label key={f.key} className="ln-field">
              <span>{f.label}</span>
              {f.type === "area" ? (
                <textarea className="ln-input" rows={3} maxLength={f.max} value={v(r, f.key)} onChange={(e) => set(i, f.key, e.target.value)} />
              ) : (
                <input
                  className="ln-input"
                  type={f.type ?? "text"}
                  required={f.need ?? false}
                  value={v(r, f.key)}
                  onChange={(e) => set(i, f.key, e.target.value)}
                  {...(f.max === undefined ? {} : { maxLength: f.max })}
                  {...(f.type === "url" ? { pattern: "https://.+", placeholder: "https://", title: f.hint } : {})}
                  {...(f.type === "month" ? { min: "1980-01", max: "2099-12" } : {})}
                />
              )}
            </label>
          ))}
          <button type="button" className="ln-btn ln-btn-ghost ln-btn-sm lds-danger" aria-label={`Take out ${kind.one} ${i + 1}`} onClick={() => setRows(rows.filter((_, at) => at !== i))}>
            <Bin aria-hidden="true" />
            Take out
          </button>
        </fieldset>
      ))}
      {rows.length >= kind.most ? null : (
        <button type="button" className="lds-add" onClick={() => setRows([...rows, {}])}>
          <PlusMark aria-hidden="true" />
          Add {rows.length === 0 ? "a" : "another"} {kind.one}
        </button>
      )}
    </Shell>
  );
}

const SHOWN: Readonly<Record<ProfileSectionId, string>> = {
  proof: "What you have proved",
  consistency: "Consistency",
  contests: "Contests and rating",
  badges: "Badges",
  built: "Projects done here",
  projects: "Projects you listed",
  progress: "Problems solved",
  topics: "By topic",
  skills: "Skills",
  work: "Work",
  education: "Studies",
  coding: "Coding profiles",
  social: "Social links",
  other: "Other links",
};

/** Opening the page to others: what they will see, the address, and the learner's word that they are an adult. */
function Open({ p, onClose }: { readonly p: MyProfile; readonly onClose: () => void }) {
  const { client } = useLearnData();
  const { site, notify, href } = useLearn();
  const queryClient = useQueryClient();
  const [username, setUsername] = useState((p.open.username ?? "").replace(/_/g, "-"));
  const [adult, setAdult] = useState(p.open.on);
  const [hidden, setHidden] = useState<readonly ProfileSectionId[]>(p.body.keptBack);
  const [listed, setListed] = useState(p.body.listed ?? false);
  // The site gives each open profile a page of its own: the words below name what only it shows, so agreeing to them is the second notice, or the third where projects are among them.
  const own = (["contests", "proof", "built"] as const).some((s) => p.sections.includes(s));
  const waits = p.open.changesFrom ?? null;
  const api = new SpaceApi(client);
  const refresh = () => queryClient.invalidateQueries({ queryKey: ["practice", site, "space"] });
  const open = useMutation({
    mutationFn: async () => {
      // What is kept back is saved first, so nothing shows that was not meant to.
      await api.saveProfile({ ...p.body, keptBack: hidden, ...(own ? { listed } : {}) });
      return api.setOpen({ on: true, username, adult: true, ...(own ? { notice: p.sections.includes("built") ? 3 : 2 } : {}) });
    },
    onSuccess: (state) => {
      void refresh();
      onClose();
      notify({ tone: "ok", text: `Your profile is open at ${window.location.origin}${state.page ?? href(`profile/${state.username ?? ""}`)}` });
    },
  });
  const close = useMutation({
    mutationFn: () => api.setOpen({ on: false }),
    onSuccess: () => {
      void refresh();
      onClose();
      notify({ tone: "ok", text: "Your profile is closed. Only you can see it." });
    },
  });
  const clean = username.trim().toLowerCase();
  const ready = /^[a-z0-9][a-z0-9-]{2,29}$/.test(clean) && adult && p.open.allowed;
  return (
    <Dialog label="Share your profile" onClose={onClose} className="lds-dialog">
      <form
        className="lds-form"
        onSubmit={(event) => {
          event.preventDefault();
          if (ready) open.mutate();
        }}
      >
        <h2 className="ln-h3">Share your profile</h2>
        <p>Anyone with the address will see your name, the line and words about you, and the parts ticked here. Never your email{own ? `, phone or college ID. Your contests, rating${p.sections.includes("built") ? ", projects done here" : ""} and Pramaan Score are among them, and each has a card anyone can save` : ""}. You can close it whenever you like.</p>
        {p.open.allowed ? null : <p className="lds-note">This site is not opening profiles now. You can still close yours.</p>}
        <label className="ln-field">
          <span>Username, for the address</span>
          <input className="ln-input" value={username} maxLength={30} readOnly={waits !== null} autoComplete="off" autoCapitalize="none" spellCheck={false} onChange={(e) => setUsername(e.target.value)} aria-describedby="lds-user-h" />
        </label>
        <p className="ln-faint lds-hint" id="lds-user-h">
          {waits !== null
            ? `You changed it not long ago. It can change again on ${new Date(waits).toLocaleDateString("en-IN", { day: "numeric", month: "long", timeZone: "Asia/Kolkata" })}.`
            : `3 to 30 small letters, digits and -. It need not be your name.${p.open.username === null ? "" : " It changes once in 30 days, and your older address keeps leading here."}`}
        </p>
        <fieldset className="lds-checks">
          <legend>Others see</legend>
          {p.sections.map((s) => (
            <label key={s}>
              <input type="checkbox" checked={!hidden.includes(s)} onChange={(e) => setHidden(e.target.checked ? hidden.filter((x) => x !== s) : [...hidden, s])} />
              {SHOWN[s]}
            </label>
          ))}
        </fieldset>
        {own ? (
          <label className="lds-tick">
            <input type="checkbox" checked={listed} onChange={(e) => setListed(e.target.checked)} />
            Let search engines list my page
          </label>
        ) : null}
        <label className="lds-tick">
          <input type="checkbox" checked={adult} onChange={(e) => setAdult(e.target.checked)} />I am 18 or older
        </label>
        {open.isError ? <Wrong>{refusal(open.error, "It was not opened. Try again.")}</Wrong> : null}
        {close.isError ? <Wrong>{refusal(close.error, "It was not closed. Try again.")}</Wrong> : null}
        <div className="lds-foot">
          {p.open.on ? (
            <button type="button" className="ln-btn lds-danger" disabled={close.isPending} onClick={() => close.mutate()}>
              Close to others
            </button>
          ) : (
            <button type="button" className="ln-btn ln-btn-ghost" onClick={onClose}>
              Cancel
            </button>
          )}
          <button type="submit" className="ln-btn ln-btn-pri" disabled={!ready || open.isPending}>
            {p.open.on ? "Save" : "Open to others"}
          </button>
        </div>
      </form>
    </Dialog>
  );
}
