import { lazy, Suspense, useId, useMemo, useState } from "react";
import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { MessageSquare, Search } from "lucide-react";
import { TabPanel, Tabs } from "@parikshaa/brand/ui";
import type { ModeratedPost, ModerationView, ReportReason } from "@parikshaa/core/browser";
import { LearnSocialApi } from "../learn-social-api.ts";
import { LearnSpaceApi } from "../learn-space-api.ts";
import { useFriendReports } from "../friend-reports.ts";
import { ago, EmptyState, SkeletonRows } from "./kit.tsx";
import type { LaneTabProps } from "./lane-tabs.tsx";
import { failed, LoadFailed, ModeratorOnly, ReasonDialog, SettingsCard, useSettled, useSocialSettings, when } from "./social-kit.tsx";

/**
 * The moderators' page (TP2 row 42; TP2-PLAN §9.6, §12.7): posts learners reported, ones held out of sight until someone
 * decides, every post, and who may not post now. A post is shown as plain text, never drawn, with its reports, and
 * each step is one a person takes and the audit log keeps. What a learner reads of it (the reason) is said beside it.
 */

const REASON: Readonly<Record<ReportReason, string>> = {
  personal_details: "Personal details",
  rude: "Rude or hurtful",
  gives_answer: "Gives away an answer",
  spam: "Spam",
  other: "Something else",
};
type View = ModerationView | "muted";
const useSummary = (api: LearnSocialApi) => useQuery({ queryKey: ["practice", "social", "summary"], queryFn: () => api.summary(), retry: false });
const count = (n: number | undefined) => (n === undefined || n === 0 ? "" : ` (${n})`);
const EMPTY: Readonly<Record<ModerationView, string>> = {
  reported: "Nothing is reported. Posts learners report come here, personal details first.",
  held: "Nothing is held. A post with three reports, or one for personal details, waits here out of sight.",
  all: "No learner has written anything yet.",
};

export function Moderation({ client, can }: LaneTabProps) {
  const id = useId();
  const api = useMemo(() => new LearnSocialApi(client), [client]);
  return (
    <section className="card lb-admin" aria-labelledby={id}>
      <h2 id={id}>Moderation</h2>
      <p className="notice">What learners share with each other. In a discussion they see a number or a public username, never the account name shown here.</p>
      <ModeratorOnly allowed={can.desk?.moderate ?? "no"}>
        <Parts client={client} can={can} api={api} />
      </ModeratorOnly>
    </section>
  );
}

// The pages these are parts of have them too, for the site's authors and reviewers.
const FlaggedExperiences = lazy(() => import("./CommunityAdmin.tsx").then((m) => ({ default: m.FlaggedExperiences })));
const Stories = lazy(() => import("./CommunityAdmin.tsx").then((m) => ({ default: m.Stories })));
const PeerSolutions = lazy(() => import("./PeerSolutions.tsx").then((m) => ({ default: m.PeerSolutions })));
const FriendReports = lazy(() => import("./FriendReports.tsx").then((m) => ({ default: m.FriendReports })));
const Opened = lazy(() => import("./SpaceAdmin.tsx").then((m) => ({ default: m.Opened })));

const PARTS = [
  { id: "discussion", label: "Discussion" },
  { id: "write-ups", label: "Interview write-ups" },
  { id: "stories", label: "Success stories" },
  { id: "solutions", label: "Peer solutions" },
  { id: "profiles", label: "Open profiles" },
  { id: "messages", label: "Friends' messages" },
] as const;

/** Everything learners show each other, a kind at a time: a Moderator decides on all of it. */
function Parts({ client, can, api }: LaneTabProps & { readonly api: LearnSocialApi }) {
  const id = useId();
  const [part, setPart] = useState<(typeof PARTS)[number]["id"]>("discussion");
  const { data } = useSummary(api);
  const reports = useFriendReports(client, true);
  const space = useMemo(() => new LearnSpaceApi(client), [client]);
  const waiting = { discussion: 0, "write-ups": data?.writeUps?.open ?? 0, stories: data?.stories?.open ?? 0, solutions: 0, profiles: 0, messages: reports.data?.length ?? 0 };
  return (
    <>
      <Tabs label="What learners share" idBase={id} items={PARTS.map((p) => ({ ...p, label: `${p.label}${count(waiting[p.id])}` }))} value={part} onChange={setPart} />
      {PARTS.map((p) => (
        <TabPanel key={p.id} idBase={id} id={p.id} value={part}>
          {p.id !== part ? null : p.id === "discussion" ? (
            <div className="lb-part">
              <SettingsCard api={api} part="discussion" />
              <Queue api={api} />
            </div>
          ) : (
            <Suspense fallback={<SkeletonRows rows={3} columns={3} label="Loading…" />}>
              {p.id === "write-ups" ? (
                <FlaggedExperiences client={client} canWrite always />
              ) : p.id === "stories" ? (
                <Stories client={client} canWrite />
              ) : p.id === "messages" ? (
                <FriendReports client={client} />
              ) : p.id === "profiles" ? (
                <Opened api={space} moderate="yes" />
              ) : (
                <PeerSolutions client={client} can={{ ...can.content, review: "yes" }} listed />
              )}
            </Suspense>
          )}
        </TabPanel>
      ))}
    </>
  );
}

