import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { parse } from "yaml";

/**
 * CI's shape (plan P00b, VF6, VF36). GitHub runs these files only after a push, so what can be held here is held
 * here: the e2e work is split into two halves that run side by side and lose nothing of what the one job ran; the
 * name `e2e` a required check may know stays, green only when both halves are (and red, not skipped, when one was
 * cancelled); the browsers come through the Actions cache, keyed on the pinned Playwright version; the nightly content
 * run builds, validates every sample with mutation and fails on any item, also on a pull request that changes the
 * content; the visual update draws images on CI's runner, also on a labelled pull request, and commits nothing; and
 * neither leaves a token in .git. Plus the content report's summary (scripts/content-report.mjs), and the validator's
 * --help the nightly reads its flags from.
 */

const ROOT = fileURLToPath(new URL("../../..", import.meta.url));

interface Step {
  id?: string;
  name?: string;
  uses?: string;
  run?: string;
  if?: string;
  env?: Record<string, string>;
  with?: Record<string, unknown>;
  "working-directory"?: string;
  "continue-on-error"?: boolean;
}
interface Job {
  "runs-on"?: string;
  "timeout-minutes"?: number;
  needs?: string[];
  if?: string;
  strategy?: { "fail-fast"?: boolean; matrix: Record<string, string[]> };
  services?: Record<string, { image: string; ports?: string[]; env?: Record<string, string> }>;
  steps: Step[];
}
interface Workflow {
  on: Record<string, unknown>;
  permissions?: Record<string, string>;
  concurrency?: { group: string; "cancel-in-progress"?: boolean };
  jobs: Record<string, Job>;
}
interface CompositeAction {
  inputs: Record<string, { default?: string }>;
  runs: { using: string; steps: Step[] };
}

const read = (path: string) => readFileSync(join(ROOT, path), "utf8");
const workflow = (name: string) => parse(read(`.github/workflows/${name}`)) as Workflow;
const setup = parse(read(".github/actions/e2e-setup/action.yml")) as CompositeAction;
const ci = workflow("ci.yml");
const nightly = workflow("content-nightly.yml");
const visualUpdate = workflow("visual-update.yml");

const job = (wf: Workflow, name: string): Job => {
  const j = wf.jobs[name];
  if (j === undefined) throw new Error(`no job ${name}`);
  return j;
};
/** Every shell line a job runs, comments and blank lines left out. */
const commands = (j: Job) =>
  j.steps
    .flatMap((s) => (s.run ?? "").split("\n"))
    .map((l) => l.trim())
    .filter((l) => l !== "" && !l.startsWith("#"));
const setupStep = (j: Job) => j.steps.find((s) => s.uses === "./.github/actions/e2e-setup");
const browsersOf = (j: Job) => String(setupStep(j)?.with?.["browsers"] ?? setup.inputs["browsers"]?.default).split(/\s+/).sort();

describe("ci.yml: the code runner", () => {
  const steps = job(workflow("ci.yml"), "sandboxes").steps;

  it("runs its suite as root, and again under a gVisor whose release is pinned and checked", () => {
    expect(steps.some((s) => s.run?.includes("npx vitest run") && s["working-directory"] === "packages/runner" && s.run.includes("sudo"))).toBe(true);
    const gvisor = steps.find((s) => s.name === "Runner under gVisor")!.run!;
    expect(gvisor).toMatch(/pool\/\d{8}\.\d+\/binary-amd64\/runsc\.deb/);
    expect(gvisor).toMatch(/echo "[0-9a-f]{64}  runsc\.deb" \| sha256sum -c -/);
    expect(gvisor).toContain("scripts/runner-gvisor.sh");
    expect(gvisor).not.toContain("|| true");
  });
});

describe("ci.yml: the packages' tests, side by side", () => {
  const tests = job(ci, "tests");
  const script = tests.steps.find((s) => s.name === "Tests")!.run!;
  /** What a suite would run, `npm` only saying its arguments. */
  const ran = (SUITE: string, npm = 'npm() { echo "$*"; }') => spawnSync("bash", ["-eo", "pipefail", "-c", `${npm}\n${script}`], { encoding: "utf8", env: { PATH: process.env["PATH"], SUITE } });
  const suites = tests.strategy!.matrix["suite"]!;

  it("runs the tests of every package that has some, each once, the api's and the projects' in three parts", () => {
    const withTests = readdirSync(join(ROOT, "packages")).filter((name) => {
      const file = join(ROOT, "packages", name, "package.json");
      return existsSync(file) && (JSON.parse(readFileSync(file, "utf8")) as { scripts?: Record<string, string> }).scripts?.["test"] !== undefined;
    });
    // The projects' part goes by a variable: said before the arguments.
    const lines = suites.flatMap((suite) => ran(suite, 'npm() { echo "${PROJECTS_PART:+$PROJECTS_PART }$*"; }').stdout.trim().split("\n"));
    expect(lines.filter((l) => l.includes("@parikshaa/api "))).toEqual([1, 2, 3].map((n) => `test -w @parikshaa/api -- --shard=${n}/3`));
    // The web judge's, less one file; and that file, a third of the projects at a time.
    expect(lines.filter((l) => l.includes("@parikshaa/webjudge"))).toEqual(["test -w @parikshaa/webjudge -- --exclude src/project.test.ts", ...[1, 2, 3].map((n) => `${n}/3 test -w @parikshaa/webjudge -- src/project.test.ts`)]);
    expect(existsSync(join(ROOT, "packages/webjudge/src/project.test.ts"))).toBe(true);
    const inParts = ["api", "webjudge"];
    expect(lines.filter((l) => !inParts.some((name) => l.includes(`@parikshaa/${name} `))).map((l) => /^test -w @parikshaa\/([a-z-]+)$/.exec(l)?.[1]).sort()).toEqual(withTests.filter((name) => !inParts.includes(name)).sort());
    expect(tests.strategy!["fail-fast"]).toBe(false);
  });

  it("goes on after a package that fails, and is red for it; a suite nobody knows is red too", () => {
    const one = ran("others", 'npm() { echo "$*"; [ "$3" != @parikshaa/core ]; }');
    expect([one.status, one.stdout.includes("@parikshaa/webjudge"), one.stdout.includes("::error::Failed: core")]).toEqual([1, true, true]);
    expect(ran("nothing").status).toBe(1);
  });
});

