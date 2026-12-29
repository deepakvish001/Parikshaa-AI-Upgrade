import { RunnerUnavailable, type CodeRunner } from "@parikshaa/runner";

/**
 * The judge's queue (Prep blueprint F11, §20): what practice sends the code
 * runner waits its turn here, so a contest's rush cannot pile thousands of
 * programs onto the runner at once.
 *
 * At most `concurrency` programs run at a time. The rest wait in two lanes,
 * each in the order they came: a running contest's go first, but after
 * `CONTEST_SHARE` contest programs in a row, one waiting practice program
 * goes — so a long contest slows practice and never stops it. A program that has waited `waitMs` without a turn is turned away, and
 * so is one that finds `maxWaiting` already waiting: the learner is told the
 * judge is busy, rather than left with a spinner.
 *
 * A third lane, `content`, is the content upload's gates (PLAN P16, D26):
 * minutes of runner time per item, and no learner waiting on it. It has its
 * own `concurrency`, a long `waitMs` (30 minutes) and its own `maxWaiting`;
 * it never counts against the learners' limits, and it is never turned away
 * with `JudgeBusy` (what a learner is told). With a runner of its own
 * (`content.runner`, from `CONTENT_RUNNER_URL`) it has its own slots there.
 * Without one it shares the learners' runner, and takes a free slot only
 * while no contest or practice program is waiting for one: it never goes
 * ahead of either, and holds at most its own `concurrency` of their slots
 * (one unless set: the runner's real slots may be fewer than this queue's
 * `concurrency`, and a program the queue has let go waits inside the runner).
 *
 * A proctored contest's programs (docs/learn/CONTEST.md §5.5) come with a key,
 * their attempt: inside the contest lane each key waits in a line of its own,
 * the lines take turns (round robin), and a key has at most one program
 * running at once. One candidate submitting `sleep(∞)` again and again then
 * holds one slot at a time and waits their turn, never everyone's. Programs
 * without a key (a practice contest's) each take a turn of their own, in the
 * order they came, as before.
 *
 * A fourth lane, `proof`, is the questions made on a learner's accepted code (code-questions.ts), which can always wait:
 * one program at a time on the learners' runner, only while no learner's program waits, and while it leaves them a free
 * slot (when there is more than one). It goes before content's, and is never counted in what a learner is told of the queue.
 *
 * The queue is in this process. Several API servers each keep their own, so
 * the runner sees at most `concurrency` (and the content lane's own) from each.
 */

export type JudgeLane = "contest" | "practice" | "content" | "proof";

/** How the content lane queues: the upload's gates. */
export interface ContentLaneOptions {
  /** Content programs at once (`CONTENT_GATE_CONCURRENCY`). */
  readonly concurrency?: number;
  /** Content programs that may wait; one more is turned away at once. */
  readonly maxWaiting?: number;
  /** How long one may wait for its turn, in milliseconds. */
  readonly waitMs?: number;
  /**
   * Where content gates run (D26: the own runner image, never Judge0). A
   * runner: the lane's own, with its own slots. Left out: the learners'
   * runner, in slots no learner is waiting for. Null: content gates have no
   * runner on this server.
   */
  readonly runner?: CodeRunner | null;
  /**
   * Sharing the learners' runner (no `runner`): the client content's programs
   * reach it through, with content's longer timeout (sharedContentClientFromEnv).
   * The same runner and slots; left out, the learners' own client.
   */
  readonly client?: CodeRunner;
}

export interface JudgeOptions {
  /** Programs run at once. */
  readonly concurrency?: number;
  /** Programs that may wait; one more is turned away at once. */
  readonly maxWaiting?: number;
  /** How long one may wait for its turn, in milliseconds. */
  readonly waitMs?: number;
  /** The content upload's gates. */
  readonly content?: ContentLaneOptions;
  /** Web projects at once, as many as the web judge does. */
  readonly webConcurrency?: number;
}

/** Contest programs started in a row, while practice waits, before one of practice's. */
export const CONTEST_SHARE = 4;

export const JUDGE_DEFAULTS = { concurrency: 8, maxWaiting: 2000, waitMs: 45_000 } as const;

/**
 * The web judge's own queue: it does one submission at a time unless WEB_JUDGE_SLOTS says more, and each takes seconds.
 * In the code runner's queue those that wait would hold the slots of every other learner's program.
 */
