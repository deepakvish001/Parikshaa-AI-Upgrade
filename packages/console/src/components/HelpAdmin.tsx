import { useId, useState, type FormEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { LifeBuoy } from "lucide-react";
import { Markdown } from "@parikshaa/brand/markdown";
import type { HelpIcon, HelpKind, HelpWords } from "@parikshaa/core/browser";
import type { ConsoleClient } from "../api.ts";
import { LearnSupportApi, type ArticleDraft, type CategoryDraft, type HelpArticle, type HelpBrief, type HelpCategory } from "../learn-support-api.ts";
import { EmptyState, SkeletonRows } from "./kit.tsx";
import type { LaneTabProps } from "./lane-tabs.tsx";
import { DeskOnly, failure, isStale, when } from "./support-kit.tsx";
import "./learn-support.css";

/**
 * The "Help pages" page (lane E, TUF-PARITY-PLAN #83; docs/learn/launch/tp-all/SEAM.md): the help centre's topics and pages, each in
 * English with Hinglish beside it, drafted, published one by one and put in order. The starter pages come in as drafts.
 * The desk's (`support:manage`).
 */
const KEY = ["practice", "learn-help"];
const ICON_WORDS: Readonly<Record<HelpIcon, string>> = { start: "Lamp (getting started)", code: "Code", lesson: "Book", account: "Person", contest: "Flag", fix: "Wrench" };
const KIND_WORDS: Readonly<Record<HelpKind, string>> = { fix: "Fix a problem", guide: "How it works" };
/** A title as an address: small letters, digits and hyphens. */
export const slugOf = (title: string): string =>
  title
    .toLowerCase()
    .normalize("NFKD")
    .split(/[^a-z0-9]+/)
    .filter((w) => w !== "")
    .join("-")
    .slice(0, 80)
    .replace(/-$/, "");

type Editing = { readonly kind: "category"; readonly item: HelpCategory | null } | { readonly kind: "article"; readonly id: string | null; readonly categoryId: string };

export function HelpAdmin({ client, can }: LaneTabProps) {
  return (
    <DeskOnly allowed={can.desk?.support ?? "no"}>
      <HelpPages client={client} />
    </DeskOnly>
  );
}

function HelpPages({ client }: { readonly client: ConsoleClient }) {
  const api = new LearnSupportApi(client);
  const queryClient = useQueryClient();
  const id = useId();
  const help = useQuery({ queryKey: KEY, queryFn: () => api.help() });
  const [editing, setEditing] = useState<Editing | null>(null);
  const [said, setSaid] = useState<string | null>(null);
  const starter = useMutation({
    mutationFn: () => api.addStarter(),
    onSuccess: async ({ added }) => {
      setSaid(added === 0 ? "Every starter page is here already." : `${added} starter pages added as drafts. Read each one, then publish it.`);
      await queryClient.invalidateQueries({ queryKey: KEY });
    },
  });
  const close = (message: string | null) => {
    setEditing(null);
    setSaid(message);
    void queryClient.invalidateQueries({ queryKey: KEY });
  };
  const start = (next: Editing) => {
    setSaid(null);
    setEditing(next);
  };
  const { categories = [], articles = [] } = help.data ?? {};
  return (
    <div className="le-admin">
      <section className="card" aria-labelledby={id}>
        <div className="bar">
          <h2 id={id}>Help pages</h2>
          <span className="pill">
            {articles.filter((a) => a.published).length} of {articles.length} published
          </span>
          <span className="grow" />
          {editing === null && help.data !== undefined ? (
            <>
              <button type="button" className="secondary" onClick={() => start({ kind: "category", item: null })}>
                New topic
              </button>
              <button type="button" disabled={categories.length === 0} onClick={() => start({ kind: "article", id: null, categoryId: categories[0]!.id })}>
                New page
              </button>
            </>
          ) : null}
        </div>
        <p className="notice">Learners read the published pages under Help, once that screen is on in Learn settings. A topic with no published page is not shown.</p>
        {said === null ? null : (
          <p className="notice" role="status">
            {said}
          </p>
        )}
        {starter.isError ? (
          <p className="error" role="alert">
            {failure(starter.error, "The starter pages were not added.")}
          </p>
        ) : null}
        {help.isError ? (
          <>
            <p className="error" role="alert">
              {failure(help.error, "The help pages could not be read.")}
            </p>
            <button type="button" onClick={() => void help.refetch()}>
              Try again
            </button>
          </>
        ) : help.data === undefined ? (
          <SkeletonRows rows={5} columns={4} label="Loading help pages…" />
        ) : categories.length === 0 ? (
          <EmptyState icon={LifeBuoy} compact action={{ label: "Add starter pages", onClick: () => starter.mutate() }}>
            No help pages yet. Start with ours, as drafts in English and Hinglish, or make a topic of your own.
          </EmptyState>
        ) : (
          <>
            {categories.map((c) => (
              <Topic key={c.id} category={c} articles={articles.filter((a) => a.categoryId === c.id)} busy={editing !== null} onEdit={start} client={client} />
            ))}
            <button type="button" className="secondary" disabled={starter.isPending} onClick={() => starter.mutate()}>
              Add the starter pages that are missing
            </button>
          </>
        )}
      </section>
      {editing === null ? null : editing.kind === "category" ? (
        <CategoryForm key={editing.item?.id ?? "new"} client={client} item={editing.item} last={categories.length} onClose={close} />
      ) : editing.id === null ? (
        <ArticleForm client={client} article={null} categories={categories} categoryId={editing.categoryId} last={articles.length} onClose={close} />
      ) : (
        <ArticleLoader key={editing.id} client={client} id={editing.id} categories={categories} onClose={close} />
      )}
    </div>
  );
}

function Topic({ category, articles, busy, onEdit, client }: { readonly category: HelpCategory; readonly articles: readonly HelpBrief[]; readonly busy: boolean; readonly onEdit: (next: Editing) => void; readonly client: ConsoleClient }) {
  const api = new LearnSupportApi(client);
  const queryClient = useQueryClient();
  const again = () => queryClient.invalidateQueries({ queryKey: KEY });
  // The whole page is saved, so its words are read first; one saved by someone else in between is refused.
  const show = useMutation({
    mutationFn: async (a: HelpBrief) => {
      const { id, updatedAt: _, updatedBy: __, ...page } = await api.article(a.id);
      return api.saveArticle(id, { ...page, version: a.version, published: !a.published });
    },
    onSettled: again,
  });
  const removePage = useMutation({ mutationFn: (id: string) => api.deleteArticle(id), onSettled: again });
  const removeTopic = useMutation({ mutationFn: () => api.deleteCategory(category.id), onSettled: again });
  const failed = show.error ?? removePage.error ?? removeTopic.error;
  const working = busy || show.isPending || removePage.isPending || removeTopic.isPending;
  return (
    <div className="le-topic">
      <div className="bar">
        <h3>{category.title.en}</h3>
        <span className="grow" />
        <button type="button" className="quiet" disabled={working} aria-label={`Change the topic "${category.title.en}"`} onClick={() => onEdit({ kind: "category", item: category })}>
          Change
        </button>
        {articles.length > 0 ? null : (
          <button
            type="button"
            className="quiet"
            disabled={working}
            aria-label={`Delete the topic "${category.title.en}"`}
            onClick={() => {
              if (window.confirm(`Delete the topic "${category.title.en}"?`)) removeTopic.mutate();
            }}
          >
            Delete
          </button>
        )}
        <button type="button" className="secondary" disabled={working} aria-label={`New page in "${category.title.en}"`} onClick={() => onEdit({ kind: "article", id: null, categoryId: category.id })}>
          New page
        </button>
      </div>
      {failed === null ? null : (
        <p className="error" role="alert">
          {failure(failed, "That was not saved.")}
        </p>
      )}
      {articles.length === 0 ? (
        <p className="notice">No pages in this topic yet.</p>
      ) : (
        <div className="le-scroll" tabIndex={0} role="region" aria-label={`Pages in ${category.title.en}`}>
          <table>
            <thead>
              <tr>
                <th scope="col">Page</th>
                <th scope="col">Kind</th>
                <th scope="col">Hinglish</th>
                <th scope="col">Shown</th>
                <th scope="col">Last saved</th>
                <th scope="col">
                  <span className="visually-hidden">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {articles.map((a) => (
                <tr key={a.id}>
                  <th scope="row">{a.title.en}</th>
                  <td>{KIND_WORDS[a.kind]}</td>
                  <td>{a.title.hg === "" ? "No" : "Yes"}</td>
                  <td>
                    <span className={a.published ? "pill tone-ok" : "pill"}>{a.published ? "Published" : "Draft"}</span>
                  </td>
                  <td>
                    {when(a.updatedAt)}
                    {a.updatedBy === "" ? null : <small>{a.updatedBy}</small>}
                  </td>
                  <td>
                    <span className="row">
                      <button type="button" className="quiet" disabled={working} aria-label={`Change "${a.title.en}"`} onClick={() => onEdit({ kind: "article", id: a.id, categoryId: a.categoryId })}>
                        Change
                      </button>
                      <button type="button" className="quiet" disabled={working} aria-label={`${a.published ? "Hide" : "Publish"} "${a.title.en}"`} onClick={() => show.mutate(a)}>
                        {a.published ? "Hide" : "Publish"}
                      </button>
                      <button
                        type="button"
                        className="quiet"
                        disabled={working}
                        aria-label={`Delete "${a.title.en}"`}
                        onClick={() => {
                          if (window.confirm(`Delete "${a.title.en}"? Links to it stop working.`)) removePage.mutate(a.id);
                        }}
                      >
                        Delete
                      </button>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

const NONE: HelpWords = { en: "", hg: "" };

function CategoryForm({ client, item, last, onClose }: { readonly client: ConsoleClient; readonly item: HelpCategory | null; readonly last: number; readonly onClose: (said: string | null) => void }) {
  const api = new LearnSupportApi(client);
  const [draft, setDraft] = useState<CategoryDraft>(item === null ? { slug: "", title: NONE, icon: "start", position: last + 1, version: 0 } : { slug: item.slug, title: item.title, icon: item.icon, position: item.position, version: item.version });
  const save = useMutation({ mutationFn: () => api.saveCategory(item?.id ?? null, { ...draft, slug: draft.slug === "" ? slugOf(draft.title.en) : draft.slug }), onSuccess: () => onClose("Topic saved.") });
  const name = item === null ? "New topic" : "Change topic";
  return (
    <form
      className="card"
      aria-label={name}
      onSubmit={(event: FormEvent) => {
        event.preventDefault();
        save.mutate();
      }}
    >
      <div className="bar">
        <strong>{name}</strong>
      </div>
      <fieldset disabled={save.isPending}>
        <div className="row">
          <label className="le-grow">
            Name in English
            <input type="text" required maxLength={140} value={draft.title.en} onChange={(event) => setDraft({ ...draft, title: { ...draft.title, en: event.target.value } })} />
          </label>
          <label className="le-grow">
            Name in Hinglish (empty: English is shown)
            <input type="text" maxLength={140} value={draft.title.hg} onChange={(event) => setDraft({ ...draft, title: { ...draft.title, hg: event.target.value } })} />
          </label>
        </div>
        <div className="row">
          <label>
            Address (empty: from the name)
            <input type="text" maxLength={80} pattern="[a-z0-9][a-z0-9\-]{1,78}[a-z0-9]" value={draft.slug} onChange={(event) => setDraft({ ...draft, slug: event.target.value })} />
          </label>
          <label>
            Picture
            <select value={draft.icon} onChange={(event) => setDraft({ ...draft, icon: event.target.value as HelpIcon })}>
              {(Object.keys(ICON_WORDS) as HelpIcon[]).map((i) => (
                <option key={i} value={i}>
                  {ICON_WORDS[i]}
                </option>
              ))}
            </select>
          </label>
          <Place value={draft.position} onChange={(position) => setDraft({ ...draft, position })} />
        </div>
        {save.isError ? (
          <p className="error" role="alert">
            {isStale(save.error) ? "Someone else saved this topic since you opened it. Close the form and open it again." : failure(save.error, "The topic was not saved.")}
          </p>
        ) : null}
        <div className="row">
          <button type="submit" disabled={draft.title.en.trim() === ""}>
            Save topic
          </button>
          <button type="button" className="secondary" onClick={() => onClose(null)}>
            Cancel
          </button>
        </div>
      </fieldset>
    </form>
  );
}

function Place({ value, onChange }: { readonly value: number; readonly onChange: (next: number) => void }) {
  return (
    <label>
      Place (smaller comes first)
      <input type="number" min={0} max={10_000} required value={value} onChange={(event) => onChange(Number(event.target.value))} />
    </label>
  );
}

function ArticleLoader({ client, id, categories, onClose }: { readonly client: ConsoleClient; readonly id: string; readonly categories: readonly HelpCategory[]; readonly onClose: (said: string | null) => void }) {
  const api = new LearnSupportApi(client);
  const article = useQuery({ queryKey: [...KEY, "page", id], queryFn: () => api.article(id), staleTime: 0, gcTime: 0 });
  if (article.data === undefined) {
    return (
      <section className="card" aria-label="Help page">
        {article.isError ? (
          <>
            <p className="error" role="alert">
              {failure(article.error, "This page could not be read.")}
            </p>
            <button type="button" onClick={() => void article.refetch()}>
              Try again
            </button>{" "}
            <button type="button" className="secondary" onClick={() => onClose(null)}>
              Close
            </button>
          </>
        ) : (
          <SkeletonRows rows={4} columns={1} label="Loading the page…" />
        )}
      </section>
    );
  }
  return <ArticleForm key={article.data.version} client={client} article={article.data} categories={categories} categoryId={article.data.categoryId} last={0} onClose={onClose} onStale={() => void article.refetch()} />;
}

function ArticleForm({
  client,
  article,
  categories,
  categoryId,
  last,
  onClose,
  onStale,
}: {
  readonly client: ConsoleClient;
  readonly article: HelpArticle | null;
  readonly categories: readonly HelpCategory[];
  readonly categoryId: string;
  readonly last: number;
  readonly onClose: (said: string | null) => void;
  readonly onStale?: () => void;
}) {
  const api = new LearnSupportApi(client);
  const [lang, setLang] = useState<"en" | "hg">("en");
  const [draft, setDraft] = useState<ArticleDraft>(() => {
    if (article === null) return { slug: "", categoryId, kind: "fix", title: NONE, body: NONE, keywords: "", position: last + 1, published: false, version: 0 };
    const { id: _, updatedAt: __, updatedBy: ___, ...rest } = article;
    return rest;
  });
  const save = useMutation({
    mutationFn: () => api.saveArticle(article?.id ?? null, { ...draft, slug: draft.slug === "" ? slugOf(draft.title.en) : draft.slug }),
    onSuccess: (kept) => onClose(kept.published ? "Page saved. Learners see it now." : "Page saved as a draft."),
  });
  const name = article === null ? "New help page" : "Change help page";
  const words = (field: "title" | "body", value: string) => setDraft({ ...draft, [field]: { ...draft[field], [lang]: value } });
  const inWhat = lang === "en" ? "English" : "Hinglish";
  return (
    <form
      className="card"
      aria-label={name}
      onSubmit={(event: FormEvent) => {
        event.preventDefault();
        save.mutate();
      }}
    >
      <div className="bar">
        <strong>{name}</strong>
        <span className="grow" />
        <span role="group" aria-label="Language of the words below" className="row">
          {(["en", "hg"] as const).map((l) => (
            <button key={l} type="button" className={l === lang ? undefined : "secondary"} aria-pressed={l === lang} onClick={() => setLang(l)}>
              {l === "en" ? "English" : "Hinglish"}
            </button>
          ))}
        </span>
      </div>
      <fieldset disabled={save.isPending}>
        <label>
          Question or title, in {inWhat}
          <input type="text" required={lang === "en"} maxLength={140} value={draft.title[lang]} onChange={(event) => words("title", event.target.value)} />
        </label>
        <div className="le-two">
          <label>
            Answer, in {inWhat} (Markdown)
            <textarea rows={14} required={lang === "en"} maxLength={20_000} value={draft.body[lang]} onChange={(event) => words("body", event.target.value)} />
          </label>
          <div className="le-preview" role="region" aria-label="How learners see it" tabIndex={0}>
            {draft.body[lang].trim() === "" ? <p className="notice">{lang === "en" ? "The answer shows here as learners will see it." : "Empty: learners read the English one."}</p> : <Markdown source={draft.body[lang]} />}
          </div>
        </div>
        <div className="row">
          <label>
            Topic
            <select value={draft.categoryId} onChange={(event) => setDraft({ ...draft, categoryId: event.target.value })}>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title.en}
                </option>
              ))}
            </select>
          </label>
          <label>
            Kind
            <select value={draft.kind} onChange={(event) => setDraft({ ...draft, kind: event.target.value as HelpKind })}>
              {(Object.keys(KIND_WORDS) as HelpKind[]).map((k) => (
                <option key={k} value={k}>
                  {KIND_WORDS[k]}
                </option>
              ))}
            </select>
          </label>
          <Place value={draft.position} onChange={(position) => setDraft({ ...draft, position })} />
        </div>
        <div className="row">
          <label className="le-grow">
            Address (empty: from the title)
            <input type="text" maxLength={80} pattern="[a-z0-9][a-z0-9\-]{1,78}[a-z0-9]" value={draft.slug} onChange={(event) => setDraft({ ...draft, slug: event.target.value })} />
          </label>
          <label className="le-grow">
            Other words to find it by
            <input type="text" maxLength={300} value={draft.keywords} onChange={(event) => setDraft({ ...draft, keywords: event.target.value })} />
          </label>
        </div>
        <label className="check">
          <input type="checkbox" checked={draft.published} onChange={(event) => setDraft({ ...draft, published: event.target.checked })} /> Published (learners can read it)
        </label>
        {save.isError ? (
          <div className="error" role="alert">
            {isStale(save.error) ? "Someone else saved this page since you opened it. Copy what you wrote, then load the newest one." : failure(save.error, "The page was not saved.")}
            {isStale(save.error) && onStale !== undefined ? (
              <button type="button" className="quiet" onClick={onStale}>
                Load the newest
              </button>
            ) : null}
          </div>
        ) : null}
        <div className="row">
          <button type="submit" disabled={draft.title.en.trim() === "" || draft.body.en.trim() === ""}>
            Save page
          </button>
          <button type="button" className="secondary" onClick={() => onClose(null)}>
            Cancel
          </button>
        </div>
      </fieldset>
    </form>
  );
}
