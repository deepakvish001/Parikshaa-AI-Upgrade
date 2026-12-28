import { spawnSync } from "node:child_process";
import { statSync } from "node:fs";
import { mkdir, mkdtemp, rm, stat } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { DEFAULT_LIMITS, sandboxed } from "./execute.js";
import {
  explainSelfTest,
  PROBE,
  PROBE_PROGRAM,
  probeCommand,
  sandboxSelfTest,
  shellQuote,
  spawnProbe,
  type ProbeOutcome,
  type ProbeSpawner,
  type SelfTestResult,
} from "./selftest.js";

/**
 * The start-up probe (selftest.ts). gVisor is not here, so most cases hand the
 * self-test what the wrapper would have said; the last ones, as root, run the
 * real wrapper on this machine (CI runs this suite again under sudo).
 */

const slot = { uid: 61000, gid: 61000 };
const isRoot = process.getuid?.() === 0;
let workRoot: string;
beforeAll(async () => {
  workRoot = await mkdtemp(join(tmpdir(), "selftest-test-"));
});
afterAll(async () => {
  await rm(workRoot, { recursive: true, force: true });
});

const STATUS = ["CapInh:\t0000000000000000", "CapPrm:\t0000000000000000", "CapEff:\t0000000000000000", "CapAmb:\t0000000000000000", "NoNewPrivs:\t1"];
const report = ({ uid = "61000", gid = "61000", groups = "61000", pid = "1", status = STATUS, userns = "userns: refused", writable = ["/tmp", "/tmp/runs/selftest-x", "/tmp/runs/selftest-x/probe", "/var/tmp", "/dev/shm", "end"] } = {}) =>
  ["parikshaa-sandbox-probe", uid, gid, groups, pid, ...status, userns, "own: /tmp/runs/selftest-x", ...writable.map((at) => `writable: ${at}`), ""].join("\n");
const ran = (outcome: Partial<ProbeOutcome>): ProbeOutcome => ({ status: 0, signal: null, stdout: "", stderr: "", ...outcome });
const selfTest = (outcome: Partial<ProbeOutcome>) => sandboxSelfTest(slot, workRoot, () => ran(outcome));

/** The by-hand block that ends the failure message: the setup line, then the probe's command (several lines: the filter's Python). */
const byHand = (message: string) => {
  const [setup = "", ...command] = message.slice(message.indexOf("\n  mkdir -p ") + 1).split("\n");
  return { setup: setup.trim(), command: command.join("\n").trim() };
};

const failed = (result: SelfTestResult) => {
  if (result.ok) throw new Error("expected the self-test to fail");
  return result;
};

