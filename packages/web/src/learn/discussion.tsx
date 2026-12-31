import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Empty, Seg } from "@parikshaa/brand/kit";
import { Markdown } from "@parikshaa/brand/markdown";
import { Dialog, Menu, type MenuItem } from "@parikshaa/brand/ui";
import type { CannotPost, Post, PostSort, PostTarget, ReportReason, Thread } from "@parikshaa/core/browser";
import { ApiError } from "../api.ts";
import { saidWhy, SocialApi, useDiscussion, useDiscussionChanged, usePatchPost, useThread } from "./api-social.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { Failed, learnKey, Loading, Offline, useLearnData, useMe, useOnline, waitingForNetwork } from "./data.tsx";
import { POST_DRAFT } from "./ide-desk.ts";
import { icon, Lock } from "./icons.tsx";
import { useWhileReading } from "./news.tsx";
import "./learn-social.css";

/**
 * Discussion (TP2 row 42; TP2-PLAN §9, §11.5): a problem's tab and the end of a lesson, while the `discussion` feature
 * is on. Threads with one level of replies, likes, solutions kept covered, reports. Who wrote what, and what a reader
 * may see of it, is the API's to say: a solution they have not earned is not in its answer at all.
 */

const MAX = 4000;
const PREVIEW_AT = 3500;
const copy = { label: "Copy", done: "Copied" };
const when = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" });
const longDay = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long" });
const hasCode = (body: string) => /^ {0,3}(?:`{3}|~{3})/m.test(body);
const newKey = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => b.toString(36).padStart(2, "0")).join("");
const elementOf = (id: string) => `post-${id}`;
/**
 * The focus to a post once it is on the page, looked for a second at most. The read that brings it has come by then, but
 * React may draw it a frame or more later: looked for once, the focus was now and then left on nothing.
 */
const focusWhenDrawn = (id: string, frames = 60): void =>
  void requestAnimationFrame(() => {
    const post = document.getElementById(elementOf(id));
    if (post !== null) post.focus();
    else if (frames > 1) focusWhenDrawn(id, frames - 1);
  });

const Heart = icon("heart", <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />);
const Reply = icon(
  "reply",
  <>
    <path d="M20 18v-2a4 4 0 0 0-4-4H4" />
    <path d="m9 17-5-5 5-5" />
  </>,
);

const REASONS: readonly { readonly id: ReportReason; readonly label: string }[] = [
  { id: "personal_details", label: "It has someone's personal details" },
  { id: "rude", label: "It is rude or hurtful" },
  { id: "gives_answer", label: "It gives away an answer" },
  { id: "spam", label: "It is spam" },
  { id: "other", label: "Something else" },
];

/** What went wrong with something the learner sent, in the API's own words where it said why. */
const why = (error: unknown) => saidWhy(error) ?? "That did not go through. Your words are still here: try again.";
const refusedAs = (error: unknown) => (error instanceof ApiError && error.status === 403 ? error.code : null);

export function Discussion(props: { readonly kind: PostTarget; readonly slug: string }) {
  return props.kind === "lesson" ? (
    <LessonDiscussion {...props} />
  ) : (
    <div className="lb-pane">
      <Talk {...props} level={2} />
    </div>
  );
}

/** Below a lesson: read once it comes near the screen, since most readers of a long lesson never reach it. */
function LessonDiscussion(props: { readonly kind: PostTarget; readonly slug: string }) {
  const ref = useRef<HTMLElement>(null);
  const linked = new URLSearchParams(window.location.search).has("post");
  const [near, setNear] = useState(linked || typeof IntersectionObserver === "undefined");
  useEffect(() => {
    if (near || ref.current === null) return;
    const seen = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && setNear(true), { rootMargin: "400px" });
    seen.observe(ref.current);
    return () => seen.disconnect();
  }, [near]);
  return (
    <section ref={ref} className="ln-card lb-lesson" aria-labelledby="lb-lesson-h">
      <h2 id="lb-lesson-h">Discussion</h2>
      {near ? <Talk {...props} level={3} /> : null}
    </section>
  );
}

function Talk({ kind, slug, level }: { readonly kind: PostTarget; readonly slug: string; readonly level: 2 | 3 }) {
  const { signedIn, site } = { ...useLearnData(), ...useLearn() };
  const online = useOnline();
  const [sort, setSort] = useState<PostSort>("new");
  // A link to one post opens its thread first, above the rest.
  const [linked] = useState(() => new URLSearchParams(window.location.search).get("post"));
  const [said, setSaid] = useState("");
  const learner = useMe().data?.id ?? "";
  const talk = useDiscussion(kind, slug, sort);
  const screen = `${kind === "problem" ? "problems" : "lessons"}/${slug}`;
  // Only with one's own words on the page: that is when an answer would be told.
  useWhileReading(talk.data?.pages.length === 1 && talk.data.pages[0]!.threads.some((t) => t.mine || t.replies.some((r) => r.mine)), () => talk.refetch());
  if (!signedIn) {
    return (
      <Empty
        title="Sign in to read and join the discussion"
        headingLevel={level}
        action={
          <ScreenLink to={`signin?next=${encodeURIComponent(screen)}`} className="ln-btn ln-btn-pri">
            Sign in
          </ScreenLink>
        }
      />
    );
  }
  if (waitingForNetwork(talk)) return <Offline waiting />;
  if (talk.isPending) return <Loading shape="list" />;
  if (talk.isError && talk.data === undefined) {
    const code = refusedAs(talk.error);
    if (code === "contest_running") return <Closed text="Discussion opens again when the contest ends." />;
    if (code === "off") return <Closed text="Discussion is not open on this site." />;
    if (code === "plus_required") return <Closed text="This lesson's discussion comes with Plus." />;
    return <Failed error={talk.error} onRetry={() => void talk.refetch()} retrying={talk.isFetching} headingLevel={3} />;
  }
  const pages = talk.data!.pages;
  const first = pages[0]!;
  const threads = pages.flatMap((p) => p.threads);
  const about: About = { kind, slug, site, learner, username: first.username, cannotPost: first.cannotPost, online, say: setSaid };
  return (
    <div className="lb-talk">
      <p className="ln-sr" role="status">
        {said}
      </p>
      {online ? null : <Offline />}
      {first.houseRules === "" ? null : (
        <details className="lb-rules">
          <summary>House rules</summary>
          <p>{first.houseRules}</p>
        </details>
      )}
      {first.cannotPost === null ? <Composer key={learner} about={about} parentId={null} label="Ask or share something" button="Post" /> : <CannotPostNote why={first.cannotPost} />}
      {linked === null ? null : <Linked id={linked} about={about} />}
      {threads.length === 0 ? (
        <Empty title="No questions yet" body={first.cannotPost === null ? "Ask the first one." : undefined} headingLevel={3} />
      ) : (
        <>
          <div className="lb-talk-bar">
            <h3 className="ln-faint">{first.total === 1 ? "1 thread" : first.total === 0 ? "Threads" : `${first.total} threads`}</h3>
            <Seg
              label="Sort threads"
              items={[
                { id: "new", label: "Newest" },
                { id: "liked", label: "Most liked" },
              ]}
              value={sort}
              onChange={setSort}
            />
          </div>
          {threads.some((t) => NUMBERED.test(t.author.name)) ? <p className="ln-faint">Names start again in each thread: Learner 1 is whoever started it.</p> : null}
          <ol className="lb-threads">
            {threads.map((t) => (
              <li key={t.id}>
                <ThreadView thread={t} about={about} />
              </li>
            ))}
          </ol>
          {talk.hasNextPage ? (
            <button type="button" className="ln-btn ln-btn-sm lb-more" disabled={talk.isFetchingNextPage || !online} onClick={() => void talk.fetchNextPage()}>
              {talk.isFetchingNextPage ? "Loading…" : "Show older threads"}
            </button>
          ) : null}
        </>
      )}
    </div>
  );
}

interface About {
  readonly kind: PostTarget;
  readonly slug: string;
  readonly site: string;
  /** Whose words are typed here; empty until this page has read it. */
  readonly learner: string;
  readonly username: string | null;
  readonly cannotPost: CannotPost | null;
  readonly online: boolean;
  /** Said to a screen reader. */
  readonly say: (text: string) => void;
}

function Closed({ text }: { readonly text: string }) {
  return (
    <div className="lb-closed">
      <Lock aria-hidden="true" />
      <p>{text}</p>
    </div>
  );
}

function CannotPostNote({ why: reason }: { readonly why: CannotPost }) {
  const { client } = useLearnData();
  const resend = useMutation({ mutationFn: () => client.resendVerification() });
  if (reason.why === "read_only") return <p className="ln-notice ln-notice-info">New posts are closed for now.</p>;
  if (reason.why === "muted") {
    return (
      <p className="ln-notice ln-notice-info">
        You cannot post until {longDay.format(new Date(reason.until))}: {reason.reason}
      </p>
    );
  }
  return (
    <p className="ln-notice ln-notice-info">
      <span className="ln-grow">{resend.isSuccess ? "Sent. Open the link in the mail, then reload this page." : "Confirm your email to post."}</span>
      {resend.isSuccess ? null : (
        <button type="button" className="ln-btn ln-btn-sm" disabled={resend.isPending} onClick={() => resend.mutate()}>
          Send the link again
        </button>
      )}
      {resend.isError ? <span role="alert">The link could not be sent. Try again in a while.</span> : null}
    </p>
  );
}

/** The thread an address names, open and in view. */
function Linked({ id, about }: { readonly id: string; readonly about: About }) {
  const found = useThread(id, true);
  useWhileReading(found.data !== undefined && (found.data.thread.mine || found.data.thread.replies.some((r) => r.mine)), () => found.refetch());
  const ready = found.isSuccess;
  useEffect(() => {
    if (!ready) return;
    const post = document.getElementById(`linked-${id}`);
    post?.scrollIntoView?.({ block: "center" });
    post?.focus({ preventScroll: true });
  }, [ready, id]);
  if (found.isError) return <p className="ln-notice ln-notice-info">The post this link names is not here any more.</p>;
  if (!found.isSuccess) return null;
  return (
    <section className="lb-linked" aria-label="The post you opened">
      <p className="ln-faint">The post you opened</p>
      <ThreadView thread={found.data.thread} about={about} whole anchor="linked" />
    </section>
  );
}

/** A thread with news is read once its last reply has been on the screen, all of them being on the page; the counts then follow. */
function useThreadSeen(thread: string, upTo: string, news: boolean): React.RefObject<HTMLLIElement | null> {
  const { client, site } = useLearnData();
  const queryClient = useQueryClient();
  const end = useRef<HTMLLIElement>(null);
  useEffect(() => {
    if (!news) return;
    const read = () =>
      void new SocialApi(client)
        .seen(thread, upTo)
        .then(() => Promise.all([queryClient.invalidateQueries({ queryKey: learnKey(site, "me") }), queryClient.invalidateQueries({ queryKey: learnKey(site, "space", "posts") })]))
        .catch(() => undefined);
    if (typeof IntersectionObserver === "undefined" || end.current === null) return read();
    const watch = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      watch.disconnect();
      read();
    });
    watch.observe(end.current);
    return () => watch.disconnect();
  }, [news, thread, upTo, client, site, queryClient]);
  return end;
}

function ThreadView({ thread, about, whole = false, anchor = "post" }: { readonly thread: Thread; readonly about: About; readonly whole?: boolean; readonly anchor?: string }) {
  const [open, setOpen] = useState(false);
  const [replying, setReplying] = useState(false);
  const all = useThread(thread.id, open);
  const replies = all.data?.thread.replies ?? thread.replies;
  const more = all.data === undefined ? thread.moreReplies : 0;
  const news = (all.data?.thread ?? thread).news === true;
  const end = useThreadSeen(thread.id, replies.at(-1)?.id ?? thread.id, news && more === 0);
  const button = useRef<HTMLButtonElement>(null);
  const reply = about.cannotPost === null && (thread.state === "up") ? () => setReplying(true) : null;
  const closeReply = () => {
    setReplying(false);
    button.current?.focus();
  };
  return (
    <article className="lb-thread" aria-label={threadLabel(thread)}>
      <PostView post={thread} about={about} onReply={reply} replyRef={button} anchor={anchor} />
      {replies.length + more === 0 && !replying ? null : (
        <div className="lb-replies">
          {news ? <p className="ln-new lb-new">New replies</p> : null}
          {replies.length === 0 ? null : (
            <ol>
              {replies.map((r, i) => (
                <li key={r.id} ref={i === replies.length - 1 ? end : undefined}>
                  <PostView post={r} about={about} onReply={reply} anchor={anchor} />
                </li>
              ))}
            </ol>
          )}
          {more > 0 && !whole ? (
            <button type="button" className="ln-btn ln-btn-ghost ln-btn-sm" disabled={all.isFetching} onClick={() => setOpen(true)}>
              {all.isFetching ? "Loading…" : more === 1 ? "Show 1 more reply" : `Show ${more} more replies`}
            </button>
          ) : null}
          {all.isError ? (
            <p className="ln-notice ln-notice-error" role="alert">
              <span className="ln-grow">The replies did not load.</span>
              <button type="button" className="ln-btn ln-btn-sm" onClick={() => void all.refetch()}>
                Try again
              </button>
            </p>
          ) : null}
          {replying ? (
            <Composer
              about={about}
              parentId={thread.id}
              label="Your reply"
              button="Reply"
              focus
              onDone={() => {
                setReplying(false);
                if (more > 0) setOpen(true);
              }}
              onCancel={closeReply}
            />
          ) : null}
        </div>
      )}
    </article>
  );
}

/** A private person's name in a thread, which is theirs in that thread alone. */
const NUMBERED = /^Learner (\d+)$/;
/** Told apart by its first words: the Learner 1 of one thread is not the next one's. */
const threadLabel = (t: Thread): string => {
  if (t.state === "deleted" || t.state === "gone") return "A thread whose first post is not here";
  const words = (t.body ?? "").replace(/[`*_#>[\]]/g, "").replace(/\s+/g, " ").trim();
  return `Thread by ${t.author.name}: ${words === "" ? "a solution" : words.length > 60 ? `${words.slice(0, 60).trimEnd()}…` : words}`;
};
const initials = (post: Post) => {
  const n = NUMBERED.exec(post.author.name)?.[1];
  return n === undefined ? [...post.author.name][0]!.toUpperCase() : `L${n}`;
};