function Queue({ api }: { readonly api: LearnSocialApi }) {
  const id = useId();
  const [view, setView] = useState<View>("reported");
  const [typed, setTyped] = useState("");
  const q = useSettled(typed.trim());
  const [said, setSaid] = useState("");
  const summary = useSummary(api);
  const tabs = [
    { id: "reported", label: `Reported${count(summary.data?.open)}` },
    { id: "held", label: `Held${count(summary.data?.held)}` },
    { id: "all", label: "All posts" },
    { id: "muted", label: "Muted" },
  ] as const;
  return (
    <>
      {summary.data !== undefined && summary.data.oldestAt !== null ? <p className="lb-oldest">The oldest open report came {ago(summary.data.oldestAt)}.</p> : null}
      <Tabs label="Posts" idBase={id} items={tabs} value={view} onChange={setView} />
      <p className="visually-hidden" role="status">
        {said}
      </p>
      {tabs.map((t) => (
        <TabPanel key={t.id} idBase={id} id={t.id} value={view}>
          {t.id !== view ? null : t.id === "muted" ? (
            <Muted api={api} onSaid={setSaid} />
          ) : (
            <>
              <label className="search">
                <Search aria-hidden="true" />
                <span className="visually-hidden">Find in posts, or by the author&apos;s account name</span>
                <input type="search" value={typed} placeholder="Find in posts, or by the author's account name" onChange={(e) => setTyped(e.target.value)} />
              </label>
              <Posts api={api} view={t.id} q={q} onSaid={setSaid} />
            </>
          )}
        </TabPanel>
      ))}
    </>
  );
}

function Posts({ api, view, q, onSaid }: { readonly api: LearnSocialApi; readonly view: ModerationView; readonly q: string; readonly onSaid: (text: string) => void }) {
  const list = useInfiniteQuery({
    queryKey: ["practice", "social", "posts", view, q],
    queryFn: ({ pageParam }) => api.posts(view, q, pageParam),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (page) => page.next ?? undefined,
    retry: false,
  });
  if (list.isError) return <LoadFailed error={list.error} what="The posts" onRetry={() => void list.refetch()} />;
  if (list.data === undefined) return <SkeletonRows rows={4} columns={3} label="Loading posts…" />;
  const posts = list.data.pages.flatMap((p) => p.posts);
  if (posts.length === 0) {
    return (
      <EmptyState icon={MessageSquare} compact>
        {q === "" ? EMPTY[view] : `No post matches “${q}”.`}
      </EmptyState>
    );
  }
  return (
    <>
      <ul className="lb-posts">
        {posts.map((p) => (
          <li key={p.id}>
            <PostCard api={api} post={p} onSaid={onSaid} />
          </li>
        ))}
      </ul>
      {list.hasNextPage ? (
        <button type="button" className="secondary" disabled={list.isFetchingNextPage} onClick={() => void list.fetchNextPage()}>
          {list.isFetchingNextPage ? "Loading…" : "Show older posts"}
        </button>
      ) : null}
    </>
  );
}

const STATE = { up: null, hidden: "Hidden", held: "Held", deleted: "Deleted by its author" } as const;

