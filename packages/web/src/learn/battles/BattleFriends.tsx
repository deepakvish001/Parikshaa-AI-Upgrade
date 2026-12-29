import { useState, type ReactNode } from "react";
import { useMutation } from "@tanstack/react-query";
import { Dialog, Menu } from "@parikshaa/brand/ui";
import type { BattleBoardRow, Friend, FriendPerson, FriendsPage } from "@parikshaa/core/browser";
import { ApiError } from "../../api.ts";
import { ScreenLink, useLearn } from "../context.tsx";
import { SignedOut, useLearnData } from "../data.tsx";
import { MessagesSquare } from "../icons.tsx";
import { PageHead } from "../page-head.tsx";
import { challengePath, friendPath, FriendsApi, refusedFriend, useBoard, useFriends, useFriendsChanged, usePerson } from "./api-friends.ts";
import { Before, Befriend, Copy, initialsOf, Left, Swords, Tabs } from "./battle-parts.tsx";
import { Agree, Talk } from "./Talk.tsx";

/**
 * Battles' leaderboard (`battles/board`) and friends (`battles/friends`, one of them at `battles/friends/<code>`, which is
 * also the link a learner sends to be added): docs/learn/BATTLES.md, "Dost".
 */

/* ---------------- the leaderboard ---------------- */

export function Board() {
  const { signedIn } = useLearnData();
  const [of, setOf] = useState<"all" | "friends">("all");
  const [page, setPage] = useState(1);
  const query = useBoard(of, page);
  const board = query.data;
  const show = (next: "all" | "friends") => {
    setOf(next);
    setPage(1);
  };
  const mine = board?.me ?? null;
  return (
    <div className="lbt-page">
      <Tabs at="battles/board" />
      <PageHead title="Battle leaderboard" sub="Everyone who has finished a battle against another learner, by battle rating." tone="red">
        {signedIn ? (
          <div className="lbt-seg" role="group" aria-label="Who is on it">
            {([["all", "Everyone"], ["friends", "My friends"]] as const).map(([id, name]) => (
              <button key={id} type="button" aria-pressed={of === id} onClick={() => show(id)}>
                {name}
              </button>
            ))}
          </div>
        ) : null}
      </PageHead>
      {board === undefined ? (
        <Before query={query} />
      ) : board.total === 0 ? (
        <section className="lbt-box lbt-none">
          <h2>{of === "friends" ? "None of you is here yet" : "Nobody is here yet"}</h2>
          <p>{of === "friends" ? "Finish a battle, and add friends: you are ranked among yourselves here." : "The first battle between two learners puts both on it. Battles against the computer do not count."}</p>
          <ScreenLink to={of === "friends" ? "battles/friends" : "battles/new"} className="ln-btn ln-btn-pri">
            {of === "friends" ? "Find your friends" : "Start a battle"}
          </ScreenLink>
        </section>
      ) : (
        <>
          <section className="lbt-box" aria-label={of === "friends" ? "My friends and I" : "Everyone"}>
            <ol className="lbt-board">
              {board.rows.map((row) => (
                <Standing key={row.person} row={row} />
              ))}
              {mine === null || board.rows.some((r) => r.person === mine.person) ? null : <Standing row={mine} apart />}
            </ol>
          </section>
          {board.pages === 1 ? null : (
            <nav className="lbt-pages" aria-label="Pages of the leaderboard">
              <button type="button" className="ln-btn ln-btn-sm" disabled={page === 1} onClick={() => setPage(page - 1)}>
                Before
              </button>
              <span>
                {page} of {board.pages}
              </span>
              <button type="button" className="ln-btn ln-btn-sm" disabled={page === board.pages} onClick={() => setPage(page + 1)}>
                After
              </button>
            </nav>
          )}
          {signedIn && mine === null ? <p className="ln-faint">You are on it once you finish a battle against another learner.</p> : null}
        </>
      )}
    </div>
  );
}

