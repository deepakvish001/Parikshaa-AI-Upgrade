import { Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Dialog } from "@parikshaa/brand/ui";
import { BATTLE_MINUTES, BATTLE_WORDS, LEVEL_MINUTES } from "@parikshaa/core/battles";
import type { BattleLevel, BattleLobby, BattlePace, FriendPerson } from "@parikshaa/core/browser";
import { ApiError } from "../../api.ts";
import { ScreenLink, useLearn } from "../context.tsx";
import { Loading, SignedOut, useLearnConfig, useLearnData, useLearnQuery, useOnline } from "../data.tsx";
import { Flag, MessagesSquare } from "../icons.tsx";
import { clockOf, useLeft, useSaid } from "../run-clock.tsx";
import { CHUNKS, fromChunk } from "../screen-chunks.tsx";
import { NewCount, useBell } from "../news.tsx";
import { TestWorkScope, type TestWork } from "../test-work.ts";
import { FriendsApi, useFriends, useOpponent, usePerson } from "./api-friends.ts";
import { BattlesApi, battleKey, codePath, joinPath, playPath, resultPath, useBattle, useLobby, useTick, type Battle, type BattleAsk } from "./api-battles.ts";
import { askWords, Before, Befriend, Bot, Copy, Half, headline, initialsOf, Lane, LEVELS, LinkIcon, reasonOf, Refused, Rematch, saidOf, Scene, signed, StageHead, Swords, until } from "./battle-parts.tsx";
import { Talk } from "./Talk.tsx";

/**
 * A battle's stage, over the whole window (docs/learn/BATTLES.md; the mock's scenes in docs/learn/mock-v7/battles.js):
 * the four questions a new one starts with, a friend's link, looking for an opponent, the countdown, the problem in the
 * usual workspace under both rows of tests, and the end. What it shows follows the server's word on the battle alone, so
 * a reload, or the same battle on another device, is where it was.
 */
const Workspace = fromChunk(CHUNKS.workspace, (m) => m.Workspace);
const NOTHING = () => undefined;

export function BattleStage({ at, more }: { readonly at: string; readonly more: ReactNode }) {
  const { signedIn } = useLearnData();
  const [what, rest] = at.split("/") as [string, string | undefined];
  if (what === "join") return <Join code={rest!} />;
  if (!signedIn)
    return (
      <Plain title="Battles">
        <SignedOut title="Sign in to battle" />
      </Plain>
    );
  return what === "play" || what === "code" ? <Play id={rest!} code={what === "code"} more={more} /> : <New computer={rest === "computer"} person={/^with\/([a-z0-9]{10})$/.exec(at)?.[1] ?? null} />;
}

const Plain = ({ title, children }: { readonly title: string; readonly children: ReactNode }) => (
  <div className="lbt-stage lbt-plain">
    <StageHead title={title} />
    <div className="lbt-plain-b">{children}</div>
  </div>
);

/** Starts a battle, or says why not. */
function useStart() {
  const { site, go } = useLearn();
  const { client, token } = useLearnData();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (ask: BattleAsk) => new BattlesApi(client).start(ask),
    onSuccess: (battle) => {
      queryClient.setQueryData(battleKey(site, battle.id, token), battle);
      go(playPath(battle.id));
    },
  });
}

/* ---------------- a new battle: topic, level, time, opponent ---------------- */

const STEPS = ["Topic", "Level", "Time", "Opponent"] as const;
const LEVEL_WORDS: Readonly<Record<BattleLevel, string>> = { easy: "One idea, a short program", medium: "Two ideas to put together", hard: "For when medium feels slow" };
const PACES: readonly (readonly [BattlePace, string, string])[] = [
  ["relaxed", "Relaxed", "Uses most of the clock, and does not always finish"],
  ["steady", "Steady", "Done with a quarter of the clock left"],
  ["fast", "Fast", "Done in under half the clock"],
];

/** `person`: a friend it is offered to, so nobody is asked who. */
function New({ computer, person }: { readonly computer: boolean; readonly person: string | null }) {
  const lobby = useLobby();
  if (lobby.data === undefined)
    return (
      <Plain title="New battle">
        <Before query={lobby} />
      </Plain>
    );
  return person === null ? <Choose lobby={lobby.data} computer={computer} friend={null} /> : <With lobby={lobby.data} person={person} />;
}

