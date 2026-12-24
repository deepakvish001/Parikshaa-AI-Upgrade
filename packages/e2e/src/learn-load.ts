import { readFileSync } from "node:fs";
import { parseArgs } from "node:util";
import { pathToFileURL } from "node:url";
import { hashPassword } from "@parikshaa/api";
import { startServer, type Server } from "./harness.js";
import { seedLearnSite } from "./learn-site.js";

/**
 * Load: an evening of study. Signed-in learners go round Learn's pages: Aaj, their course, a lesson, a quiz handed in,
 * a search. Each page asks what Learn asks for it (packages/web/src/learn), all at once, as a browser does; an action is
 * as slow as its last answer. Prints p50, p95 and the errors of each action, and fails on any error, or on a p95 over
 * `--p95`.
 *
 *   npm run learn-load -w @parikshaa/e2e -- [--learners 100] [--minutes 1] [--spread 10] [--p95 1500] [--requests]
 *     its own server on this machine, with a site of its own (learn-site.ts) in the e2e database, which it empties first;
 *     `--spread`: they arrive over so many seconds; `--think`: about how long each stays on a page, in ms;
 *     `--requests` prints each request's numbers as well
 *
 *   npm run learn-load -w @parikshaa/e2e -- --target https://learn.example.org --host learn.example.org --site demo --tokens sessions.txt
 *     a server that is up. Anything but this machine is refused unless `--host` names the same host. It makes nobody an
 *     account: `--tokens` is a file with a session (pl_…) a line, one a learner. It writes what learners write: quiz
 *     answers, the day's check-in. Never aim it at production.
 *
 * One machine plays everyone (and, on its own, runs the server and the database), so the numbers are a floor for what a
 * deployment does, not a ceiling. A search is limited by address and everyone here has one, so the searches are spaced
 * to stay under that limit; a 429 is an error here.
 */

const LOCAL = new Set(["localhost", "127.0.0.1", "[::1]"]);

