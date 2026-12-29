import { useEffect, useState, type ReactNode } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { BATTLE_AWAY_S, BATTLE_LINK_HOURS, BATTLE_WAIT_S } from "@parikshaa/core/battles";
import type { BattleLobby } from "@parikshaa/core/browser";
import { ApiError } from "../../api.ts";
import { ScreenLink, useLearn } from "../context.tsx";
import { SignedOut, useLearnConfig, useLearnData } from "../data.tsx";
import { Lightbulb, Lock, Medal, Timer, Users } from "../icons.tsx";
import { PageHead } from "../page-head.tsx";
import { screenOn } from "../screen-on.ts";
import { friendPath, useOpponent } from "./api-friends.ts";
import { BattlesApi, battleKey, codePath, playPath, refusedBattle, useBattle, useLobby, useTick, type Battle } from "./api-battles.ts";
import { askWords, Before, Befriend, Bot, headline, initialsOf, Lane, reasonOf, Rematch, Row, signed, Swords, Tabs } from "./battle-parts.tsx";

/**
 * Battles' own pages, in the shell (docs/learn/BATTLES.md): `battles` to start one, with a sample that plays itself;
 * `battles/history`, `battles/rules`, and `battles/result/<battle>`, how one went. The battle itself is a stage over the
 * whole window (BattleStage.tsx).
 */
export function Battles({ sub }: { readonly sub: string | null }) {
  if (sub === "history") return <History />;
  if (sub === "rules") return <Rules />;
  const result = sub === null ? null : /^result\/([a-z0-9-]+)$/.exec(sub);
  if (result !== null) return <Result key={result[1]} id={result[1]!} />;
  return <Play />;
}

/* ---------------- play ---------------- */

const TYPED = ["arrays", "strings", "graphs", "two pointers", "anything"];

/** "Battle on graphs", typed and taken back, one topic after another; still for whoever asks for less motion. */
function Typed() {
  const still = useStill();
  const [at, setAt] = useState({ word: TYPED.length - 1, letters: TYPED.at(-1)!.length, back: false });
  useEffect(() => {
    if (still) return;
    const word = TYPED[at.word]!;
    const full = !at.back && at.letters === word.length;
    const timer = window.setTimeout(
      () => setAt(full ? { ...at, back: true } : at.back ? (at.letters === 0 ? { word: (at.word + 1) % TYPED.length, letters: 1, back: false } : { ...at, letters: at.letters - 1 }) : { ...at, letters: at.letters + 1 }),
      full ? 1600 : at.back ? 45 : 85,
    );
    return () => window.clearTimeout(timer);
  }, [at, still]);
  return (
    <span aria-hidden="true">
      Battle on
      <br />
      <em>{TYPED[at.word]!.slice(0, at.letters) || "\u200b"}</em>
      <i className="lbt-caret" />
    </span>
  );
}

const useStill = (): boolean => useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches)[0];

function Play() {
  const { config } = useLearnConfig();
  const { signedIn } = useLearnData();
  const query = useLobby(true);
  const lobby = query.data;
  const to = (path: string) => (signedIn ? path : `signin?next=${encodeURIComponent(path)}`);
  const free = lobby?.closed !== true && lobby?.mine == null;
  return (
    <div className="lbt-page">
      <Tabs at="battles" />
      {lobby?.mine == null ? null : <Mine mine={lobby.mine} />}
      {lobby?.closed === true ? (
        <p className="ln-notice ln-notice-info" role="status">
          Battles are closed while a contest runs: the judge is kept for it. They open again when it is over.
        </p>
      ) : null}
      <div className="lbt-play">
        <div className="lbt-play-w">
          <h1>
            <span className="ln-sr">Battles</span>
            <Typed />
          </h1>
          <p className="lbt-lede">One problem, two people, one clock. The first to pass every test wins.</p>
          <div className="lbt-ctas">
            {free ? (
              <>
                <ScreenLink to={to("battles/new")} className="ln-btn ln-btn-pri lbt-big">
                  <Swords aria-hidden="true" />
                  Start a battle
                </ScreenLink>
                <ScreenLink to={to("battles/new/computer")} className="ln-btn lbt-big">
                  <Bot aria-hidden="true" />
                  Play the computer
                </ScreenLink>
              </>
            ) : null}
          </div>
          {lobby?.me == null ? null : (
            <p className="lbt-you">
              Others see you as <b>{lobby.me.name}</b>, rated <b>{lobby.me.rating}</b>.
              {lobby.me.named || !screenOn(config, "profile") ? null : (
                <>
                  {" "}
                  <ScreenLink to="profile">Make your profile public</ScreenLink> to play under your username.
                </>
              )}
            </p>
          )}
        </div>
        <Sample />
      </div>
      {lobby === undefined && !query.isPending ? <Before query={query} /> : null}
      {lobby === undefined || lobby.waiting.length === 0 || !free ? null : <Waiting lobby={lobby} />}
    </div>
  );
}