function Standing({ row, apart = false }: { readonly row: BattleBoardRow; readonly apart?: boolean }) {
  const { signedIn } = useLearnData();
  const me = row.state === "me";
  return (
    <li className={`lbt-stand${me ? " lbt-stand-me" : ""}${apart ? " lbt-stand-apart" : ""}${row.rank <= 3 ? ` lbt-top-${row.rank}` : ""}`}>
      <b className="lbt-rank">{row.rank}</b>
      <Dot name={row.name} />
      <span className="lbt-row-w">
        <b>
          {row.name}
          {me ? " (you)" : ""}
        </b>
        <span>
          {row.won} won, {row.lost} lost{row.drawn === 0 ? "" : `, ${row.drawn} drawn`}
        </span>
      </span>
      <b className="lbt-stand-r">
        {row.rating} <span className="ln-sr">rating</span>
      </b>
      <span className="lbt-stand-a">
        {!signedIn || me ? null : row.state === "friends" ? (
          <ScreenLink to={friendPath(row.person)} className="ln-btn ln-btn-sm">
            Friend
          </ScreenLink>
        ) : (
          <Befriend person={row.person} name={row.name} state={row.state} small />
        )}
      </span>
    </li>
  );
}

const Dot = ({ name, online }: { readonly name: string; readonly online?: boolean }) => (
  <span className={online === true ? "lbt-dot-n lbt-on" : "lbt-dot-n"} aria-hidden="true">
    {initialsOf(name)}
  </span>
);

/* ---------------- friends ---------------- */

export function Friends({ person }: { readonly person: string | null }) {
  const { signedIn } = useLearnData();
  return (
    <div className="lbt-page">
      <Tabs at="battles/friends" />
      {signedIn ? <Mine person={person} /> : person === null ? <SignedOut title="Sign in to see your friends" /> : <Invited person={person} />}
    </div>
  );
}

function Mine({ person }: { readonly person: string | null }) {
  const query = useFriends();
  const page = query.data;
  if (page === undefined) return <Before query={query} />;
  const open = person === null ? null : (page.friends.find((f) => f.person === person) ?? null);
  if (person !== null && open === null) return <Invited person={person} />;
  return (
    <div className={`lbt-friends${open === null ? "" : " lbt-friends-open"}`}>
      <div className="lbt-friends-l">
        {page.friends.length + page.asks.length === 0 ? <AddFriend me={page.me} /> : null}
        {page.asks.length === 0 ? null : (
          <People title="They want to be friends">
            {page.asks.map((p) => (
              <Asker key={p.person} person={p} />
            ))}
          </People>
        )}
        <People title={page.friends.length === 0 ? "Your friends" : `Your friends (${page.friends.length})`}>
          {page.friends.length === 0 ? <li className="lbt-people-none">Nobody yet. Send your link to a friend, or add somebody you played from the leaderboard.</li> : page.friends.map((f) => <FriendRow key={f.person} friend={f} current={f.person === person} />)}
        </People>
        {page.friends.length + page.asks.length === 0 ? null : <AddFriend me={page.me} />}
        {page.asked.length === 0 ? null : (
          <People title="You asked">
            {page.asked.map((p) => (
              <Asked key={p.person} person={p} />
            ))}
          </People>
        )}
        {page.blocked.length === 0 ? null : (
          <People title="Blocked">
            {page.blocked.map((p) => (
              <Blocked key={p.person} person={p} />
            ))}
          </People>
        )}
      </div>
      <OpenFriend key={open?.person} friend={open} chat={page.chat} />
    </div>
  );
}

const People = ({ title, children }: { readonly title: string; readonly children: ReactNode }) => (
  <section className="lbt-box" aria-label={title}>
    <h2>{title}</h2>
    <ul>{children}</ul>
  </section>
);

function FriendRow({ friend, current }: { readonly friend: Friend; readonly current: boolean }) {
  const { last } = friend;
  return (
    <li>
      <ScreenLink to={friendPath(friend.person)} className="lbt-wait lbt-friend" current={current}>
        <Dot name={friend.name} online={friend.online} />
        <span className="lbt-row-w">
          <b>{friend.name}</b>
          <span data-content>{last === null ? `${friend.online ? "Online" : "Away"}, rated ${friend.rating}` : `${last.mine ? "You: " : ""}${last.text}`}</span>
        </span>
        <span className="ln-sr">{friend.online ? "online" : "away"}</span>
        {friend.unread === 0 ? null : (
          <span className="ln-new">
            {friend.unread}
            <span className="ln-sr"> unread</span>
          </span>
        )}
      </ScreenLink>
    </li>
  );
}

