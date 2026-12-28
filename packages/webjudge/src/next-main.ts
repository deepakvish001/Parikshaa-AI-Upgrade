import { spawnSync } from "node:child_process";
import { mkdir } from "node:fs/promises";
import { encodeProject, type NextCheck } from "@parikshaa/core";
import { buildRunnerServer, explainSelfTest, sandboxSelfTest } from "@parikshaa/runner";
import { chromiumPath } from "./browser.js";
import { nextInstalled, nextRoom } from "./next.js";
import { nextJudge } from "./next-judge.js";
import { sandboxStage } from "./server/sandbox.js";

/**
 * The Next.js judge for learners' submissions (Dockerfile.nextjudge): the web judge's protocol, for Next.js projects alone, one at a
 * time. It runs under gVisor and nowhere else, and serves only once its sandbox has held and it has built and judged a small site. More at once is
 * more containers, a processor each (docs/learn/WEB-STUDIO.md, "Next.js").
 */
const fail = (message: string): never => {
  process.stderr.write(`${message}\n`);
  process.exit(1);
};
const token = process.env["RUNNER_TOKEN"] ?? fail("RUNNER_TOKEN is not set");
if (token.length < 32) fail("RUNNER_TOKEN must be at least 32 characters");
const log = spawnSync("dmesg", { encoding: "utf8" });
if (!`${log.stdout}${log.stderr}`.includes("gVisor")) fail("The Next.js judge runs under gVisor alone: run the container with runtime: runsc.");
if (process.getuid?.() !== 0) fail("The Next.js judge needs root inside its sandbox, to give each part a uid of its own.");
if (!nextInstalled()) fail("Next.js is not installed (packages/webjudge/next-kit)");
const room = nextRoom();
if (room.copy === undefined) fail("There is no build cache (packages/webjudge/next-kit/cache): node dist/next-warm.js makes it");

const slot = { uid: 62000, gid: 62000 };
const workRoot = process.env["RUNNER_WORKDIR"] ?? "/tmp/parikshaa-next";
await mkdir(workRoot, { recursive: true, mode: 0o711 });
const held = await sandboxSelfTest(slot, workRoot);
if (!held.ok) fail(explainSelfTest(held, slot, workRoot));

const judge = nextJudge(chromiumPath(), (options) => sandboxStage(options, room));
const check: NextCheck = {
  title: { en: "Self-test", hg: "Self-test" },
  steps: [
    { do: "request", path: "/" },
    { expect: "status", is: 200 },
    { do: "click", on: { role: "button", name: "Go" } },
    { expect: "text", on: { css: "p" }, is: "went" },
  ],
};
const files = {
  "app/layout.tsx": 'import type { ReactNode } from "react";\nexport default function Layout({ children }: { children: ReactNode }) {\n  return <html lang="en"><body>{children}</body></html>;\n}\n',
  "app/page.tsx": '"use client";\nimport { useState } from "react";\nexport default function Page() {\n  const [said, say] = useState("");\n  return <main><button onClick={() => say("went")}>Go</button><p>{said}</p></main>;\n}\n',
};
const began = Date.now();
const tried = await judge({ language: "web", source: encodeProject(files, { runs: "next" }), tests: [{ id: "self", input: JSON.stringify(check), expected: "" }] }, { workRoot, slot }).catch((error: unknown) => fail(`The self-test failed: ${error instanceof Error ? error.message : String(error)}`));
if (!tried.compiled || tried.tests[0]?.status !== "passed") fail(`The self-test failed: ${JSON.stringify(tried)}`);
process.stdout.write(`self-test passed: a site was built, served and clicked in ${Date.now() - began} ms\n`);

const app = buildRunnerServer({ token, workRoot, slots: [slot], run: judge, languages: ["web"], maxQueue: 20 });
const port = Number(process.env["PORT"] ?? "4200");
await app.listen({ port, host: "0.0.0.0" });
process.stdout.write(`Next.js judge listening on :${port}\n`);