function Mine({ mine }: { readonly mine: NonNullable<BattleLobby["mine"]> }) {
  return (
    <section className="lbt-mine" aria-label="Your battle now">
      <Swords aria-hidden="true" />
      <div>
        <b>{mine.state === "waiting" ? "You are waiting for an opponent" : `You are in a battle with ${mine.them ?? "somebody"}`}</b>
        <span>{mine.state === "waiting" ? "Nobody can join while its page is closed." : "The clock is running."}</span>
      </div>
      <ScreenLink to={playPath(mine.id)} className="ln-btn ln-btn-pri">
        Go back to it
      </ScreenLink>
    </section>
  );
}

function Waiting({ lobby }: { readonly lobby: BattleLobby }) {
  const { site, go } = useLearn();
  const { config } = useLearnConfig();
  const { client, token } = useLearnData();
  const queryClient = useQueryClient();
  const join = useMutation({
    mutationFn: (id: string) => new BattlesApi(client).act(id, "join"),
    onSuccess: (battle) => {
      queryClient.setQueryData(battleKey(site, battle.id, token), battle);
      go(playPath(battle.id));
    },
  });
  return (
    <section className="lbt-box" aria-labelledby="lbt-waiting">
      <h2 id="lbt-waiting">Waiting for a player now</h2>
      <ul>
        {lobby.waiting.map((w) => (
          <li key={w.id} className="lbt-wait">
            <span className="lbt-dot-n" aria-hidden="true">
              {initialsOf(w.name)}
            </span>
            <span className="lbt-row-w">
              <b>{w.name}</b>
              <span>
                {askWords(w, config.levelNames[w.level])} · rated {w.rating}
              </span>
            </span>
            <button type="button" className="ln-btn ln-btn-sm ln-btn-pri" disabled={join.isPending} onClick={() => join.mutate(w.id)} aria-label={`Join ${w.name}`}>
              Join
            </button>
          </li>
        ))}
      </ul>
      {join.error === null ? null : (
        <p className="ln-notice ln-notice-error" role="alert">
          {refusedBattle(join.error) ?? "You could not join just now. Try again."}
        </p>
      )}
    </section>
  );
}

const CODE = `int l = 0, r = n - 1;
long long best = 0;

while (l < r) {
    long long side = min(h[l], h[r]);
    best = max(best, side * (r - l));

    // the shorter pole can go
    if (h[l] < h[r]) l++;
    else r--;
}

cout << best << "\\n";`;
const SAMPLE = { ms: 20_000, tests: 18, me: [[7_000, 6], [16_500, 18]], them: [[5_000, 4], [11_000, 11]] } as const;