function With({ lobby, person }: { readonly lobby: BattleLobby; readonly person: string }) {
  const query = usePerson(person);
  if (query.data === undefined)
    return (
      <Plain title="New battle">
        <Before query={query} />
      </Plain>
    );
  return <Choose lobby={lobby} computer={false} friend={query.data.state === "friends" ? query.data : null} />;
}

function Choose({ lobby, computer, friend }: { readonly lobby: BattleLobby; readonly computer: boolean; readonly friend: FriendPerson | null }) {
  const { config } = useLearnConfig();
  const [step, setStep] = useState(0);
  const [topic, setTopic] = useState<string | null>(null);
  const [level, setLevel] = useState<BattleLevel>("easy");
  const [minutes, setMinutes] = useState(LEVEL_MINUTES.easy);
  const start = useStart();
  const title = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);
  // Each step says what it asks: the reader and the keyboard go to it.
  useEffect(() => {
    if (first.current) first.current = false;
    else title.current?.focus();
  }, [step]);
  const row = lobby.topics.find((t) => t.name === topic) ?? lobby.topics[0];
  const next = (more: () => void) => {
    more();
    start.reset();
    setStep((s) => s + 1);
  };
  const answers = [topic ?? "Any topic", config.levelNames[level], `${minutes} min`];
  const begin = (kind: BattleAsk["kind"], pace?: BattlePace, to?: string) => start.mutate({ kind, topic, level, minutes, ...(pace === undefined ? {} : { pace }), ...(to === undefined ? {} : { to }) });
  const waiting = lobby.waiting.filter((w) => w.level === level && w.minutes === minutes && (w.topic === null || topic === null || w.topic === topic)).length;
  const asks = ["What do you want to battle on?", "How hard?", "How long?", friend !== null ? `Challenge ${friend.name}?` : computer ? "How fast should the computer be?" : "Against whom?"];
  return (
    <div className="lbt-stage lbt-new">
      <StageHead title="New battle" />
      <div className="lbt-new-b">
        <ol className="lbt-steps" aria-label="What the battle is on">
          {STEPS.map((name, i) => (
            <li key={name} aria-current={i === step ? "step" : undefined}>
              {i < step ? (
                <button type="button" onClick={() => setStep(i)}>
                  <span>{name}</span> <b>{answers[i]}</b> <span className="ln-sr">Change it</span>
                </button>
              ) : (
                <span>
                  <span>{name}</span>
                </span>
              )}
            </li>
          ))}
        </ol>
        <h2 ref={title} tabIndex={-1} className="lbt-ask">
          {asks[step]}
        </h2>
        {lobby.closed ? (
          <p className="ln-notice ln-notice-info" role="status">
            Battles are closed while a contest runs: the judge is kept for it. They open again when it is over.
          </p>
        ) : null}
        {step === 0 ? (
          <div className="lbt-topics">
            {lobby.topics.map((t) => (
              <button
                key={t.name ?? ""}
                type="button"
                onClick={() =>
                  next(() => {
                    setTopic(t.name);
                    if (t[level] === 0) setLevel(LEVELS.find((l) => t[l] > 0) ?? "easy");
                  })
                }
              >
                <b>{t.name ?? "Any topic"}</b>
                <span>{t.easy + t.medium + t.hard} problems</span>
              </button>
            ))}
          </div>
        ) : step === 1 ? (
          <div className="lbt-cards">
            {LEVELS.map((l) => (
              <button
                key={l}
                type="button"
                className={`lbt-l-${l}`}
                disabled={(row?.[l] ?? 0) === 0}
                onClick={() =>
                  next(() => {
                    setLevel(l);
                    setMinutes(LEVEL_MINUTES[l]);
                  })
                }
              >
                <b>{config.levelNames[l]}</b>
                <span>{(row?.[l] ?? 0) === 0 ? "No problem on this topic yet" : LEVEL_WORDS[l]}</span>
              </button>
            ))}
          </div>
        ) : step === 2 ? (
          <div className="lbt-cards lbt-times">
            {BATTLE_MINUTES.map((m) => (
              <button key={m} type="button" onClick={() => next(() => setMinutes(m))}>
                <b>
                  {m} <small>min</small>
                </b>
                <span>{m === LEVEL_MINUTES[level] ? `Usual for ${config.levelNames[level]}` : m < LEVEL_MINUTES[level] ? "Shorter than usual" : "More time to think"}</span>
              </button>
            ))}
          </div>
        ) : friend !== null ? (
          <>
            <p className="lbt-lede">
              {answers.join(", ")}. {friend.name} is told at once, on their page and on their phone if they allowed it. Your rating does not change.
            </p>
            <div className="lbt-ctas">
              <button type="button" className="ln-btn ln-btn-pri lbt-big" disabled={lobby.closed || start.isPending} onClick={() => begin("friend", undefined, friend.person)}>
                <Swords aria-hidden="true" />
                Send the challenge
              </button>
            </div>
          </>
        ) : (
          <>
            {computer ? null : <Around onPick={(person) => begin("friend", undefined, person)} disabled={lobby.closed || start.isPending} />}
            {computer ? null : (
              <div className="lbt-cards lbt-who">
                <button type="button" disabled={lobby.closed || start.isPending} onClick={() => begin("quick")}>
                  <Swords aria-hidden="true" />
                  <b>Find a player</b>
                  <span>{waiting === 0 ? "Someone near your rating. It counts for your rating." : `${waiting} waiting for this now. It counts for your rating.`}</span>
                </button>
                <button type="button" disabled={lobby.closed || start.isPending} onClick={() => begin("friend")}>
                  <LinkIcon aria-hidden="true" />
                  <b>Challenge a friend</b>
                  <span>You get a link to send. It starts when they open it.</span>
                </button>
              </div>
            )}
            {computer ? null : <h3 className="lbt-or">Nobody around? Play the computer</h3>}
            <div className="lbt-cards lbt-pace">
              {PACES.map(([pace, name, what]) => (
                <button key={pace} type="button" disabled={lobby.closed || start.isPending} onClick={() => begin("computer", pace)}>
                  <Bot aria-hidden="true" />
                  <b>{name}</b>
                  <span>{what}</span>
                </button>
              ))}
            </div>
            <p className="ln-faint">The computer writes no code: it passes tests at a set pace, for you to race. It does not change your rating.</p>
          </>
        )}
        {start.isPending ? (
          <p className="ln-faint" role="status">
            Starting…
          </p>
        ) : null}
        <Refused error={start.error} />
      </div>
    </div>
  );
}

