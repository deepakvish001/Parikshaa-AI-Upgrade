import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Dialog, Tabs, TabPanel, type TabItem } from "@parikshaa/brand/ui";
import { refusal, SpaceApi, usePosts, type Post, type PostKind } from "./api-space.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { Offline, SignedOut, useLearnData, useOnline, useSettings } from "./data.tsx";
import type { LanePageProps } from "./lane-pages.tsx";
import { PageHead } from "./page-head.tsx";
import { Nothing } from "./page-parts.tsx";
import { screenOn } from "./screen-on.ts";
import { Bin, dateOf, Pager, Pen, pending, plain, Wrong } from "./space-parts.tsx";

/**
 * My posts (lane D; TUF-PARITY-PLAN §2 item 68): what the learner wrote for others, in one place, with where each
 * stands: interview write-ups, solutions they listed, comments and placement stories. A write-up that is not published
 * is theirs to delete; a published one stays, without their name if they ask.
 */

type Kind = PostKind | "all";
const KIND: Readonly<Record<PostKind, { readonly one: string; readonly many: string }>> = {
  experience: { one: "Interview write-up", many: "Write-ups" },
  solution: { one: "Solution", many: "Solutions" },
  comment: { one: "Comment", many: "Comments" },
  story: { one: "Placement story", many: "Stories" },
};
const KINDS = Object.keys(KIND) as readonly PostKind[];
const STATUS: Readonly<Record<string, string>> = { published: "Others can see it", pending: "Being read", rejected: "Not published", held: "Out of sight while we look", hidden: "Hidden by our team" };
const PER_PAGE = 20;

export function Posts(_: LanePageProps) {
  const { signedIn } = useLearnData();
  if (!signedIn) {
    return (
      <div className="pp-page">
        <PageHead title="My posts" sub="Interview write-ups, solutions and comments you wrote." tone="teal" picture="chat" />
        <SignedOut title="Sign in to see your posts" />
      </div>
    );
  }
  return <Mine />;
}

function Mine() {
  const online = useOnline();
  const config = useSettings();
  const [kind, setKind] = useState<Kind>("all");
  const [page, setPage] = useState(0);
  const [ask, setAsk] = useState<{ readonly post: Post; readonly to: "delete" | "unname" } | null>(null);
  const query = usePosts(kind === "all" ? null : kind, page);
  const wait = pending(query, { title: "My posts" });
  if (wait !== null || query.data === undefined) return wait;
  const { counts, posts, intro } = query.data;
  const all = KINDS.reduce((n, k) => n + counts[k], 0);
  const tabs: readonly TabItem<Kind>[] = [{ id: "all", label: `All, ${all}` }, ...KINDS.filter((k) => counts[k] > 0).map((k) => ({ id: k, label: `${KIND[k].many}, ${counts[k]}` }))];
  const total = kind === "all" ? all : counts[kind];
  const write = screenOn(config, "experiences") ? (
    <ScreenLink to="experiences/new" className="ln-btn ln-btn-pri">
      <Pen aria-hidden="true" />
      Write about an interview
    </ScreenLink>
  ) : null;
  return (
    <div className="pp-page">
      {online ? null : <Offline />}
      <PageHead title="My posts" sub={intro} tone="teal" picture="chat">
        {all === 0 ? null : write}
      </PageHead>
      {all === 0 ? (
        <Nothing picture="chat" title="You have not posted anything yet" body="Your interview write-ups, listed solutions and comments will collect here." action={write} />
      ) : (
        <>
          <Tabs<Kind>
            className="pp-tabs"
            idBase="lds-posts"
            label="What you wrote"
            items={tabs}
            value={kind}
            onChange={(k) => {
              setKind(k);
              setPage(0);
            }}
          />
          <TabPanel<Kind> idBase="lds-posts" id={kind} value={kind}>
            <ul className="lds-posts pp-rows">
              {posts.map((p) => (
                <li key={`${p.kind}:${p.id}`}>
                  <Row post={p} online={online} onAsk={(to) => setAsk({ post: p, to })} />
                </li>
              ))}
            </ul>
          </TabPanel>
          <Pager page={page} pages={Math.ceil(total / PER_PAGE)} onPage={setPage} />
        </>
      )}
      {ask === null ? null : <Sure {...ask} onClose={() => setAsk(null)} />}
    </div>
  );
}

