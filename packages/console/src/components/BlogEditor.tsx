import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";
import type { BlogDraft } from "@parikshaa/core/browser";
import type { ConsoleClient } from "../api.ts";
import { LearnPublicApi, type PostEdit } from "../learn-public-api.ts";
import { Gate, NEEDS, TwoStepBanner, type ContentCan } from "./content-kit.tsx";
import { SkeletonRows } from "./kit.tsx";
import { mayLeave, NONE, Pair, Preview, Refusal, useUnsaved } from "./public-kit.tsx";

/** One blog post's editor (lane H): a draft in English and, if written, Hinglish; its address, topics and search words; preview, publish, take down. */

const EMPTY: BlogDraft = { slug: "", title: NONE, summary: NONE, body: NONE, tags: [], author: "", featured: false, seo: { title: NONE, description: NONE } };
export const slugOf = (title: string): string =>
  title
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/, "");

interface Props {
  readonly client: ConsoleClient;
  readonly can: ContentCan;
  readonly onBack: (said: string | null) => void;
  /** A new post was saved: open it by its id. */
  readonly onMade: (id: string) => void;
}

export function BlogEditor({ id, ...props }: Props & { readonly id: string | null }) {
  const post = useQuery({ queryKey: ["practice", "blog-post", id], queryFn: () => new LearnPublicApi(props.client).post(id!), enabled: id !== null, staleTime: Number.POSITIVE_INFINITY, gcTime: 0 });
  if (id !== null && post.data === undefined)
    return (
      <section className="card" aria-label="Blog post">
        <button type="button" className="quiet" onClick={() => props.onBack(null)}>
          <ArrowLeft aria-hidden="true" className="inline-icon" /> Landing and blog
        </button>
        {post.isError ? (
          <>
            <p className="error" role="alert">
              The post could not be read.
            </p>
            <button type="button" onClick={() => void post.refetch()}>
              Try again
            </button>
          </>
        ) : (
          <SkeletonRows rows={5} columns={2} label="Loading the post…" />
        )}
      </section>
    );
  return <Loaded start={post.data ?? null} {...props} />;
}

function Loaded({ start, client, can, onBack, onMade }: Props & { readonly start: PostEdit | null }) {
  const queries = useQueryClient();
  const [row, setRow] = useState<Pick<PostEdit, "id" | "version" | "live" | "changed" | "everPublished"> | null>(start);
  const [kept, setKept] = useState<BlogDraft>(start?.draft ?? EMPTY);
  const [draft, setDraft] = useState<BlogDraft>(start?.draft ?? EMPTY);
  const [tags, setTags] = useState((start?.draft.tags ?? []).join(", "));
  const [said, setSaid] = useState("");
  const dirty = draft !== kept;
  useUnsaved(dirty);
  const change = (patch: Partial<BlogDraft>) => {
    setDraft({ ...draft, ...patch });
    setSaid("");
  };
  const relist = () => queries.invalidateQueries({ queryKey: ["practice", "blog"] });
  const save = useMutation({
    mutationFn: () => new LearnPublicApi(client).savePost(row?.id ?? null, draft, row?.version ?? 0),
    onSuccess: async (next) => {
      await relist();
      if (row === null) return onMade(next.id);
      setRow({ ...next, everPublished: row.everPublished });
      setKept(draft);
      setSaid(next.live ? "Saved as a draft. Readers still see what was published." : "Saved as a draft.");
    },
  });
  const live = useMutation({
    mutationFn: (on: boolean) => new LearnPublicApi(client).setPostLive(row!.id, on, row!.version),
    onSuccess: async (next, on) => {
      await relist();
      setRow({ ...next, everPublished: true });
      setSaid(on ? "Published. Readers see it within a minute, while the blog is on." : "Taken down.");
    },
  });
  const busy = save.isPending || live.isPending;
  return (
    <div className="lh-admin">
      <TwoStepBanner can={can} />
      <section className="card" aria-label="Blog post">
        <div className="bar">
          <button type="button" className="quiet" onClick={() => mayLeave(dirty) && onBack(null)}>
            <ArrowLeft aria-hidden="true" className="inline-icon" /> Landing and blog
          </button>
          <h2>{row === null ? "New post" : kept.title.en}</h2>
          <span className={row?.live === true ? "pill tone-ok" : "pill"}>{row?.live === true ? (row.changed ? "Published, changed since" : "Published") : "Draft"}</span>
          <span className="grow" />
          <Gate allowed={can.edit} needs={NEEDS.edit} disabled={busy || !dirty} onClick={() => save.mutate()}>
            {save.isPending ? "Saving…" : "Save draft"}
          </Gate>
          {row === null ? null : (
            <Gate allowed={can.publish} needs={NEEDS.publish} disabled={busy || dirty || (row.live && !row.changed)} onClick={() => live.mutate(true)}>
              Publish
            </Gate>
          )}
          {row?.live === true ? (
            <Gate allowed={can.publish} needs={NEEDS.publish} className="secondary" disabled={busy} onClick={() => live.mutate(false)}>
              Take down
            </Gate>
          ) : null}
        </div>
        <p className="notice" role="status">
          {said !== "" ? said : dirty ? "Not saved yet." : ""}
        </p>
        <Refusal error={save.error ?? live.error} fallback="That did not go through. Try again." />
        <Pair
          label="Title"
          value={draft.title}
          max={140}
          onChange={(title) => {
            // The address follows the title until someone writes it, and never after the post was out.
            const follows = row?.everPublished !== true && (draft.slug === "" || draft.slug === slugOf(draft.title.en));
            change({ title, ...(follows ? { slug: slugOf(title.en) } : {}) });
          }}
        />
        <label>
          Address: /blog/
          <input type="text" value={draft.slug} maxLength={80} readOnly={row?.everPublished === true} onChange={(e) => change({ slug: e.target.value })} />
          <small>{row?.everPublished === true ? "Links to it are out: the address stays." : "Small letters, digits and hyphens. It stays once the post is published."}</small>
        </label>
        <Pair label="Summary" value={draft.summary} max={300} rows={2} onChange={(summary) => change({ summary })} />
        <Pair label="Text, in Markdown" value={draft.body} max={60_000} rows={18} onChange={(body) => change({ body })} />
        <div className="lh-pair">
          <label>
            Topics, with commas between
            <input
              type="text"
              value={tags}
              onChange={(e) => {
                setTags(e.target.value);
                change({ tags: e.target.value.split(",").map(slugOf).filter((t) => t !== "") });
              }}
            />
            <small>Up to 6. The most used become the blog's filters.</small>
          </label>
          <label>
            Written by
            <input type="text" value={draft.author} maxLength={80} onChange={(e) => change({ author: e.target.value })} />
            <small>A real person who agreed, or the team.</small>
          </label>
        </div>
        <label className="check">
          <input type="checkbox" checked={draft.featured} onChange={(e) => change({ featured: e.target.checked })} /> Featured (the three newest show on top)
        </label>
        <fieldset className="field">
          <legend>Search and link previews</legend>
          <Pair label="Search title" value={draft.seo.title} max={70} onChange={(title) => change({ seo: { ...draft.seo, title } })} />
          <Pair label="Search description" value={draft.seo.description} max={180} rows={2} onChange={(description) => change({ seo: { ...draft.seo, description } })} />
          <small>Empty: the title and the summary.</small>
        </fieldset>
      </section>
      <Preview client={client} kind="post" draft={draft} />
    </div>
  );
}
