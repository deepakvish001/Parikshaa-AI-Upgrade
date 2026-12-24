import { useId, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, FileText, Phone, Plus } from "lucide-react";
import type { PublicPageId } from "@parikshaa/core/browser";
import { ConsoleError } from "../api.ts";
import { LearnPublicApi, type PostRow } from "../learn-public-api.ts";
import { Gate, NEEDS, TwoStepBanner } from "./content-kit.tsx";
import { EmptyState, SkeletonRows } from "./kit.tsx";
import type { LaneTabProps } from "./lane-tabs.tsx";
import { PageEditor, PAGE_WORDS } from "./PublicPageEditor.tsx";
import { BlogEditor } from "./BlogEditor.tsx";
import "./learn-public.css";

/**
 * "Landing and blog" (lane H; docs/learn/launch/tp-all/SEAM.md): the words of the outside pages and the blog's posts, each a draft that
 * changes nothing until it is published, with a preview. A page's switch is in Learn settings: a
 * published page still shows to no one while it is off.
 */

const PAGE_IDS: readonly PublicPageId[] = ["landing", "blog", "pricing", "terms", "privacy", "refund", "hall-of-fame", "referral"];
export const failure = (error: unknown, fallback: string): string => (error instanceof ConsoleError ? (error.detail ?? fallback) : fallback);
const when = (iso: string | null) => (iso === null ? "" : new Date(iso).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }));

type At = { readonly kind: "list" } | { readonly kind: "callbacks" } | { readonly kind: "page"; readonly id: PublicPageId } | { readonly kind: "post"; readonly id: string | null };

export function PublicPagesAdmin({ client, can }: LaneTabProps) {
  const [at, setAt] = useState<At>({ kind: "list" });
  const [said, setSaid] = useState<string | null>(null);
  const back = (words: string | null) => {
    setSaid(words);
    setAt({ kind: "list" });
  };
  if (at.kind === "page") return <PageEditor key={at.id} id={at.id} client={client} can={can.content} onBack={() => back(null)} />;
  if (at.kind === "post") return <BlogEditor key={at.id ?? "new"} id={at.id} client={client} can={can.content} onBack={back} onMade={(id) => setAt({ kind: "post", id })} />;
  if (at.kind === "callbacks") return <Callbacks client={client} onBack={() => back(null)} />;
  const open = (next: At) => {
    setSaid(null);
    setAt(next);
  };
  return (
    <div className="lh-admin">
      <TwoStepBanner can={can.content} />
      <p className="notice" role="status">
        {said ?? ""}
      </p>
      <Pages client={client} onOpen={(id) => open({ kind: "page", id })} onCallbacks={() => open({ kind: "callbacks" })} />
      <Posts client={client} can={can} onOpen={(id) => open({ kind: "post", id })} onDeleted={() => setSaid("Deleted.")} />
    </div>
  );
}

