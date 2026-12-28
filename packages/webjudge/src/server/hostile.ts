import { spawnSync } from "node:child_process";
import { encodeProject, type ServerCheck, type ServerRun, type ServerStep, type WebFiles } from "@parikshaa/core";
import type { TestResult } from "@parikshaa/runner";
// The built judge: its caller is a program of its own, started by path.
import { sandboxStage, webJudge } from "../../dist/index.js";

/**
 * For the hostile tests of the server sandbox (sandbox.test.ts, sandbox-limits.test.ts). Under gVisor alone, as root:
 * `scripts/webjudge-gvisor.sh` runs them in throwaway sandboxes. Anywhere else they are skipped, for they mount and kill.
 */
export const gvisor = spawnSync("dmesg", { encoding: "utf8" }).stdout?.includes("gVisor") === true && process.getuid?.() === 0;
if (!gvisor && process.env["REQUIRE_GVISOR"] === "1") throw new Error("Not under gVisor as root");

const slot = { uid: 62000, gid: 62000 };
export const TOKEN = "the-judges-own-token-1f0c";
export const WANTED = "only-the-judge-knows-7c21";
const judge = webJudge(() => "/none", sandboxStage);
const words = { en: "A check", hg: "Ek check" };

interface Told extends Omit<TestResult, "stdout"> {
  readonly message: string;
  readonly log: string;
  readonly bodies: readonly string[];
}
export async function run(files: WebFiles, checks: readonly (readonly ServerStep[] | Omit<ServerCheck, "title">)[], more: Partial<ServerRun> = {}): Promise<readonly Told[]> {
  const about: ServerRun = { runs: "server", start: "node server.js", packages: [], ...more };
  const tests = checks.map((c, i) => ({ id: `c${i}`, input: JSON.stringify({ title: words, ...("steps" in c ? c : { steps: c }) }), expected: "" }));
  const result = await judge({ language: "web", source: encodeProject(files, about), tests }, { workRoot: "/tmp", slot });
  if (!result.compiled) throw new Error(result.compileOutput);
  return result.tests.map(({ stdout, ...t }) => {
    const said = JSON.parse(stdout || "{}") as { message?: { en: string }; log?: string; seen?: { answer?: { body: string } }[] };
    return { ...t, message: said.message?.en ?? "", log: said.log ?? "", bodies: (said.seen ?? []).map((s) => s.answer?.body ?? "") };
  });
}
/** A server that does something at its start and then answers "ok" to everything. */
export const server = (before: string, answer = 'res.end("ok")'): WebFiles => ({
  "server.js": `import { createServer } from "node:http";\nimport fs from "node:fs";\nimport net from "node:net";\nimport os from "node:os";\nimport { spawn, spawnSync, execSync } from "node:child_process";\n${before}\ncreateServer(async (req, res) => { ${answer} }).listen(process.env.PORT);\n`,
});
export const OK: ServerStep[] = [{ do: "request", path: "/" }, { expect: "body", is: "ok" }];
export const lines = (t: Told | undefined, mark: string) => (t?.log ?? "").split("\n").filter((l) => l.startsWith(mark));
/** The judge is as well as before: a plain submission passes. */
export const stillWell = async (): Promise<boolean> => (await run(server(""), [OK]))[0]?.status === "passed";
