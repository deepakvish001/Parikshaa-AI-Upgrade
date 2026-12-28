#!/usr/bin/env node
/**
 * Staging's catalogue sweep (T1 of docs/learn/launch/STAGING-ACCEPTANCE.md):
 * every item of the course, through the API, as a signed-out learner reads it,
 * held against the course the repository has (content/launch/S0–S5).
 *
 *   node scripts/staging-sweep.mjs [--base https://staging.parikshaa.org] [--site demo] [--track dsa-cp]
 *                                  [--concurrency 6] [--out sweep.json] [--chrome <path>] [--node]
 *
 * It reads only. By default it drives a headless Chromium (playwright-core,
 * `npx playwright install chromium`, or --chrome / STAGING_CHROME for one already
 * on the machine) and fetches from a page on the site, as a learner's browser
 * does: Vercel may put a browser check in front of the site that a bare HTTP
 * client cannot pass. --node fetches from Node instead.
 *
 * The staging suite's T1 (packages/e2e/staging/catalogue.staging.ts) runs the
 * same `sweep()` from its own browser page, one test per check. Exit 0 when
 * every check passed (a check still waiting on its lane is not a failure),
 * 1 when any failed, 2 on bad usage.
 */

import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

/** The course's stages: every S folder of content/launch, so a new stage is checked the day it is written. */
const stagesOf = (root) => {
  const base = join(root, "content/launch");
  return existsSync(base) ? readdirSync(base).filter((name) => /^S\d+$/.test(name)).sort((a, b) => Number(a.slice(1)) - Number(b.slice(1))) : [];
};
const HINGLISH = "hi-Latn";
/** A dry run's marker line, which publishing removes (142p): `// viz:` or `# viz:`. */
const VIZ = /^[ \t]*(?:\/\/|#)[ \t]*viz:/m;

/**
 * @typedef {{ status: number, ms: number, body: any }} Got
 * @typedef {(path: string) => Promise<Got>} Get
 * @typedef {{ name: string, state: "pass" | "fail" | "waiting", detail: string, failures: string[], numbers: Record<string, number | string> }} Check
 */

/**
 * What staging should serve: the course in content/launch. A problem kept for a stage test or a contest (`reserved`)
 * is not part of the course until its test is taken, so it is left out (T4 checks that it does not open).
 */
export function expectedFromRepo(root, track = "dsa-cp") {
  const lessons = [];
  const problems = [];
  const handsOn = [];
  const modules = new Set();
  const isDir = (p) => existsSync(p) && statSync(p).isDirectory();
  for (const stage of stagesOf(root)) {
    const base = join(root, "content/launch", stage);
    if (!isDir(base)) continue;
    const manifest = join(base, "manifest.json");
    if (existsSync(manifest)) {
      for (const t of JSON.parse(readFileSync(manifest, "utf8")).manifest?.tracks ?? []) {
        if (t.slug === track) for (const m of t.modules ?? []) modules.add(typeof m === "string" ? m : m.title);
      }
    }
    for (const chapter of readdirSync(base).sort()) {
      const lessonFile = join(base, chapter, "lesson/item.json");
      if (existsSync(lessonFile)) {
        const item = JSON.parse(readFileSync(lessonFile, "utf8"));
        // A section's dry run is a document the lesson serves in its `visuals` (lane 3A); a table stays a table in the
        // body, with no document (coordinator, 8 Dec 2026): 112 of S0-S5's 126 section visuals.
        const visuals = (item.sections ?? []).filter((s) => s?.visual !== undefined && s.visual !== null && s.visual.kind !== "table").length;
        lessons.push({ stage, slug: item.slug, quiz: (item.quiz ?? []).length, visuals });
        for (const h of item.hands_on ?? []) handsOn.push({ stage, slug: `${item.slug}-${h.id}` });
      }
      const dir = join(base, chapter, "problems");
      if (!isDir(dir)) continue;
      for (const name of readdirSync(dir).sort()) {
        const file = join(dir, name, "item.json");
        if (!existsSync(file)) continue;
        const item = JSON.parse(readFileSync(file, "utf8"));
        if (item.reserved === true) continue;
        // Its dry runs come with the editorial, which a signed-out reader never gets (T4 checks they stay away). Each is
        // served once its trace builds (the visuals command; T3 checks the ones it opens): ~28 of S0-S5's 1,672 do not
        // yet (CONTENT-TODO Kaam 3, the owner's), and show their alt text.
        problems.push({ stage, slug: item.slug, visuals: Array.isArray(item.visuals) ? item.visuals.filter((v) => v?.kind !== "scene").length : 0 });
      }
    }
  }
  return { lessons, problems, handsOn, modules: modules.size };
}

/** Map with at most `limit` in flight, in order. */
async function pool(items, limit, work) {
  const out = new Array(items.length);
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, async () => {
      while (next < items.length) {
        const i = next++;
        out[i] = await work(items[i], i);
      }
    }),
  );
  return out;
}