/** Why a target may not be loaded; null when it may. */
export function refusalFor(target: string, host: string | undefined): string | null {
  let url: URL;
  try {
    url = new URL(target);
  } catch {
    return `"${target}" is not an address`;
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") return `"${target}" is not a web address`;
  if (LOCAL.has(url.hostname) || url.hostname === host) return null;
  return `${url.hostname} is not this machine. Name it to load it all the same: --host ${url.hostname}`;
}

export interface Sample {
  readonly action: string;
  readonly ms: number;
  /** "503 GET /home": what went wrong; empty when every answer was right. */
  readonly errors: readonly string[];
}

export function percentile(values: readonly number[], p: number): number {
  const sorted = [...values].sort((a, b) => a - b);
  return sorted.length === 0 ? 0 : sorted[Math.min(sorted.length - 1, Math.ceil((p / 100) * sorted.length) - 1)]!;
}

/** The table, one line an action, in the order they were first done. */
export function report(samples: readonly Sample[]): string {
  const actions = [...new Set(samples.map((s) => s.action))];
  const row = (cells: readonly (string | number)[]) => String(cells[0]).padEnd(Math.max(14, ...actions.map((a) => a.length + 1))) + cells.slice(1).map((c) => String(c).padStart(9)).join("");
  const lines = [row(["action", "times", "p50 ms", "p95 ms", "max ms", "errors"])];
  for (const action of actions) {
    const of = samples.filter((s) => s.action === action);
    const ms = of.map((s) => s.ms);
    lines.push(row([action, of.length, ...[50, 95, 100].map((p) => Math.round(percentile(ms, p))), of.filter((s) => s.errors.length > 0).length]));
  }
  const errors = new Map<string, number>();
  for (const e of samples.flatMap((s) => s.errors)) errors.set(e, (errors.get(e) ?? 0) + 1);
  for (const [e, n] of [...errors].sort((a, b) => b[1] - a[1]).slice(0, 10)) lines.push(`  ${n} × ${e}`);
  return lines.join("\n");
}

const pause = (ms: number) => new Promise((r) => setTimeout(r, ms));
const T = "textLang=en";
/** What the shell asks on any page's load. */
const SHELL = ["/learn-config", "/me", "/plus", "/announcement", "/streak", "/account/preferences", `/catalog?${T}`];
const WORDS = ["array", "queue", "lesson", "sort", "tree", "search"];

interface Course {
  readonly track: string;
  readonly course: string | null;
  readonly lessons: readonly { readonly slug: string; readonly quiz: readonly string[] }[];
}

class Player {
  constructor(
    readonly base: string,
    readonly token: string,
    readonly samples: Sample[],
    readonly requests: Sample[] = [],
  ) {}

  async #ask(method: string, path: string, body?: unknown): Promise<{ readonly error: string | null; readonly body: unknown }> {
    // A slug is not a kind of failure.
    const name = `${method} ${path.split("?")[0]!.replace(/\/(lessons|tracks|courses)\/[a-z0-9-]+/, "/$1/…").replace(/\/lesson\/.+/, "/lesson/…")}`;
    const start = performance.now();
    const answered = (error: string | null, body: unknown) => {
      this.requests.push({ action: name, ms: performance.now() - start, errors: error === null ? [] : [error] });
      return { error, body };
    };
    try {
      const res = await fetch(`${this.base}${path}`, { method, headers: { authorization: `Bearer ${this.token}`, ...(body === undefined ? {} : { "content-type": "application/json" }) }, ...(body === undefined ? {} : { body: JSON.stringify(body) }) });
      const text = await res.text();
      return res.ok ? answered(null, text === "" ? null : (JSON.parse(text) as unknown)) : answered(`${res.status} ${name}`, null);
    } catch (error) {
      return answered(`${error instanceof Error ? error.name : "failed"} ${name}`, null);
    }
  }

  /** A page's reads, all at once; its body in their order. */
  async does(action: string, paths: readonly string[], send?: { readonly path: string; readonly body: unknown }): Promise<void> {
    const start = performance.now();
    const answers = await Promise.all([...paths.map((p) => this.#ask("GET", p)), ...(send === undefined ? [] : [this.#ask("POST", send.path, send.body)])]);
    this.samples.push({ action, ms: performance.now() - start, errors: answers.flatMap((a) => (a.error === null ? [] : [a.error])) });
  }

  async read<R>(path: string): Promise<R | null> {
    return (await this.#ask("GET", path)).body as R | null;
  }
}

/** The course on show: its first forty lessons, each with its quiz's questions. */
async function courseOf(player: Player): Promise<Course> {
  const { courses = [] } = (await player.read<{ courses: { slug: string; track: string | null }[] }>(`/catalog?${T}`)) ?? {};
  const tracks = (await player.read<{ tracks: { slug: string }[] }>(`/tracks?${T}`))?.tracks ?? [];
  const on = courses.find((c) => c.track !== null && tracks.some((t) => t.slug === c.track));
  const track = on?.track ?? tracks[0]?.slug;
  if (track === undefined) throw new Error("The site has no course to study");
  const view = await player.read<{ modules: { items: { kind: string; slug: string; locked: boolean }[] }[] }>(`/tracks/${track}?${T}`);
  const slugs = (view?.modules ?? []).flatMap((m) => m.items.filter((i) => i.kind === "lesson" && !i.locked).map((i) => i.slug)).slice(0, 40);
  const lessons = await Promise.all(slugs.map(async (slug) => ({ slug, quiz: ((await player.read<{ quiz: { slug: string }[] }>(`/lessons/${slug}?${T}&embeds=1`))?.quiz ?? []).map((q) => q.slug) })));
  if (lessons.length === 0) throw new Error(`The course ${track} has no open lesson`);
  return { track, course: on?.slug ?? null, lessons };
}

/** One learner's evening: round and round until the time is up, a few seconds (`thinkMs`) on each page. */
async function evening(player: Player, course: Course, n: number, until: number, { thinkMs, spreadMs }: { readonly thinkMs: number; readonly spreadMs: number }, search: () => Promise<boolean>): Promise<void> {
  const think = () => pause(thinkMs * (0.5 + Math.random()));
  await pause(Math.random() * spreadMs);
  await player.does("Aaj, first", [...SHELL, "/home", "/companies/targets", "/contests", "/proctored-contests", "/topics", "/progress", `/planner?${T}`]);
  for (let i = n; Date.now() < until; i += 1) {
    const lesson = course.lessons[i % course.lessons.length]!;
    await think();
    await player.does("Course", [`/tracks/${course.track}?${T}`, ...(course.course === null ? [] : [`/catalog/courses/${course.course}?${T}`])]);
    await think();
    await player.does("Lesson", [`/lessons/${lesson.slug}?${T}&embeds=1`, `/notes/lesson/${lesson.slug}`, `/tracks/${course.track}?${T}`]);
    if (lesson.quiz.length > 0) {
      await think();
      await player.does("Quiz", [], { path: `/lessons/${lesson.slug}/quiz`, body: { answers: Object.fromEntries(lesson.quiz.map((q) => [q, String(Math.floor(Math.random() * 2))])) } });
    }
    await think();
    if (await search()) await player.does("Search", [`/search?q=${WORDS[i % WORDS.length]!}&${T}`]);
    await think();
    await player.does("Aaj", ["/home", "/streak", "/progress", `/planner?${T}`]);
  }
}

async function main(): Promise<void> {
  const { values } = parseArgs({
    options: {
      target: { type: "string" },
      host: { type: "string" },
      site: { type: "string" },
      tokens: { type: "string" },
      learners: { type: "string", default: "100" },
      minutes: { type: "string", default: "1" },
      think: { type: "string", default: "2000" },
      spread: { type: "string", default: "10" },
      p95: { type: "string", default: "0" },
      requests: { type: "boolean", default: false },
    },
  });
  const learners = Number.parseInt(values.learners, 10);
  const minutes = Number.parseFloat(values.minutes);
  const limit = Number.parseInt(values.p95, 10);
  if (!(learners >= 1 && learners <= 5000) || !(minutes > 0 && minutes <= 60)) throw new Error("--learners is 1 to 5000, --minutes up to 60");
  const why = values.target === undefined ? null : refusalFor(values.target, values.host);
  if (why !== null) throw new Error(why);
  if (values.target !== undefined && (values.site === undefined || values.tokens === undefined)) throw new Error("--target needs --site and --tokens: a file with a learner's session a line");

  let server: Server | null = null;
  try {
    let base: string;
    let tokens: readonly string[];
    if (values.target === undefined) {
      server = await startServer({ port: 4220, reset: true });
      const seeded = Date.now();
      const made = await seedLearnSite(server.base, hashPassword, { learners });
      process.stdout.write(`a site with ${made.lessons.length} lessons and ${learners} learners, made in ${((Date.now() - seeded) / 1000).toFixed(1)} s\n`);
      base = `${server.base}/practice/${made.site}`;
      tokens = made.learners.map((l) => l.token);
    } else {
      base = `${values.target.replace(/\/+$/, "")}/api/practice/${values.site!}`;
      tokens = readFileSync(values.tokens!, "utf8").split(/\s+/).filter((t) => t.startsWith("pl_"));
      if (tokens.length < learners) throw new Error(`${values.tokens!} has ${tokens.length} sessions for ${learners} learners`);
    }
    const samples: Sample[] = [];
    const requests: Sample[] = [];
    const course = await courseOf(new Player(base, tokens[0]!, samples));
    // 50 a minute from this address, under the API's 60.
    let next = 0;
    const search = async () => {
      if (Date.now() < next) return false;
      next = Date.now() + 1_200;
      return true;
    };
    process.stdout.write(`learn-load: ${learners} learners, ${minutes} min, ${new URL(base).host}\n`);
    const start = Date.now();
    await Promise.all(tokens.slice(0, learners).map((token, n) => evening(new Player(base, token, samples, requests), course, n, start + minutes * 60_000, { thinkMs: Number.parseInt(values.think, 10), spreadMs: Number.parseFloat(values.spread) * 1000 }, search)));
    const took = (Date.now() - start) / 1000;
    process.stdout.write(`${report(samples)}\n${samples.length} actions in ${took.toFixed(0)} s (${(samples.length / took).toFixed(1)} a second)\n`);
    if (values.requests) process.stdout.write(`\n${report([...requests].sort((a, b) => a.action.localeCompare(b.action)))}\n`);
    const failed = samples.filter((s) => s.errors.length > 0).length;
    const slow = limit === 0 ? [] : [...new Set(samples.map((s) => s.action))].filter((a) => percentile(samples.filter((s) => s.action === a).map((s) => s.ms), 95) > limit);
    if (slow.length > 0) process.stdout.write(`p95 over ${limit} ms: ${slow.join(", ")}\n`);
    process.exitCode = failed > 0 || slow.length > 0 ? 1 : 0;
  } finally {
    await server?.stop();
  }
}

if (process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error: unknown) => {
    process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
    process.exitCode = 1;
  });
}