function PostView({ post, about, onReply, replyRef, anchor }: { readonly post: Post; readonly about: About; readonly onReply: (() => void) | null; readonly replyRef?: React.Ref<HTMLButtonElement>; readonly anchor: string }) {
  const { client } = useLearnData();
  const patch = usePatchPost();
  const changed = useDiscussionChanged();
  const [editing, setEditing] = useState(false);
  const [asking, setAsking] = useState<"delete" | "report" | null>(null);
  const [shown, setShown] = useState(false);
  const likes = post.likes === 0 ? "Like" : post.likes === 1 ? "1 like" : `${post.likes} likes`;
  const like = useMutation({
    mutationFn: (on: boolean) => new SocialApi(client).like(post.id, on),
    onSuccess: (now) => patch(post.id, now),
  });
  const remove = useMutation({
    mutationFn: () => new SocialApi(client).remove(post.id),
    onSuccess: async () => {
      setAsking(null);
      about.say("Your post is deleted.");
      await changed();
    },
  });
  if (post.state === "deleted" || post.state === "gone") {
    return <p className="lb-gone ln-faint">{post.state === "deleted" ? "Deleted by its author" : "This post is not shown"}</p>;
  }
  const { site, kind, slug } = about;
  const address = `${window.location.origin}/practice/${site}/${kind === "problem" ? "problems" : "lessons"}/${slug}?${kind === "problem" ? "tab=discussion&" : ""}post=${post.id}`;
  const items: MenuItem[] = [
    ...(post.canEdit ? [{ label: "Edit", onSelect: () => setEditing(true) }] : []),
    { label: "Copy link", onSelect: () => void navigator.clipboard?.writeText(address).then(() => about.say("Link copied.")) },
    ...(post.mine || post.author.team ? [] : [{ label: "Report", onSelect: () => setAsking("report") }]),
    ...(post.mine ? [{ label: "Delete", danger: true, onSelect: () => setAsking("delete") }] : []),
  ];
  const name = post.author.name;
  return (
    <div className={post.author.team ? "lb-post lb-team" : "lb-post"} id={anchor === "post" ? elementOf(post.id) : `${anchor}-${post.id}`} tabIndex={-1}>
      <span className="ln-avatar lb-avatar" aria-hidden="true">
        {initials(post)}
      </span>
      <div className="lb-post-main">
        <p className="lb-by">
          <b data-content>{name}</b>
          {post.mine ? <span className="lb-tag">You</span> : null}
          {post.author.team ? <span className="lb-tag lb-tag-team">Team</span> : null}
          <time className="ln-faint ln-dated" dateTime={post.createdAt}>
            {when.format(new Date(post.createdAt))}
          </time>
          {post.editedAt === null ? null : <span className="ln-faint">edited</span>}
          {post.spoiler ? <span className="lb-tag lb-tag-spoiler">Solution</span> : null}
        </p>
        {post.state === "held" ? <p className="ln-notice ln-notice-info">Waiting for a moderator. Only you see this post.</p> : null}
        {post.state === "hidden" ? <p className="ln-notice ln-notice-info">Hidden{post.hiddenReason === null ? "" : `: ${post.hiddenReason}`}. Only you see this post.</p> : null}
        {editing ? (
          <Composer
            about={about}
            parentId={null}
            label="Change your post"
            button="Save"
            focus
            edit={post}
            onDone={() => setEditing(false)}
            onCancel={() => setEditing(false)}
          />
        ) : post.locked ? (
          <p className="lb-locked">
            <Lock aria-hidden="true" /> This post has a solution. Solve the problem, or try it three times, to read it.
          </p>
        ) : post.spoiler && !post.mine ? (
          <>
            <button type="button" className="ln-btn ln-btn-sm" aria-expanded={shown} onClick={() => setShown(!shown)}>
              {shown ? "Hide solution" : "Show solution"}
            </button>
            {shown ? <Body text={post.body!} /> : null}
          </>
        ) : (
          <Body text={post.body!} />
        )}
        {post.state !== "up" || editing ? null : (
          <div className="lb-acts">
            {post.mine ? (
              // A count, not a button: nobody likes their own post.
              post.likes === 0 ? null : (
                <span className="lb-act lb-likes" title="Others can like your post">
                  <Heart aria-hidden="true" /> {likes}
                </span>
              )
            ) : (
              <button
                type="button"
                className={post.liked ? "lb-act lb-liked" : "lb-act"}
                aria-pressed={post.liked}
                disabled={like.isPending || !about.online}
                onClick={() => like.mutate(!post.liked)}
              >
                <Heart aria-hidden="true" /> {likes}
              </button>
            )}
            {onReply === null ? null : (
              <button type="button" className="lb-act" ref={replyRef} disabled={!about.online} onClick={onReply}>
                <Reply aria-hidden="true" /> Reply{" "}<span className="ln-sr">to {name}</span>
              </button>
            )}
            <Menu label={`More for the post by ${name}`} items={items} className="lb-menu" />
          </div>
        )}
        {post.state === "up" || editing ? null : (
          <div className="lb-acts">
            <button type="button" className="lb-act" onClick={() => setAsking("delete")}>
              Delete
            </button>
          </div>
        )}
        {like.isError ? (
          <p className="ln-notice ln-notice-error" role="alert">
            {why(like.error)}
          </p>
        ) : null}
      </div>
      {asking === "delete" ? (
        <Dialog label="Delete your post" onClose={() => setAsking(null)} className="lb-dialog">
          <h2>Delete your post?</h2>
          <p>Its text is deleted and cannot come back. Replies under it stay.</p>
          {remove.isError ? (
            <p className="ln-notice ln-notice-error" role="alert">
              It could not be deleted. Try again.
            </p>
          ) : null}
          <div className="lb-row">
            <button type="button" className="ln-btn ln-btn-pri" disabled={remove.isPending} onClick={() => remove.mutate()}>
              {remove.isPending ? "Deleting…" : "Delete"}
            </button>
            <button type="button" className="ln-btn" onClick={() => setAsking(null)}>
              Keep it
            </button>
          </div>
        </Dialog>
      ) : null}
      {asking === "report" ? <Report post={post} say={about.say} onClose={() => setAsking(null)} /> : null}
    </div>
  );
}