describe("ci.yml: e2e in two halves", () => {
  const browsers = job(ci, "e2e-browsers");
  const ops = job(ci, "e2e-ops");

  it("keeps every other job's name", () => {
    expect(Object.keys(ci.jobs).sort()).toEqual(["check", "deploy", "docker", "e2e", "e2e-browsers", "e2e-ops", "labs-in-browser", "mongo", "sandboxes", "security", "tests"]);
  });

  it("gives each half its own Postgres 16 and 45 minutes, and neither waits for the other", () => {
    for (const half of [browsers, ops]) {
      expect(half["timeout-minutes"]).toBe(45);
      expect(half.services?.["postgres"]?.image).toBe("postgres:16");
      expect(half.services?.["postgres"]?.ports).toEqual(["5432:5432"]);
      expect(half.services?.["postgres"]?.env).toEqual({ POSTGRES_HOST_AUTH_METHOD: "trust" });
      expect(half.needs).toBeUndefined();
      expect(half.steps[0]?.uses).toBe("actions/checkout@v7");
      expect(half.steps[1]).toBe(setupStep(half));
    }
  });

  it("gives each of the three browsers three machines of its own, with that browser and the web judge's Chromium, and only Chromium to the rest", () => {
    // One browser's failure says nothing of the others: each runs to its end.
    expect(browsers.strategy).toEqual({ "fail-fast": false, matrix: { browser: ["chromium", "firefox", "webkit"], shard: [1, 2, 3] } });
    expect(setupStep(browsers)?.with?.["browsers"]).toBe("${{ matrix.browser }} chromium-headless-shell");
    expect(browsersOf(ops)).toEqual(["chromium"]);
  });

  it("runs Playwright in one half and visual, perf, chaos, load, the drill and the RDS import in the other", () => {
    const [judge, playwright, ...more] = browsers.steps.filter((s) => s.run !== undefined);
    expect(more).toEqual([]);
    expect(playwright).toMatchObject({ run: 'npx playwright test --project="$BROWSER" --shard="$SHARD/3"', env: { BROWSER: "${{ matrix.browser }}", SHARD: "${{ matrix.shard }}" } });
    expect(playwright?.if).toBeUndefined();
    // The web judge takes the program production has, and the run stops if it is not there.
    expect(judge?.if).toBeUndefined();
    expect(judge?.run).toContain('test -x "$shell"');
    expect(judge?.run).toContain('echo "CHROMIUM_PATH=$shell" >>"$GITHUB_ENV"');
    const opsRuns = commands(ops);
    const order = [
      "npm run visual -w @parikshaa/e2e",
      "npm run perf -w @parikshaa/e2e",
      "npm run chaos -w @parikshaa/e2e -- 60 3",
      "npm run load -w @parikshaa/e2e -- 300 1 500 8",
      "sudo apt-get install -y -q postgresql-client-16",
      "./scripts/restore-drill.sh",
      "./deploy/aws/scripts/import-dump.sh pilot.dump",
    ].map((c) => opsRuns.indexOf(c));
    expect(order.every((i) => i >= 0)).toBe(true);
    // The drill dumps what the load run left, so the order is the old job's.
    expect([...order].sort((a, b) => a - b)).toEqual(order);
    expect(opsRuns.some((c) => c.includes("playwright test"))).toBe(false);
  });

  it("uploads each half's report under its own name, a browser's also when it was cut off, only then", () => {
    const uploads = [browsers, ops].map((j) => j.steps.filter((s) => s.uses === "actions/upload-artifact@v7"));
    expect(uploads.map((u) => u.length)).toEqual([1, 1]);
    const [b, o] = uploads.map((u) => u[0]);
    expect(b?.with?.["name"]).toBe("playwright-report-${{ matrix.browser }}-${{ matrix.shard }}");
    expect(o?.with?.["name"]).toBe("e2e-ops-report");
    expect([b?.if, o?.if]).toEqual(["failure() || cancelled()", "failure()"]);
    expect(String(b?.with?.["path"])).toContain("packages/e2e/playwright-report");
    expect(String(o?.with?.["path"])).toContain("packages/e2e/visual-report");
  });

  it("keeps the name e2e, green only when both halves are", () => {
    const gate = job(ci, "e2e");
    expect(gate.needs?.slice().sort()).toEqual(["e2e-browsers", "e2e-ops"]);
    // Runs after a failed, cancelled or timed-out half, to fail too: a skipped job would read as passed.
    expect(gate.if).toBe("${{ always() }}");
    const step = gate.steps[0];
    expect(gate.steps).toHaveLength(1);
    expect(step?.env).toEqual({ BROWSERS: "${{ needs.e2e-browsers.result }}", OPS: "${{ needs.e2e-ops.result }}" });
    expect(step?.run).toContain('test "$BROWSERS" = success && test "$OPS" = success');
  });

  it("gates the browsers on the shell: success passes, anything else fails", () => {
    const run = job(ci, "e2e").steps[0]?.run ?? "";
    const outcome = (b: string, o: string) => spawnSync("bash", ["-eo", "pipefail", "-c", run], { env: { PATH: process.env["PATH"] ?? "", BROWSERS: b, OPS: o } }).status;
    expect(outcome("success", "success")).toBe(0);
    for (const [b, o] of [["failure", "success"], ["success", "failure"], ["success", "skipped"], ["cancelled", "success"]] as const) expect(outcome(b, o)).not.toBe(0);
  });
});

describe("the e2e setup action", () => {
  const steps = setup.runs.steps;
  const byId = (id: string) => steps.find((s) => s.id === id);

  it("is composite: Node, npm ci, the roles, what labs are checked with, the full build, then the browsers asked for, through the cache", () => {
    expect(setup.runs.using).toBe("composite");
    const runs = steps.map((s) => s.run ?? s.uses ?? "");
    expect(runs[0]).toBe("actions/setup-node@v7");
    expect(runs[1]).toBe("npm ci");
    expect(runs[2]).toContain("CREATE ROLE parikshaa_backup LOGIN BYPASSRLS");
    expect(runs[2]).toContain("CREATE DATABASE parikshaa_e2e OWNER parikshaa_owner");
    // The judge's own NumPy and pandas, or a lab's check would say one thing here and another to a learner.
    const pinned = /numpy==\S+ pandas==\S+/;
    expect(runs[3]).toContain("python3 -m pip install");
    expect(pinned.exec(runs[3]!)?.[0]).toBe(pinned.exec(read("Dockerfile.runner"))![0]);
    expect(runs[4]).toBe("npm run build && npm run build:clients && npm run build -w @parikshaa/e2e");
    expect(steps[5]?.id).toBe("pw-key");
    expect(runs[6]).toBe("actions/cache/restore@v6");
    expect(runs[7]).toContain("npx playwright install --with-deps");
    expect(runs[8]).toBe("actions/cache/save@v6");
    expect(steps).toHaveLength(9);
    expect(setup.inputs["browsers"]?.default).toBe("chromium");
    // A composite step names its shell.
    for (const s of steps) if (s.run !== undefined) expect(s).toHaveProperty("shell", "bash");
  });

  it("restores and saves the browsers folder under the one key, and saves only what it downloaded", () => {
    const restore = steps[6];
    const save = steps[8];
    expect(restore?.id).toBe("pw-cache");
    for (const s of [restore, save]) expect(s?.with).toEqual({ path: "~/.cache/ms-playwright", key: "${{ steps.pw-key.outputs.key }}" });
    // Right after the install, so a run whose tests then fail still saves it.
    expect(save?.if).toBe("steps.pw-cache.outputs.cache-hit != 'true'");
  });

  it("on a hit installs only the system packages, on a miss the browsers too", () => {
    const install = steps[7];
    expect(install?.env).toEqual({ BROWSERS: "${{ inputs.browsers }}", CACHED: "${{ steps.pw-cache.outputs.cache-hit }}" });
    const dir = mkdtempSync(join(tmpdir(), "pw-install-"));
    // A stand-in npx that only says what it was asked.
    writeFileSync(join(dir, "npx"), '#!/bin/sh\necho "$@"\n', { mode: 0o755 });
    const run = (cached: string) =>
      spawnSync("bash", ["-eo", "pipefail", "-c", install?.run ?? ""], {
        encoding: "utf8",
        env: { PATH: `${dir}:${process.env["PATH"] ?? ""}`, BROWSERS: "chromium firefox webkit", CACHED: cached },
      });
    expect(run("true").stdout).toBe("playwright install-deps chromium firefox webkit\n");
    // actions/cache/restore leaves cache-hit empty on a miss, and "false" on a match of another key.
    for (const miss of ["", "false"]) expect(run(miss).stdout).toBe("playwright install --with-deps chromium firefox webkit\n");
  });

  it("keys the cache on the installed Playwright version (the pin), the runner image and the browsers", () => {
    const key = byId("pw-key");
    expect(key?.["working-directory"]).toBe("packages/e2e");
    expect(key?.env).toEqual({ BROWSERS: "${{ inputs.browsers }}" });
    const pin = (JSON.parse(read("packages/e2e/package.json")) as { devDependencies: Record<string, string> }).devDependencies["@playwright/test"];
    expect(pin).toMatch(/^\d+\.\d+\.\d+$/);
    const keyFor = (env: Record<string, string>) => {
      const out = join(mkdtempSync(join(tmpdir(), "pw-key-")), "output");
      writeFileSync(out, "");
      const r = spawnSync("bash", ["-eo", "pipefail", "-c", key?.run ?? ""], {
        cwd: join(ROOT, "packages", "e2e"),
        encoding: "utf8",
        env: { PATH: process.env["PATH"] ?? "", GITHUB_OUTPUT: out, RUNNER_OS: "Linux", ...env },
      });
      expect(r.status).toBe(0);
      return readFileSync(out, "utf8");
    };
    expect(keyFor({ ImageOS: "ubuntu24", BROWSERS: "chromium firefox webkit" })).toBe(`key=playwright-${pin}-ubuntu24-chromium-firefox-webkit\n`);
    expect(keyFor({ BROWSERS: "chromium" })).toBe(`key=playwright-${pin}-Linux-chromium\n`);
  });
});