function PostCard({ api, post, onSaid }: { readonly api: LearnSocialApi; readonly post: ModeratedPost; readonly onSaid: (text: string) => void }) {
  const queryClient = useQueryClient();
  const site = useSocialSettings(api).data?.site ?? null;
  const [doing, setDoing] = useState<"hide" | "mute" | "reply" | null>(null);
  const [thread, setThread] = useState(false);
  const refresh = () => queryClient.invalidateQueries({ queryKey: ["practice", "social"] });
  const step = useMutation({
    mutationFn: (what: "keep" | "show" | "spoiler") => (what === "keep" ? api.keep(post.id) : what === "show" ? api.show(post.id) : api.spoiler(post.id, !post.spoiler)),
    onSuccess: (_, what) => {
      onSaid(what === "keep" ? "Kept. Its reports are closed." : what === "show" ? "Shown again." : post.spoiler ? "Not a solution any more." : "Marked as a solution.");
      return refresh();
    },
  });
  const open = post.reports.filter((r) => r.open);
  const state = STATE[post.state];
  const name = post.author.name;
  const learn = site === null ? null : `/practice/${encodeURIComponent(site)}/${post.kind === "problem" ? "problems" : "lessons"}/${encodeURIComponent(post.slug)}?${post.kind === "problem" ? "tab=discussion&" : ""}post=${encodeURIComponent(post.id)}`;
  return (
    <article className="lb-post" aria-label={`Post by ${name} on ${post.title}`}>
      <p className="lb-post-head">
        <strong>{name}</strong>
        {post.author.team ? <span className="pill brand">Team</span> : null}
        {state === null ? null : <span className="pill warn">{state}</span>}
        {post.spoiler ? <span className="pill">Solution</span> : null}
        <span className="notice">
          {post.isReply ? "replied on" : "on"} {post.title},{" "}
          <time dateTime={post.createdAt} title={when(post.createdAt)}>
            {ago(post.createdAt)}
          </time>
          {post.editedAt === null ? "" : ", edited"}
        </span>
      </p>
      <p className="lb-body">{post.body}</p>
      {post.hiddenReason === null ? null : (
        <p className="notice">
          Hidden by {post.hiddenBy ?? "staff"}: {post.hiddenReason}
        </p>
      )}
      {open.length === 0 ? null : (
        <ul className="lb-reports" aria-label="Reports">
          {open.map((r, i) => (
            <li key={i}>
              <strong>{REASON[r.reason]}</strong>
              {r.note === "" ? "" : `: ${r.note}`} <span className="notice">{ago(r.at)}</span>
            </li>
          ))}
        </ul>
      )}
      <div className="row lb-steps">
        {open.length > 0 || post.state === "held" ? (
          <button type="button" disabled={step.isPending} onClick={() => step.mutate("keep")}>
            Keep
          </button>
        ) : null}
        {post.state === "hidden" ? (
          <button type="button" className="secondary" disabled={step.isPending} onClick={() => step.mutate("show")}>
            Show again
          </button>
        ) : (
          <button type="button" className="secondary" onClick={() => setDoing("hide")}>
            Hide
          </button>
        )}
        <button type="button" className="secondary" disabled={step.isPending} onClick={() => step.mutate("spoiler")}>
          {post.spoiler ? "Not a solution" : "Mark as a solution"}
        </button>
        <button type="button" className="secondary" aria-expanded={doing === "reply"} onClick={() => setDoing(doing === "reply" ? null : "reply")}>
          Reply
        </button>
        {post.author.learnerId === null ? null : (
          <button type="button" className="secondary" onClick={() => setDoing("mute")}>
            Mute the author
          </button>
        )}
        <button type="button" className="quiet" aria-expanded={thread} onClick={() => setThread(!thread)}>
          {thread ? "Close the thread" : "Whole thread"}
        </button>
        {learn === null ? null : (
          <a href={learn} target="_blank" rel="noreferrer">
            Open in Learn
          </a>
        )}
      </div>
      {step.isError ? (
        <p className="error" role="alert">
          {failed(step.error, "That did not work.")}
        </p>
      ) : null}
      {doing === "reply" ? (
        <ReplyForm
          api={api}
          post={post}
          onDone={() => {
            setDoing(null);
            onSaid("Your reply is posted.");
            void refresh();
          }}
        />
      ) : null}
      {thread ? <WholeThread api={api} id={post.id} /> : null}
      {doing === "hide" ? (
        <ReasonDialog
          title="Hide this post"
          what={`It leaves the page at once. ${name} still sees it, with your reason. Replies under it stay, and it can be shown again.`}
          button="Hide"
          run={(reason) => api.hide(post.id, reason)}
          onClose={(done) => {
            setDoing(null);
            if (done) {
              onSaid("Hidden.");
              void refresh();
            }
          }}
        />
      ) : null}
      {doing === "mute" ? (
        <MuteDialog
          api={api}
          learnerId={post.author.learnerId!}
          name={name}
          onClose={(done) => {
            setDoing(null);
            if (done) {
              onSaid(`${name} cannot post for now.`);
              void refresh();
            }
          }}
        />
      ) : null}
    </article>
  );
}

