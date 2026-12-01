import { describe, expect, it } from "vitest";
import { DEFAULT_LIMITS, sandboxed } from "./execute.js";
import { explainSelfTest, PROBE, probeCommand, sandboxSelfTest, spawnProbe, type ProbeOutcome, type SelfTestResult } from "./selftest.js";

/**
 * The start-up probe (selftest.ts). gVisor is not here, so each case hands the
 * self-test what the wrapper would have said; the last two, as root, run the
 * real wrapper on this machine (CI runs this suite again under sudo).
 */

const slot = { uid: 61000, gid: 61000 };
const isRoot = process.getuid?.() === 0;

const ran = (outcome: Partial<ProbeOutcome>): ProbeOutcome => ({ status: 0, signal: null, stdout: "", stderr: "", ...outcome });
const report = (uid = "61000", gid = "61000", pid = "1", caps = ["CapPrm:\t0000000000000000", "CapEff:\t0000000000000000", "CapAmb:\t0000000000000000"]) =>
  ["parikshaa-sandbox-probe", uid, gid, pid, ...caps, ""].join("\n");

const failed = (result: SelfTestResult) => {
  if (result.ok) throw new Error("expected the self-test to fail");
  return result;
};

describe("the start-up probe", () => {
  it("goes through exactly the wrapper every run gets, on the slot it was given", () => {
    let seen: readonly string[] = [];
    const result = sandboxSelfTest(slot, (command) => {
      seen = command;
      return ran({ stdout: report() });
    });
    expect(result).toEqual({ ok: true });
    expect(seen).toEqual(sandboxed(PROBE, { limits: DEFAULT_LIMITS, addressSpace: true, slot }));
    expect(seen.slice(0, 8)).toEqual(["unshare", "--net", "--ipc", "--uts", "--pid", "--fork", "--kill-child", "--"]);
    expect(seen).toContain("prlimit");
    const setpriv = seen.indexOf("setpriv");
    expect(seen.slice(setpriv, setpriv + 6)).toEqual(["setpriv", "--reuid=61000", "--regid=61000", "--clear-groups", "--no-new-privs", "--"]);
    expect(seen.slice(-PROBE.length)).toEqual(PROBE);
  });

  it("passes when /proc reports no capability lines at all", () => {
    expect(sandboxSelfTest(slot, () => ran({ stdout: report("61000", "61000", "1", []) }))).toEqual({ ok: true });
  });

  it("names unshare and the missing capability when the namespaces are refused (staging, 1 Dec 2026)", () => {
    const result = failed(sandboxSelfTest(slot, () => ran({ status: 1, stderr: "unshare: unshare failed: Operation not permitted\n" })));
    expect(result.step).toBe("unshare");
    expect(result.detail).toContain("unshare failed: Operation not permitted");
    expect(result.hint).toContain("CAP_SYS_ADMIN");
    expect(result.hint).toContain("cap_add: [SYS_ADMIN]");
    expect(result.hint).toContain("--cap-add SYS_ADMIN");
    const message = explainSelfTest(result, slot);
    expect(message).toContain("The sandbox self-test failed at unshare");
    expect(message).toContain("unshare --net --ipc --uts --pid --fork --kill-child -- prlimit");
    expect(message).toContain("the runner will not start");
  });

  it("names prlimit when a limit cannot be set", () => {
    const result = failed(sandboxSelfTest(slot, () => ran({ status: 1, stderr: "prlimit: failed to set the NPROC resource limit: Operation not permitted\n" })));
    expect(result.step).toBe("prlimit");
    expect(result.hint).toContain("ulimit");
  });

  it("names setpriv when it cannot drop to the slot's uid", () => {
    const result = failed(sandboxSelfTest(slot, () => ran({ status: 1, stderr: "setpriv: setresuid failed: Operation not permitted\n" })));
    expect(result.step).toBe("setpriv");
    expect(result.hint).toContain("CAP_SETUID");
  });

  it("names the layer that is missing from the image, not the one that tried to start it", () => {
    const result = failed(sandboxSelfTest(slot, () => ran({ status: 1, stderr: "unshare: failed to execute prlimit: No such file or directory\n" })));
    expect(result.step).toBe("prlimit");
    expect(result.hint).toContain("Dockerfile.runner");
    const noUnshare = failed(sandboxSelfTest(slot, () => ran({ status: null, error: { code: "ENOENT", message: "spawnSync unshare ENOENT" } })));
    expect(noUnshare.step).toBe("unshare");
    expect(noUnshare.hint).toContain("not in the runner's image");
  });

  it("says when the probe hangs", () => {
    const result = failed(sandboxSelfTest(slot, () => ran({ status: null, signal: "SIGKILL", error: { code: "ETIMEDOUT", message: "spawnSync unshare ETIMEDOUT" } })));
    expect(result.step).toBe("timeout");
  });

  it("fails on a probe that ran but failed itself, or printed something else", () => {
    expect(failed(sandboxSelfTest(slot, () => ran({ status: 2, stderr: "sh: 1: something odd\n" }))).step).toBe("probe");
    expect(failed(sandboxSelfTest(slot, () => ran({ status: null, signal: "SIGSEGV" }))).detail).toContain("killed by SIGSEGV");
    expect(failed(sandboxSelfTest(slot, () => ran({ stdout: "hello\n" }))).step).toBe("probe");
  });

  it("fails when the program still ran as root", () => {
    const result = failed(sandboxSelfTest(slot, () => ran({ stdout: report("0", "0") })));
    expect(result.step).toBe("setpriv");
    expect(result.detail).toContain("uid 0 gid 0");
  });

  it("fails when the program shares the runner's PID namespace", () => {
    const result = failed(sandboxSelfTest(slot, () => ran({ stdout: report("61000", "61000", "4242") })));
    expect(result.step).toBe("unshare");
    expect(result.detail).toContain("process 4242");
  });

  it("fails when the program holds any capability", () => {
    const caps = ["CapPrm:\t0000000000000000", "CapEff:\t0000000000200000", "CapAmb:\t0000000000000000"];
    const result = failed(sandboxSelfTest(slot, () => ran({ stdout: report("61000", "61000", "1", caps) })));
    expect(result.step).toBe("setpriv");
    expect(result.detail).toContain("CapEff:\t0000000000200000");
  });

  it("the command it reports is the one it ran", () => {
    expect(probeCommand(slot)).toEqual(sandboxed(PROBE, { limits: DEFAULT_LIMITS, addressSpace: true, slot }));
  });

  // The real wrapper, on this machine's kernel rather than gVisor's: proves the
  // probe's own expectations (uid, pid 1, no capabilities) hold where they can.
  it.skipIf(!isRoot)("passes through the real wrapper, as root", () => {
    expect(sandboxSelfTest({ uid: 61003, gid: 61003 })).toEqual({ ok: true });
  });

  // Staging's failure on a real kernel: root without CAP_SYS_ADMIN, as Docker's
  // default set leaves a container.
  it.skipIf(!isRoot)("fails at unshare, naming CAP_SYS_ADMIN, for a runner without it", () => {
    const withoutSysAdmin = (command: readonly string[]) => spawnProbe(["setpriv", "--bounding-set", "-sys_admin", "--", ...command]);
    const result = failed(sandboxSelfTest({ uid: 61003, gid: 61003 }, withoutSysAdmin));
    expect(result.step).toBe("unshare");
    expect(result.detail).toContain("unshare: unshare failed: Operation not permitted");
    expect(result.hint).toContain("CAP_SYS_ADMIN");
  });
});
