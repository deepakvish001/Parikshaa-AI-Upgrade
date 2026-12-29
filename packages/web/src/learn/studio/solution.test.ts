import { describe, expect, it } from "vitest";
import { SETUP, SOLVED } from "./fixture.ts";
import { codeRunsOf, solutionFiles } from "./solution.ts";

const block = (lang: string, text: string) => `\`\`\`${lang}\n${text.trimEnd()}\n\`\`\``;
const EDITORIAL = `## How\n\nCount on every press.\n\n${block("javascript", "let n = 0;")}\n\nThen the grid.\n\n## The whole solution\n\n${["index.html:html", "style.css:css", "app.js:javascript"].map((f) => block(f.split(":")[1]!, SOLVED[f.split(":")[0]!]!)).join("\n\n")}\n`;

describe("the solution's files", () => {
  it("parts the editorial's code into runs", () => {
    expect(codeRunsOf(EDITORIAL).map((run) => run.map((b) => b.lang))).toEqual([["javascript"], ["html", "css", "javascript"]]);
    // A longer fence holds a shorter one.
    expect(codeRunsOf("````md\n```js\nx\n```\n````")).toEqual([[{ lang: "md", text: "```js\nx\n```" }]]);
  });

  it("are the starter's with the editorial's last blocks over them", () => {
    const found = solutionFiles(EDITORIAL, SETUP)!;
    expect(found.changed).toEqual(["index.html", "style.css", "app.js"]);
    expect(found.files).toEqual(SOLVED);
  });

  it("tells two files of one language apart by the starter each is like", () => {
    const two = { ...SETUP, files: [...SETUP.files, { path: "extra.js", content: "export const price = 40;\nexport const name = 1;\n" }] };
    const text = `${block("javascript", "export const price = 40;\nexport const name = 2;")}\n\n${block("javascript", SOLVED["app.js"]!)}`;
    expect(solutionFiles(text, two)!.files["extra.js"]).toBe("export const price = 40;\nexport const name = 2;\n");
  });

  it("are not guessed at", () => {
    expect(solutionFiles(null, SETUP)).toBeNull();
    expect(solutionFiles("No code here.", SETUP)).toBeNull();
    // Like no file the learner may change.
    expect(solutionFiles(block("css", "a { color: red; }"), SETUP)).toBeNull();
    // Two blocks that would both be app.js.
    expect(solutionFiles(`${block("javascript", SOLVED["app.js"]!)}\n\n${block("javascript", SOLVED["app.js"]!)}`, SETUP)).toBeNull();
  });
});