/** One thing done about somebody, and the page read again. */
function useAct(what: (api: FriendsApi) => Promise<unknown>, done?: () => void) {
  const { client } = useLearnData();
  const { notify } = useLearn();
  const changed = useFriendsChanged();
  return useMutation({
    mutationFn: () => what(new FriendsApi(client)),
    onSuccess: () => done?.(),
    onError: (error) => notify({ tone: "error", text: refusedFriend(error) }),
    onSettled: changed,
  });
}

function Asker({ person }: { readonly person: FriendPerson }) {
  const yes = useAct((api) => api.ask(person.person));
  const no = useAct((api) => api.remove(person.person));
  return (
    <li className="lbt-wait">
      <Dot name={person.name} />
      <span className="lbt-row-w">
        <b>{person.name}</b>
        <span>Rated {person.rating}</span>
      </span>
      <button type="button" className="ln-btn ln-btn-sm" disabled={no.isPending} onClick={() => no.mutate()} aria-label={`No to ${person.name}`}>
        No
      </button>
      <button type="button" className="ln-btn ln-btn-sm ln-btn-pri" disabled={yes.isPending} onClick={() => yes.mutate()} aria-label={`Accept ${person.name}`}>
        Accept
      </button>
    </li>
  );
}

function Asked({ person }: { readonly person: FriendPerson }) {
  const back = useAct((api) => api.remove(person.person));
  return (
    <li className="lbt-wait">
      <Dot name={person.name} />
      <span className="lbt-row-w">
        <b>{person.name}</b>
        <span>Waiting for their answer</span>
      </span>
      <button type="button" className="ln-btn ln-btn-sm" disabled={back.isPending} onClick={() => back.mutate()} aria-label={`Take back the request to ${person.name}`}>
        Take back
      </button>
    </li>
  );
}

function Blocked({ person }: { readonly person: FriendPerson }) {
  const free = useAct((api) => api.block(person.person, false));
  return (
    <li className="lbt-wait">
      <Dot name={person.name} />
      <span className="lbt-row-w">
        <b>{person.name}</b>
        <span>Cannot write to or challenge you</span>
      </span>
      <button type="button" className="ln-btn ln-btn-sm" disabled={free.isPending} onClick={() => free.mutate()} aria-label={`Unblock ${person.name}`}>
        Unblock
      </button>
    </li>
  );
}

/** My link, for a friend anywhere. */
function AddFriend({ me }: { readonly me: FriendPerson }) {
  const { href } = useLearn();
  const [copied, setCopied] = useState(false);
  const link = `${window.location.origin}${href(friendPath(me.person))}`;
  const share = typeof navigator.share === "function";
  return (
    <section className="lbt-box lbt-add" aria-labelledby="lbt-add">
      <h2 id="lbt-add">Add a friend</h2>
      <p>Send them your link. They can be anywhere. Others see you as <b>{me.name}</b>.</p>
      <div className="lbt-link">
        <input type="text" readOnly value={link} aria-label="Your friend link" onFocus={(event) => event.target.select()} />
        <button type="button" className="ln-btn ln-btn-pri" onClick={() => void navigator.clipboard.writeText(link).then(() => setCopied(true), () => setCopied(false))}>
          <Copy aria-hidden="true" />
          {copied ? "Copied" : "Copy the link"}
        </button>
        {share ? (
          <button type="button" className="ln-btn" onClick={() => void navigator.share({ text: "Be my friend in Battles on Parikshaa", url: link }).catch(() => undefined)}>
            Share
          </button>
        ) : null}
      </div>
    </section>
  );
}