/** My friends who are online, to challenge with one press. Nothing while none is. */
function Around({ onPick, disabled }: { readonly onPick: (person: string) => void; readonly disabled: boolean }) {
  const online = useFriends().data?.friends.filter((f) => f.online) ?? [];
  if (online.length === 0) return null;
  return (
    <div className="lbt-around" role="group" aria-label="Friends online">
      {online.slice(0, 6).map((f) => (
        <button key={f.person} type="button" disabled={disabled} onClick={() => onPick(f.person)}>
          <span className="lbt-dot-n lbt-on" aria-hidden="true">
            {initialsOf(f.name)}
          </span>
          <span>
            <b>
              <span className="ln-sr">Challenge </span>
              {f.name}
            </b>
            <span>Online, rated {f.rating}</span>
          </span>
        </button>
      ))}
    </div>
  );
}

/* ---------------- a friend's link ---------------- */

const JOIN_MS = 3_000;

function Join({ code }: { readonly code: string }) {
  const { site, go } = useLearn();
  const { config } = useLearnConfig();
  const { client, token, signedIn } = useLearnData();
  const queryClient = useQueryClient();
  const query = useLearnQuery(["battles", "invite", code], (c) => new BattlesApi(c).invite(code), { session: false });
  const { refetch } = query;
  const invite = query.data;
  // I said yes while they were away: it starts by itself when they are back.
  const [ready, setReady] = useState(false);
  const accept = useMutation({
    mutationFn: () => new BattlesApi(client).accept(code),
    onSuccess: (battle) => {
      queryClient.setQueryData(battleKey(site, battle.id, token), battle);
      go(playPath(battle.id), true);
    },
    onError: (error) => {
      if (error instanceof ApiError && error.code === "friend_away") setReady(true);
      else setReady(false);
      void refetch();
    },
  });
  const open = invite?.state === "open";
  useEffect(() => {
    if (!open) return;
    const timer = window.setInterval(() => void refetch(), JOIN_MS);
    return () => window.clearInterval(timer);
  }, [open, refetch]);
  const { mutate, isPending } = accept;
  const here = invite?.here === true;
  useEffect(() => {
    if (ready && here && !isPending) mutate();
  }, [ready, here, isPending, mutate]);
  const mine = invite?.id ?? null;
  useEffect(() => {
    if (mine !== null) go(playPath(mine), true);
  }, [mine, go]);
  if (invite === undefined) {
    const none = query.error instanceof ApiError && query.error.status === 404;
    return (
      <Plain title="A challenge">
        {none ? (
          <div className="lbt-none">
            <h2>No challenge at this link</h2>
            <p>It may have a typo. Ask your friend to send it again.</p>
            <ScreenLink to="battles" className="ln-btn ln-btn-pri">
              See Battles
            </ScreenLink>
          </div>
        ) : (
          <Before query={query} />
        )}
      </Plain>
    );
  }
  const next = encodeURIComponent(joinPath(code));
  const away = accept.error instanceof ApiError && accept.error.code === "friend_away";
  return (
    <Scene
      title={open ? `${invite.from} wants a battle` : "This challenge is over"}
      me={<Half who="me" name="You" mark="You" sub={signedIn ? (ready ? "Ready" : "Ready when you are") : "Not signed in"} />}
      core={<b>vs</b>}
      them={<Half who="them" name={invite.from} mark={initialsOf(invite.from)} sub={open ? (here ? "Waiting for you" : "Not on the page just now") : "Their link has been used, called off, or is a day old"} />}
      foot={
        <>
          <p role="status">
            {open
              ? ready
                ? `${invite.from} is away for a moment. The battle starts by itself when they are back.`
                : `${askWords(invite, config.levelNames[invite.level])}. The first to pass every test wins. Your rating does not change.`
              : `Ask ${invite.from} for a new link, or send one of your own.`}
          </p>
          {away || accept.error === null ? null : <Refused error={accept.error} />}
          {!open ? (
            <ScreenLink to="battles/new" className="ln-btn ln-btn-pri">
              New battle
            </ScreenLink>
          ) : signedIn ? (
            ready ? null : (
              <button type="button" className="ln-btn ln-btn-pri" disabled={accept.isPending} onClick={() => mutate()}>
                <Swords aria-hidden="true" />
                Accept and start
              </button>
            )
          ) : (
            <>
              <ScreenLink to={`signin?next=${next}`} className="ln-btn">
                I have an account
              </ScreenLink>
              <ScreenLink to={`signup?next=${next}`} className="ln-btn ln-btn-pri">
                Make a free account and play
              </ScreenLink>
            </>
          )}
        </>
      }
    />
  );
}

