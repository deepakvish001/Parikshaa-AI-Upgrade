import { Fragment, useLayoutEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Dialog } from "@parikshaa/brand/ui";
import { CHAT_NOTICE_VERSION, FRIEND_LIMITS } from "@parikshaa/core/friends";
import type { FriendMessage, FriendReportReason, FriendTalk } from "@parikshaa/core/browser";
import { ApiError } from "../../api.ts";
import { useLearn } from "../context.tsx";
import { useLearnData, waitingForNetwork } from "../data.tsx";
import { Flag } from "../icons.tsx";
import { FriendsApi, refusedFriend, useFriendsChanged, useTalk } from "./api-friends.ts";
import { SendIcon } from "./battle-parts.tsx";

/**
 * What a friend and I write to each other (docs/learn/BATTLES.md, "Dost"): on the friends page, and beside the battle
 * against them. Plain text, never drawn: an address in it is not a link. Theirs may be reported.
 */
const time = new Intl.DateTimeFormat("en-IN", { hour: "numeric", minute: "2-digit" });
const day = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short" });
const dayOf = (at: string): string => (day.format(new Date(at)) === day.format(new Date()) ? "Today" : day.format(new Date(at)));

export function Talk({ person, name, compact = false }: { readonly person: string; readonly name: string; /** Beside a battle. */ readonly compact?: boolean }) {
  const { client } = useLearnData();
  const query = useTalk(person);
  const [older, setOlder] = useState<readonly FriendMessage[]>([]);
  const [more, setMore] = useState<boolean | null>(null);
  const [report, setReport] = useState<FriendMessage | null>(null);
  const list = useRef<HTMLDivElement>(null);
  const low = useRef(true);
  const data = query.data;
  const newest = data?.messages ?? [];
  const shown = [...older.filter((m) => !newest.some((n) => n.id === m.id)), ...newest];
  const last = shown.at(-1)?.id;
  // At the foot it stays at the foot; somebody who reads further up is left there.
  useLayoutEffect(() => {
    const el = list.current;
    if (el !== null && low.current) el.scrollTop = el.scrollHeight;
  }, [last]);
  const back = useMutation({
    mutationFn: () => new FriendsApi(client).talk(person, shown[0]!.id),
    onSuccess: (page) => {
      low.current = false;
      setOlder([...page.messages, ...shown.filter((m) => !newest.some((n) => n.id === m.id))]);
      setMore(page.more);
    },
  });
  if (data === undefined)
    return (
      <div className="lbt-talk">
        <p className="lbt-talk-none" role={query.isError ? "alert" : "status"}>
          {query.isError ? refusedFriend(query.error) : waitingForNetwork(query) ? "Waiting for the network…" : "Loading…"}
        </p>
      </div>
    );
  const closed = query.error instanceof ApiError && query.error.status < 500 && query.error.status !== 429;
  return (
    <div className={compact ? "lbt-talk lbt-talk-s" : "lbt-talk"}>
      <div
        ref={list}
        className="lbt-talk-l"
        role="log"
        aria-label={`Messages with ${name}`}
        tabIndex={0}
        onScroll={(event) => {
          const el = event.currentTarget;
          low.current = el.scrollHeight - el.scrollTop - el.clientHeight < 40;
        }}
      >
        {(more ?? data.more) ? (
          <button type="button" className="ln-btn ln-btn-sm" disabled={back.isPending} onClick={() => back.mutate()}>
            Older messages
          </button>
        ) : null}
        {shown.length === 0 ? <p className="lbt-talk-none">Nothing yet. Say hello.</p> : null}
        {shown.map((m, i) => (
          <Fragment key={m.id}>
            {i === 0 || dayOf(shown[i - 1]!.at) !== dayOf(m.at) ? <p className="lbt-talk-d">{dayOf(m.at)}</p> : null}
            <div className={m.mine ? "lbt-msg lbt-msg-me" : "lbt-msg"}>
              <p data-content>{m.text}</p>
              <span>
                <span className="ln-sr">{m.mine ? "You, " : `${name}, `}</span>
                {time.format(new Date(m.at))}
                {m.mine && m.read ? ", read" : ""}
                {m.mine ? null : (
                  <button type="button" className="lbt-msg-r" aria-label="Report this message" title="Report" onClick={() => setReport(m)}>
                    <Flag aria-hidden="true" />
                  </button>
                )}
              </span>
            </div>
          </Fragment>
        ))}
      </div>
      {closed ? (
        <p className="lbt-talk-shut" role="status">
          {refusedFriend(query.error)}
        </p>
      ) : data.with.chat ? (
        <Write person={person} name={name} />
      ) : (
        <p className="lbt-talk-shut" role="status">
          {name} has not opened messages yet. You can still challenge them.
        </p>
      )}
      {report === null ? null : <Report message={report} onClose={() => setReport(null)} />}
    </div>
  );
}

