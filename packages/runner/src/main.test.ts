import { spawn, spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { chmod, mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

/**
 * main.ts itself, started as the runner image starts it, under
 * RUNNER_ISOLATION=gvisor. It must refuse to serve when its sandbox cannot run
 * a program: nothing else stops a runner that answers /health and fails every
 * run (staging, 1 Dec 2026), since the deploy checks ask /health alone.
 *
 * It needs root, as the runner has inside gVisor, and the built runner
 * (dist/main.js, which `npm run typecheck` and `npm run build` write). gVisor is
 * not here: a stand-in `dmesg` says it is, and the real wrapper runs on this
 * machine's kernel. CI runs this suite again under sudo.
 */

const isRoot = process.getuid?.() === 0;
const MAIN = fileURLToPath(new URL("../dist/main.js", import.meta.url));

const freePort = () =>
  new Promise<number>((ok, fail) => {
    const server = createServer();
    server.once("error", fail);
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      server.close(() => ok(typeof address === "object" && address !== null ? address.port : 0));
    });
  });

interface Started {
  readonly code: number | null;
  readonly stdout: string;
  readonly stderr: string;
  /** Answers /health while it serves; null once it has exited. */
  readonly health: () => Promise<number | null>;
  /** A run request, as the API sends one: the status and the answer. */
  readonly post: (body: unknown) => Promise<{ readonly status: number; readonly answer: unknown }>;
  readonly stop: () => void;
}

const TOKEN = "main-test-token-0123456789abcdef0123456789";

describe.skipIf(!isRoot)("the runner's start under gVisor, as root", () => {
  let root: string;
  let fakeBin: string;
  beforeAll(async () => {
    expect(existsSync(MAIN), `${MAIN} is missing: build the runner first (npm run build)`).toBe(true);
    root = await mkdtemp(join(tmpdir(), "runner-main-"));
    fakeBin = join(root, "bin");
    await mkdir(fakeBin);
    // gVisor's kernel names itself in its boot log; this machine's does not.
    await writeFile(join(fakeBin, "dmesg"), "#!/bin/sh\necho '[    0.000000] Starting gVisor...'\n");
    await chmod(join(fakeBin, "dmesg"), 0o755);
  });
  afterAll(async () => {
    await rm(root, { recursive: true, force: true });
  });

  /** Start main.js (under `wrap`, e.g. a narrower bounding set), and wait until it serves or exits. */
  const start = async (workRoot: string, wrap: readonly string[] = []): Promise<Started> => {
    const port = await freePort();
    const argv = [...wrap, process.execPath, MAIN];
    const child = spawn(argv[0]!, argv.slice(1), {
      env: {
        PATH: `${fakeBin}:${process.env["PATH"] ?? "/usr/bin:/bin"}`,
        RUNNER_ISOLATION: "gvisor",
        RUNNER_TOKEN: TOKEN,
        RUNNER_SLOTS: "1",
        RUNNER_WORKDIR: workRoot,
        PORT: String(port),
      },
      stdio: ["ignore", "pipe", "pipe"],
    });
    let stdout = "";
    let stderr = "";
    child.stdout.on("data", (chunk: Buffer) => (stdout += chunk.toString("utf8")));
    child.stderr.on("data", (chunk: Buffer) => (stderr += chunk.toString("utf8")));
    const code = await new Promise<number | null>((resolve) => {
      child.once("exit", (exitCode) => resolve(exitCode));
      const listening = setInterval(() => {
        if (stdout.includes("runner listening")) {
          clearInterval(listening);
          resolve(null);
        }
      }, 20);
      child.once("exit", () => clearInterval(listening));
    });
    return {
      code,
      stdout,
      stderr,
      health: async () => (code === null ? (await fetch(`http://127.0.0.1:${port}/health`)).status : null),
      post: async (body) => {
        const response = await fetch(`http://127.0.0.1:${port}/run`, {
          method: "POST",
          headers: { authorization: `Bearer ${TOKEN}`, "content-type": "application/json" },
          body: JSON.stringify(body),
        });
        return { status: response.status, answer: (await response.json()) as unknown };
      },
      stop: () => child.kill("SIGKILL"),
    };
  };

  it("runs its self-test, then serves", async () => {
    const workRoot = join(root, "runs");
    const runner = await start(workRoot);
    try {
      expect(runner.code, runner.stderr).toBeNull();
      expect(runner.stdout).toContain(`sandbox self-test passed: a program ran from uid 61000's own directory under ${workRoot}`);
      expect(await runner.health()).toBe(200);
    } finally {
      runner.stop();
    }
  }, 30_000);

  // Staging's next failure (import run 46619167377, 1 Dec 2026): in its container the runner is process 1, which
  // inherits every orphan and reaps none. A run stopped at its time limit left one behind, owned by the slot's uid,
  // and every later run on that slot then answered 500: "Processes of uid … survived cleanup".
  it("keeps its slot clean after a run it stopped at its time limit, as process 1 of its container", async () => {
    // A slot's uid reaches its run's directory through every directory above it, as through /tmp in the image.
    await chmod(root, 0o711);
    // --kill-child: stopping the test's unshare stops the runner in it too.
    const runner = await start(join(root, "runs-pid1"), ["unshare", "--pid", "--fork", "--kill-child", "--mount-proc", "--"]);
    try {
      expect(runner.code, runner.stderr).toBeNull();
      const echo = { language: "python", source: "print(input())\n", tests: [{ id: "echo", input: "hi\n", expected: "hi\n" }] };
      const spin = { language: "python", source: "while True:\n    pass\n", tests: [{ id: "spin", input: "", expected: "" }], limits: { timeMs: 500 } };
      const passes = async () => {
        const answered = await runner.post(echo);
        expect(answered, JSON.stringify(answered)).toMatchObject({ status: 200, answer: { compiled: true, tests: [{ status: "passed" }] } });
      };
      const stopped = async () => {
        const answered = await runner.post(spin);
        expect(answered, JSON.stringify(answered)).toMatchObject({ status: 200, answer: { compiled: true, tests: [{ status: "time_limit" }] } });
        // Nothing of the wrapper's own in what the learner is shown.
        expect((answered.answer as { tests: { stderr: string }[] }).tests[0]!.stderr).not.toContain("unshare");
      };
      await passes();
      await stopped();
      // Its one slot, again and again, as one item's requests come one after another.
      for (let i = 0; i < 3; i++) await passes();
      await stopped();
      await passes();
      expect(await runner.health()).toBe(200);
      // Nothing of the slot's uid is left, not even a zombie for process 1 to reap.
      expect(spawnSync("pgrep", ["-u", "61000"], { encoding: "utf8" }).stdout.trim()).toBe("");
    } finally {
      runner.stop();
    }
  }, 60_000);

  // Staging's failure: Docker's default capabilities, without CAP_SYS_ADMIN.
  it("refuses to start without CAP_SYS_ADMIN, and says why", async () => {
    const runner = await start(join(root, "runs"), ["setpriv", "--bounding-set", "-sys_admin", "--"]);
    expect(runner.code).toBe(1);
    expect(runner.stdout).not.toContain("runner listening");
    expect(runner.stderr).toContain("The sandbox self-test failed at unshare");
    expect(runner.stderr).toContain("CAP_SYS_ADMIN");
    expect(runner.stderr).toContain("the runner will not start");
  }, 30_000);

  // The next failure after it: a work root on a tmpfs mounted as Docker mounts one by default.
  it("refuses to start when its work root is mounted noexec", async () => {
    const mounted = join(root, "noexec");
    await mkdir(mounted);
    const mount = spawnSync("mount", ["-t", "tmpfs", "-o", "noexec,nosuid,nodev,size=16m,mode=1777", "tmpfs", mounted], { encoding: "utf8" });
    expect(mount.status, mount.stderr).toBe(0);
    try {
      const runner = await start(join(mounted, "parikshaa-runs"));
      expect(runner.code).toBe(1);
      expect(runner.stderr).toContain("The sandbox self-test failed at workdir");
      expect(runner.stderr).toContain("noexec");
    } finally {
      spawnSync("umount", [mounted]);
    }
  }, 30_000);
});

