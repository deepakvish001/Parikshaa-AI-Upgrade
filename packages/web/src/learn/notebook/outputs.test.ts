import { describe, expect, it } from "vitest";
import { readOutput, readVariables, withOutput, type Output } from "./outputs.ts";

const table = { kind: "table", columns: ["a", "b"], number: [true, false], index: ["0"], rows: [["1", "x"]], of: [1, 2], gapRow: null, gapColumn: null };

describe("what a cell made, read from a frame nobody vouches for", () => {
  it("takes the kinds it knows, whole", () => {
    expect(readOutput({ kind: "text", text: "a\n", error: true })).toEqual({ kind: "text", text: "a\n", error: true });
    expect(readOutput(table)).toEqual(table);
    expect(readOutput({ kind: "error", name: "KeyError", text: "'x'", line: 2, where: [["6", 2, "df['x']"], ["6", "2", "bad"]] })).toEqual({ kind: "error", name: "KeyError", text: "'x'", line: 2, where: [["6", 2, "df['x']"]] });
  });

  it("refuses what it does not know, a table whose rows do not fit, and a picture that is not a PNG", () => {
    for (const bad of [null, "text", [], { kind: "html", text: "<b>" }, { kind: "text" }, { ...table, rows: [["1"]] }, { ...table, rows: [] }, { ...table, columns: [1, 2] }, { ...table, of: [-1, 2] }]) expect(readOutput(bad), JSON.stringify(bad)).toBeNull();
    expect(readOutput({ kind: "chart", png: "iVBORw0KGgoAAAA=", title: "Onion" })).toEqual({ kind: "chart", png: "iVBORw0KGgoAAAA=", title: "Onion" });
    for (const png of ["PHN2Zz4=", 'iVBORw0KGgo" onerror="x', "", 7]) expect(readOutput({ kind: "chart", png, title: "" })).toBeNull();
  });

  it("puts what is printed in pieces together, and an error's words apart", () => {
    const text = (t: string, error = false): Output => ({ kind: "text", text: t, error });
    expect([text("a"), text("b"), text("c", true), text("d")].reduce<readonly Output[]>(withOutput, [])).toEqual([text("ab"), text("c", true), text("d")]);
  });

  it("reads the variables, and leaves out what is not one", () => {
    expect(readVariables([["df", "DataFrame", "5 rows, 2 columns"], ["x", 1, ""], "y"])).toEqual([{ name: "df", type: "DataFrame", shape: "5 rows, 2 columns" }]);
    expect(readVariables(undefined)).toEqual([]);
  });
});