/* ---------------- a battle ---------------- */

function Play({ id, code, more }: { readonly id: string; /** After the end: my code and the editorial. */ readonly code: boolean; readonly more: ReactNode }) {
  const { go } = useLearn();
  const query = useBattle(id);
  const battle = query.data;
  // The end is told on the stage as it comes; a battle that was over already opens on its result.
  const [saw, setSaw] = useState(false);
  const state = battle?.state;
  if (!saw && (state === "waiting" || state === "ready" || state === "running")) setSaw(true);
  const elsewhere = battle === undefined ? null : battle.movedTo !== null ? playPath(battle.movedTo) : state === "cancelled" ? "battles" : code ? (state === "over" ? null : playPath(id)) : state === "over" && !saw ? resultPath(id) : null;
  useEffect(() => {
    if (elsewhere !== null) go(elsewhere, true);
  }, [elsewhere, go]);
  if (battle === undefined || elsewhere !== null) {
    const none = query.error instanceof ApiError && query.error.status === 404;
    return (
      <Plain title="Battle">
        {none ? (
          <div className="lbt-none">
            <h2>No battle at this address</h2>
            <p>A battle opens only for its two sides.</p>
            <ScreenLink to="battles" className="ln-btn ln-btn-pri">
              See Battles
            </ScreenLink>
          </div>
        ) : (
          <Before query={query} />
        )}
      </Plain>
    );
  }
  if (state === "waiting") return battle.kind === "friend" ? <SendLink battle={battle} /> : <Finding battle={battle} />;
  if (state === "ready") return <Countdown battle={battle} />;
  if (state === "over" && !code) return <Over battle={battle} />;
  return <Arena battle={battle} more={more} />;
}

function useCancel(battle: Battle) {
  const { go } = useLearn();
  const { client } = useLearnData();
  return useMutation({ mutationFn: () => new BattlesApi(client).cancel(battle.id), onSettled: () => go("battles") });
}