/** Kept while it is sent, and given back if it could not be: nothing typed is lost. */
function Write({ person, name }: { readonly person: string; readonly name: string }) {
  const { site } = useLearn();
  const { client } = useLearnData();
  const queryClient = useQueryClient();
  const [text, setText] = useState("");
  const key = useRef("");
  const send = useMutation({
    mutationFn: (typed: string) => new FriendsApi(client).write(person, typed, key.current),
    onSuccess: (message) => {
      key.current = "";
      setText("");
      queryClient.setQueriesData<FriendTalk>({ queryKey: ["practice", site, "battles", "talk", person] }, (was) => (was === undefined || was.messages.some((m) => m.id === message.id) ? was : { ...was, messages: [...was.messages, message] }));
    },
  });
  const letters = [...text.trim()].length;
  const go = (event?: FormEvent) => {
    event?.preventDefault();
    if (letters === 0 || letters > FRIEND_LIMITS.message || send.isPending) return;
    // One key for one message, however often it is tried.
    if (key.current === "") key.current = crypto.randomUUID();
    send.mutate(text);
  };
  const enter = (event: KeyboardEvent) => {
    if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;
    event.preventDefault();
    go();
  };
  return (
    <form className="lbt-write" onSubmit={go}>
      <textarea
        rows={1}
        value={text}
        aria-label={`Write to ${name}`}
        placeholder={`Write to ${name}`}
        onChange={(event) => {
          setText(event.target.value);
          key.current = "";
        }}
        onKeyDown={enter}
      />
      <button type="submit" className="ln-icon-btn" aria-label="Send" disabled={letters === 0 || letters > FRIEND_LIMITS.message || send.isPending}>
        <SendIcon aria-hidden="true" />
      </button>
      {letters > FRIEND_LIMITS.message - 60 ? (
        <p className={letters > FRIEND_LIMITS.message ? "lbt-write-n lbt-low" : "lbt-write-n"}>
          {letters} of {FRIEND_LIMITS.message}
        </p>
      ) : null}
      {send.isError ? (
        <p className="lbt-write-n lbt-low" role="alert">
          {refusedFriend(send.error)}
        </p>
      ) : null}
    </form>
  );
}

const REASONS: readonly (readonly [FriendReportReason, string])[] = [
  ["rude", "Rude or hurtful"],
  ["personal_details", "Asks for or shares personal details"],
  ["spam", "Spam or a trick"],
  ["other", "Something else"],
];

function Report({ message, onClose }: { readonly message: FriendMessage; readonly onClose: () => void }) {
  const { client } = useLearnData();
  const [reason, setReason] = useState<FriendReportReason | null>(null);
  const send = useMutation({ mutationFn: () => new FriendsApi(client).report(message.id, reason!) });
  return (
    <Dialog label="Report this message" className="lbt-dialog" onClose={onClose}>
      <h2 className="ln-h3">{send.isSuccess ? "Thank you" : "Report this message"}</h2>
      {send.isSuccess ? (
        <p>Our team reads this one message and decides. They are not told who reported it. You can also block them on the Friends page.</p>
      ) : (
        <>
          <blockquote className="lbt-quote" data-content>
            {message.text}
          </blockquote>
          <fieldset className="lbt-reasons">
            <legend>What is wrong with it?</legend>
            {REASONS.map(([id, words]) => (
              <label key={id}>
                <input type="radio" name="reason" checked={reason === id} onChange={() => setReason(id)} /> {words}
              </label>
            ))}
          </fieldset>
          <p className="ln-faint">Our team reads this message alone, not the rest of what you two wrote.</p>
          {send.isError ? (
            <p className="ln-notice ln-notice-error" role="alert">
              {refusedFriend(send.error)}
            </p>
          ) : null}
        </>
      )}
      <div className="lbt-dialog-a">
        <button type="button" className="ln-btn" onClick={onClose}>
          {send.isSuccess ? "Close" : "Cancel"}
        </button>
        {send.isSuccess ? null : (
          <button type="button" className="ln-btn ln-btn-pri" disabled={reason === null || send.isPending} onClick={() => send.mutate()}>
            Send the report
          </button>
        )}
      </div>
    </Dialog>
  );
}

/** Before the first message: 18 or older, and how it works. */
export function Agree({ onDone }: { readonly onDone?: () => void }) {
  const { client } = useLearnData();
  const changed = useFriendsChanged();
  const [adult, setAdult] = useState(false);
  const agree = useMutation({
    mutationFn: () => new FriendsApi(client).agree(CHAT_NOTICE_VERSION),
    onSuccess: () => {
      changed();
      onDone?.();
    },
  });
  return (
    <div className="lbt-agree">
      <h3>Before you write to friends</h3>
      <ul>
        <li>Only friends can write to you, and you can block anyone.</li>
        <li>Do not share your phone number, address or passwords.</li>
        <li>Messages are kept for {FRIEND_LIMITS.keepDays} days. If somebody reports one, our team reads that message.</li>
      </ul>
      <label>
        <input type="checkbox" checked={adult} onChange={(event) => setAdult(event.target.checked)} /> I am 18 or older
      </label>
      {agree.isError ? (
        <p className="ln-notice ln-notice-error" role="alert">
          {refusedFriend(agree.error)}
        </p>
      ) : null}
      <button type="button" className="ln-btn ln-btn-pri" disabled={!adult || agree.isPending} onClick={() => agree.mutate()}>
        Turn on messages
      </button>
      <p className="ln-faint">Under 18, you can still have friends and challenge them.</p>
    </div>
  );
}