describe("content-nightly.yml", () => {
  const validate = job(nightly, "validate");

  it("runs every night, by hand, and on a pull request that changes the content or what checks it, with read-only access and no secrets", () => {
    expect(Object.keys(nightly.on).sort()).toEqual(["pull_request", "schedule", "workflow_dispatch"]);
    expect(nightly.on["schedule"]).toEqual([{ cron: "47 20 * * *" }]);
    // A schedule and the Run workflow button need the file on main; a pull request runs its own copy.
    const paths = (nightly.on["pull_request"] as { paths: string[] }).paths;
    for (const p of ["content/**", "scripts/content-validate.mjs", "scripts/content-report.mjs", "docs/content/schema/**", "packages/api/src/content-*.ts", "packages/runner/src/**", ".github/workflows/content-nightly.yml"]) {
      expect(paths).toContain(p);
    }
    // Until P02b, a change only to the launch content (bundle v1.1) does not start the samples run;
    // GitHub reads a "!" pattern only after the one it narrows.
    expect(paths.indexOf("!content/launch/**")).toBeGreaterThan(paths.indexOf("content/**"));
    expect(nightly.permissions).toEqual({ contents: "read" });
    expect(read(".github/workflows/content-nightly.yml")).not.toContain("secrets.");
  });

  it("leaves no token in .git for the samples' code to read", () => {
    expect(validate.steps[0]?.uses).toBe("actions/checkout@v7");
    expect(validate.steps[0]?.with).toEqual({ "persist-credentials": false });
  });

  it("builds, then validates every sample with mutation into a JSON report, and fails on any item", () => {
    const runs = commands(validate);
    const build = runs.indexOf("npm run build");
    const run = runs.findIndex((c) => c.startsWith("node scripts/content-validate.mjs content/samples"));
    expect(build).toBeGreaterThanOrEqual(0);
    expect(run).toBeGreaterThan(build);
    expect(runs[run]).toBe('node scripts/content-validate.mjs content/samples "${flags[@]}" >content-report.json');
    expect(runs).toContain("flags=(--mutate --json)");
    // Nothing swallows the validator's exit code.
    const step = validate.steps.find((s) => s.run?.includes("content/samples"));
    expect(step?.["continue-on-error"]).toBeUndefined();
    expect(step?.run).not.toMatch(/\|\|\s*(true|:)/);
    expect(validate.steps.some((s) => s["continue-on-error"] === true)).toBe(false);
  });

  it("asks for the in-process runner only when the validator knows the flag", () => {
    const step = validate.steps.find((s) => s.run?.includes("content/samples"));
    expect(step?.run).toContain("if grep -q -- '--unsafe-local' <<<\"$usage\"; then flags+=(--unsafe-local); fi");
  });

  it("sums the report up and uploads it, also when the run failed", () => {
    const summary = validate.steps.find((s) => s.run?.includes("content-report.mjs"));
    expect(summary?.if).toBe("always()");
    expect(summary?.run).toBe('node scripts/content-report.mjs content-report.json >>"$GITHUB_STEP_SUMMARY"');
    const upload = validate.steps.find((s) => s.uses === "actions/upload-artifact@v7");
    expect(upload?.if).toBe("always()");
    expect(upload?.with).toMatchObject({ name: "content-report", path: "content-report.json", "if-no-files-found": "error" });
  });
});

describe("visual-update.yml", () => {
  const update = job(visualUpdate, "update");
  const text = read(".github/workflows/visual-update.yml");

  it("runs by hand or on the label visual-update, reads the repository and never writes to it", () => {
    expect(Object.keys(visualUpdate.on).sort()).toEqual(["pull_request", "workflow_dispatch"]);
    // The label works before the file is on main, since a pull request runs its own copy.
    expect(visualUpdate.on["pull_request"]).toEqual({ types: ["labeled"] });
    expect(update.if).toBe("github.event_name == 'workflow_dispatch' || github.event.label.name == 'visual-update'");
    expect(visualUpdate.permissions).toEqual({ contents: "read" });
    expect(text).not.toMatch(/git (commit|push)/);
    expect(text).not.toContain("secrets.");
  });

  it("does not let a run for another label cancel a drawing in progress", () => {
    expect(visualUpdate.concurrency?.group).toBe("visual-update-${{ github.ref }}-${{ github.event.label.name || github.event_name }}");
  });

  it("draws the images on CI's own setup: Postgres 16, Chromium, no token left in .git", () => {
    expect(update.services?.["postgres"]?.image).toBe("postgres:16");
    expect(update.steps[0]?.uses).toBe("actions/checkout@v7");
    expect(update.steps[0]?.with).toEqual({ "persist-credentials": false });
    expect(browsersOf(update)).toEqual(["chromium"]);
    expect(commands(update)).toContain('npm run visual:update -w @parikshaa/e2e -- "${args[@]}"');
  });

  it("passes the pattern through the environment, never into the script, and none from a label", () => {
    const draw = update.steps.find((s) => s.run?.includes("visual:update"));
    expect(draw?.env).toEqual({ GREP: "${{ inputs.grep || '' }}" });
    for (const s of update.steps) expect(s.run ?? "").not.toContain("${{");
  });

  it("uploads the screenshots folder whatever happened, and names what changed", () => {
    const upload = update.steps.find((s) => s.uses === "actions/upload-artifact@v7" && s.with?.["name"] === "visual-screenshots");
    expect(upload?.if).toBe("always()");
    expect(upload?.with?.["path"]).toBe("packages/e2e/visual/__screenshots__");
    const changed = update.steps.find((s) => s.run?.includes("git status --porcelain"));
    expect(changed?.if).toBe("always()");
    expect(changed?.run).toContain("-- packages/e2e/visual/__screenshots__");
  });
});

/** Both deploys: the environment's variable, else demo on staging, else nothing. */
const ROOT_SITE_FOR = "${{ vars.ROOT_SITE || (github.event_name != 'workflow_dispatch' || inputs.target != 'production') && 'demo' || '' }}";

describe("deploy-web.yml: Learn v2 on staging (the launch preview)", () => {
  const deploy = job(workflow("deploy-web.yml"), "deploy");
  const build = deploy.steps.find((s) => s.name === "Build");

  it("builds staging and its previews with Learn v2 on, production only when its environment says so", () => {
    expect(build?.env?.["VITE_LEARN_V2"]).toBe("${{ (github.event_name != 'workflow_dispatch' || inputs.target != 'production') && 'on' || vars.VITE_LEARN_V2 }}");
    expect(build?.run ?? "").not.toContain("${{");
  });

  it("keeps staging and its previews out of search engines, names the commit in the pages, and checks the noindex once deployed", () => {
    expect(build?.env).toEqual({
      VITE_LEARN_V2: "${{ (github.event_name != 'workflow_dispatch' || inputs.target != 'production') && 'on' || vars.VITE_LEARN_V2 }}",
      GIT_SHA: "${{ github.event_name == 'pull_request' && github.event.pull_request.head.sha || github.sha }}",
      ROBOTS: "${{ (github.event_name != 'workflow_dispatch' || inputs.target != 'production') && 'noindex' || '' }}",
      // The site at the address itself (vercel-output.ts `rootSite`): demo on staging, and production's only when its variable says so.
      ROOT_SITE: ROOT_SITE_FOR,
      LIVEKIT_URL: "${{ secrets.LIVEKIT_URL }}",
      SOURCE_MAPS: "${{ github.event_name != 'pull_request' && secrets.SENTRY_AUTH_TOKEN != '' && 'on' || '' }}",
    });
    expect(build?.run).toContain("npm run vercel-output -w @parikshaa/api");
    const answers = deploy.steps.find((s) => s.name === "It answers");
    expect(answers?.env?.["STAGING"]).toBe("${{ github.event_name != 'workflow_dispatch' || inputs.target != 'production' }}");
    expect(answers?.run).toContain("x-robots-tag: noindex");
    expect(answers?.run ?? "").not.toContain("${{");
  });
});

