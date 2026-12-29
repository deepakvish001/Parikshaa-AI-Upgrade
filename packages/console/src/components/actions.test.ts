/// <reference types="node" />
// @vitest-environment node
import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { ACTIONS as REST } from "./actions.ts";
import { HIRE_ACTIONS } from "./hire-actions.ts";

const ACTIONS = { ...REST, ...HIRE_ACTIONS };

/**
 * The audit log and Home say what happened in words. Every action the API
 * can record is found in its source, and each must have its words here, so a
 * new one cannot reach the page as "practice problem edited".
 */
describe("the audit log's words", () => {
  it("has words for every action the API records", () => {
    const dir = new URL("../../../api/src/", import.meta.url);
    const recorded = new Set<string>();
    for (const file of readdirSync(dir).filter((f) => f.endsWith(".ts") && !f.endsWith(".test.ts"))) {
      const source = readFileSync(new URL(file, dir), "utf8");
      // An action is named where an audit entry is written: within a few lines of audit( or recordAudit(.
      const lines = source.split("\n");
      lines.forEach((line, i) => {
        if (!/audit\(|Audit\(/.test(line)) return;
        for (const near of lines.slice(i, i + 4)) for (const m of near.matchAll(/"([a-z]+\.[a-z_]+)"/g)) recorded.add(m[1]!);
      });
    }
    expect(recorded.size).toBeGreaterThan(40);
    // Quoted strings near an audit call that are host names, not actions.
    const notActions = new Set(["greenhouse.io"]);
    const missing = [...recorded].filter((a) => !(a in ACTIONS) && !notActions.has(a));
    expect(missing).toEqual([]);
  });
});

describe("Hire's words", () => {
  it("are in its own file, and in that alone", () => {
    expect(Object.keys(REST).filter((a) => a.startsWith("hire."))).toEqual([]);
    expect(Object.keys(HIRE_ACTIONS).filter((a) => !a.startsWith("hire."))).toEqual([]);
  });
});

describe("TP1's audit words", () => {
  it("has words for every catalog action core names", async () => {
    const { CATALOG_AUDIT } = await import("@parikshaa/core/browser");
    expect(CATALOG_AUDIT.filter((a) => !(a in ACTIONS))).toEqual([]);
  });

  it("has words for the actions the TP1 routes name before any lane records them", () => {
    const named = ["prep.solution_hidden", "prep.solution_shown", "content.item_drafted", "prep.potd_filled"];
    expect(named.filter((a) => !(a in ACTIONS))).toEqual([]);
  });
});