export const WEB_JUDGE_DEFAULTS = { concurrency: 1, maxWaiting: 40, waitMs: JUDGE_DEFAULTS.waitMs } as const;

/**
 * The content lane's: two items' programs at once on a runner of its own, one
 * on the learners' (whose slots are fewer than the queue's `concurrency` when
 * that is left at its default: on a two-CPU VM the runner has two), and a
 * half-hour wait.
 */
export const CONTENT_LANE_DEFAULTS = { concurrency: 2, sharedConcurrency: 1, maxWaiting: 200, waitMs: 30 * 60_000 } as const;

/**
 * A whole-number setting from the environment: undefined when it is unset or
 * empty (the default stands). Anything else that is not a whole number of at
 * least `min` throws, so a typo stops the server at boot instead of leaving
 * the judge with no slots (a concurrency of NaN starts nothing).
 */
export function wholeNumberSetting(env: Readonly<Record<string, string | undefined>>, name: string, min = 0): number | undefined {
  const raw = env[name];
  if (raw === undefined || raw.trim() === "") return undefined;
  const value = raw.trim();
  if (!/^\d+$/.test(value) || Number(value) < min) throw new Error(`${name} must be a whole number of at least ${min}, not "${raw}"`);
  return Number(value);
}

/**
 * The queue's settings from the API's environment (main.ts): JUDGE_CONCURRENCY,
 * JUDGE_QUEUE_MAX and JUDGE_WAIT_MS for the learners, WEB_JUDGE_SLOTS for the web judge's own queue, CONTENT_GATE_CONCURRENCY
 * for the content lane (PLAN P16; LEARN-LAUNCH-PLAN §4e). Each left unset
 * keeps its default. Where content gates run is not here: see
 * `contentRunnerFromEnv` (D26: the own runner image, never Judge0).
 */
export function judgeSettingsFromEnv(env: Readonly<Record<string, string | undefined>>): JudgeOptions & { readonly content: ContentLaneOptions } {
  const concurrency = wholeNumberSetting(env, "JUDGE_CONCURRENCY", 1);
  const maxWaiting = wholeNumberSetting(env, "JUDGE_QUEUE_MAX", 0);
  const waitMs = wholeNumberSetting(env, "JUDGE_WAIT_MS", 1);
  const content = wholeNumberSetting(env, "CONTENT_GATE_CONCURRENCY", 1);
  const webConcurrency = wholeNumberSetting(env, "WEB_JUDGE_SLOTS", 1);
  return {
    ...(concurrency === undefined ? {} : { concurrency }),
    ...(maxWaiting === undefined ? {} : { maxWaiting }),
    ...(waitMs === undefined ? {} : { waitMs }),
    ...(webConcurrency === undefined ? {} : { webConcurrency }),
    content: content === undefined ? {} : { concurrency: content },
  };
}

/** The proof lane's: how many may wait, and how long. Turned away, they are asked for again later. */
export const PROOF_LANE_DEFAULTS = { maxWaiting: 200, waitMs: 5 * 60_000 } as const;

/** The judge had no room: the queue was full, or the wait ran out. */
export class JudgeBusy extends RunnerUnavailable {
  constructor(readonly reason: "queue_full" | "waited_too_long") {
    super(reason === "queue_full" ? "The judge is full just now" : "The judge took too long to get to it");
    this.name = "JudgeBusy";
  }
}

/**
 * The content lane had no room, or no runner. Not `JudgeBusy`: nobody is told
 * the judge is busy; the upload's worker waits a little and asks again.
 */
export class ContentLaneBusy extends RunnerUnavailable {
  constructor(readonly reason: "queue_full" | "waited_too_long" | "no_runner") {
    super(
      reason === "queue_full"
        ? "The content checks' lane is full just now"
        : reason === "waited_too_long"
          ? "The content checks' lane took too long to get to it"
          : "No code runner is set up for content checks",
    );
    this.name = "ContentLaneBusy";
  }
}

/** The proof lane had no room: its caller asks again later. No learner is told the judge is busy for it. */
export class ProofLaneBusy extends RunnerUnavailable {
  constructor() {
    super("The judge has no room for questions just now");
    this.name = "ProofLaneBusy";
  }
}