describe("deploy-web.yml: the pages' source maps", () => {
  const { steps } = job(workflow("deploy-web.yml"), "deploy");
  const at = (name: string) => steps.findIndex((s) => s.name === name);
  const send = steps[at("Source maps to Sentry")];

  it("are taken out before the pages are laid out, and sent before they are live; a deploy goes on without Sentry", () => {
    const build = steps[at("Build")]!.run!;
    expect(build.indexOf("build:clients")).toBeLessThan(build.indexOf("scripts/source-maps.mjs"));
    expect(build.indexOf("scripts/source-maps.mjs")).toBeLessThan(build.indexOf("vercel-output"));
    expect(at("Source maps to Sentry")).toBeGreaterThan(at("Build"));
    expect(at("Source maps to Sentry")).toBeLessThan(at("Deploy"));
    expect((send as { "continue-on-error"?: boolean })["continue-on-error"]).toBe(true);
    expect(send?.if).toContain("github.event_name != 'pull_request'");
    expect(send?.run).toMatch(/sentry@\d+\.\d+\.\d+ sourcemap upload "\$SENTRY_PROJECT" \.source-maps --release "\$SHA" --no-rewrite/);
    expect(send?.run).not.toContain("${{");
    // The token is in no other step's reach.
    for (const step of steps) if (step !== send) expect(JSON.stringify(step.env ?? {}).replace("secrets.SENTRY_AUTH_TOKEN != ''", ""), step.name).not.toContain("SENTRY_AUTH_TOKEN");
  });

  it("leave nothing behind in what is published, and name each source from the repository's root", async () => {
    const { takeSourceMaps } = (await import(new URL("../../../scripts/source-maps.mjs", import.meta.url).href)) as { takeSourceMaps(root: string): number };
    const root = mkdtempSync(join(tmpdir(), "source-maps-"));
    const read = (path: string) => readFileSync(join(root, path), "utf8");
    try {
      for (const client of ["web", "console"]) mkdirSync(join(root, `packages/${client}/dist/assets`), { recursive: true });
      const map = { version: 3, sources: ["../../src/learn/X.tsx", "../../../../node_modules/react/index.js", "../../../core/src/a.ts", "\0virtual", null], mappings: "AAAA" };
      writeFileSync(join(root, "packages/web/dist/assets/a-1.js"), "a()");
      writeFileSync(join(root, "packages/web/dist/assets/a-1.js.map"), JSON.stringify(map));
      writeFileSync(join(root, "packages/web/dist/assets/a-1.css.map"), "{}");
      writeFileSync(join(root, "packages/console/dist/assets/b-2.js"), "b()");
      writeFileSync(join(root, "packages/console/dist/assets/b-2.js.map"), JSON.stringify(map));
      expect(takeSourceMaps(root)).toBe(2);
      expect(readdirSync(join(root, "packages/web/dist/assets"))).toEqual(["a-1.js"]);
      expect(readdirSync(join(root, "packages/console/dist/assets"))).toEqual(["b-2.js"]);
      expect(read("packages/web/dist/assets/a-1.js")).toBe("a()");
      expect(read(".source-maps/assets/a-1.js")).toBe("a()\n//# sourceMappingURL=a-1.js.map\n");
      expect(JSON.parse(read(".source-maps/assets/a-1.js.map")).sources).toEqual(["packages/web/src/learn/X.tsx", "node_modules/react/index.js", "packages/core/src/a.ts", "\0virtual", null]);
      expect(JSON.parse(read(".source-maps/console/assets/b-2.js.map")).sources[0]).toBe("packages/console/src/learn/X.tsx");
      // Built without them: nothing to do, and nothing of the last time left.
      expect(takeSourceMaps(root)).toBe(0);
      expect(existsSync(join(root, ".source-maps"))).toBe(false);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
});

describe("deploy-api.yml: the machine is told its commit", () => {
  const update = job(workflow("deploy-api.yml"), "deploy").steps.find((s) => s.name === "Update the machine");

  it("passes the deployed commit to setup-server.sh, which /api/health then reports", () => {
    expect(update?.env?.["SHA"]).toBe("${{ github.sha }}");
    expect(told({})).toEqual([0, "sudo GIT_SHA='abc123' SETTINGS_FILE=\"$given\" ./scripts/setup-server.sh </dev/null"]);
  });

  /** Hiring's settings, as GitHub gives them to the step: empty where the environment has no such secret. */
  const SECRETS = ["HIRE_GRIEVANCE_NAME", "HIRE_GRIEVANCE_EMAIL", "LIVEKIT_URL", "LIVEKIT_API_KEY", "LIVEKIT_API_SECRET", "LIVE_RECORDING_S3_ENDPOINT", "LIVE_RECORDING_S3_REGION", "LIVE_RECORDING_S3_BUCKET", "LIVE_RECORDING_S3_ACCESS_KEY", "LIVE_RECORDING_S3_SECRET"];
  /** Email and the model, handed over the same way, email in a shape that is looked at first. */
  const MAIL = ["SMTP_URL", "EMAIL_FROM", "PARIKSHAA_OPERATORS", "ANTHROPIC_API_KEY"];
  /** Who hears of trouble, and where the hidden tests' second copy goes. */
  const OPS = ["OPS_ALERT_EMAIL", "SENTRY_DSN", "TESTS_COPY_S3_ENDPOINT", "TESTS_COPY_S3_REGION", "TESTS_COPY_S3_BUCKET", "TESTS_COPY_S3_ACCESS_KEY", "TESTS_COPY_S3_SECRET"];
  const NONE = Object.fromEntries([...MAIL, ...OPS, "OPS_ALERTS", "OPS_WATCH_SITE", "SENTRY_TRACES", "SENTRY_REPLAY", ...SECRETS, "HIRE_LEARN_SITE"].map((name) => [name, ""]));

  /** The step run with an ssh that reads what it is sent, as the real one does (else the sender may be cut off: 141), and prints the last line it was given. */
  const told = (env: Record<string, string>): readonly [number | null, string] => {
    const { status, last } = sent(env);
    return [status, last];
  };
  /** The same, with all of the command line and what came over SSH's input. */
  const sent = (env: Record<string, string>) => {
    const home = mkdtempSync(join(tmpdir(), "deploy-api-"));
    try {
      writeFileSync(join(home, "ssh"), `#!/bin/sh\ncat >"${home}/input"\nprintf '%s\\n' "$@" >"${home}/line"\nfor last; do :; done\nprintf '%s' "$last" | tail -n 1\n`, { mode: 0o755 });
      const ran = spawnSync("bash", ["-c", update!.run!], { encoding: "utf8", env: { PATH: `${home}:${process.env["PATH"]}`, HOME: home, VM_SSH_KEY: "k", VM_KNOWN_HOSTS: "h", FETCH_TOKEN: "t", VM_USER: "ubuntu", VM_HOST: "vm.test", SHA: "abc123", ROOT_SITE: "", ROBOTS: "", ...NONE, ...env } });
      const read = (name: string) => (existsSync(join(home, name)) ? readFileSync(join(home, name), "utf8") : "");
      return { status: ran.status, last: ran.stdout.trim(), input: read("input"), line: read("line") };
    } finally {
      rmSync(home, { recursive: true, force: true });
    }
  };

  it("tells staging's machine its root site and to stay out of search engines, and production's only a root site its variable names", () => {
    expect(update?.env).toMatchObject({ ROOT_SITE: ROOT_SITE_FOR, ROBOTS: "${{ (github.event_name != 'workflow_dispatch' || inputs.target != 'production') && 'noindex' || '' }}" });
    expect(update?.run).not.toContain("${{");
    expect(told({ ROOT_SITE: "demo", ROBOTS: "noindex" })).toEqual([0, "sudo GIT_SHA='abc123' ROOT_SITE='demo' ROBOTS=noindex SETTINGS_FILE=\"$given\" ./scripts/setup-server.sh </dev/null"]);
    expect(told({ ROOT_SITE: "learn" })).toEqual([0, "sudo GIT_SHA='abc123' ROOT_SITE='learn' SETTINGS_FILE=\"$given\" ./scripts/setup-server.sh </dev/null"]);
    for (const ROOT_SITE of ["demo'; id; '", "-x", "Demo", "a b", "demo\nid"]) expect(told({ ROOT_SITE }), ROOT_SITE).toEqual([1, "::error::ROOT_SITE must be a practice site's name, such as demo."]);
  });

  it("hands hiring's settings over SSH's input and never on the command line, those that are set alone", () => {
    for (const name of SECRETS) expect(update?.env?.[name], name).toBe(`\${{ secrets.${name} }}`);
    expect(update?.env?.["HIRE_LEARN_SITE"]).toBe(ROOT_SITE_FOR.replace("ROOT_SITE", "HIRE_LEARN_SITE"));
    expect(sent({}).input).toBe("t\n");
    const all = Object.fromEntries(SECRETS.map((name, i) => [name, `it's $a value=${i}`]));
    const given = sent({ ...all, HIRE_LEARN_SITE: "demo" });
    expect(given.status).toBe(0);
    expect(given.input).toBe(`t\n${SECRETS.map((name) => `${name}=${all[name]}\n`).join("")}HIRE_LEARN_SITE=demo\n`);
    expect(given.line).not.toMatch(/value=|HIRE_|LIVE/);
    // A second line would be read as a setting of its own.
    expect(told({ LIVEKIT_API_KEY: "key\nROBOTS=" })).toEqual([1, "::error::LIVEKIT_API_KEY has a line break in it."]);
  });

  it("hands the alerts' address and the tests' second copy over the same way", () => {
    for (const name of OPS) expect(update?.env?.[name], name).toBe(`\${{ secrets.${name} }}`);
    expect(update?.env?.["OPS_ALERTS"]).toBe("${{ vars.OPS_ALERTS }}");
    // Staging watches the live site from its own machine; production has none to watch.
    expect(update?.env?.["OPS_WATCH_SITE"]).toBe("${{ (github.event_name != 'workflow_dispatch' || inputs.target != 'production') && 'https://www.parikshaa.org' || '' }}");
    const given = sent({ OPS_ALERT_EMAIL: "ops@example.in", TESTS_COPY_S3_SECRET: "s/e+c" });
    expect(given.input).toBe("t\nOPS_ALERT_EMAIL=ops@example.in\nTESTS_COPY_S3_SECRET=s/e+c\n");
    expect(given.line).not.toMatch(/ops@|s\/e/);
  });

  it("lets Learn's pages record on staging, and on production only by its own variable", () => {
    expect(update?.env?.["SENTRY_TRACES"]).toBe("${{ vars.SENTRY_TRACES }}");
    expect(update?.env?.["SENTRY_REPLAY"]).toBe("${{ vars.SENTRY_REPLAY || (github.event_name != 'workflow_dispatch' || inputs.target != 'production') && 'on' || '' }}");
    expect(sent({ SENTRY_TRACES: "0.2", SENTRY_REPLAY: "on" }).input).toBe("t\nSENTRY_TRACES=0.2\nSENTRY_REPLAY=on\n");
  });

  it("hands email's settings, the operators and the model's key over the same way, and refuses a mail address it could not send by, without saying it", () => {
    for (const name of MAIL) expect(update?.env?.[name], name).toBe(`\${{ secrets.${name} }}`);
    const good = { SMTP_URL: "smtps://asha%40example.in:app-pass$word@smtp.example.in:465", EMAIL_FROM: "Parikshaa <asha@example.in>", PARIKSHAA_OPERATORS: "asha@example.in, ravi.k@example.in", ANTHROPIC_API_KEY: "sk-test" };
    const given = sent(good);
    expect(given.status, given.last).toBe(0);
    expect(given.input).toBe(`t\nSMTP_URL=${good.SMTP_URL}\nEMAIL_FROM=${good.EMAIL_FROM}\nPARIKSHAA_OPERATORS=${good.PARIKSHAA_OPERATORS}\nANTHROPIC_API_KEY=${good.ANTHROPIC_API_KEY}\n`);
    expect(given.line).not.toMatch(/smtp|asha|sk-test/);
    // An @ left as it is in the user's name, and an address alone, are read as they are meant.
    for (const env of [{ SMTP_URL: "smtps://asha@example.in:pass@smtp.example.in:465" }, { SMTP_URL: "smtp://u:p@smtp.example.in:587" }, { EMAIL_FROM: "asha@example.in" }]) expect(sent(env).status, JSON.stringify(env)).toBe(0);
    for (const SMTP_URL of ["smtp.example.in", "smtps://smtp.example.in:465", "smtps://u:abcd efgh@smtp.example.in:465", "https://u:p@example.in", "smtps://u:it's@smtp.example.in:465", "smtps://u:p@smtp.example.in:465\nROBOTS="])
      expect(told({ SMTP_URL }), SMTP_URL).toEqual([1, "::error::SMTP_URL must be smtps://USER:PASSWORD@host:465, with no space in it."]);
    for (const PARIKSHAA_OPERATORS of ["asha", "Asha <asha@example.in>", "asha@example.in ravi@example.in", "asha@example.in,", "asha@example.in\nROBOTS="])
      expect(told({ PARIKSHAA_OPERATORS }), PARIKSHAA_OPERATORS).toEqual([1, "::error::PARIKSHAA_OPERATORS must be email addresses alone, with a comma between them."]);
    for (const EMAIL_FROM of ["Parikshaa", "Asha's <a@example.in>", "a@example.in\nROBOTS="]) expect(told({ EMAIL_FROM }), EMAIL_FROM).toEqual([1, "::error::EMAIL_FROM must be an address, such as Parikshaa <name@example.in>."]);
  });
});

describe("deploy-again.yml: a deploy whose runner could not reach the machine runs again on another", () => {
  const wf = workflow("deploy-again.yml");
  const again = job(wf, "again");
  const step = again.steps[0]!;
  /** The step with `gh` answering the newest deploy, the failed job and its log; what it printed, and whether it asked for the run again. */
  const after = (log: string, newest = "77", gh: "new" | "old" = "new") => {
    const dir = mkdtempSync(join(tmpdir(), "deploy-again-"));
    try {
      writeFileSync(join(dir, "log"), log);
      writeFileSync(
        join(dir, "gh"),
        `#!/bin/sh\ncase "$*" in *deploy-api.yml/runs*) echo ${newest} ;; *attempts/2/jobs*) echo 5 ;; *jobs/5/logs*) ${LOGS[gh]}; cat "${dir}/log" ;; *"-X POST repos/o/r/actions/runs/77/rerun-failed-jobs"*) echo '{}'; touch "${dir}/again" ;; *) exit 9 ;; esac\n`,
        { mode: 0o755 },
      );
      const r = spawnSync("bash", ["-c", step.run!], { encoding: "utf8", cwd: dir, env: { PATH: `${dir}:${process.env["PATH"] ?? ""}`, GH_TOKEN: "x", REPO: "o/r", RUN: "77", ATTEMPT: "2" } });
      return { status: r.status, again: existsSync(join(dir, "again")), out: r.stdout.trim() };
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  };
  /** gh from Dec 2026 refuses a log with colours unless told; the one before it knows no such flag. */
  const LOGS = {
    new: `case "$*" in *--allow-escape-sequences*) ;; *) echo "the response contains terminal escape sequences" >&2; exit 1 ;; esac`,
    old: `case "$*" in *--allow-escape-sequences*) echo "unknown flag" >&2; exit 1 ;; esac`,
  };
  const TIMED_OUT = "2026-12-26T19:04:22Z ssh: connect to host 192.0.2.7 port 22: Connection timed out\n##[error]Process completed with exit code 255.\n";

  it("follows main's own deploys only, three more tries at most, and may do nothing but run them again", () => {
    expect(wf.on).toEqual({ workflow_run: { workflows: ["Deploy API (VM)"], types: ["completed"], branches: ["main"] } });
    expect(workflow("deploy-api.yml")).toMatchObject({ name: "Deploy API (VM)" });
    expect(again.if).toBe("github.event.workflow_run.conclusion == 'failure' && github.event.workflow_run.event == 'push' && github.event.workflow_run.run_attempt < 4");
    expect(wf.permissions).toEqual({ actions: "write" });
    expect(step.run).not.toContain("${{");
  });

  it("runs it again when SSH never connected, and only then", () => {
    expect(after(TIMED_OUT)).toMatchObject({ status: 0, again: true });
    expect(after("ERROR: the API did not come up\n##[error]Process completed with exit code 1.\n")).toMatchObject({ status: 0, again: false });
    expect(after("ubuntu@192.0.2.7: Permission denied (publickey).\n")).toMatchObject({ status: 0, again: false });
  });

  it("reads the log with either gh", () => {
    expect(after(TIMED_OUT, "77", "old")).toMatchObject({ status: 0, again: true });
  });

  it("leaves an older deploy alone once a newer one has begun", () => {
    const got = after(TIMED_OUT, "78");
    expect(got).toMatchObject({ status: 0, again: false });
    expect(got.out).toContain("A newer deploy has begun (78)");
  });
});

describe("staging-acceptance.yml (docs/learn/launch/STAGING-ACCEPTANCE.md)", () => {
  const acceptance = workflow("staging-acceptance.yml");
  const run = job(acceptance, "acceptance") as Job & { environment?: string };
  const tiers = run.steps.find((s) => s.name === "Run the tiers");

  it("runs after a deploy of main succeeds, once per deployed commit, and by hand", () => {
    expect(acceptance.on["workflow_run"]).toEqual({ workflows: ["Deploy API (VM)", "Deploy pages (Vercel)"], types: ["completed"], branches: ["main"] });
    expect(acceptance.on["workflow_dispatch"]).toBeDefined();
    expect(run.if).toBe("github.event_name == 'workflow_dispatch' || github.event.workflow_run.conclusion == 'success'");
    expect(acceptance.concurrency).toEqual({ group: "staging-acceptance-${{ github.event.workflow_run.head_sha || github.run_id }}", "cancel-in-progress": true });
    expect(acceptance.permissions).toEqual({ contents: "read", actions: "read" });
    expect(run.environment).toBe("staging");
    // Both deploys of the commit first: the API's takes longer than the pages'.
    expect(run.steps[0]?.name).toBe("Wait for both deploys of this commit");
    expect(run.steps[0]?.run).toContain("deploy-api.yml deploy-web.yml");
  });

  it("deploys pages and API on the same commits of main: a docs-only commit moves neither", () => {
    const pushOf = (name: string) => workflow(name).on["push"];
    expect(pushOf("deploy-web.yml")).toEqual({ branches: ["main"], "paths-ignore": ["docs/**", "**/*.md"] });
    expect(pushOf("deploy-web.yml")).toEqual(pushOf("deploy-api.yml"));
  });

  describe("waiting for the deploys: tested only when both ran for the commit and succeeded", () => {
    const wait = run.steps[0]?.run ?? "";
    /** The step with `gh` answering each workflow's state (`fail`: GitHub did not answer) and `sleep` a no-op. */
    const waitWith = (api: string, web: string) => {
      const dir = mkdtempSync(join(tmpdir(), "acceptance-wait-"));
      writeFileSync(
        join(dir, "gh"),
        `#!/bin/sh\ncase "$*" in *deploy-api.yml*) s="${api}" ;; *) s="${web}" ;; esac\n[ "$s" = fail ] && exit 1\necho "$s"\n`,
        { mode: 0o755 },
      );
      writeFileSync(join(dir, "sleep"), "#!/bin/sh\nexit 0\n", { mode: 0o755 });
      const githubEnv = join(dir, "github-env");
      writeFileSync(githubEnv, "");
      const r = spawnSync("bash", ["-e", "-c", wait], {
        encoding: "utf8",
        env: { PATH: `${dir}:${process.env["PATH"] ?? ""}`, SHA: "0123abcd", REPO: "o/r", GH_TOKEN: "x", GITHUB_ENV: githubEnv },
      });
      return { status: r.status, skip: readFileSync(githubEnv, "utf8").includes("skip=true"), out: r.stdout };
    };

    it("both succeeded: tested", () => {
      expect(waitWith("completed success", "completed success")).toMatchObject({ status: 0, skip: false });
    });
    it("one has no run for the commit (its paths filter left it out): staging is two commits, skipped with a notice", () => {
      const got = waitWith("none", "completed success");
      expect(got).toMatchObject({ status: 0, skip: true });
      expect(got.out).toContain("::notice::deploy-api.yml has no run for 0123abcd");
    });
    it("one failed: skipped (that deploy's own red)", () => {
      expect(waitWith("completed success", "completed failure")).toMatchObject({ status: 0, skip: true });
    });
    it("GitHub never answers: asked again, never taken as done", () => {
      const got = waitWith("fail", "completed success");
      expect(got).toMatchObject({ status: 1, skip: false });
      expect(got.out).toContain("did not finish");
    });
  });

  it("tests the deployed commit's own suite, held to that commit, and writes to staging (T3) only when asked", () => {
    const checkout = run.steps.find((s) => s.uses === "actions/checkout@v7");
    expect(checkout?.with?.["ref"]).toBe("${{ env.SHA }}");
    expect(checkout?.with?.["persist-credentials"]).toBe(false);
    expect(tiers?.env?.["STAGING_EXPECT_SHA"]).toBe("${{ github.event_name == 'workflow_run' && github.event.workflow_run.head_sha || inputs.expect_sha }}");
    expect(tiers?.env?.["STAGING_T3"]).toBe("${{ inputs.t3 && '1' || '0' }}");
    expect(tiers?.env?.["TIERS"]).toBe("${{ inputs.tiers || 't0 t1 t2 t4 t5' }}");
    expect(tiers?.run).toContain("npx playwright test -c playwright.staging.config.ts");
    // Inputs reach the shell only as environment variables, never as code.
    for (const step of run.steps) expect(step.run ?? "").not.toContain("${{");
  });

  it("keeps the report 14 days", () => {
    const upload = run.steps.find((s) => s.uses === "actions/upload-artifact@v7");
    expect(upload?.if).toBe("always() && env.skip != 'true'");
    expect(upload?.with?.["name"]).toBe("staging-acceptance");
    expect(upload?.with?.["retention-days"]).toBe(14);
  });
});

describe("content-import.yml", () => {
  const imports = workflow("content-import.yml");
  const deploy = workflow("deploy-api.yml");
  type Guarded = Job & { concurrency?: { group: string; "cancel-in-progress"?: boolean }; permissions?: Record<string, string> };
  const free = job(imports, "machine-free") as Guarded;
  const run = job(imports, "import") as Guarded;

  it("never runs on the machine beside a deploy: the import job is in deploy-api.yml's group for staging", () => {
    expect(deploy.concurrency?.group).toBe("deploy-api-${{ github.event_name == 'workflow_dispatch' && inputs.target || 'staging' }}");
    expect(run.concurrency).toEqual({ group: "deploy-api-${{ inputs.target }}", "cancel-in-progress": false });
  });

  it("is queued in that group only after a job found no deploy running or waiting, so it cancels none and none cancels it", () => {
    // A workflow-level group would take the import's place in the queue before that check, cancelling a waiting deploy.
    expect(imports.concurrency).toBeUndefined();
    expect(free.concurrency).toBeUndefined();
    expect(run.needs).toEqual(["machine-free"]);
    expect(free.permissions).toEqual({ contents: "read", actions: "read" });
    expect(commands(free)).toContain("scripts/content-import-precheck.sh");
    expect(free.steps.find((s) => s.run === "scripts/content-import-precheck.sh")?.env).toEqual({
      GH_TOKEN: "${{ github.token }}",
      REPO: "${{ github.repository }}",
      TARGET: "${{ inputs.target }}",
      SHA: "${{ github.sha }}",
      ORG: "${{ inputs.org }}",
      SITE: "${{ inputs.site }}",
      CONFIRM: "${{ inputs.confirm }}",
    });
    expect(free.steps[0]?.if).toBe("github.ref != 'refs/heads/main'");
  });

  it("goes to staging unless production is chosen, in that environment, whose own approval and secrets hold", () => {
    const inputs = (imports.on["workflow_dispatch"] as { inputs: Record<string, { options?: string[]; default?: unknown }> }).inputs;
    expect(inputs["target"]).toMatchObject({ options: ["staging", "production"], default: "staging" });
    expect(inputs["confirm"]).toMatchObject({ default: "" });
    expect((run as { environment?: unknown }).environment).toBe("${{ inputs.target }}");
  });

  it("keeps expressions out of its shell scripts", () => {
    for (const j of Object.values(imports.jobs)) for (const s of j.steps) expect(s.run ?? "").not.toContain("${{");
  });

  it("gives a long stage nearly GitHub's 6 hours, the check before it a few minutes", () => {
    // S2 alone (334 items, one at a time on the learners' runner) has run over 3 hours; a stage cut off publishes nothing.
    expect(run["timeout-minutes"]).toBe(350);
    expect(run["timeout-minutes"]).toBeLessThanOrEqual(360);
    expect(free["timeout-minutes"]).toBe(5);
  });

  it("takes how many items at once as a choice, into the step's environment only", () => {
    const inputs = (imports.on["workflow_dispatch"] as { inputs: Record<string, { type?: string; options?: string[]; default?: unknown; description?: string }> }).inputs;
    expect(inputs["concurrency"]).toMatchObject({ type: "choice", options: ["settings", "1", "2", "3", "4"], default: "settings" });
    expect(inputs["concurrency"]?.description).toMatch(/quiet hour/);
    const step = run.steps.find((s) => s.name === "Import");
    expect(step?.run).toBe("scripts/content-import.sh");
    expect(step?.env?.["CONCURRENCY"]).toBe("${{ inputs.concurrency }}");
  });

  it("re-projects the live problems' level and extras as its own choices, with no migration for the count", () => {
    const inputs = (imports.on["workflow_dispatch"] as { inputs: Record<string, { options?: string[]; default?: unknown }> }).inputs;
    expect(inputs["reproject"]).toMatchObject({ options: ["import", "dry-run", "only", "extras-dry-run", "extras-only"], default: "import" });
    const migrate = run.steps.find((s) => s.name === "Migrate");
    expect(migrate?.if).toContain("inputs.reproject != 'extras-dry-run'");
    expect(migrate?.if).not.toContain("extras-only");
    expect(run.steps.find((s) => s.name === "Import")?.env?.["REPROJECT"]).toBe("${{ inputs.reproject }}");
  });
});

describe("every workflow P00b touches", () => {
  it("keeps expressions out of shell scripts (no injection from inputs or refs)", () => {
    for (const j of [...Object.values(ci.jobs), ...Object.values(nightly.jobs), ...Object.values(visualUpdate.jobs)]) {
      for (const s of j.steps) expect(s.run ?? "").not.toContain("${{");
    }
    for (const s of setup.runs.steps) expect(s.run ?? "").not.toContain("${{");
  });
});

describe("the content report's summary (scripts/content-report.mjs)", () => {
  const dir = mkdtempSync(join(tmpdir(), "content-report-"));
  const summary = (text: string | null) => {
    const file = join(dir, `r${Math.random().toString(36).slice(2)}.json`);
    if (text !== null) writeFileSync(file, text);
    const out = spawnSync(process.execPath, [join(ROOT, "scripts", "content-report.mjs"), file], { encoding: "utf8" });
    expect(out.status).toBe(0);
    return out.stdout;
  };
  const item = (type: string, slug: string, errors: string[] = [], extra: Record<string, unknown> = {}) => ({ type, slug, errors, warnings: [], stats: {}, ...extra });

  it("counts by type and names every failing item with its errors", () => {
    const out = summary(
      JSON.stringify({
        global: [],
        items: [
          item("mcq", "apt-a"),
          item("mcq", "apt-b", ["correct: the solver says 2, the item says 1"]),
          item("dsa-problem", "two-sums", ["tests: a | b <script>"]),
          item("lesson", "skipped-one", ["never shown"], { skipped: true }),
        ],
      }),
    );
    expect(out).toContain("### Content run: 1/3 items pass (FAILED)");
    expect(out).toContain("| dsa-problem | 0 | 1 |");
    expect(out).toContain("| mcq | 1 | 2 |");
    expect(out).toContain("- `mcq apt-b`\n  - correct: the solver says 2, the item says 1");
    // A pipe or tag in an error cannot break the page.
    expect(out).toContain("  - tests: a \\| b &lt;script&gt;");
    expect(out).not.toContain("skipped-one");
    expect(out).not.toContain("never shown");
  });

  it("says all pass, lists the weakest tests by mutation, and folds the warnings", () => {
    const out = summary(
      JSON.stringify({
        global: [],
        items: [
          item("dsa-problem", "strong", [], { stats: { mutation: "20/20" } }),
          item("dsa-problem", "weak", [], { stats: { mutation: "3/4" }, warnings: ["mutation: 3/4 killed (goal 95%)"] }),
          item("dsa-problem", "none", [], { stats: { mutation: "0/0" } }),
          item("lesson", "short-one", [], { warnings: ["sections: 948 words, under the 1,200 aim"] }),
        ],
      }),
    );
    expect(out).toContain("### Content run: 4/4 items pass (all pass)");
    expect(out).toContain("**Mutation: the weakest tests (2 of 2)**");
    expect(out.indexOf("| weak | 3/4 |")).toBeLessThan(out.indexOf("| strong | 20/20 |"));
    expect(out).not.toContain("| none |");
    expect(out).toContain("<details><summary>Warnings (2 items)</summary>");
    expect(out).toContain("- `short-one`: sections: 948 words, under the 1,200 aim");
    expect(out).not.toContain("Failing");
  });

  it("caps long lists", () => {
    const many = Array.from({ length: 14 }, (_, i) => item("dsa-problem", `p${String(i).padStart(2, "0")}`, [], { stats: { mutation: `${i}/20` } }));
    const errors = Array.from({ length: 8 }, (_, i) => `error ${i}`);
    const out = summary(JSON.stringify({ global: ["manifest: no tracks"], items: [...many, item("mcq", "broken", errors)] }));
    expect(out).toContain("**Bundle errors (1)**\n\n- manifest: no tracks");
    expect(out).toContain("(FAILED)");
    expect(out).toContain("**Mutation: the weakest tests (10 of 14)**");
    expect(out).toContain("| p00 | 0/20 |");
    expect(out).not.toContain("| p10 |");
    expect(out).toContain("  - error 4\n  - … and 3 more");
    expect(out).not.toContain("error 5");
  });

  it("says so when there is no report to read", () => {
    expect(summary(null)).toContain("### Content run: no report");
    expect(summary("")).toContain("the validator stopped before it finished");
    expect(summary("{ not json")).toContain("### Content run: unreadable report");
  });
});

describe("the validator's flags, as the nightly reads them", () => {
  const validator = (...args: string[]) =>
    spawnSync(process.execPath, [join(ROOT, "scripts", "content-validate.mjs"), ...args], { cwd: ROOT, encoding: "utf8", timeout: 60_000 });

  it("prints its usage with --help, naming the flags the nightly passes", () => {
    const help = validator("--help");
    expect(help.status).toBe(0);
    expect(help.stdout).toContain("--mutate");
    expect(help.stdout).toContain("--json");
  });

  it("names --unsafe-local in its usage exactly when it accepts the flag", () => {
    const named = validator("--help").stdout.includes("--unsafe-local");
    const run = validator("--unsafe-local", join(ROOT, "content", "no-such-folder"));
    expect(run.status).not.toBe(0);
    expect(run.stderr.includes("unknown option --unsafe-local")).toBe(!named);
  });
});

describe("production-admin.yml: the few commands production takes", () => {
  const admin = workflow("production-admin.yml");
  const run = job(admin, "run");
  const step = run.steps.find((s) => s.name === "Run on the machine")!;
  const inputs = (admin.on["workflow_dispatch"] as { inputs: Record<string, { options?: string[]; default?: unknown }> }).inputs;
  const made = (env: Record<string, string>) =>
    spawnSync("bash", ["-c", `${step.run!.split("install -m 700")[0]}\necho "$cli$script"`], { encoding: "utf8", env: { PATH: process.env["PATH"], VM_USER: "ubuntu", VM_HOST: "vm.test", SITE: "learn", DRY_RUN: "true", KIND: "problem", SLUG: "two-sum", REASON: "copyright", REFERENCE: "", EVEN_RUNNING: "false", ...env } });
  const COMMANDS: Record<string, string> = {
    "web-judge-on": "web-judge-vm.sh on MODE --production",
    "web-judge-off": "web-judge-vm.sh off MODE --production",
    "web-judge-servers-on": "web-judge-vm.sh servers-on MODE --production",
    "web-judge-servers-off": "web-judge-vm.sh servers-off MODE --production",
    "learn-open": "learn-launch-cli.js --site 'learn' --open MODE",
    "learn-close": "learn-launch-cli.js --site 'learn' --close MODE",
    "potd-fill": "learn-potd-cli.js --site 'learn' MODE",
    "landing-on": "learn-landing-cli.js --site 'learn' --on MODE",
    "landing-off": "learn-landing-cli.js --site 'learn' --off MODE",
    "takedown-down": "content-takedown-cli.js --site 'learn' --down --kind 'problem' --slug 'two-sum' --reason 'copyright' MODE",
    "takedown-back": "content-takedown-cli.js --site 'learn' --back --kind 'problem' --slug 'two-sum' MODE",
  };

  it("offers these and no other, a dry run ticked, and each writes only when it is unticked", () => {
    expect([...inputs["command"]!.options!].sort()).toEqual([...Object.keys(COMMANDS), "web-judge-status", "takedown-list"].sort());
    expect(inputs["dry_run"]!.default).toBe(true);
    for (const [COMMAND, cli] of Object.entries(COMMANDS)) {
      expect(made({ COMMAND }).stdout.trim(), COMMAND).toBe(cli.replace("MODE", "--dry-run"));
      expect(made({ COMMAND, DRY_RUN: "false" }).stdout.trim(), COMMAND).toBe(cli.replace("MODE", "--confirm"));
      expect(made({ COMMAND, SITE: "learn'; id; '" }).status).toBe(1);
    }
    expect(made({ COMMAND: "takedown-down", SLUG: "two-sum,three-sum" }).stdout.trim()).toBe("content-takedown-cli.js --site 'learn' --down --kind 'problem' --slug 'two-sum,three-sum' --reason 'copyright' --dry-run");
    for (const wrong of [{ SLUG: "a'; id; '" }, { SLUG: "two-sum," }, { KIND: "site" }, { REFERENCE: "x' --confirm '" }]) expect(made({ COMMAND: "takedown-down", ...wrong }).status).toBe(1);
    expect(made({ COMMAND: "pack-hide" }).status).toBe(1);
    for (const s of Object.values(admin.jobs).flatMap((j) => j.steps)) expect(s.run ?? "").not.toContain("${{");
  });

  it("asks production's reviewer, and never pushes a deploy or an import out of the line", () => {
    expect(run).toMatchObject({ environment: "production", needs: ["machine-free"], concurrency: { group: "deploy-api-production", "cancel-in-progress": false } });
    const first = job(admin, "machine-free").steps[0]!;
    const asked = (busy: string, env: Record<string, string> = {}) => {
      const dir = mkdtempSync(join(tmpdir(), "production-admin-"));
      try {
        writeFileSync(join(dir, "gh"), `#!/bin/sh\ncase "$*" in *${busy}*) echo 1 ;; *) echo 0 ;; esac\n`, { mode: 0o755 });
        return spawnSync("bash", ["-c", first.run!], { encoding: "utf8", env: { PATH: `${dir}:${process.env["PATH"] ?? ""}`, REPO: "o/r", REF: "refs/heads/main", SITE: "learn", CONFIRM: "learn", ...env } }).status;
      } finally {
        rmSync(dir, { recursive: true, force: true });
      }
    };
    expect([asked("none"), asked("deploy-api.yml"), asked("content-import.yml")]).toEqual([0, 1, 1]);
    expect([asked("none", { CONFIRM: "" }), asked("none", { CONFIRM: "demo" }), asked("none", { REF: "refs/heads/x" })]).toEqual([1, 1, 1]);
  });
});

describe("restore-drill.yml: staging's database comes back from a dump", () => {
  const drill = workflow("restore-drill.yml");
  const { environment, steps } = job(drill, "drill") as Job & { environment?: string };
  const runs = steps.map((s) => s.run ?? "");

  it("is run by hand, on staging alone, never beside a deploy, and may change nothing in the repository", () => {
    expect(drill.on).toEqual({ workflow_dispatch: null });
    expect(environment).toBe("staging");
    expect(drill.permissions).toEqual({ contents: "read" });
    expect(drill.concurrency).toEqual({ group: "deploy-api-staging", "cancel-in-progress": false });
  });

  it("gives the source's address to the drill alone, restores on its own server, and keeps no copy", () => {
    const withSource = steps.filter((s) => JSON.stringify(s).includes("MIGRATE_DATABASE_URL"));
    expect(withSource.map((s) => s.name)).toEqual(["Dump, restore, compare"]);
    expect(JSON.stringify(drill.jobs["drill"])).toContain('"ADMIN_URL":"postgres://postgres@localhost:5432/postgres"');
    expect(steps.some((s) => (s.uses ?? "").includes("upload-artifact") || (s.uses ?? "").includes("cache@"))).toBe(false);
    for (const run of runs) expect(run).not.toContain("${{");
    // A failure before `tee` is the step's own.
    for (const run of runs.filter((r) => r.includes("| tee"))) expect(run).toContain("set -euo pipefail");
  });
});

describe("staging-admin.yml: Learn's commands", () => {
  const admin = workflow("staging-admin.yml");
  const run = job(admin, "run").steps.find((s) => s.name === "Run on the machine");
  const inputs = (admin.on["workflow_dispatch"] as { inputs: Record<string, { options?: string[]; default?: unknown }> }).inputs;
  /** The step's own script up to where it would reach the machine, printing the command it made. */
  const made = (env: Record<string, string>) =>
    spawnSync("bash", ["-c", `${run!.run!.split("install -m 700")[0]}\necho "$cli$script"`], { encoding: "utf8", env: { PATH: process.env["PATH"], VM_USER: "ubuntu", VM_HOST: "vm.test", SITE: "demo", DRY_RUN: "true", ...env } });
  const COMMANDS = {
    "landing-on": "learn-landing-cli.js --site 'demo' --on",
    "landing-off": "learn-landing-cli.js --site 'demo' --off",
    "open-for-review": "learn-review-cli.js --site 'demo' --open",
    "close-for-review": "learn-review-cli.js --site 'demo' --close",
    "streak-backfill": "learn-streak-cli.js backfill --site 'demo'",
    "potd-fill": "learn-potd-cli.js --site 'demo'",
    "web-judge-on": "web-judge-vm.sh on",
    "web-judge-off": "web-judge-vm.sh off",
    "web-judge-servers-on": "web-judge-vm.sh servers-on",
    "web-judge-servers-off": "web-judge-vm.sh servers-off",
    "ml-page-on": "learn-family-page-cli.js --site 'demo' --family ml --on",
    "ml-page-off": "learn-family-page-cli.js --site 'demo' --family ml --off",
    "web-page-on": "learn-family-page-cli.js --site 'demo' --family web --on",
    "web-page-off": "learn-family-page-cli.js --site 'demo' --family web --off",
    "fde-page-on": "learn-family-page-cli.js --site 'demo' --family fde --on",
    "fde-page-off": "learn-family-page-cli.js --site 'demo' --family fde --off",
    "lld-page-on": "learn-family-page-cli.js --site 'demo' --family lld --on",
    "lld-page-off": "learn-family-page-cli.js --site 'demo' --family lld --off",
    "hld-page-on": "learn-family-page-cli.js --site 'demo' --family hld --on",
    "hld-page-off": "learn-family-page-cli.js --site 'demo' --family hld --off",
    "profile-page-on": "learn-profile-page-cli.js --site 'demo' --on",
    "profile-page-off": "learn-profile-page-cli.js --site 'demo' --off",
    "contest-checks-on": "contest-checks-cli.js --site 'demo' --on",
    "contest-checks-off": "contest-checks-cli.js --site 'demo' --off",
    "projects-on": "learn-projects-cli.js --site 'demo' --on",
    "projects-off": "learn-projects-cli.js --site 'demo' --off",
    "battles-on": "learn-battles-cli.js --site 'demo' --on",
    "battles-off": "learn-battles-cli.js --site 'demo' --off",
    "learn-open": "learn-launch-cli.js --site 'demo' --open",
    "learn-close": "learn-launch-cli.js --site 'demo' --close",
    "verified-on": "learn-proof-cli.js --site 'demo' --on",
    "verified-off": "learn-proof-cli.js --site 'demo' --off",
  };

  it("offers them with a dry run ticked, and hands the script its inputs as settings alone", () => {
    expect(inputs["command"]!.options).toEqual(expect.arrayContaining(Object.keys(COMMANDS)));
    expect(inputs["dry_run"]!.default).toBe(true);
    expect(run?.run).not.toContain("${{");
  });

  it.each(Object.entries(COMMANDS))("%s writes only when the dry run is unticked, and takes nothing but a site's name", (COMMAND, cli) => {
    expect(made({ COMMAND }).stdout.trim()).toBe(`${cli} --dry-run`);
    expect(made({ COMMAND, DRY_RUN: "false" }).stdout.trim()).toBe(`${cli} --confirm`);
    expect(made({ COMMAND, SITE: "demo'; id; '" }).status).toBe(1);
    expect(made({ COMMAND, DRY_RUN: "maybe" }).status).toBe(1);
  });

  it("shows the web judge's state with the box ticked or not, and runs its script on staging's machine, not in the API's container", () => {
    for (const DRY_RUN of ["true", "false"]) expect(made({ COMMAND: "web-judge-status", DRY_RUN }).stdout.trim()).toBe("web-judge-vm.sh status");
    const shell = run!.run!;
    expect(shell).toContain("sudo ./scripts/$script </dev/null");
    expect(admin.jobs["run"]).toMatchObject({ environment: "staging" });
  });

  it("takes content down, puts it back and lists it, with nothing but plain words let through", () => {
    for (const DRY_RUN of ["true", "false"]) expect(made({ COMMAND: "takedown-list", DRY_RUN }).stdout.trim()).toBe("content-takedown-cli.js --site 'demo' --list");
    const down = { COMMAND: "takedown-down", KIND: "problem", SLUG: "two-sum", REASON: "copyright", REFERENCE: "", EVEN_RUNNING: "false" };
    expect(made(down).stdout.trim()).toBe("content-takedown-cli.js --site 'demo' --down --kind 'problem' --slug 'two-sum' --reason 'copyright' --dry-run");
    expect(made({ ...down, REFERENCE: "report 42, 31 Dec", EVEN_RUNNING: "true", DRY_RUN: "false" }).stdout.trim()).toBe(
      "content-takedown-cli.js --site 'demo' --down --kind 'problem' --slug 'two-sum' --reason 'copyright' --reference 'report 42, 31 Dec' --even-running --confirm",
    );
    expect(made({ ...down, COMMAND: "takedown-back", DRY_RUN: "false" }).stdout.trim()).toBe("content-takedown-cli.js --site 'demo' --back --kind 'problem' --slug 'two-sum' --confirm");
    for (const wrong of [{ KIND: "site" }, { SLUG: "" }, { SLUG: "a'; id; '" }, { REASON: "bored" }, { REFERENCE: "x' --confirm '" }]) expect(made({ ...down, ...wrong }).status, JSON.stringify(wrong)).toBe(1);
  });

  it("refuses a command that has no dry run while the box is ticked, and says why", () => {
    const others = inputs["command"]!.options!.filter((c) => !(c in COMMANDS) && c !== "web-judge-status" && !c.startsWith("takedown-"));
    expect(others).toEqual(["pack-hide", "pack-show", "contest-seed", "confirm-email"]);
    for (const COMMAND of others) {
      const ticked = made({ COMMAND, PACK: "cs-fundamentals", LEARNER_EMAIL: "asha@example.com" });
      expect([ticked.status, ticked.stdout]).toEqual([1, `::error::${COMMAND} has no dry run, so it did nothing: untick dry_run to run it.\n`]);
    }
    expect(made({ COMMAND: "confirm-email", LEARNER_EMAIL: "asha@example.com", DRY_RUN: "false" }).stdout.trim()).toBe("learner-email-cli.js --site 'demo' --email 'asha@example.com' --confirm");
  });
});
