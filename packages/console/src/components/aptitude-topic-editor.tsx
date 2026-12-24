import { useState, type FormEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import type { CheatSection, StaffTopicFull, TextLanguage, TopicDraft, TopicText } from "../learn-tools-api.ts";
import { failure, mayChange, needs, TOOLS_KEY, type ToolsProps } from "./AptitudeAdmin.tsx";
import { cheatFrom, cheatText } from "./cheat-text.ts";
import { Gate, showingNote } from "./content-kit.tsx";
import { SkeletonRows } from "./kit.tsx";

/** One aptitude topic: where it is, and its words in each language: a line, the theory, the cheat sheet's parts. */

const LANG: Readonly<Record<TextLanguage, string>> = { en: "English", "hi-Latn": "Hinglish" };
const PART: Readonly<Record<CheatSection["type"], readonly [name: string, how: string]>> = {
  table: ["Table", "A row on each line, its cells split by |. The first line names the columns."],
  list: ["List", "A line for each."],
  faq: ["Questions", "The question on one line, its answer under it, and a blank line between two."],
  text: ["Text", "Markdown."],
};

interface Part {
  readonly key: number;
  readonly type: CheatSection["type"];
  readonly title: string;
  readonly text: string;
}
interface Page {
  readonly title: string;
  readonly summary: string;
  readonly theory: string;
  readonly parts: readonly Part[];
}
let keys = 0;
const EMPTY: Page = { title: "", summary: "", theory: "", parts: [] };
const pageOf = (t: TopicText): Page => ({ title: t.title, summary: t.summary, theory: t.theory, parts: t.cheat.map((c) => ({ key: ++keys, type: c.type, title: c.title, text: cheatText(c) })) });
const textOf = (p: Page): TopicText => ({ title: p.title.trim(), summary: p.summary.trim(), theory: p.theory, cheat: p.parts.map((x) => cheatFrom(x.type, x.title.trim(), x.text)) });
const slugOf = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);

type EditorProps = ToolsProps & { readonly id: string | null; readonly onClose: (said: string | null) => void };

export function TopicEditor(props: EditorProps) {
  const { api, id } = props;
  const topic = useQuery({ queryKey: [...TOOLS_KEY, "topic", id], queryFn: () => api.topic(id!), enabled: id !== null, staleTime: Infinity, gcTime: 0 });
  if (id !== null && topic.data === undefined) {
    return (
      <section className="card">
        {topic.isError ? (
          <p className="error" role="alert">
            {failure(topic.error, "The topic could not be read.")}
          </p>
        ) : (
          <SkeletonRows rows={5} columns={2} label="Loading the topic…" />
        )}
      </section>
    );
  }
  return <Form {...props} was={topic.data ?? null} />;
}