function Row({ post: p, online, onAsk }: { readonly post: Post; readonly online: boolean; readonly onAsk: (to: "delete" | "unname") => void }) {
  const config = useSettings();
  // A comment opens where it stands in its discussion.
  const post = p.kind === "comment" && config.features.discussion ? `post=${encodeURIComponent(p.id)}` : null;
  const to =
    p.kind === "experience"
      ? screenOn(config, "experiences")
        ? `experiences/${p.id}`
        : null
      : p.problem !== null
        ? `problems/${encodeURIComponent(p.problem)}${post === null ? "" : `?tab=discussion&${post}`}`
        : (p.lesson ?? null) === null
          ? null
          : `lessons/${encodeURIComponent(p.lesson!)}${post === null ? "" : `?${post}`}`;
  return (
    <div className="lds-post">
      <span className="lds-post-body">
        <span className="ln-faint">
          {KIND[p.kind].one} · <span className="ln-dated">{dateOf(p.at)}</span>
          {p.anonymous ? " · Without your name" : ""}
        </span>
        <b>
          {to === null ? (
            p.title
          ) : (
            <ScreenLink to={to} className="lds-p">
              {p.title}
            </ScreenLink>
          )}
        </b>
        {p.text === "" ? null : <span className="lds-line">{p.kind === "solution" ? `Written in ${p.text}` : plain(p.text)}</span>}
      </span>
      {p.news === true ? <span className="ln-new">New replies</span> : null}
      <span className={`lds-verdict ${p.status === "published" ? "lds-v-offer" : p.status === "pending" ? "lds-v-waiting" : "lds-v-reject"}`}>{STATUS[p.status] ?? p.status}</span>
      {p.kind !== "experience" ? null : (
        <span className="lds-acts">
          {p.anonymous ? null : (
            <button type="button" className="ln-btn ln-btn-sm" aria-haspopup="dialog" aria-label={`Take my name off, ${p.title}`} disabled={!online} onClick={() => onAsk("unname")}>
              Take my name off
            </button>
          )}
          {p.status === "pending" || p.status === "rejected" ? (
            <button type="button" className="ln-icon-btn ln-sm" aria-haspopup="dialog" aria-label={`Delete ${p.title}`} title={`Delete ${p.title}`} disabled={!online} onClick={() => onAsk("delete")}>
              <Bin aria-hidden="true" />
            </button>
          ) : null}
        </span>
      )}
    </div>
  );
}

function Sure({ post, to, onClose }: { readonly post: Post; readonly to: "delete" | "unname"; readonly onClose: () => void }) {
  const { client } = useLearnData();
  const { site, notify } = useLearn();
  const queryClient = useQueryClient();
  const words =
    to === "delete"
      ? { title: "Delete this write-up?", body: "It cannot be brought back.", go: "Delete it", done: "The write-up is deleted." }
      : { title: "Take your name off?", body: "Others will see “Anonymous”. You cannot put your name back.", go: "Take it off", done: "Your name is off it." };
  const act = useMutation({
    mutationFn: () => (to === "delete" ? new SpaceApi(client).deleteWriteUp(post.id) : new SpaceApi(client).unnameWriteUp(post.id)),
    onSuccess: () => {
      onClose();
      notify({ tone: "ok", text: words.done });
      void queryClient.invalidateQueries({ queryKey: ["practice", site, "space"] });
    },
  });
  return (
    <Dialog label={words.title} onClose={onClose} className="lds-dialog">
      <h2 className="ln-h3">{words.title}</h2>
      <p>
        <b>{post.title}</b>. {words.body}
      </p>
      {act.isError ? <Wrong>{refusal(act.error, "That did not go through. Try again.")}</Wrong> : null}
      <div className="lds-foot">
        <button type="button" className="ln-btn ln-btn-ghost" onClick={onClose}>
          Cancel
        </button>
        <button type="button" className={`ln-btn ln-btn-pri${to === "delete" ? " lds-danger-btn" : ""}`} disabled={act.isPending} onClick={() => act.mutate()}>
          {words.go}
        </button>
      </div>
    </Dialog>
  );
}