/** A post's text: its author's words, so nothing in it draws as the site's own. */
const Body = ({ text }: { readonly text: string }) => (
  <div data-content>
    <Markdown source={text} userText copy={copy} className="lb-md" />
  </div>
);

function Report({ post, say, onClose }: { readonly post: Post; readonly say: (text: string) => void; readonly onClose: () => void }) {
  const { client } = useLearnData();
  const id = useId();
  const [reason, setReason] = useState<ReportReason | null>(null);
  const [note, setNote] = useState("");
  const changed = useDiscussionChanged();
  const send = useMutation({
    mutationFn: (r: ReportReason) => new SocialApi(client).report(post.id, r, note),
    onSuccess: () => say("Thanks. A moderator will look."),
  });
  const close = () => {
    onClose();
    // It may have been the report that takes it off the page.
    if (send.isSuccess) void changed();
  };
  return (
    <Dialog label="Report this post" onClose={close} className="lb-dialog">
      {send.isSuccess ? (
        <>
          <h2>Thanks. A moderator will look.</h2>
          <p>Nobody is told who reported a post.</p>
          <button type="button" className="ln-btn ln-btn-pri" onClick={close}>
            Done
          </button>
        </>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (reason !== null) send.mutate(reason);
          }}
        >
          <h2>Report this post</h2>
          <fieldset className="lb-reasons">
            <legend>What is wrong with it?</legend>
            {REASONS.map((r) => (
              <label key={r.id} className="lb-check">
                <input type="radio" name={`${id}-reason`} checked={reason === r.id} onChange={() => setReason(r.id)} /> {r.label}
              </label>
            ))}
          </fieldset>
          <label className="ln-field">
            Anything to add (optional)
            <textarea className="ln-input" rows={3} maxLength={300} value={note} onChange={(e) => setNote(e.target.value)} />
          </label>
          {send.isError ? (
            <p className="ln-notice ln-notice-error" role="alert">
              {why(send.error)}
            </p>
          ) : null}
          <div className="lb-row">
            <button type="submit" className="ln-btn ln-btn-pri" disabled={reason === null || send.isPending}>
              {send.isPending ? "Sending…" : "Report"}
            </button>
            <button type="button" className="ln-btn" onClick={close}>
              Cancel
            </button>
          </div>
        </form>
      )}
    </Dialog>
  );
}