function Form({ api, can, data, was, onClose }: EditorProps & { readonly was: StaffTopicFull | null }) {
  const queryClient = useQueryClient();
  const [place, setPlace] = useState({ slug: was?.slug ?? "", section: was?.section ?? data.settings.aptitude.sections[0]!.id, videoUrl: was?.videoUrl ?? "", published: was?.published ?? false, textLanguage: was?.textLanguage ?? ("en" as TextLanguage) });
  const [pages, setPages] = useState<Partial<Record<TextLanguage, Page>>>(() =>
    was === null ? { en: EMPTY } : Object.fromEntries(Object.entries(was.words).map(([lang, t]) => [lang, pageOf(t!)])),
  );
  const [lang, setLang] = useState<TextLanguage>(place.textLanguage);
  const page = pages[lang];
  const change = (next: Partial<Page>) => setPages((p) => ({ ...p, [lang]: { ...(p[lang] ?? EMPTY), ...next } }));
  const part = (key: number, next: Partial<Part>) => change({ parts: page!.parts.map((x) => (x.key === key ? { ...x, ...next } : x)) });
  const shown = place.published || was?.published === true;
  const save = useMutation({
    mutationFn: () => {
      const draft: TopicDraft = { ...place, slug: place.slug === "" ? slugOf(pages[place.textLanguage]?.title ?? "") : place.slug, words: Object.fromEntries(Object.entries(pages).map(([l, p]) => [l, textOf(p)])) };
      return api.saveTopic(was?.id ?? null, draft, was?.version ?? null);
    },
    onSuccess: async (saved) => {
      await queryClient.invalidateQueries({ queryKey: TOOLS_KEY, exact: true });
      onClose(`Saved. ${saved.published ? "Learners see it now." : "Learners do not see it yet."}`);
    },
  });
  const move = (i: number, by: -1 | 1) => {
    const parts = [...page!.parts];
    [parts[i], parts[i + by]] = [parts[i + by]!, parts[i]!];
    change({ parts });
  };
  const heading = was === null ? "New topic" : "Change the topic";
  return (
    <form
      className="card lg-form"
      aria-label={heading}
      onSubmit={(event: FormEvent) => {
        event.preventDefault();
        save.mutate();
      }}
    >
      <div className="bar">
        <strong>{heading}</strong>
      </div>
      <fieldset disabled={save.isPending} className="lg-fields">
        <div className="row">
          <label>
            Section
            <select value={place.section} onChange={(e) => setPlace({ ...place, section: e.target.value })}>
              {data.settings.aptitude.sections.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.title}
                </option>
              ))}
            </select>
          </label>
          <label>
            Address
            <input type="text" value={place.slug} maxLength={61} placeholder={slugOf(pages[place.textLanguage]?.title ?? "") || "percentages"} onChange={(e) => setPlace({ ...place, slug: e.target.value })} />
          </label>
          <label>
            Video (https, if any)
            <input type="url" value={place.videoUrl} maxLength={500} onChange={(e) => setPlace({ ...place, videoUrl: e.target.value })} />
          </label>
        </div>
        <div className="row" role="group" aria-label="Language of the words below">
          {(Object.keys(LANG) as TextLanguage[]).map((l) => (
            <button key={l} type="button" className="secondary" aria-pressed={lang === l} onClick={() => setLang(l)}>
              {LANG[l]}
              {pages[l] === undefined ? " (none)" : ""}
            </button>
          ))}
        </div>
        {page === undefined ? (
          <p className="notice">
            Not written in {LANG[lang]}: learners who read in it get the other language.{" "}
            <button type="button" className="secondary" onClick={() => change({})}>
              Write it in {LANG[lang]}
            </button>
          </p>
        ) : (
          <>
            <label>
              Title
              <input type="text" value={page.title} maxLength={120} required onChange={(e) => change({ title: e.target.value })} />
            </label>
            <label>
              One line about it
              <input type="text" value={page.summary} maxLength={300} onChange={(e) => change({ summary: e.target.value })} />
            </label>
            <label>
              Theory (Markdown; maths between $…$, or $$…$$ on a line of its own; \$ for a dollar)
              <textarea className="mono" rows={14} value={page.theory} maxLength={60000} onChange={(e) => change({ theory: e.target.value })} />
            </label>
            <h3>Cheat sheet</h3>
            {page.parts.length === 0 ? <p className="notice">No parts yet: learners see no cheat sheet for this topic.</p> : null}
            {page.parts.map((x, i) => (
              <fieldset key={x.key} className="lg-part">
                <legend>
                  Part {i + 1}: {x.title.trim() === "" ? PART[x.type][0] : x.title}
                </legend>
                <div className="row">
                  <label>
                    Title of part {i + 1}
                    <input type="text" value={x.title} maxLength={120} required onChange={(e) => part(x.key, { title: e.target.value })} />
                  </label>
                  <label>
                    Kind of part {i + 1}
                    <select value={x.type} onChange={(e) => part(x.key, { type: e.target.value as Part["type"] })}>
                      {(Object.keys(PART) as Part["type"][]).map((t) => (
                        <option key={t} value={t}>
                          {PART[t][0]}
                        </option>
                      ))}
                    </select>
                  </label>
                  <span className="row lg-acts">
                    <button type="button" className="quiet icon" aria-label={`Move part ${i + 1} up`} disabled={i === 0} onClick={() => move(i, -1)}>
                      <ArrowUp aria-hidden="true" className="inline-icon" />
                    </button>
                    <button type="button" className="quiet icon" aria-label={`Move part ${i + 1} down`} disabled={i === page.parts.length - 1} onClick={() => move(i, 1)}>
                      <ArrowDown aria-hidden="true" className="inline-icon" />
                    </button>
                    <button type="button" className="quiet icon" aria-label={`Take out part ${i + 1}`} onClick={() => change({ parts: page.parts.filter((y) => y.key !== x.key) })}>
                      <Trash2 aria-hidden="true" className="inline-icon" />
                    </button>
                  </span>
                </div>
                <label>
                  {PART[x.type][1]}
                  <textarea className="mono" rows={6} value={x.text} onChange={(e) => part(x.key, { text: e.target.value })} />
                </label>
              </fieldset>
            ))}
            <div className="row">
              <button type="button" className="secondary" onClick={() => change({ parts: [...page.parts, { key: ++keys, type: "table", title: "", text: "Situation | Formula | Condition\n" }] })}>
                <Plus aria-hidden="true" className="inline-icon" /> Add a part
              </button>
              {lang === place.textLanguage ? null : (
                <button type="button" className="secondary" onClick={() => setPages((p) => Object.fromEntries(Object.entries(p).filter(([l]) => l !== lang)))}>
                  Take out the {LANG[lang]} words
                </button>
              )}
            </div>
          </>
        )}
        <label className="check">
          <input type="checkbox" checked={place.published} disabled={can.publish !== "yes"} onChange={(e) => setPlace({ ...place, published: e.target.checked })} /> Shown to learners
        </label>
        {showingNote(can.publish) === null ? null : <p className="notice">{showingNote(can.publish)}</p>}
        {save.isError ? (
          <p className="error" role="alert">
            {failure(save.error, "It was not saved. Try again.")}
          </p>
        ) : null}
        <div className="row">
          <Gate allowed={mayChange(can, shown)} needs={needs(shown)} type="submit">
            {save.isPending ? "Saving…" : "Save"}
          </Gate>
          <button type="button" className="secondary" onClick={() => onClose(null)}>
            Cancel
          </button>
        </div>
      </fieldset>
    </form>
  );
}