function ReplyForm({ api, post, onDone }: { readonly api: LearnSocialApi; readonly post: ModeratedPost; readonly onDone: () => void }) {
  const id = useId();
  const [text, setText] = useState("");
  const send = useMutation({ mutationFn: () => api.reply(post.id, text), onSuccess: onDone });
  return (
    <form
      className="lb-reply"
      onSubmit={(event) => {
        event.preventDefault();
        send.mutate();
      }}
    >
      <label htmlFor={id}>Your reply, which learners see as the site&apos;s team</label>
      <textarea id={id} rows={3} maxLength={4000} value={text} onChange={(e) => setText(e.target.value)} />
      {send.isError ? (
        <p className="error" role="alert">
          {failed(send.error, "The reply was not posted.")}
        </p>
      ) : null}
      <button type="submit" disabled={text.trim().length < 2 || send.isPending}>
        {send.isPending ? "Posting…" : "Post reply"}
      </button>
    </form>
  );
}

function WholeThread({ api, id }: { readonly api: LearnSocialApi; readonly id: string }) {
  const about = useQuery({ queryKey: ["practice", "social", "thread", id], queryFn: () => api.about(id), retry: false });
  if (about.isError) return <LoadFailed error={about.error} what="The thread" onRetry={() => void about.refetch()} />;
  if (about.data === undefined) return <SkeletonRows rows={2} columns={2} label="Loading the thread…" />;
  return (
    <ol className="lb-thread" aria-label="The whole thread">
      {about.data.thread.map((p) => (
        <li key={p.id} aria-current={p.id === id ? "true" : undefined}>
          <strong>{p.author.name}</strong> <span className="notice">{when(p.createdAt)}</span>
          {STATE[p.state] === null ? null : <span className="pill warn">{STATE[p.state]}</span>}
          <p className="lb-body">{p.body}</p>
        </li>
      ))}
    </ol>
  );
}

function MuteDialog({ api, learnerId, name, onClose }: { readonly api: LearnSocialApi; readonly learnerId: string; readonly name: string; readonly onClose: (done: boolean) => void }) {
  const [days, setDays] = useState(7);
  return (
    <ReasonDialog
      title={`Mute ${name}`}
      what={`${name} can read, and cannot post or change a post. They are told until when, and your reason.`}
      button="Mute"
      extra={
        <fieldset className="lb-days">
          <legend>For how long</legend>
          {[1, 7, 30].map((d) => (
            <label key={d} className="check">
              <input type="radio" name="mute-days" checked={days === d} onChange={() => setDays(d)} /> {d === 1 ? "1 day" : `${d} days`}
            </label>
          ))}
        </fieldset>
      }
      run={(reason) => api.mute(learnerId, days, reason)}
      onClose={onClose}
    />
  );
}

function Muted({ api, onSaid }: { readonly api: LearnSocialApi; readonly onSaid: (text: string) => void }) {
  const queryClient = useQueryClient();
  const mutes = useQuery({ queryKey: ["practice", "social", "mutes"], queryFn: () => api.mutes(), retry: false });
  const lift = useMutation({
    mutationFn: (id: string) => api.lift(id),
    onSuccess: () => {
      onSaid("They can post again.");
      return queryClient.invalidateQueries({ queryKey: ["practice", "social", "mutes"] });
    },
  });
  if (mutes.isError) return <LoadFailed error={mutes.error} what="The mutes" onRetry={() => void mutes.refetch()} />;
  if (mutes.data === undefined) return <SkeletonRows rows={3} columns={3} label="Loading mutes…" />;
  if (mutes.data.length === 0) {
    return (
      <EmptyState icon={MessageSquare} compact>
        Nobody is muted now.
      </EmptyState>
    );
  }
  return (
    <>
      {lift.isError ? (
        <p className="error" role="alert">
          {failed(lift.error, "The mute was not lifted.")}
        </p>
      ) : null}
      <ul className="lb-posts">
        {mutes.data.map((m) => (
          <li key={m.id} className="lb-post">
            <p className="lb-post-head">
              <strong>{m.name}</strong> <span className="notice">until {when(m.endsAt)}, by {m.by}</span>
            </p>
            <p className="lb-body">{m.reason}</p>
            <button type="button" className="secondary" disabled={lift.isPending} onClick={() => lift.mutate(m.id)}>
              Lift{" "}<span className="visually-hidden">the mute on {m.name}</span>
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