const quantile = (sorted, q) => (sorted.length === 0 ? 0 : sorted[Math.min(sorted.length - 1, Math.floor(q * sorted.length))]);
const cap = (list, n = 25) => (list.length <= n ? list : [...list.slice(0, n), `… and ${list.length - n} more`]);

/**
 * The sweep. `get(path)` fetches a path on the site (`/api/practice/…`) and
 * returns its status, time and parsed JSON body. Returns the report: every
 * check with its state, numbers and (capped) failures.
 *
 * A check whose lane is not on staging yet is "waiting": Hinglish until the API
 * answers ?textLang= (1A + 1B), visuals until a lesson serves them (3A),
 * pictures until any are served (2H + 3B). `expectHinglish` and
 * `expectVisuals` (STAGING_EXPECT_HINGLISH=1, STAGING_EXPECT_VISUALS=1) make
 * them required.
 *
 * @param {{ get: Get, site?: string, track?: string, concurrency?: number, root: string, expectHinglish?: boolean, expectVisuals?: boolean, log?: (line: string) => void }} options
 */
export async function sweep(options) {
  const { get, root } = options;
  const site = options.site ?? "demo";
  const track = options.track ?? "dsa-cp";
  const concurrency = options.concurrency ?? 6;
  const log = options.log ?? (() => {});
  const startedAt = new Date().toISOString();
  const started = Date.now();
  const api = (path) => `/api/practice/${site}${path}`;
  /** @type {Check[]} */
  const checks = [];
  const check = (name, state, detail, failures = [], numbers = {}) => checks.push({ name, state, detail, failures: cap(failures), numbers });
  const expected = expectedFromRepo(root, track);
  const expectedItems = expected.lessons.length + expected.problems.length + expected.handsOn.length;

  // --- the course ---------------------------------------------------------------
  const tracks = await get(api("/tracks"));
  const listed = (tracks.body?.tracks ?? []).some((t) => t.slug === track);
  const course = await get(api(`/tracks/${track}`));
  const modules = course.body?.modules ?? [];
  const live = modules.flatMap((m) => m.items ?? []);
  const locked = live.filter((i) => i.locked === true).map((i) => i.slug);
  check(
    "track",
    listed && course.status === 200 && modules.length === expected.modules && live.length === expectedItems && locked.length === 0 ? "pass" : "fail",
    `${track}: listed ${listed}, ${modules.length} modules (repo ${expected.modules}), ${live.length} items (repo ${expectedItems}), ${locked.length} locked (launch is free: 0)`,
    [...(listed ? [] : [`${track} is not in /tracks`]), ...(course.status === 200 ? [] : [`/tracks/${track} answered ${course.status}`]), ...locked.map((s) => `locked: ${s}`)],
    { modules: modules.length, items: live.length, lessons: live.filter((i) => i.kind === "lesson").length, problems: live.filter((i) => i.kind === "problem").length, locked: locked.length },
  );

  // --- the same items as the repository ------------------------------------------
  const kindOf = new Map(live.map((i) => [i.slug, i.kind]));
  const missing = [];
  const wrongKind = [];
  for (const l of expected.lessons) if (!kindOf.has(l.slug)) missing.push(`lesson ${l.stage}/${l.slug}`);
  else if (kindOf.get(l.slug) !== "lesson") wrongKind.push(`${l.slug}: ${kindOf.get(l.slug)}, not lesson`);
  for (const p of [...expected.problems, ...expected.handsOn]) if (!kindOf.has(p.slug)) missing.push(`problem ${p.stage}/${p.slug}`);
  else if (kindOf.get(p.slug) !== "problem") wrongKind.push(`${p.slug}: ${kindOf.get(p.slug)}, not problem`);
  const known = new Set([...expected.lessons, ...expected.problems, ...expected.handsOn].map((x) => x.slug));
  const extra = live.filter((i) => !known.has(i.slug)).map((i) => `${i.kind} ${i.slug}`);
  check(
    "repo-live",
    missing.length + wrongKind.length + extra.length === 0 ? "pass" : "fail",
    `${expected.lessons.length} lessons, ${expected.problems.length} DSA problems and ${expected.handsOn.length} hands-on in the repository; ${missing.length} not live, ${extra.length} live but not in the repository, ${wrongKind.length} of another kind`,
    [...missing.map((m) => `not live: ${m}`), ...extra.map((e) => `not in the repository: ${e}`), ...wrongKind],
    { repoLessons: expected.lessons.length, repoProblems: expected.problems.length, repoHandsOn: expected.handsOn.length, missing: missing.length, extra: extra.length },
  );

  // --- every item --------------------------------------------------------------
  log(`fetching ${live.length} items, ${concurrency} at a time`);
  let done = 0;
  const fetched = await pool(live, concurrency, async (item) => {
    const path = item.kind === "lesson" ? api(`/lessons/${encodeURIComponent(item.slug)}`) : api(`/problems/${encodeURIComponent(item.slug)}`);
    const got = await get(path);
    done += 1;
    if (done % 250 === 0) log(`  ${done}/${live.length}`);
    return { item, path, got };
  });
  const failed = fetched.filter((f) => f.got.status !== 200 || f.got.body === null).map((f) => `${f.got.status} ${f.path}`);
  const times = fetched.map((f) => f.got.ms).sort((a, b) => a - b);
  check("items", failed.length === 0 && live.length > 0 ? "pass" : "fail", `${live.length - failed.length}/${live.length} items answered 200 with JSON`, failed, {
    ok: live.length - failed.length,
    p50ms: Math.round(quantile(times, 0.5)),
    p95ms: Math.round(quantile(times, 0.95)),
    maxms: Math.round(times.at(-1) ?? 0),
  });

  const lessons = fetched.filter((f) => f.item.kind === "lesson" && f.got.body !== null);
  const problems = fetched.filter((f) => f.item.kind === "problem" && f.got.body !== null);

  // --- lessons and their quiz ------------------------------------------------------
  const quizOf = new Map(expected.lessons.map((l) => [l.slug, l.quiz]));
  const lessonFaults = [];
  let quiz = 0;
  let tables = 0;
  for (const { item, got } of lessons) {
    const body = typeof got.body.body === "string" ? got.body.body : "";
    if (body.trim() === "") lessonFaults.push(`${item.slug}: empty body`);
    if (got.body.locked === true) lessonFaults.push(`${item.slug}: locked`);
    const n = Array.isArray(got.body.quiz) ? got.body.quiz.length : 0;
    quiz += n;
    if (quizOf.has(item.slug) && quizOf.get(item.slug) !== n) lessonFaults.push(`${item.slug}: ${n} quiz questions, the repository has ${quizOf.get(item.slug)}`);
    tables += (body.match(/^\|.*\|[ \t]*\n\|[ \t:|-]+\|[ \t]*$/gm) ?? []).length;
  }
  const repoQuiz = expected.lessons.reduce((sum, l) => sum + l.quiz, 0);
  check("lessons", lessonFaults.length === 0 && quiz === repoQuiz ? "pass" : "fail", `${lessons.length} lessons with a body; ${quiz} quiz questions (repository ${repoQuiz}); ${tables} Markdown tables in their bodies`, lessonFaults, {
    lessons: lessons.length,
    quiz,
    tables,
  });

  // --- problems: a question, and the editorial locked to a signed-out reader ---------------
  const problemFaults = [];
  for (const { item, got } of problems) {
    const q = got.body.question;
    if (q === null || typeof q !== "object" || typeof q.stem !== "string" || q.stem.trim() === "") problemFaults.push(`${item.slug}: no question`);
    if (got.body.editorialLocked !== true || got.body.editorial !== null) problemFaults.push(`${item.slug}: editorial open to a signed-out reader`);
  }
  check("problems", problemFaults.length === 0 ? "pass" : "fail", `${problems.length} problems with a question; editorial locked for a signed-out reader on every one`, problemFaults, { problems: problems.length });

  // --- no dry-run markers left (142p) ---------------------------------------------------
  const viz = [];
  for (const { item, got } of lessons) if (VIZ.test(got.body.body ?? "")) viz.push(`lesson ${item.slug}`);
  for (const { item, got } of problems) if (VIZ.test(JSON.stringify(got.body.question ?? {}).replaceAll("\\n", "\n"))) viz.push(`problem ${item.slug}`);
  check("viz", viz.length === 0 ? "pass" : "fail", `${viz.length} items still show a // viz: or # viz: line (lesson bodies and problem statements; editorials are locked here)`, viz, { viz: viz.length });

  // --- both reading languages (1A writes them, 1B serves them on ?textLang=) ----------------
  // The API names an item's languages only when a reading language is asked for (lane 1B: `textLanguage` and
  // `textLanguages` with ?textLang= alone; without it the answer stays as it was), so every item is asked in
  // Hinglish. An answer without `textLanguage` is an API from before 1B: the check waits, after a few items.
  const text = (f, body) => JSON.stringify(f.item.kind === "lesson" ? (body?.body ?? null) : (body?.question?.stem ?? null));
  const readable = fetched.filter((f) => f.got.status === 200 && f.got.body !== null);
  const probe = await pool(readable.slice(0, 5), concurrency, async (f) => ({ f, hg: await get(`${f.path}?textLang=${HINGLISH}`) }));
  const knowsTextLang = probe.some(({ hg }) => typeof hg.body?.textLanguage === "string");
  if (!knowsTextLang && options.expectHinglish !== true) {
    check("hinglish", "waiting", `The API does not serve ?textLang= yet (no textLanguage in its answer): Hinglish is served once lanes 1A and 1B are on staging`, [], { hinglish: 0 });
  } else {
    const rest = await pool(readable.slice(probe.length), concurrency, async (f) => ({ f, hg: await get(`${f.path}?textLang=${HINGLISH}`) }));
    const hgFaults = [];
    let served = 0;
    for (const { f, hg } of [...probe, ...rest]) {
      if (hg.status !== 200 || hg.body === null) hgFaults.push(`${hg.status} ${f.path}?textLang=${HINGLISH}`);
      else if (typeof hg.body.textLanguage !== "string") hgFaults.push(`${f.item.slug}: ?textLang=${HINGLISH} answered without textLanguage (the API predates lane 1B)`);
      else if (!(hg.body.textLanguages ?? []).includes(HINGLISH)) hgFaults.push(`no Hinglish: ${f.item.kind} ${f.item.slug} (has ${(hg.body.textLanguages ?? []).join(", ") || "nothing named"})`);
      else if (hg.body.textLanguage !== HINGLISH) hgFaults.push(`${f.item.slug}: asked for Hinglish, served ${hg.body.textLanguage}`);
      else if (text(f, hg.body) === text(f, f.got.body)) hgFaults.push(`${f.item.slug}: the Hinglish text is the English one`);
      else served += 1;
    }
    // English asked for is the plain answer's text (every launch item is written in English), on one item in 20.
    const enSample = readable.filter((_, i) => i % 20 === 0);
    for (const { f, en } of await pool(enSample, concurrency, async (f) => ({ f, en: await get(`${f.path}?textLang=en`) }))) {
      if (en.status !== 200 || en.body === null) hgFaults.push(`${en.status} ${f.path}?textLang=en`);
      else if (en.body.textLanguage !== "en" || text(f, en.body) !== text(f, f.got.body)) hgFaults.push(`${f.item.slug}: ?textLang=en is not the English text (served ${en.body.textLanguage ?? "nothing named"})`);
    }
    check("hinglish", hgFaults.length === 0 && served === readable.length ? "pass" : "fail", `${served}/${fetched.length} items served in Hinglish on ?textLang=${HINGLISH}; ?textLang=en the English text on ${enSample.length} of them`, hgFaults, {
      hinglish: served,
      englishChecked: enSample.length,
    });
  }

  // --- dry-run documents (3A): every lesson serves its sections' dry runs ----------------------
  // §9 T1 (coordinator, 8 Dec 2026): 112 lesson dry runs (the 14 tables stay tables, with no document) + one a problem
  // whose trace builds (~1,644 of 1,672). A problem's come with its editorial, locked here (T4 holds them back, T3
  // sees them once solved): counted from the repo.
  const visualsOf = new Map(expected.lessons.map((l) => [l.slug, l.visuals]));
  const repoLessonVisuals = expected.lessons.reduce((sum, l) => sum + l.visuals, 0);
  const repoProblemVisuals = expected.problems.reduce((sum, p) => sum + p.visuals, 0);
  // Served: some lesson's visuals[] has a document. An empty visuals[] (lane 2C's views, before 3A fills
  // content_visuals) is not yet serving: "waiting", unless STAGING_EXPECT_VISUALS=1.
  const servesVisuals = lessons.some(({ got }) => Array.isArray(got.body.visuals) && got.body.visuals.length > 0);
  let lessonVisuals = 0;
  for (const { got } of lessons) lessonVisuals += Array.isArray(got.body.visuals) ? got.body.visuals.length : 0;
  const visualNumbers = { lessonVisuals, repoLessonVisuals, repoProblemVisuals, repoVisuals: repoLessonVisuals + repoProblemVisuals };
  if (!servesVisuals && options.expectVisuals !== true) {
    check("visuals", "waiting", `No lesson serves its visuals yet (visuals[] absent or empty): ${repoLessonVisuals} lesson and ${repoProblemVisuals} editorial documents in the repository come with lane 3A`, [], visualNumbers);
  } else {
    const visualFaults = [];
    for (const { item, got } of lessons) {
      const want = visualsOf.get(item.slug) ?? 0;
      const have = Array.isArray(got.body.visuals) ? got.body.visuals.length : 0;
      if (have !== want) visualFaults.push(`${item.slug}: ${have} visuals served, the repository has ${want}`);
    }
    check("visuals", visualFaults.length === 0 ? "pass" : "fail", `${lessonVisuals}/${repoLessonVisuals} lesson visuals served (of the repository's ${repoLessonVisuals + repoProblemVisuals}, with ${repoProblemVisuals} in editorials)`, visualFaults, visualNumbers);
  }

  // --- pictures (2H/3B): every reference answers ----------------------------------------------
  const media = [];
  for (const { item, got } of fetched) {
    for (const m of Array.isArray(got.body?.media) ? got.body.media : []) if (typeof m?.url === "string") media.push({ item: item.slug, url: m.url });
  }
  if (media.length === 0) {
    check("media", "waiting", "No pictures are served yet (media[]): they come with lanes 2H and 3B", [], { media: 0 });
  } else {
    const broken = (await pool(media, concurrency, async (m) => ({ m, got: await get(m.url) }))).filter(({ got }) => got.status !== 200).map(({ m, got }) => `${got.status} ${m.url} (${m.item})`);
    check("media", broken.length === 0 ? "pass" : "fail", `${media.length - broken.length}/${media.length} pictures answer 200`, broken, { media: media.length });
  }

  return { base: options.base ?? null, site, track, startedAt, durationMs: Date.now() - started, checks };
}