/** After this many seconds without anyone, what else there is comes forward. */
const LATE_S = 15;

function Finding({ battle }: { readonly battle: Battle }) {
  const { config } = useLearnConfig();
  const start = useStart();
  const cancel = useCancel(battle);
  useTick(true);
  const waited = Math.max(0, -until(battle, battle.createdAt));
  const late = waited >= LATE_S;
  const ask = { topic: battle.topic, level: battle.level, minutes: battle.minutes };
  return (
    <Scene
      title={late ? "Nobody yet" : "Finding a player"}
      me={<Half who="me" name={battle.me.name} mark={initialsOf(battle.me.name)} sub={`Battle rating ${battle.me.rating}`} />}
      core={
        <b role="timer" aria-label="Time spent looking">
          {clockOf(Math.floor(waited))}
        </b>
      }
      them={
        <Half who="them" name={late ? "Still looking" : "Looking"} mark="?" seeking sub={waited < 30 ? "Someone near your rating" : "Anyone who is around"}>
          {late ? (
            <div className="lbt-else">
              <button type="button" disabled={start.isPending} onClick={() => start.mutate({ ...ask, kind: "computer", pace: "steady" })}>
                <Bot aria-hidden="true" />
                <span>
                  <b>Play the computer now</b>
                  <span>Same topic, level and time. It does not change your rating.</span>
                </span>
              </button>
              <button type="button" disabled={start.isPending} onClick={() => start.mutate({ ...ask, kind: "friend" })}>
                <LinkIcon aria-hidden="true" />
                <span>
                  <b>Challenge a friend</b>
                  <span>Send a link. It starts when they open it.</span>
                </span>
              </button>
            </div>
          ) : null}
        </Half>
      }
      foot={
        <>
          <p role="status">{askWords(battle, config.levelNames[battle.level])}. Stay on this page: the battle opens by itself when someone is found.</p>
          <Refused error={start.error} />
          <button type="button" className="ln-btn" disabled={cancel.isPending} onClick={() => cancel.mutate()}>
            Stop looking
          </button>
        </>
      }
    />
  );
}

function SendLink({ battle }: { readonly battle: Battle }) {
  const { href } = useLearn();
  const { config } = useLearnConfig();
  const cancel = useCancel(battle);
  const [copied, setCopied] = useState(false);
  const link = `${window.location.origin}${href(joinPath(battle.code ?? ""))}`;
  const words = `Battle me on Parikshaa: ${askWords(battle, config.levelNames[battle.level])}.`;
  // Offered to one friend by name: how it stands with them.
  const offered = useLearnQuery(["battles", "offered", battle.id], (c) => new FriendsApi(c).offered(battle.id), {});
  const { refetch } = offered;
  useEffect(() => {
    const timer = window.setInterval(() => void refetch(), JOIN_MS);
    return () => window.clearInterval(timer);
  }, [refetch]);
  const to = offered.data?.to ?? null;
  const share = typeof navigator.share === "function";
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };
  return (
    <Scene
      title="Challenge a friend"
      me={<Half who="me" name={battle.me.name} mark={initialsOf(battle.me.name)} sub="Ready" />}
      core={<b>vs</b>}
      them={
        <Half
          who="them"
          name={to?.name ?? "Your friend"}
          mark={to === null ? "?" : initialsOf(to.name)}
          seeking={to?.declined !== true}
          sub={to === null ? "Send them this link" : to.declined ? "Not now, they said" : to.online ? "Has been told. Waiting for them" : "Away just now. Their phone is told if they allowed it"}
        >
          <div className="lbt-link">
            <input type="text" readOnly value={link} aria-label="The link to send" onFocus={(event) => event.target.select()} />
            <button type="button" className="ln-btn ln-btn-pri" onClick={() => void copy()}>
              <Copy aria-hidden="true" />
              {copied ? "Copied" : "Copy the link"}
            </button>
            {share ? (
              <button type="button" className="ln-btn" onClick={() => void navigator.share({ text: words, url: link }).catch(NOTHING)}>
                Share
              </button>
            ) : null}
          </div>
        </Half>
      }
      foot={
        <>
          <p role="status">{askWords(battle, config.levelNames[battle.level])}. {to === null ? "Come back to this page after you send it: it starts when they open the link. The link works for a day, for one person." : to.declined ? "Call it off, or send them the link for later." : "Stay on this page: it starts when they say yes. You can also send them the link."}</p>
          <button type="button" className="ln-btn" disabled={cancel.isPending} onClick={() => cancel.mutate()}>
            Call it off
          </button>
        </>
      }
    />
  );
}