describe("the start-up probe", () => {
  it("goes through exactly the wrapper every run gets, on the slot it was given, from a directory of its own under the work root", async () => {
    let seen: readonly string[] = [];
    let where = "";
    let mode = 0;
    const result = await sandboxSelfTest(slot, workRoot, (command, cwd) => {
      seen = command;
      where = cwd;
      mode = statSync(join(cwd, PROBE_PROGRAM)).mode & 0o777;
      return ran({ stdout: report() });
    });
    expect(result).toEqual({ ok: true });
    expect(seen).toEqual(sandboxed(PROBE, { limits: DEFAULT_LIMITS, addressSpace: true, slot }));
    expect(seen.slice(0, 13)).toEqual(["unshare", "--mount", "--net", "--ipc", "--uts", "--pid", "--fork", "--kill-child", "--", "python3", "-I", "-S", "-c"]);
    expect(seen).toContain("prlimit");
    const setpriv = seen.indexOf("setpriv");
    expect(seen.slice(setpriv, setpriv + 6)).toEqual(["setpriv", "--reuid=61000", "--regid=61000", "--clear-groups", "--no-new-privs", "--"]);
    // The run's seccomp filter, then the probe: a program of the work directory, as ./main is for C and C++.
    expect(seen.slice(setpriv + 6, setpriv + 10)).toEqual(["python3", "-I", "-S", "-c"]);
    expect(seen.slice(-PROBE.length)).toEqual(PROBE);
    expect(PROBE[0]).toBe("./probe");
    expect(where.startsWith(join(workRoot, "selftest-"))).toBe(true);
    expect(mode).toBe(0o755);
    // And it cleans up after itself.
    await expect(stat(where)).rejects.toThrow();
  });

  it("fails when /proc shows no capability sets: it proves nothing then", async () => {
    const result = failed(await selfTest({ stdout: report({ status: [] }) }));
    expect(result.step).toBe("probe");
    expect(result.detail).toContain("CapPrm, CapEff, NoNewPrivs");
    const noEffective = failed(await selfTest({ stdout: report({ status: STATUS.filter((line) => !line.startsWith("CapEff")) }) }));
    expect(noEffective.detail).toContain("CapEff");
  });

  it("fails without no_new_privs, which keeps setuid programs from making candidate code root again", async () => {
    const result = failed(await selfTest({ stdout: report({ status: STATUS.map((line) => line.replace("NoNewPrivs:\t1", "NoNewPrivs:\t0")) }) }));
    expect(result.step).toBe("setpriv");
    expect(result.detail).toContain("no_new_privs");
    expect(result.hint).toContain("--no-new-privs");
  });

  it("fails when the program can make a user namespace: the run's seccomp filter is missing", async () => {
    const result = failed(await selfTest({ stdout: report({ userns: "userns: made" }) }));
    expect(result.step).toBe("seccomp");
    expect(result.hint).toContain("NO_NAMESPACES");
    expect(failed(await selfTest({ stdout: report({ userns: "" }) })).step).toBe("seccomp");
  });

  it("fails when the program may write anywhere another run may read", async () => {
    const result = failed(await selfTest({ stdout: report({ writable: ["/tmp", "/tmp/runs/selftest-other", "/var/lib/shared", "end"] }) }));
    expect(result.step).toBe("room");
    expect(result.detail).toContain("/tmp/runs/selftest-other, /var/lib/shared");
    // A list cut short, or none, proves nothing.
    expect(failed(await selfTest({ stdout: report({ writable: ["/tmp"] }) })).step).toBe("room");
    expect(failed(await selfTest({ stdout: report({ writable: [] }) })).step).toBe("room");
  });

  it("names the run's own places when they cannot be made", async () => {
    const result = failed(await selfTest({ status: 125, stderr: "room: could not mount tmpfs on /tmp: Operation not permitted\n" }));
    expect(result.step).toBe("room");
    expect(result.hint).toContain("cap_add: [SYS_ADMIN]");
  });

  it("names unshare and the missing capability when the namespaces are refused (staging, 1 Dec 2026)", async () => {
    const result = failed(await selfTest({ status: 1, stderr: "unshare: unshare failed: Operation not permitted\n" }));
    expect(result.step).toBe("unshare");
    expect(result.detail).toContain("unshare failed: Operation not permitted");
    expect(result.hint).toContain("CAP_SYS_ADMIN");
    expect(result.hint).toContain("cap_add: [SYS_ADMIN]");
    expect(result.hint).toContain("--cap-add SYS_ADMIN");
    const message = explainSelfTest(result, slot, "/tmp/parikshaa-runs");
    expect(message).toContain("The sandbox self-test failed at unshare");
    expect(message).toContain("unshare --mount --net --ipc --uts --pid --fork --kill-child -- python3 -I -S -c");
    expect(message).toContain("the runner will not start");
  });

  it("prints a command line that a shell reads back as the very argv that ran", () => {
    const { setup, command } = byHand(explainSelfTest({ ok: false, step: "unshare", detail: "d", hint: "h" }, slot, "/tmp/parikshaa-runs"));
    expect(setup).toBe("mkdir -p /tmp/parikshaa-runs/by-hand && cp /bin/sh /tmp/parikshaa-runs/by-hand/probe && chown -R 61000:61000 /tmp/parikshaa-runs/by-hand && cd /tmp/parikshaa-runs/by-hand");
    // A shell splits it back into exactly probeCommand(slot): the probe's script and the filter stay one argument each.
    const echoed = spawnSync("sh", ["-c", `python3 -c 'import json, sys; print(json.dumps(sys.argv[1:]))' ${command}`], { encoding: "utf8" });
    expect(echoed.status, echoed.stderr).toBe(0);
    expect(JSON.parse(echoed.stdout)).toEqual(probeCommand(slot));
    expect(shellQuote("it's")).toBe(`'it'\\''s'`);
    expect(shellQuote("--cpu=3")).toBe("--cpu=3");
    expect(shellQuote("")).toBe("''");
  });

  it("names prlimit when a limit cannot be set", async () => {
    const result = failed(await selfTest({ status: 1, stderr: "prlimit: failed to set the NPROC resource limit: Operation not permitted\n" }));
    expect(result.step).toBe("prlimit");
    expect(result.hint).toContain("ulimit");
  });

  it("names setpriv when it cannot drop to the slot's uid", async () => {
    const result = failed(await selfTest({ status: 1, stderr: "setpriv: setresuid failed: Operation not permitted\n" }));
    expect(result.step).toBe("setpriv");
    expect(result.hint).toContain("CAP_SETUID");
  });

  it("names the work directory when the probe may not be run from it (Docker's tmpfs is noexec unless told)", async () => {
    const result = failed(await selfTest({ status: 127, stderr: "seccomp: failed to execute ./probe: Permission denied\n" }));
    expect(result.step).toBe("workdir");
    expect(result.hint).toContain("noexec");
    expect(result.hint).toContain("- /tmp:size=512m,mode=1777,exec");
    expect(result.hint).toContain("--tmpfs /tmp:exec,size=512m,mode=1777");
  });

  it("names the work directory when it cannot make one there", async () => {
    const result = failed(await sandboxSelfTest(slot, join(workRoot, "no", "such", "place"), () => ran({ stdout: report() })));
    expect(result.step).toBe("workdir");
    expect(result.detail).toContain("could not prepare the probe's directory");
  });

  it("names the layer that is missing from the image, not the one that tried to start it", async () => {
    const result = failed(await selfTest({ status: 1, stderr: "unshare: failed to execute prlimit: No such file or directory\n" }));
    expect(result.step).toBe("prlimit");
    expect(result.hint).toContain("Dockerfile.runner");
    const noPython = failed(await selfTest({ status: 127, stderr: "setpriv: failed to execute python3: No such file or directory\n" }));
    expect(noPython.step).toBe("seccomp");
    expect(noPython.hint).toContain("python3");
    const noUnshare = failed(await selfTest({ status: null, error: { code: "ENOENT", message: "spawnSync unshare ENOENT" } }));
    expect(noUnshare.step).toBe("unshare");
    expect(noUnshare.hint).toContain("not in the runner's image");
  });

  it("names the filter when it cannot be installed", async () => {
    const result = failed(await selfTest({ status: 1, stderr: "seccomp: could not install the filter: Invalid argument\n" }));
    expect(result.step).toBe("seccomp");
    expect(result.hint).toContain("prctl");
  });

  it("says when the probe hangs", async () => {
    const result = failed(await selfTest({ status: null, signal: "SIGKILL", error: { code: "ETIMEDOUT", message: "spawnSync unshare ETIMEDOUT" } }));
    expect(result.step).toBe("timeout");
  });

  it("fails on a probe that ran but failed itself, or printed something else", async () => {
    expect(failed(await selfTest({ status: 2, stderr: "sh: 1: something odd\n" })).step).toBe("probe");
    expect(failed(await selfTest({ status: null, signal: "SIGSEGV" })).detail).toContain("killed by SIGSEGV");
    expect(failed(await selfTest({ stdout: "hello\n" })).step).toBe("probe");
  });

  it("fails when the program still ran as root", async () => {
    const result = failed(await selfTest({ stdout: report({ uid: "0", gid: "0" }) }));
    expect(result.step).toBe("setpriv");
    expect(result.detail).toContain("uid 0 gid 0");
  });

  it("fails when the program kept supplementary groups", async () => {
    const result = failed(await selfTest({ stdout: report({ groups: "61000 0" }) }));
    expect(result.step).toBe("setpriv");
    expect(result.hint).toContain("--clear-groups");
  });

  it("fails when the program shares the runner's PID namespace", async () => {
    const result = failed(await selfTest({ stdout: report({ pid: "4242" }) }));
    expect(result.step).toBe("unshare");
    expect(result.detail).toContain("process 4242");
  });

  it("fails when the program holds any capability, in any set", async () => {
    for (const set of ["CapInh", "CapPrm", "CapEff", "CapAmb"]) {
      const status = STATUS.map((line) => (line.startsWith(set) ? `${set}:\t0000000000200000` : line));
      const result = failed(await selfTest({ stdout: report({ status }) }));
      expect(result.step).toBe("setpriv");
      expect(result.detail).toContain(`${set} 0000000000200000`);
    }
  });

  // The real wrapper, on this machine's kernel rather than gVisor's: proves the
  // probe's own expectations hold where they can.
  describe.skipIf(!isRoot)("as root, through the real wrapper", () => {
    const rootSlot = { uid: 61003, gid: 61003 };

    it("passes", async () => {
      expect(await sandboxSelfTest(rootSlot, workRoot)).toEqual({ ok: true });
    });

    // Staging's failure on a real kernel: root without CAP_SYS_ADMIN, as Docker's
    // default set leaves a container.
    it("fails at unshare, naming CAP_SYS_ADMIN, for a runner without it", async () => {
      const withoutSysAdmin: ProbeSpawner = (command, cwd) => spawnProbe(["setpriv", "--bounding-set", "-sys_admin", "--", ...command], cwd);
      const result = failed(await sandboxSelfTest(rootSlot, workRoot, withoutSysAdmin));
      expect(result.step).toBe("unshare");
      expect(result.detail).toContain("unshare: unshare failed: Operation not permitted");
      expect(result.hint).toContain("CAP_SYS_ADMIN");
    });

    // The next failure after it: a work root on a tmpfs mounted as Docker mounts one by default.
    it("fails at the work directory when the work root is mounted noexec", async () => {
      const mounted = join(workRoot, "noexec");
      await mkdir(mounted);
      const mount = spawnSync("mount", ["-t", "tmpfs", "-o", "noexec,nosuid,nodev,size=16m,mode=1777", "tmpfs", mounted], { encoding: "utf8" });
      expect(mount.status, mount.stderr).toBe(0);
      try {
        const result = failed(await sandboxSelfTest(rootSlot, mounted));
        expect(result.step).toBe("workdir");
        expect(result.detail).toContain("failed to execute ./probe: Permission denied");
        expect(result.hint).toContain("noexec");
      } finally {
        spawnSync("umount", [mounted]);
      }
    });

    it("prints a command that, pasted, fails the same way", async () => {
      const withoutSysAdmin: ProbeSpawner = (command, cwd) => spawnProbe(["setpriv", "--bounding-set", "-sys_admin", "--", ...command], cwd);
      const result = failed(await sandboxSelfTest(rootSlot, workRoot, withoutSysAdmin));
      const { setup, command } = byHand(explainSelfTest(result, rootSlot, workRoot));
      const pasted = spawnSync("sh", ["-c", `${setup} && setpriv --bounding-set -sys_admin -- ${command}`], { encoding: "utf8" });
      await rm(join(workRoot, "by-hand"), { recursive: true, force: true });
      expect(pasted.status).not.toBe(0);
      expect(pasted.stderr).toContain("unshare: unshare failed: Operation not permitted");
      // And with the capability, the pasted probe reports as the runner's own does.
      const fine = spawnSync("sh", ["-c", `${setup} && ${command}`], { encoding: "utf8" });
      await rm(join(workRoot, "by-hand"), { recursive: true, force: true });
      expect(fine.status, fine.stderr).toBe(0);
      expect(fine.stdout).toContain("parikshaa-sandbox-probe\n61003\n61003\n61003\n1\n");
      expect(fine.stdout).toContain("NoNewPrivs:\t1");
      expect(fine.stdout).toContain("userns: refused");
    });
  });
});