/** Learners who left a number on the pricing page. Staff ring them outside the console, then say so here. */
function Callbacks({ client, onBack }: { readonly client: LaneTabProps["client"]; readonly onBack: () => void }) {
  const id = useId();
  const queries = useQueryClient();
  const read = useQuery({ queryKey: ["practice", "callbacks"], queryFn: () => new LearnPublicApi(client).callbacks(), gcTime: 0 });
  const done = useMutation({
    mutationFn: (request: string) => new LearnPublicApi(client).closeCallback(request),
    onSettled: () => Promise.all([queries.invalidateQueries({ queryKey: ["practice", "callbacks"] }), queries.invalidateQueries({ queryKey: ["practice", "public-pages"] })]),
  });
  return (
    <section className="card lh-admin" aria-labelledby={id}>
      <div className="bar">
        <button type="button" className="quiet" onClick={onBack}>
          <ArrowLeft aria-hidden="true" className="inline-icon" /> Landing and blog
        </button>
        <h2 id={id}>Callback requests</h2>
      </div>
      <p className="notice">Each learner gave their number for this one call. It is deleted 30 days after you mark it done, and when they take it back. Reading this list is logged.</p>
      {done.isError ? (
        <p className="error" role="alert">
          {failure(done.error, "It was not recorded.")}
        </p>
      ) : null}
      {read.isError ? (
        <>
          <p className="error" role="alert">
            {failure(read.error, "The requests could not be read.")}
          </p>
          <button type="button" onClick={() => void read.refetch()}>
            Try again
          </button>
        </>
      ) : read.data === undefined ? (
        <SkeletonRows rows={3} columns={4} label="Loading requests…" />
      ) : read.data.length === 0 ? (
        <EmptyState icon={Phone} compact>
          No one is waiting for a call.
        </EmptyState>
      ) : (
        <div className="lh-scroll">
          <table>
            <thead>
              <tr>
                <th scope="col">Name</th>
                <th scope="col">Number</th>
                <th scope="col">What is not clear</th>
                <th scope="col">Asked</th>
                <th scope="col">Call</th>
              </tr>
            </thead>
            <tbody>
              {read.data.map((c) => (
                <tr key={c.id}>
                  <th scope="row">{c.name}</th>
                  <td>
                    <a href={`tel:${c.phone}`}>{c.phone}</a>
                  </td>
                  <td>{c.question}</td>
                  <td>{when(c.askedAt)}</td>
                  <td>
                    {c.doneAt === null ? (
                      <button type="button" className="secondary" disabled={done.isPending} aria-label={`Mark done: ${c.name}`} onClick={() => done.mutate(c.id)}>
                        Mark done
                      </button>
                    ) : (
                      <>
                        {when(c.doneAt)}
                        <small className="lh-sub">{c.doneBy}</small>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

function Pages({ client, onOpen, onCallbacks }: { readonly client: LaneTabProps["client"]; readonly onOpen: (id: PublicPageId) => void; readonly onCallbacks: () => void }) {
  const id = useId();
  const pages = useQuery({ queryKey: ["practice", "public-pages"], queryFn: () => new LearnPublicApi(client).pages() });
  const state = (page: PublicPageId): readonly [string, string] => {
    const row = pages.data?.pages.find((p) => p.id === page);
    if (row === undefined) return ["Not written yet", "pill"];
    if (row.liveVersion === null) return ["Draft", "pill"];
    return row.liveVersion === row.version ? ["Published", "pill tone-ok"] : ["Published, changed since", "pill tone-warn"];
  };
  return (
    <section className="card" aria-labelledby={id}>
      <h2 id={id}>Pages</h2>
      <p className="notice">Each opens only while it is switched on in Learn settings: the landing page, Terms, Privacy and Refunds under Features, the others under Screens. All are in English.</p>
      {pages.isError ? (
        <>
          <p className="error" role="alert">
            {failure(pages.error, "The pages could not be read.")}
          </p>
          <button type="button" onClick={() => void pages.refetch()}>
            Try again
          </button>
        </>
      ) : pages.data === undefined ? (
        <SkeletonRows rows={5} columns={3} label="Loading pages…" />
      ) : (
        <>
          {pages.data.rootSite ? null : <p className="notice">This site's landing page opens at /site/ and the site's name. To put it at the address itself, the server's operator sets ROOT_SITE.</p>}
          {pages.data.callbacks == null ? null : (
            <p>
              <button type="button" className="secondary" onClick={onCallbacks}>
                <Phone aria-hidden="true" className="inline-icon" /> Callback requests{pages.data.callbacks === 0 ? "" : `, ${pages.data.callbacks} open`}
              </button>
            </p>
          )}
          <div className="lh-scroll">
            <table>
              <thead>
                <tr>
                  <th scope="col">Page</th>
                  <th scope="col">State</th>
                  <th scope="col">Last published</th>
                  <th scope="col">
                    <span className="visually-hidden">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {PAGE_IDS.map((page) => {
                  const [words, tone] = state(page);
                  return (
                    <tr key={page}>
                      <th scope="row">{PAGE_WORDS[page].name}</th>
                      <td>
                        <span className={tone}>{words}</span>
                      </td>
                      <td>{when(pages.data.pages.find((p) => p.id === page)?.publishedAt ?? null)}</td>
                      <td>
                        <button type="button" className="secondary" aria-label={`Open ${PAGE_WORDS[page].name}`} onClick={() => onOpen(page)}>
                          Open
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  );
}

function Posts({ client, can, onOpen, onDeleted }: LaneTabProps & { readonly onOpen: (id: string | null) => void; readonly onDeleted: () => void }) {
  const id = useId();
  const queries = useQueryClient();
  const [find, setFind] = useState("");
  const posts = useQuery({ queryKey: ["practice", "blog"], queryFn: () => new LearnPublicApi(client).posts() });
  const remove = useMutation({
    mutationFn: (post: PostRow) => new LearnPublicApi(client).deletePost(post.id),
    onSuccess: async () => {
      await queries.invalidateQueries({ queryKey: ["practice", "blog"] });
      onDeleted();
    },
  });
  const words = find.trim().toLowerCase();
  const shown = (posts.data ?? []).filter((p) => `${p.title.en} ${p.slug} ${p.tags.join(" ")}`.toLowerCase().includes(words));
  return (
    <section className="card" aria-labelledby={id}>
      <div className="bar">
        <h2 id={id}>Blog posts</h2>
        <span className="grow" />
        <Gate allowed={can.content.edit} needs={NEEDS.edit} onClick={() => onOpen(null)}>
          <Plus aria-hidden="true" className="inline-icon" /> New post
        </Gate>
      </div>
      {remove.isError ? (
        <p className="error" role="alert">
          {failure(remove.error, "The post was not deleted.")}
        </p>
      ) : null}
      {posts.isError ? (
        <>
          <p className="error" role="alert">
            {failure(posts.error, "The posts could not be read.")}
          </p>
          <button type="button" onClick={() => void posts.refetch()}>
            Try again
          </button>
        </>
      ) : posts.data === undefined ? (
        <SkeletonRows rows={3} columns={4} label="Loading posts…" />
      ) : posts.data.length === 0 ? (
        <EmptyState icon={FileText} compact>
          No posts yet.
        </EmptyState>
      ) : (
        <>
          <label>
            Find a post
            <input type="search" value={find} onChange={(e) => setFind(e.target.value)} />
          </label>
          {shown.length === 0 ? <p className="notice">No post matches.</p> : null}
          <div className="lh-scroll">
            <table>
              <thead>
                <tr>
                  <th scope="col">Post</th>
                  <th scope="col">State</th>
                  <th scope="col">Reads</th>
                  <th scope="col">Changed</th>
                  <th scope="col">
                    <span className="visually-hidden">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {shown.map((p) => (
                  <tr key={p.id}>
                    <th scope="row">
                      {p.title.en}
                      <small className="lh-sub">/blog/{p.slug}</small>
                    </th>
                    <td>
                      <span className={p.live ? (p.changed ? "pill tone-warn" : "pill tone-ok") : "pill"}>{p.live ? (p.changed ? "Published, changed since" : "Published") : "Draft"}</span>
                      {p.featured ? <span className="pill">Featured</span> : null}
                    </td>
                    <td className="num">{p.views}</td>
                    <td>
                      {when(p.updatedAt)}, {p.updatedBy}
                    </td>
                    <td>
                      <span className="row">
                        <button type="button" className="secondary" aria-label={`Open ${p.title.en}`} onClick={() => onOpen(p.id)}>
                          Open
                        </button>
                        {p.live ? null : (
                          <Gate
                            allowed={can.content.publish}
                            needs={NEEDS.publish}
                            className="quiet"
                            aria-label={`Delete ${p.title.en}`}
                            onClick={() => {
                              if (window.confirm(`Delete "${p.title.en}"? This cannot be undone.`)) remove.mutate(p);
                            }}
                          >
                            Delete
                          </Gate>
                        )}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  );
}