const themSub = (battle: Battle): string => (battle.them?.computer === true ? `${PACES.find(([p]) => p === battle.pace)?.[1] ?? ""} pace` : battle.kind === "friend" ? "Your friend" : `Battle rating ${battle.them?.rating ?? ""}`);
const markOf = (side: Battle["them"]): ReactNode => (side === null ? "?" : side.computer ? <Bot aria-hidden="true" /> : initialsOf(side.name));

function Countdown({ battle }: { readonly battle: Battle }) {
  const { config } = useLearnConfig();
  useTick(true, 100);
  // Fetched while they wait: the problem opens in it at zero.
  useEffect(() => void CHUNKS.workspace.load().catch(NOTHING), []);
  const left = Math.max(1, Math.ceil(until(battle, battle.startsAt!)));
  const them = battle.them!;
  return (
    <Scene
      title={battle.kind === "computer" ? "You and the computer" : "Player found"}
      me={<Half who="me" name={battle.me.name} mark={initialsOf(battle.me.name)} sub={`Battle rating ${battle.me.rating}`} />}
      core={
        <b className="lbt-count" key={left} aria-hidden="true">
          {left > 5 ? "vs" : left}
        </b>
      }
      them={<Half who="them" name={them.name} mark={markOf(them)} sub={themSub(battle)} coming />}
      foot={
        <p role="status">
          {askWords(battle, config.levelNames[battle.level])}. {battle.kind === "quick" ? "This one is rated." : "Your rating does not change."} The problem opens {battle.kind === "computer" ? "" : "for both of you "}at zero.
        </p>
      }
    />
  );
}

/** The problem in the workspace, read and submitted through the battle (test-work.ts), under both rows of tests. */
function Arena({ battle, more }: { readonly battle: Battle; readonly more: ReactNode }) {
  const { id, problem, ahead } = battle;
  const over = battle.state === "over";
  const opensAt = battle.submitOpensAt === null ? null : Date.parse(battle.submitOpensAt) - ahead;
  // Each answer's `ahead` differs by a few milliseconds: the workspace is not drawn again for that.
  const held = useRef<number | null>(null);
  if (opensAt === null || held.current === null || Math.abs(held.current - opensAt) > 1500) held.current = opensAt;
  const submitOpensAt = held.current;
  const work = useMemo<TestWork>(() => ({ id, kind: "battle", over, path: over ? resultPath(id) : "battles", lang: null, submitOpensAt, bar: <Bar id={id} />, calls: (client) => new BattlesApi(client).within(id) }), [id, over, submitOpensAt]);
  if (problem === null) return <Loading shape="workspace" />;
  return (
    <TestWorkScope value={work}>
      <Suspense fallback={<Loading shape="workspace" />}>
        <Workspace slug={problem.slug} more={more} back={work.path} ai={false} setAi={NOTHING} />
      </Suspense>
    </TestWorkScope>
  );
}

/** How a side stands, under its name. */
function standing(battle: Battle, who: "me" | "them"): string {
  const side = battle[who]!;
  if (side.checking) return who === "me" ? "Checking your code" : "Being checked";
  if (side.tries.length === 0) return who === "me" ? "No try yet" : "Writing";
  return `${side.best} of ${battle.total} tests, ${side.tries.length} ${side.tries.length === 1 ? "try" : "tries"}`;
}

function lead(battle: Battle): string {
  const by = battle.me.best - battle.them!.best;
  return by === 0 ? "Level" : by > 0 ? `You lead by ${by}` : `They lead by ${-by}`;
}

/** The clock between the two rows of tests, and what may be said and done. It reads the battle itself, so that the workspace below is not drawn with each answer. */
function Bar({ id }: { readonly id: string }) {
  const query = useBattle(id);
  const online = useOnline();
  const battle = query.data;
  if (battle === undefined || battle.them === null) return null;
  return <TheBar battle={battle} online={online} />;
}