describe.skipIf(!isRoot)("two development runners on one machine", () => {
  it("run programs under the uids each was given, so that cleaning up one never kills the other's", async () => {
    const start = async (firstUid: number) => {
      const port = await freePort();
      const workdir = await mkdtemp(join(tmpdir(), "runner-uid-"));
      const child = spawn(process.execPath, [MAIN], { env: { ...process.env, RUNNER_ISOLATION: "unsafe-none", RUNNER_TOKEN: TOKEN, RUNNER_SLOTS: "1", RUNNER_WORKDIR: workdir, PORT: String(port), RUNNER_FIRST_UID: String(firstUid) }, stdio: "ignore" });
      const run = async (source: string) => {
        const res = await fetch(`http://127.0.0.1:${port}/run`, { method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${TOKEN}` }, body: JSON.stringify({ language: "python", source, tests: [{ id: "a", input: "", expected: "" }], limits: { timeMs: 10_000, memoryMb: 256 }, fullOutput: true }) });
        return ((await res.json()) as { tests: { stdout: string }[] }).tests[0]!.stdout.trim();
      };
      await expect.poll(() => fetch(`http://127.0.0.1:${port}/health`).then((r) => r.status, () => 0), { timeout: 20_000 }).toBe(200);
      return { run, stop: () => (child.kill(), rm(workdir, { recursive: true, force: true })) };
    };
    const [one, two] = await Promise.all([start(130_000), start(130_064)]);
    try {
      const uid = "import os\nprint(os.getuid())";
      // The first sleeps while the second runs and cleans up after itself, several times over.
      const slow = one.run("import time\ntime.sleep(2)\nprint('whole')");
      for (let i = 0; i < 3; i++) expect(await two.run(uid)).toBe("130064");
      expect(await slow).toBe("whole");
      expect(await one.run(uid)).toBe("130000");
    } finally {
      await Promise.all([one.stop(), two.stop()]);
    }
  }, 60_000);
});