/** What is typed for a page and not posted yet stays on this device, for its learner alone; signing out takes it away (ide-desk.ts). */
const draftKey = (about: About, parentId: string | null) => `${POST_DRAFT}.${about.site}.${about.learner}.${about.kind}.${about.slug}.${parentId ?? ""}`;
const readDraft = (key: string) => {
  try {
    return localStorage.getItem(key) ?? "";
  } catch {
    return "";
  }
};
const keepDraft = (key: string, text: string) => {
  try {
    if (text === "") localStorage.removeItem(key);
    else localStorage.setItem(key, text);
  } catch {
    // A private window: for this page only.
  }
};

function Composer({
  about,
  parentId,
  label,
  button,
  focus = false,
  edit,
  onDone,
  onCancel,
}: {
  readonly about: About;
  readonly parentId: string | null;
  readonly label: string;
  readonly button: string;
  readonly focus?: boolean;
  readonly edit?: Post;
  readonly onDone?: () => void;
  readonly onCancel?: () => void;
}) {
  const { client } = useLearnData();
  const changed = useDiscussionChanged();
  const id = useId();
  const key = draftKey(about, parentId);
  const [text, setText] = useState(() => (edit === undefined ? readDraft(key) : (edit.body ?? "")));
  // Ticked by itself for a post with a code block, until the author says otherwise.
  const [chosen, setChosen] = useState<boolean | null>(edit === undefined ? null : edit.spoiler);
  const [named, setNamed] = useState(false);
  const [preview, setPreview] = useState(false);
  // One press, one post: the same key until it is posted, so a second try after a lost answer finds the first.
  const press = useRef(newKey());
  // What went out under that key before an answer was lost: the site may have kept it, and not what is typed now.
  const sent = useRef<string | null>(null);
  const box = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    if (focus) box.current?.focus();
  }, [focus]);
  const spoiler = chosen ?? hasCode(text);
  const type = (next: string) => {
    setText(next);
    if (edit === undefined) keepDraft(key, next);
  };
  const send = useMutation({
    mutationFn: async () => {
      const api = new SocialApi(client);
      if (edit !== undefined) return api.edit(edit.id, { body: text, spoiler });
      const now = JSON.stringify([text, spoiler, named]);
      const changed = sent.current !== null && sent.current !== now;
      sent.current ??= now;
      const post = await api.post(about.kind, about.slug, { body: text, spoiler, parentId, clientKey: press.current, asProfile: named });
      const unname = !named && post.author.username !== null;
      return changed && (post.body !== text.trim() || post.spoiler !== spoiler || unname) ? api.edit(post.id, { body: text, spoiler, unname }) : post;
    },
    onSuccess: async (post) => {
      press.current = newKey();
      sent.current = null;
      type("");
      setChosen(null);
      setPreview(false);
      about.say(edit === undefined ? "Posted." : "Saved.");
      await changed();
      onDone?.();
      // Drawn by the read above: the new post, or the changed one.
      focusWhenDrawn(post.id);
    },
  });
  const empty = text.trim().length < 2;
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!empty && !send.isPending) send.mutate();
  };
  let who: ReactNode = null;
  if (edit === undefined) {
    who =
      about.username === null ? (
        <p className="ln-faint">You post as “Learner” and a number. Your name is not shown.</p>
      ) : (
        <label className="lb-check">
          <input type="checkbox" checked={named} onChange={(e) => setNamed(e.target.checked)} />
          <span>
            Post as <b data-content>{about.username}</b>, my public username
          </span>
        </label>
      );
  }
  return (
    <form className="lb-composer" onSubmit={submit}>
      <div className="lb-composer-top">
        <label htmlFor={`${id}-text`}>{label}</label>
        <Seg
          label="Write or preview"
          items={[
            { id: "write", label: "Write" },
            { id: "preview", label: "Preview", disabled: empty },
          ]}
          value={preview ? "preview" : "write"}
          onChange={(v) => setPreview(v === "preview")}
        />
      </div>
      {preview ? <Body text={text} /> : null}
      <textarea
        ref={box}
        id={`${id}-text`}
        className="ln-input"
        hidden={preview}
        rows={edit === undefined && parentId === null ? 3 : 4}
        maxLength={MAX}
        value={text}
        placeholder="Markdown works: `code`, lists, **bold**"
        aria-describedby={send.isError ? `${id}-error` : undefined}
        onChange={(e) => type(e.target.value)}
      />
      {text.length >= PREVIEW_AT ? (
        <p className="ln-faint">
          {text.length} of {MAX} characters
        </p>
      ) : null}
      <label className="lb-check">
        <input type="checkbox" checked={spoiler} onChange={(e) => setChosen(e.target.checked)} /> This gives away a solution
      </label>
      {who}
      {send.isError ? (
        <p className="ln-notice ln-notice-error" id={`${id}-error`} role="alert">
          {why(send.error)}
        </p>
      ) : null}
      <div className="lb-row">
        <button type="submit" className="ln-btn ln-btn-pri ln-btn-sm" disabled={empty || send.isPending || !about.online}>
          {send.isPending ? "Sending…" : send.isError ? "Try again" : button}
        </button>
        {onCancel === undefined ? null : (
          <button type="button" className="ln-btn ln-btn-sm" onClick={onCancel}>
            Cancel
          </button>
        )}
        {about.online ? null : <span className="ln-faint">You are offline</span>}
      </div>
    </form>
  );
}