function TheBar({ battle, online }: { readonly battle: Battle; readonly online: boolean }) {
  const { site, notify } = useLearn();
  const { client, token } = useLearnData();
  const queryClient = useQueryClient();
  const [asking, setAsking] = useState(false);
  const [words, setWords] = useState(false);
  const them = battle.them!;
  const over = battle.state === "over";
  const left = useLeft({ endsAt: battle.endsAt!, ahead: battle.ahead });
  const minutes = useSaid(left);
  // Against a friend I may write to: the talk itself, in place of the few words.
  const friend = useOpponent(battle.id, !them.computer);
  const [talking, setTalking] = useState(false);
  const unread = useBell()?.unread ?? 0;
  const say = useMutation({
    mutationFn: (n: number) => new BattlesApi(client).say(battle.id, n),
    onMutate: () => setWords(false),
    onSuccess: (next) => queryClient.setQueryData(battleKey(site, battle.id, token), next),
    onError: () => notify({ tone: "error", text: "That was not sent. Try again." }),
  });
  // What a screen reader is told: a new try of theirs, and the minutes.
  const [news, setNews] = useState("");
  const seen = useRef(them.tries.length);
  useEffect(() => {
    if (them.tries.length > seen.current) setNews(`${them.name}: ${them.best} of ${battle.total} tests`);
    seen.current = them.tries.length;
  }, [them.tries.length, them.best, them.name, battle.total]);
  const last = battle.me.tries.at(-1);
  const theirLast = them.tries.at(-1);
  return (
    <div className="lbt-bar" role="region" aria-label="The battle">
      <div className="lbt-bar-side">
        <p>
          <b>{battle.me.name}</b> <span>{standing(battle, "me")}</span>
          {saidOf(battle.me) === null ? null : <em className="lbt-said lbt-me">{saidOf(battle.me)}</em>}
        </p>
        <Lane who="me" best={battle.me.best} tests={battle.total} stopped={last !== undefined && last.passed < battle.total} />
      </div>
      <div className="lbt-bar-mid">
        <b className={!over && left <= 60 ? "lbt-low" : undefined} role="timer" aria-label="Time left">
          {over ? "Over" : clockOf(left)}
        </b>
        <span>{over ? headline(battle) : left === 0 ? "Time is up" : lead(battle)}</span>
      </div>
      <div className="lbt-bar-side lbt-bar-them">
        <p>
          <b>{them.name}</b> <span>{standing(battle, "them")}</span>
          {saidOf(them) === null || muted() ? null : <em className="lbt-said lbt-them">{saidOf(them)}</em>}
        </p>
        <Lane key={them.tries.length} who="them" best={them.best} tests={battle.total} stopped={theirLast !== undefined && theirLast.passed < battle.total} className={them.tries.length > 0 ? "lbt-hit" : ""} />
      </div>
      {over ? (
        <ScreenLink to={resultPath(battle.id)} className="ln-btn ln-btn-sm ln-btn-pri">
          See the result
        </ScreenLink>
      ) : (
        <div className="lbt-bar-acts">
          {friend?.chat === true ? (
            <button type="button" className="ln-icon-btn ln-sm" aria-expanded={talking} aria-label={`Messages with ${them.name}`} title="Messages" onClick={() => setTalking(!talking)}>
              <MessagesSquare aria-hidden="true" />
              {talking ? null : <NewCount n={unread} corner />}
            </button>
          ) : them.computer ? null : (
            <div className="lbt-words">
              <button type="button" className="ln-icon-btn ln-sm" aria-expanded={words} aria-label="Say something" title="Say something" onClick={() => setWords(!words)}>
                <MessagesSquare aria-hidden="true" />
              </button>
              {words ? (
                <div className="lbt-words-m">
                  {BATTLE_WORDS.map((w, i) => (
                    <button key={w} type="button" disabled={say.isPending} onClick={() => say.mutate(i)}>
                      {w}
                    </button>
                  ))}
                  <button
                    type="button"
                    aria-pressed={muted()}
                    onClick={() => {
                      mute(!muted());
                      setWords(false);
                    }}
                  >
                    {muted() ? "Show their words" : "Hide their words"}
                  </button>
                </div>
              ) : null}
            </div>
          )}
          <button type="button" className="ln-icon-btn ln-sm" aria-label="Give up" title="Give up" onClick={() => setAsking(true)}>
            <Flag aria-hidden="true" />
          </button>
        </div>
      )}
      {!online && !over ? (
        <p className="lbt-note lbt-note-bad" role="status">
          You are offline. Your code is safe on this device, and the clock keeps running. Be back within a minute and a half.
        </p>
      ) : them.awayFor !== null && !over ? (
        <p className="lbt-note" role="status">
          {them.name} may have left. If they are not back in {them.awayFor} s, you win.
        </p>
      ) : null}
      <span className="ln-sr" role="status">
        {[news, minutes].filter((w) => w !== "").join(". ")}
      </span>
      {talking && !over && friend !== null ? (
        <section className="lbt-float" aria-label={`Messages with ${them.name}`}>
          <Talk person={friend.person} name={them.name} compact />
        </section>
      ) : null}
      {asking ? <GiveUp battle={battle} onClose={() => setAsking(false)} /> : null}
    </div>
  );
}