interface Waiting {
  readonly start: () => void;
  timer: ReturnType<typeof setTimeout> | null;
  /** The contest lane's key it waits under. */
  key?: string;
}

/**
 * The contest lane: a line per key, taking turns. `order` holds the keys with programs waiting, the next turn first; a
 * key whose program is running is passed over until it finishes. A program without a key has a key of its own.
 */
class RoundRobin {
  readonly #lines = new Map<string, Waiting[]>();
  #order: string[] = [];
  #size = 0;
  /** Keys with a program running, and how many (more than one only for a program let go before keys counted). */
  readonly running = new Map<string, number>();

  get length(): number {
    return this.#size;
  }

  push(key: string, waiting: Waiting): void {
    waiting.key = key;
    const line = this.#lines.get(key);
    if (line === undefined) {
      this.#lines.set(key, [waiting]);
      this.#order.push(key);
    } else line.push(waiting);
    this.#size += 1;
  }

  /** Take a waiting program out (its wait ran out); false when it is not here. */
  remove(waiting: Waiting): boolean {
    const key = waiting.key;
    if (key === undefined) return false;
    const line = this.#lines.get(key);
    const at = line?.indexOf(waiting) ?? -1;
    if (line === undefined || at < 0) return false;
    line.splice(at, 1);
    this.#size -= 1;
    if (line.length === 0) {
      this.#lines.delete(key);
      this.#order = this.#order.filter((k) => k !== key);
    }
    return true;
  }

  /** Whether a key may start now: none of its programs running. */
  #free(key: string): boolean {
    return (this.running.get(key) ?? 0) === 0;
  }

  /** Whether any waiting program may start now. */
  get ready(): boolean {
    return this.#order.some((key) => this.#free(key));
  }

  /** The next program whose turn it is, its key moved to the back of the turns; undefined when none may start. */
  shift(): Waiting | undefined {
    const at = this.#order.findIndex((key) => this.#free(key));
    if (at < 0) return undefined;
    const key = this.#order[at]!;
    const line = this.#lines.get(key)!;
    const waiting = line.shift()!;
    this.#size -= 1;
    this.#order.splice(at, 1);
    if (line.length === 0) this.#lines.delete(key);
    else this.#order.push(key);
    return waiting;
  }
}

export class JudgeQueue {
  readonly #runner: CodeRunner;
  readonly #concurrency: number;
  readonly #maxWaiting: number;
  readonly #waitMs: number;
  /** The content lane's own runner; null when it shares the learners'. */
  readonly #contentRunner: CodeRunner | null;
  /** Sharing the learners' runner: content's own client for it (a longer timeout), or theirs. */
  readonly #contentClient: CodeRunner;
  readonly #contentNone: boolean;
  readonly #contentConcurrency: number;
  readonly #contentMaxWaiting: number;
  readonly #contentWaitMs: number;
  readonly #contest = new RoundRobin();
  readonly #lanes: Record<"practice" | "content" | "proof", Waiting[]> = { practice: [], content: [], proof: [] };
  /** Keys given to programs without one: each its own turn. */
  #anonymous = 0;
  /** Slots in use on the learners' runner: theirs, and content's when it shares it. */
  #running = 0;
  #contentRunning = 0;
  #proofRunning = false;
  #served = { contest: 0, practice: 0, content: 0 };
  #refused = 0;
  #contentRefused = 0;
  #contestInRow = 0;

  constructor(runner: CodeRunner, options: JudgeOptions = {}) {
    this.#runner = runner;
    this.#concurrency = Math.max(1, Math.floor(options.concurrency ?? JUDGE_DEFAULTS.concurrency));
    this.#maxWaiting = Math.max(0, Math.floor(options.maxWaiting ?? JUDGE_DEFAULTS.maxWaiting));
    this.#waitMs = Math.max(1, options.waitMs ?? JUDGE_DEFAULTS.waitMs);
    const content = options.content ?? {};
    this.#contentRunner = content.runner ?? null;
    this.#contentClient = content.client ?? runner;
    this.#contentNone = content.runner === null;
    this.#contentConcurrency = Math.max(1, Math.floor(content.concurrency ?? (this.#contentRunner !== null ? CONTENT_LANE_DEFAULTS.concurrency : CONTENT_LANE_DEFAULTS.sharedConcurrency)));
    this.#contentMaxWaiting = Math.max(0, Math.floor(content.maxWaiting ?? CONTENT_LANE_DEFAULTS.maxWaiting));
    this.#contentWaitMs = Math.max(1, content.waitMs ?? CONTENT_LANE_DEFAULTS.waitMs);
  }