/** Beside the list: the friend who is open, what we write, and a battle with them. */
function OpenFriend({ friend, chat }: { readonly friend: Friend | null; readonly chat: FriendsPage["chat"] }) {
  const { go } = useLearn();
  const [asking, setAsking] = useState<"remove" | "block" | null>(null);
  if (friend === null)
    return (
      <section className="lbt-box lbt-none lbt-friends-r">
        <h2>Pick a friend</h2>
        <p>{chat === "off" ? "See who is online, and challenge them." : "Write to them, or challenge them to a battle."}</p>
      </section>
    );
  return (
    <section className="lbt-box lbt-friends-r" aria-label={friend.name}>
      <header className="lbt-open">
        <ScreenLink to="battles/friends" className="ln-icon-btn lbt-open-b" label="Back to your friends">
          <Left aria-hidden="true" />
        </ScreenLink>
        <Dot name={friend.name} online={friend.online} />
        <span className="lbt-row-w">
          <b>{friend.name}</b>
          <span>
            {friend.online ? "Online" : "Away"}, rated {friend.rating}
          </span>
        </span>
        <ScreenLink to={challengePath(friend.person)} className="ln-btn ln-btn-pri ln-btn-sm lbt-open-c">
          <Swords aria-hidden="true" />
          <span>Challenge</span>
        </ScreenLink>
        <Menu
          label={`More about ${friend.name}`}
          items={[
            { label: "Remove friend", onSelect: () => setAsking("remove") },
            { label: "Block", onSelect: () => setAsking("block") },
          ]}
        />
      </header>
      {chat === "off" ? (
        <div className="lbt-none">
          <MessagesSquare aria-hidden="true" />
          <p>Messages are not open on this site. You can challenge {friend.name} any time.</p>
        </div>
      ) : chat === "stopped" ? (
        <p className="lbt-talk-shut" role="status">
          Our team has stopped your messages after a report. You can still challenge your friends.
        </p>
      ) : chat === "agree" ? (
        <Agree />
      ) : (
        <Talk person={friend.person} name={friend.name} />
      )}
      {asking === null ? null : <Sure friend={friend} what={asking} onClose={() => setAsking(null)} onDone={() => go("battles/friends")} />}
    </section>
  );
}

function Sure({ friend, what, onClose, onDone }: { readonly friend: Friend; readonly what: "remove" | "block"; readonly onClose: () => void; readonly onDone: () => void }) {
  const act = useAct((api) => (what === "block" ? api.block(friend.person, true) : api.remove(friend.person)), onDone);
  const title = what === "block" ? `Block ${friend.name}?` : `Remove ${friend.name}?`;
  return (
    <Dialog label={title} className="lbt-dialog" onClose={onClose} dismissable={!act.isPending}>
      <h2 className="ln-h3">{title}</h2>
      <p>{what === "block" ? "You will not be friends any more, and they cannot ask, write to or challenge you. They are not told." : "You will not be friends any more. They are not told, and either of you can ask again."}</p>
      <div className="lbt-dialog-a">
        <button type="button" className="ln-btn" disabled={act.isPending} onClick={onClose}>
          Cancel
        </button>
        <button type="button" className="ln-btn ln-btn-pri" disabled={act.isPending} onClick={() => act.mutate()}>
          {what === "block" ? "Block" : "Remove"}
        </button>
      </div>
    </Dialog>
  );
}

/** What a friend's link opens on, for somebody who is not a friend yet; signed out too. */
function Invited({ person }: { readonly person: string }) {
  const { signedIn } = useLearnData();
  const query = usePerson(person);
  const who = query.data;
  if (who === undefined) {
    if (query.error instanceof ApiError && query.error.status === 404)
      return (
        <section className="lbt-box lbt-none">
          <h1 className="ln-page-h1">Nobody at this link</h1>
          <p>It may have a typo. Ask your friend to send it again.</p>
          <ScreenLink to="battles/friends" className="ln-btn ln-btn-pri">
            Your friends
          </ScreenLink>
        </section>
      );
    return <Before query={query} />;
  }
  const next = encodeURIComponent(friendPath(person));
  return (
    <section className="lbt-box lbt-none">
      <Dot name={who.name} />
      <h1 className="ln-page-h1">{who.state === "me" ? "This is your own link" : who.state === "friends" ? `You and ${who.name} are friends` : `Be friends with ${who.name}?`}</h1>
      <p>{who.state === "me" ? "Send it to a friend: they can add you with it." : who.state === "blocked" ? "You blocked them. Unblock them on your friends page first." : `Rated ${who.rating}. Friends see each other online and can challenge each other.`}</p>
      {signedIn ? (
        <div className="lbt-ctas">
          <Befriend person={person} name={who.name} state={who.state} />
          <ScreenLink to="battles/friends" className="ln-btn">
            Your friends
          </ScreenLink>
        </div>
      ) : (
        <div className="lbt-ctas">
          <ScreenLink to={`signin?next=${next}`} className="ln-btn">
            I have an account
          </ScreenLink>
          <ScreenLink to={`signup?next=${next}`} className="ln-btn ln-btn-pri">
            Make a free account
          </ScreenLink>
        </div>
      )}
    </section>
  );
}