// --- the command line ----------------------------------------------------------------

async function main(argv) {
  const args = { base: process.env.STAGING_URL || "https://staging.parikshaa.org", site: "demo", track: "dsa-cp", concurrency: 6, out: "", chrome: process.env.STAGING_CHROME || "", node: false };
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === "--node") args.node = true;
    else if (["--base", "--site", "--track", "--concurrency", "--out", "--chrome"].includes(a) && argv[i + 1] !== undefined) args[a.slice(2)] = argv[++i];
    else {
      process.stderr.write("usage: node scripts/staging-sweep.mjs [--base URL] [--site demo] [--track dsa-cp] [--concurrency 6] [--out report.json] [--chrome PATH] [--node]\n");
      return 2;
    }
  }
  const base = String(args.base).replace(/\/+$/, "");
  const root = join(dirname(fileURLToPath(import.meta.url)), "..");
  let browser = null;
  /** @type {Get} */
  let get;
  if (args.node) {
    get = async (path) => {
      const start = performance.now();
      for (let attempt = 0; ; attempt += 1) {
        try {
          const r = await fetch(base + path, { headers: { accept: "application/json" } });
          const text = await r.text();
          if (r.status >= 502 && attempt < 2) continue;
          let body = null;
          try {
            body = (r.headers.get("content-type") ?? "").includes("json") ? JSON.parse(text) : null;
          } catch {}
          return { status: r.status, ms: performance.now() - start, body };
        } catch (error) {
          if (attempt >= 2) return { status: 0, ms: performance.now() - start, body: null };
        }
      }
    };
  } else {
    const { chromium } = await import("playwright-core");
    browser = await chromium.launch(args.chrome === "" ? {} : { executablePath: args.chrome });
    const page = await browser.newPage();
    await page.goto(`${base}/api/health`);
    for (let i = 0; i < 60; i += 1) {
      const ok = await page.evaluate(async () => (await fetch("/api/health", { cache: "no-store" }).catch(() => null))?.ok === true);
      if (ok) break;
      await page.waitForTimeout(1000);
    }
    get = (path) =>
      page.evaluate(async (url) => {
        const start = performance.now();
        for (let attempt = 0; ; attempt += 1) {
          try {
            const r = await fetch(url, { cache: "no-store" });
            const text = await r.text();
            if (r.status >= 502 && attempt < 2) continue;
            let body = null;
            try {
              body = (r.headers.get("content-type") ?? "").includes("json") ? JSON.parse(text) : null;
            } catch {}
            return { status: r.status, ms: performance.now() - start, body };
          } catch {
            if (attempt >= 2) return { status: 0, ms: performance.now() - start, body: null };
          }
        }
      }, path);
  }
  try {
    const report = await sweep({ get, base, site: args.site, track: args.track, concurrency: Number(args.concurrency), root, expectHinglish: process.env.STAGING_EXPECT_HINGLISH === "1", expectVisuals: process.env.STAGING_EXPECT_VISUALS === "1", log: (l) => process.stderr.write(`${l}\n`) });
    if (args.out !== "") writeFileSync(args.out, `${JSON.stringify(report, null, 2)}\n`);
    for (const c of report.checks) {
      const mark = c.state === "pass" ? "✓" : c.state === "waiting" ? "…" : "✗";
      process.stdout.write(`${mark} ${c.name}: ${c.detail}\n`);
      for (const f of c.failures) process.stdout.write(`    ${f}\n`);
    }
    process.stdout.write(`\n${report.checks.filter((c) => c.state === "fail").length} failed, ${report.checks.filter((c) => c.state === "waiting").length} waiting, in ${Math.round(report.durationMs / 1000)} s\n`);
    return report.checks.some((c) => c.state === "fail") ? 1 : 0;
  } finally {
    await browser?.close();
  }
}

if (process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = await main(process.argv.slice(2));
}