  /** Whether the content lane has a runner. */
  get contentReady(): boolean {
    return !this.#contentNone;
  }

  /** Content programs at once: how many items the upload's worker keeps in flight. */
  get contentConcurrency(): number {
    return this.#contentConcurrency;
  }

  /** What is running and waiting now, and what has been served and turned away since start. */
  stats() {
    return {
      concurrency: this.#concurrency,
      running: this.#running,
      waiting: { contest: this.#contest.length, practice: this.#lanes.practice.length, content: this.#lanes.content.length },
      served: { ...this.#served },
      refused: this.#refused,
      content: { concurrency: this.#contentConcurrency, running: this.#contentRunning, ownRunner: this.#contentRunner !== null, refused: this.#contentRefused },
    };
  }

  /**
   * Run a program in its lane, once it is its turn. `key` (the contest lane only): whose it is, an attempt; their
   * programs take turns with everyone else's and run one at a time.
   */
  async run(request: Parameters<CodeRunner["run"]>[0], lane: JudgeLane, key?: string): ReturnType<CodeRunner["run"]> {
    if (lane === "content") return this.#runContent(request);
    if (lane === "proof") return this.#runProof(request);
    const contestKey = lane === "contest" ? (key === undefined ? `\u0000${(this.#anonymous += 1)}` : `k:${key}`) : null;
    await this.#turn(lane, contestKey);
    this.#served[lane] += 1;
    try {
      return await this.#runner.run(request);
    } finally {
      this.#running -= 1;
      if (contestKey !== null) {
        const left = (this.#contest.running.get(contestKey) ?? 1) - 1;
        if (left > 0) this.#contest.running.set(contestKey, left);
        else this.#contest.running.delete(contestKey);
      }
      this.#next();
    }
  }

  async #runContent(request: Parameters<CodeRunner["run"]>[0]): ReturnType<CodeRunner["run"]> {
    if (this.#contentNone) throw new ContentLaneBusy("no_runner");
    await this.#contentTurn();
    this.#served.content += 1;
    try {
      return await (this.#contentRunner ?? this.#contentClient).run(request);
    } finally {
      this.#contentRunning -= 1;
      if (this.#contentRunner === null) this.#running -= 1;
      this.#next();
    }
  }

  async #runProof(request: Parameters<CodeRunner["run"]>[0]): ReturnType<CodeRunner["run"]> {
    if (this.#lanes.proof.length === 0 && this.#proofRoom()) this.#startProof();
    else if (this.#lanes.proof.length >= PROOF_LANE_DEFAULTS.maxWaiting) throw new ProofLaneBusy();
    else await this.#wait("proof", PROOF_LANE_DEFAULTS.waitMs, () => new ProofLaneBusy());
    try {
      return await this.#runner.run(request);
    } finally {
      this.#proofRunning = false;
      this.#running -= 1;
      this.#next();
    }
  }

  /** Whether a proof program may start now: none running, nobody waiting, and a slot left for the next learner. */
  #proofRoom(): boolean {
    return !this.#proofRunning && this.#free() && (this.#concurrency === 1 || this.#running + 1 < this.#concurrency);
  }

  #startProof(): void {
    this.#proofRunning = true;
    this.#running += 1;
  }

  /**
   * Turn a learner's program away now, as `run` would at once, when the queue has no room for it: before work the
   * caller would waste on it (a stored test set fetched from storage, test-sets.ts). One that finds room here may
   * still wait, and be turned away when its wait runs out.
   */
  refuseIfFull(): void {
    if (!this.#free() && this.#full()) {
      this.#refused += 1;
      throw new JudgeBusy("queue_full");
    }
  }

  /** A learners' slot is free and nobody waits for one. */
  #free(): boolean {
    return this.#running < this.#concurrency && this.#contest.length === 0 && this.#lanes.practice.length === 0;
  }

  /** The learners' queue holds as many as it may. */
  #full(): boolean {
    return this.#contest.length + this.#lanes.practice.length >= this.#maxWaiting;
  }

  /** Resolves when it is this program's turn; the slot is taken by then (and, in the contest lane, its key's turn). */
  #turn(lane: "contest" | "practice", key: string | null): Promise<void> {
    const keyFree = key === null || (this.#contest.running.get(key) ?? 0) === 0;
    if (this.#free() && keyFree) {
      this.#running += 1;
      if (key !== null) this.#contest.running.set(key, 1);
      return Promise.resolve();
    }
    if (this.#full()) {
      this.#refused += 1;
      return Promise.reject(new JudgeBusy("queue_full"));
    }
    const refuse = () => {
      this.#refused += 1;
      return new JudgeBusy("waited_too_long");
    };
    // Only practice comes without a key here: a contest program always has one (its own, when the caller gave none).
    return key === null ? this.#wait("practice", this.#waitMs, refuse) : this.#waitContest(key, refuse);
  }

  /** Wait in the contest lane under `key` until `#next` starts it, or give up after `waitMs`. */
  #waitContest(key: string, refuse: () => Error): Promise<void> {
    return new Promise<void>((resolve, reject) => {
      const waiting: Waiting = {
        start: () => {
          if (waiting.timer !== null) clearTimeout(waiting.timer);
          resolve();
        },
        timer: null,
      };
      waiting.timer = setTimeout(() => {
        if (this.#contest.remove(waiting)) reject(refuse());
      }, this.#waitMs);
      this.#contest.push(key, waiting);
      // A slot may be free while every program before it waits on its own key's: start what may start.
      this.#next();
    });
  }

  /** Whether a content program may start now: under the lane's own limit and, on the learners' runner, in a free slot no learner waits for. */
  #contentRoom(): boolean {
    if (this.#contentRunning >= this.#contentConcurrency) return false;
    if (this.#contentRunner !== null) return true;
    return this.#free();
  }

  #startContent(): void {
    this.#contentRunning += 1;
    if (this.#contentRunner === null) this.#running += 1;
  }

  #contentTurn(): Promise<void> {
    if (this.#lanes.content.length === 0 && this.#contentRoom()) {
      this.#startContent();
      return Promise.resolve();
    }
    if (this.#lanes.content.length >= this.#contentMaxWaiting) {
      this.#contentRefused += 1;
      return Promise.reject(new ContentLaneBusy("queue_full"));
    }
    return this.#wait("content", this.#contentWaitMs, () => {
      this.#contentRefused += 1;
      return new ContentLaneBusy("waited_too_long");
    });
  }

  /** Wait in a lane until `#next` starts it, or give up after `waitMs`. */
  #wait(lane: "practice" | "content" | "proof", waitMs: number, refuse: () => Error): Promise<void> {
    return new Promise<void>((resolve, reject) => {
      const waiting: Waiting = {
        start: () => {
          if (waiting.timer !== null) clearTimeout(waiting.timer);
          resolve();
        },
        timer: null,
      };
      waiting.timer = setTimeout(() => {
        const queue = this.#lanes[lane];
        const at = queue.indexOf(waiting);
        if (at < 0) return;
        queue.splice(at, 1);
        reject(refuse());
      }, waitMs);
      this.#lanes[lane].push(waiting);
    });
  }

  #next(): void {
    // Learners first: a contest's, in turns, with practice's share.
    while (this.#running < this.#concurrency) {
      const contestReady = this.#contest.ready;
      const practiceTurn = this.#lanes.practice.length > 0 && (!contestReady || this.#contestInRow >= CONTEST_SHARE);
      const waiting = practiceTurn ? this.#lanes.practice.shift() : this.#contest.shift();
      if (waiting === undefined) break;
      this.#contestInRow = practiceTurn ? 0 : this.#contestInRow + 1;
      this.#running += 1;
      if (waiting.key !== undefined) this.#contest.running.set(waiting.key, (this.#contest.running.get(waiting.key) ?? 0) + 1);
      waiting.start();
    }
    // Then the questions on accepted code, and content, in whatever room is left.
    if (this.#lanes.proof.length > 0 && this.#proofRoom()) {
      this.#startProof();
      this.#lanes.proof.shift()!.start();
    }
    while (this.#lanes.content.length > 0 && this.#contentRoom()) {
      this.#startContent();
      this.#lanes.content.shift()!.start();
    }
  }
}
