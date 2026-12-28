import { createContext, runInContext } from "node:vm";
import type { CodeRunner } from "@parikshaa/runner";

/**
 * A stand-in for the judge that really runs a JavaScript program, for tests of what we send it (ai-work-run.ts). Not a
 * sandbox: only for programs a test wrote.
 */
export const jsRunner: CodeRunner = {
  run: async (request) => {
    let stdout = "";
    let status = "wrong_answer";
    let stderr = "";
    const write = (text: string) => ((stdout += text), true);
    try {
      runInContext(request.source, createContext({ process: { stdout: { write } }, console: { log: (...x: unknown[]) => write(`${x.join(" ")}\n`) } }), { timeout: 300 });
    } catch (error) {
      const late = (error as { code?: string }).code === "ERR_SCRIPT_EXECUTION_TIMEOUT";
      status = late ? "time_limit" : "runtime_error";
      stderr = String(error);
    }
    return { compiled: true, compileOutput: "", tests: request.tests.map((t) => ({ id: t.id, status, stdout, stderr, timeMs: 3, memoryKb: 900, checkerMessage: null })) } as never;
  },
};