/** A battle played back in 20 seconds beside the buttons: what one is, before anyone starts. It can be stopped. */
function Sample() {
  const still = useStill();
  const [on, setOn] = useState(!still);
  const [began, setBegan] = useState(() => Date.now());
  const [stopped, setStopped] = useState<number>(12_000);
  useTick(on, 80);
  const at = on ? (Date.now() - began) % SAMPLE.ms : stopped;
  const best = (of: (typeof SAMPLE)["me"] | (typeof SAMPLE)["them"]) => of.reduce((n, [ms, passed]) => (ms <= at ? passed : n), 0);
  const [me, them] = [best(SAMPLE.me), best(SAMPLE.them)];
  const left = 600 - Math.floor((at / 1000) * 21);
  const flip = () => {
    if (on) setStopped(at);
    else setBegan(Date.now() - stopped);
    setOn(!on);
  };
  return (
    <section className="lbt-sample" aria-label="A sample battle, played back">
      <div className="lbt-sample-h">
        <div>
          <b>You</b>
          <Lane who="me" best={me} tests={SAMPLE.tests} stopped={me > 0} />
        </div>
        <b className="lbt-sample-c" aria-hidden="true">
          {Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")}
        </b>
        <div className="lbt-sample-r">
          <b>mango_rohan</b>
          <Lane who="them" best={them} tests={SAMPLE.tests} stopped={them > 0} />
        </div>
      </div>
      <div className="lbt-sample-b">
        <div>
          <b>Two poles and a rain sheet</b>
          <p>Poles stand in a row, one metre apart. Hang a sheet on two of them and the space between holds water.</p>
          <p>Print the largest area two poles can hold.</p>
        </div>
        <pre aria-hidden="true">
          {CODE.slice(0, Math.floor(CODE.length * Math.min(1, at / 16_000)))}
          <i className="lbt-caret" />
        </pre>
      </div>
      <div className="lbt-sample-f">
        <button type="button" className="ln-btn ln-btn-sm" onClick={flip}>
          {on ? "Pause the sample" : "Play the sample"}
        </button>
        <span>{me === SAMPLE.tests ? "Solved. The battle is over." : them > me ? `They lead by ${them - me}.` : me > them ? `You lead by ${me - them}.` : "Both of you are writing."}</span>
      </div>
    </section>
  );
}

/* ---------------- my battles, and the rules ---------------- */

function History() {
  const { signedIn } = useLearnData();
  const query = useLobby();
  const lobby = query.data;
  const body = !signedIn ? (
    <SignedOut title="Sign in to see your battles" />
  ) : lobby === undefined || lobby.me === null ? (
    <Before query={query} />
  ) : lobby.recent.length === 0 ? (
    <section className="lbt-box lbt-none">
      <h2>Nothing here yet</h2>
      <p>Your first battle shows here with both sets of tries. The computer is always there to start with.</p>
      <ScreenLink to="battles/new" className="ln-btn ln-btn-pri">
        Start a battle
      </ScreenLink>
    </section>
  ) : (
    <>
      <section className="lbt-box lbt-stat" aria-label="How you stand">
        <div>
          <b>{lobby.me.rating}</b>
          <span>Battle rating</span>
        </div>
        <Spark ratings={lobby.me.history} />
        <dl>
          {([["Won", lobby.me.won], ["Lost", lobby.me.lost], ["Drawn", lobby.me.drawn]] as const).map(([name, n]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{n}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="lbt-box" aria-label="The last battles">
        {lobby.recent.map((row) => (
          <Row key={row.id} row={row} />
        ))}
      </section>
      <p className="ln-faint">Only battles against a player found for you are rated: {lobby.me.rated} so far. Those against the computer are not counted as won or lost.</p>
    </>
  );
  return (
    <div className="lbt-page">
      <Tabs at="battles/history" />
      <PageHead title="Your battles" tone="red" />
      {body}
    </div>
  );
}

/** The rating after each rated battle. */
function Spark({ ratings }: { readonly ratings: readonly number[] }) {
  if (ratings.length < 2) return <p className="ln-faint">The line of your rating starts with your second rated battle.</p>;
  const [low, high] = [Math.min(...ratings) - 8, Math.max(...ratings) + 8];
  const points = ratings.map((r, i) => `${((i * 300) / (ratings.length - 1)).toFixed(1)},${(70 - ((r - low) / (high - low)) * 64).toFixed(1)}`).join(" ");
  return (
    <svg viewBox="-4 0 308 76" role="img" aria-label={`Battle rating over the last ${ratings.length} rated battles, from ${ratings[0]} to ${ratings.at(-1)}`}>
      <polyline points={points} />
    </svg>
  );
}

const RULES: readonly (readonly [ReactNode, string, string, string])[] = [
  [<Timer key="i" />, "The clock", "You choose the topic, the level and 10, 20, 30 or 45 minutes. The problem opens for both of you at the same moment, and neither of you has met it before.", "blue"],
  [<Swords key="i" />, "Winning", "The first to pass every test wins, by when the code was sent. If time runs out, the one with more tests passed wins.", "green"],
  [<Lock key="i" />, "A try that fails", `Submit closes for ${BATTLE_WAIT_S} seconds. Run stays open, so test your fix while you wait.`, "orange"],
  [<Bot key="i" />, "The computer", "When nobody is around, race the computer at a relaxed, steady or fast pace. It is always called Computer, and never pretends to be a person.", "sky"],
  [<Lightbulb key="i" />, "No help until the end", "Hints, the editorial and Sahayak are closed on that problem until the battle is over.", "violet"],
  [<Medal key="i" />, "Rating and coins", "Battles have a rating of their own, which only players found for you change. A problem you solve in a battle counts as solved, with its usual coins and streak.", "gold"],
  [<Timer key="i" />, "If you lose the connection", `The clock keeps running. Be back within ${BATTLE_AWAY_S} seconds and you carry on where you were.`, "red"],
  [<Users key="i" />, "Friends", "Add somebody you played, or send your friend link to anyone, anywhere. Friends see each other online, challenge each other, and can write to each other if both are 18 or older. During a battle you can write only to the one you play.", "pink"],
  [<Lock key="i" />, "What they see", `Your username if your profile is public, else a number, and how many tests you have passed. Your code only if you both say yes at the end. A friend's link works for ${BATTLE_LINK_HOURS} hours.`, "teal"],
];

const Rules = () => (
  <div className="lbt-page">
    <Tabs at="battles/rules" />
    <PageHead title="How battles work" tone="red" />
    <div className="lbt-rules">
      {RULES.map(([glyph, title, text, tone]) => (
        <section key={title} className={`lbt-box ln-tone ln-t-${tone}`}>
          <span className="lbt-tile">{glyph}</span>
          <h2>{title}</h2>
          <p>{text}</p>
        </section>
      ))}
    </div>
  </div>
);

/* ---------------- how one went ---------------- */

function Result({ id }: { readonly id: string }) {
  const { go } = useLearn();
  const { signedIn } = useLearnData();
  const query = useBattle(id);
  const battle = query.data;
  const running = battle !== undefined && battle.state !== "over";
  useEffect(() => {
    if (running) go(playPath(id), true);
  }, [running, go, id]);
  if (!signedIn) return <SignedOut title="Sign in to see this battle" />;
  if (battle === undefined || battle.result === null || battle.them === null) {
    if (query.error instanceof ApiError && query.error.status === 404)
      return (
        <section className="lbt-box lbt-none">
          <h1 className="ln-page-h1">No battle at this address</h1>
          <p>A battle opens only for its two sides.</p>
          <ScreenLink to="battles" className="ln-btn ln-btn-pri">
            See Battles
          </ScreenLink>
        </section>
      );
    return <Before query={query} />;
  }
  return <Went battle={battle} />;
}

function Went({ battle }: { readonly battle: Battle }) {
  const { site } = useLearn();
  const { config } = useLearnConfig();
  const { client, token } = useLearnData();
  const queryClient = useQueryClient();
  const them = battle.them!;
  const { outcome } = battle.result!;
  const person = useOpponent(battle.id, !them.computer);
  const swap = useMutation({ mutationFn: () => new BattlesApi(client).act(battle.id, "swap"), onSuccess: (next) => queryClient.setQueryData(battleKey(site, battle.id, token), next) });
  const solved = battle.total > 0 && battle.me.best >= battle.total;
  return (
    <div className="lbt-page">
      <Tabs at="battles/history" />
      <header className={`lbt-went lbt-went-${outcome}`}>
        <div>
          <h1>{headline(battle)}</h1>
          <p>{reasonOf(battle)}</p>
          <div className="lbt-ctas">
            <Rematch battle={battle} primary />
            {person === null ? null : person.state === "friends" ? (
              <ScreenLink to={friendPath(person.person)} className="ln-btn">
                {person.chat ? "Message" : "Your friend"}
              </ScreenLink>
            ) : (
              <Befriend person={person.person} name={person.name} state={person.state} />
            )}
            <ScreenLink to="battles/new" className="ln-btn">
              New battle
            </ScreenLink>
          </div>
        </div>
        <dl>
          <div>
            <dt>Battle rating</dt>
            <dd>{battle.me.change === null ? "Not rated" : <>{battle.me.rating! + battle.me.change} <small className={battle.me.change < 0 ? "lbt-down" : "lbt-up"}>{signed(battle.me.change)}</small></>}</dd>
          </div>
        </dl>
      </header>
      <div className="lbt-cols">
        <section className="lbt-box" aria-labelledby="lbt-how">
          <h2 id="lbt-how">How it went</h2>
          <div className="lbt-race">
            <Race who="me" name="You" side={battle.me} battle={battle} />
            <Race who="them" name={them.name} side={them} battle={battle} />
            <Axis seconds={span(battle)} />
            <p className="ln-faint">Tests passed, by minute</p>
          </div>
        </section>
        <section className="lbt-box lbt-next" aria-labelledby="lbt-problem">
          <h2 id="lbt-problem">The problem</h2>
          <p>
            <b data-content>{battle.problem?.title}</b>
            <span>{askWords(battle, config.levelNames[battle.level])}</span>
          </p>
          {battle.problem === null ? null : (
            <>
              {solved ? null : (
                <ScreenLink to={`problems/${battle.problem.slug}`} className="ln-btn ln-btn-pri">
                  Finish it without a clock
                </ScreenLink>
              )}
              <ScreenLink to={codePath(battle.id)} className="ln-btn">
                Your code and the editorial
              </ScreenLink>
            </>
          )}
        </section>
        {battle.swap === null ? null : (
          <section className="lbt-box lbt-swap" aria-labelledby="lbt-code">
            <h2 id="lbt-code">{them.name}&apos;s code</h2>
            {battle.swap.code !== null ? (
              <pre tabIndex={0} data-content>
                {battle.swap.code.answer}
              </pre>
            ) : battle.swap.mine && battle.swap.theirs ? (
              <p>{them.name} submitted nothing in this battle.</p>
            ) : battle.swap.mine ? (
              <p role="status">Asked. Their code opens here, and yours for them, when {them.name} says yes too.</p>
            ) : (
              <>
                <p>{battle.swap.theirs ? `${them.name} would like to swap codes with you.` : "Each of you sees the other's code only if you both say yes."}</p>
                <button type="button" className="ln-btn" disabled={swap.isPending} onClick={() => swap.mutate()}>
                  Swap codes
                </button>
                {swap.isError ? (
                  <p className="ln-notice ln-notice-error" role="alert">
                    That did not go through. Try again.
                  </p>
                ) : null}
              </>
            )}
          </section>
        )}
      </div>
    </div>
  );
}

const span = (battle: Battle): number => Math.max(60, battle.result!.seconds);

/** One side's tries on the time line: a step up for each that passed more. */
function Race({ who, name, side, battle }: { readonly who: "me" | "them"; readonly name: string; readonly side: Battle["me"]; readonly battle: Battle }) {
  const total = Math.max(1, battle.total);
  const x = (s: number) => (100 * Math.min(s, span(battle))) / span(battle);
  let top = 0;
  const steps = side.tries.map((t) => ({ at: x(t.at), passed: t.passed, y: (100 * (top = Math.max(top, t.passed))) / total }));
  const path = steps.reduce((d, s) => `${d}H${s.at.toFixed(2)}V${(100 - s.y).toFixed(2)}`, "M0 100");
  return (
    <div className={`lbt-lap lbt-${who}`}>
      <p>
        <b>{name}</b>{" "}
        <span>
          {side.best} of {battle.total}
        </span>
      </p>
      <div role="img" aria-label={side.tries.length === 0 ? "No submits" : side.tries.map((t) => `${t.passed} tests at ${Math.floor(t.at / 60)}:${String(t.at % 60).padStart(2, "0")}`).join(", ")}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path className="lbt-area" d={`${path}H100V100Z`} />
          <path className="lbt-line" d={`${path}H100`} />
        </svg>
        {steps.map((s, i) => (
          <span key={i} className={[s.passed >= total ? "lbt-full" : "", s.at < 8 ? "lbt-near" : ""].join(" ").trim() || undefined} style={{ left: `${s.at}%`, bottom: `${s.y}%` }}>
            <i />
            <em>{s.passed}</em>
          </span>
        ))}
        {side.tries.length === 0 ? <span className="lbt-lap-0">No submits</span> : null}
      </div>
    </div>
  );
}

function Axis({ seconds }: { readonly seconds: number }) {
  const step = Math.max(1, Math.ceil(seconds / 60 / 5));
  const marks = Array.from({ length: Math.floor(seconds / 60 / step) + 1 }, (_, i) => i * step).filter((m) => (m * 60) / seconds < 0.97);
  return (
    <div className="lbt-axis" aria-hidden="true">
      {marks.map((m) => (
        <span key={m} style={{ left: `${(6000 * m) / seconds}%` }}>
          {m}
        </span>
      ))}
    </div>
  );
}