const MUTE = "parikshaa.learn.battles.mute";
function muted(): boolean {
  try {
    return localStorage.getItem(MUTE) === "1";
  } catch {
    return false;
  }
}
function mute(on: boolean): void {
  try {
    if (on) localStorage.setItem(MUTE, "1");
    else localStorage.removeItem(MUTE);
  } catch {
    // For this page only.
  }
}

function GiveUp({ battle, onClose }: { readonly battle: Battle; readonly onClose: () => void }) {
  const { site } = useLearn();
  const { client, token } = useLearnData();
  const queryClient = useQueryClient();
  const quit = useMutation({ mutationFn: () => new BattlesApi(client).act(battle.id, "quit"), onSuccess: (next) => queryClient.setQueryData(battleKey(site, battle.id, token), next) });
  return (
    <Dialog label="Give up this battle?" className="lbt-dialog" onClose={onClose} dismissable={!quit.isPending}>
      <h2 className="ln-h3">Give up this battle?</h2>
      <p>
        {battle.them!.name} wins{battle.kind === "quick" ? " and your battle rating drops" : ""}. Your code stays saved.
      </p>
      {quit.isError ? (
        <p className="ln-notice ln-notice-error" role="alert">
          That did not go through. Try again.
        </p>
      ) : null}
      <div className="lbt-dialog-a">
        <button type="button" className="ln-btn" disabled={quit.isPending} onClick={onClose}>
          Keep going
        </button>
        <button type="button" className="ln-btn ln-btn-pri" disabled={quit.isPending} onClick={() => quit.mutate()}>
          Give up
        </button>
      </div>
    </Dialog>
  );
}

/** The end: the winner's half takes the stage. */
function Over({ battle }: { readonly battle: Battle }) {
  const them = battle.them!;
  const person = useOpponent(battle.id, !them.computer);
  const { outcome, seconds } = battle.result!;
  const did = (side: Battle["me"]) => (side.best >= battle.total ? `All ${battle.total} tests at ${clockOf(side.tries.at(-1)?.at ?? seconds)}` : `${side.best} of ${battle.total} tests`);
  return (
    <Scene
      title={headline(battle)}
      hideTitle={outcome !== "draw"}
      {...(outcome === "draw" ? {} : { split: outcome === "won" ? ("me" as const) : ("them" as const) })}
      me={
        <Half who="me" name={outcome === "won" ? "You won" : battle.me.name} won={outcome === "won"} mark={initialsOf(battle.me.name)} sub={did(battle.me)}>
          <Lane who="me" best={battle.me.best} tests={battle.total} />
          {battle.me.change === null ? null : (
            <p className="lbt-rated">
              <b>{battle.me.rating! + battle.me.change}</b> {signed(battle.me.change)}
            </p>
          )}
        </Half>
      }
      core={<b>{clockOf(seconds)}</b>}
      them={
        <Half who="them" name={outcome === "lost" ? headline(battle) : them.name} won={outcome === "lost"} mark={markOf(them)} sub={did(them)}>
          <Lane who="them" best={them.best} tests={battle.total} />
        </Half>
      }
      foot={
        <>
          <p role="status">{reasonOf(battle)}</p>
          <ScreenLink to={codePath(battle.id)} className="ln-btn">
            Look at my code
          </ScreenLink>
          {person === null ? null : <Befriend person={person.person} name={person.name} state={person.state} />}
          <Rematch battle={battle} />
          <ScreenLink to={resultPath(battle.id)} className="ln-btn ln-btn-pri">
            See how it went
          </ScreenLink>
        </>
      }
    />
  );
}
