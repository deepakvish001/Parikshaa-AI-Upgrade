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
  readonly stop: () => void;
}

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
        RUNNER_TOKEN: "main-test-token-0123456789abcdef0123456789",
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
