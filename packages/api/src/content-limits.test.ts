import { describe, expect, it } from "vitest";
import { strToU8, zipSync } from "fflate";
import { BundleRefused, contentHash, LIMITS_GATE, manifestProblems, readBundle, schemaProblems } from "./content-bundle.js";
import { fillsWithin, ITEM_LIMITS, tooMuch } from "./content-limits.js";
import { bundleMediaProblems, imgMarkers, mediaRefProblems } from "./content-media-refs.js";
import { inlineLinks } from "./content-markdown.js";
import { importDocx } from "./docx-import.js";
import { importQuestions } from "./bank-import.js";
import { importCandidates } from "./candidate-import.js";
import { editorialPrograms } from "./editorial-code.js";
import { seedArgument } from "./contest-reseed.js";
import { bracketMarkers, imageInLine, withoutFences } from "./linear-text.js";
import { textKept } from "./content-text.js";
import { starterRules, unusedPythonImports } from "./content-starters.js";

/** What a staff upload can cost (PLAN §8 R3): an item over the limits is not read, and every reading is one pass. */
const bytes = (doc: unknown) => strToU8(JSON.stringify(doc));
const bundle = (items: readonly unknown[]) => bytes({ schema: "parikshaa.content/bundle@1", manifest: {}, items });
/** Milliseconds `run` takes: each of these took from many seconds to hours before. */
const took = (run: () => unknown): number => {
  const from = performance.now();
  run();
  return performance.now() - from;
};
const SOON = 1_500;

describe("an item's size", () => {
  it("passes what our largest items have, and names the field that is over", () => {
    expect(tooMuch({ schema: "parikshaa.content/lesson@1", body: "a".repeat(21_000), tests: Array.from({ length: 300 }, () => ({ input: "1\n".repeat(400) })) })).toBeNull();
    expect(tooMuch({ sections: [{ body: "a".repeat(ITEM_LIMITS.text + 1) }] })).toBe("sections[0].body: 100,001 characters; a text may have at most 100,000");
    expect(tooMuch({ code: [{ src: "a".repeat(ITEM_LIMITS.text + 1) }] })).toBeNull();
    expect(tooMuch({ code: [{ src: "a".repeat(ITEM_LIMITS.data + 1) }] })).toContain("code[0].src: 8,388,609 characters");
    expect(tooMuch({ media: Array.from({ length: ITEM_LIMITS.values }, () => 1) })).toContain("more than 100,000 values");
    expect(tooMuch(Array.from({ length: 50 }).reduce<unknown>((inner) => [inner], 1))).toContain("nested more than 40 deep");
    expect(tooMuch({ a: Array.from({ length: 11 }, () => "b".repeat(99_999)) })).toContain("characters together");
  });

  it("counts what a table, a dry run and a variant set would be written out as", () => {
    expect(tooMuch({ visual: { data: { headers: Array(500).fill("h"), rows: Array(500).fill([]) } } })).toContain("visual.data: a table of 250,000 cells");
    expect(tooMuch({ frames: Array.from({ length: 300 }, (_, i) => ({ vars: { [`v${i}`]: 1 } })) })).toContain("a table of 90,000 cells");
    const variants = (value: string) => ({ stem: "{{n}} ".repeat(1_000), variants: { params: [{ name: "n" }], sets: [{ n: "1" }, { n: value }] } });
    expect(tooMuch(variants("12345"))).toBeNull();
    expect(tooMuch(variants("9".repeat(10_000)))).toContain("variants.sets[1]: its values would add more than 2,000,000 characters");
    expect(fillsWithin(["{{a}} and {{b}}"], { a: "x".repeat(100), b: 2 })).toBe(true);
    expect(fillsWithin(["{{a}}".repeat(300)], { a: "x".repeat(10_000) })).toBe(false);
  });

  it("leaves an item over them unread in a bundle, and says which and why", () => {
    const { items } = readBundle(bundle([{ schema: "parikshaa.content/mcq@1", slug: "apt-long", title: "Long", stem: "a".repeat(200_000) }, { schema: "parikshaa.content/mcq@1", slug: "apt-fine" }]));
    expect(items[0]).toEqual({ file: "items[0]", item: { schema: "parikshaa.content/mcq@1", slug: "apt-long", title: "Long" }, problems: [{ gate: LIMITS_GATE, message: "stem: 200,000 characters; a text may have at most 100,000" }] });
    expect(items[1]!.problems).toEqual([]);
    expect(schemaProblems("mcq", { stem: "a".repeat(200_000) })).toEqual(["stem: 200,000 characters; a text may have at most 100,000"]);
    expect(manifestProblems({ schema: "parikshaa.content/bundle@1", manifest: { title: "a".repeat(200_000) } })).toEqual([{ gate: "manifest", message: "manifest: title: 200,000 characters; a text may have at most 100,000" }]);
  });

  it("holds what stands beside a manifest to the same limits", () => {
    const doc = { schema: "parikshaa.content/bundle@1", manifest: {} };
    expect(manifestProblems({ ...doc, items: Array.from({ length: 100_001 }, () => 1) })).toEqual([{ gate: "manifest", message: "manifest: 100001 items beside it; at most 600" }]);
    expect(manifestProblems({ ...doc, more: Array.from({ length: 100_001 }, () => 1) })).toEqual([{ gate: "manifest", message: "manifest: the item has more than 100,000 values: split it" }]);
  });

  it("reads a file many fields name once, counts what it fills, and keeps its complaints few", () => {
    const item = (n: number, file: string) => ({ schema: "parikshaa.content/lesson@1", slug: "l", code: Array.from({ length: n }, () => ({ src: { $file: file } })) });
    const zip = (doc: unknown, files: Record<string, Uint8Array> = {}) => zipSync({ "manifest.json": bytes({ schema: "parikshaa.content/bundle@1", manifest: {} }), "l/item.json": bytes(doc), ...files });
    expect(() => readBundle(zip(item(100, "a.txt"), { "l/a.txt": strToU8("a".repeat(1_000_000)) }))).toThrow(BundleRefused);
    expect(readBundle(zip(item(2, "a.txt"), { "l/a.txt": strToU8("hi") })).items[0]!.item).toMatchObject({ code: [{ src: "hi" }, { src: "hi" }] });
    const missing = readBundle(zip(item(5_000, "no.txt"))).items[0]!.problems;
    expect(missing).toHaveLength(16);
    expect(missing.at(-1)!.message).toBe("… and 4985 more");
  });

  it("hashes each picture file once, however many entries name it", () => {
    const assets = new Map([["p.png", new Uint8Array(20_000_000)]]);
    const item = { media: Array.from({ length: 5_000 }, (_, i) => ({ key: `k${i}`, file: "p.png" })) };
    expect(took(() => contentHash(item, { assets, file: "item.json" }))).toBeLessThan(SOON);
  });
});

describe("each reading in one pass", () => {
  /** The patterns the readers replace, on every text of these few characters. */
  const letters = (alphabet: string, length: number, seed: number) => {
    let x = seed;
    return Array.from({ length }, () => alphabet[(x = (x * 1_103_515_245 + 12_345) & 0x7fffffff) % alphabet.length]).join("");
  };

  it("finds what the patterns found", () => {
    for (let i = 0; i < 20_000; i++) {
      const ticks = letters("``````a\n", 1 + (i % 24), i + 1);
      expect(withoutFences(ticks), JSON.stringify(ticks)).toBe(ticks.replace(/(`{3,})[\s\S]*?\1/g, " "));
      const marks = letters("[[]]i:", 1 + (i % 20), i + 7).replaceAll("i", "[[img:");
      expect(bracketMarkers(marks, "img:").map((m) => [m.marker, m.inner]), marks).toEqual([...marks.matchAll(/\[\[img:([^\]]*)\]\]/g)].map((m) => [m[0], m[1]]));
      const image = letters("![]()a", 1 + (i % 14), i + 3);
      expect(imageInLine(image), image).toBe(/!\[[^\]\n]*\]\([^)\n]*\)/.test(image));
    }
  });

  it("reads hostile Markdown in time", () => {
    const n = 100_000;
    const report = () => ({ errors: [] as string[], warnings: [] as string[] });
    for (const text of ["`".repeat(n), `${"`".repeat(n / 2)}${"a".repeat(n / 2)}`, "[[img:".repeat(n / 6), "![".repeat(n / 2), "![](".repeat(n / 4)]) {
      expect(took(() => imgMarkers({ statement: text })), text.slice(0, 6)).toBeLessThan(SOON);
      expect(took(() => mediaRefProblems("dsa-problem", { statement: text }, report(), {})), text.slice(0, 6)).toBeLessThan(SOON);
    }
    for (const text of [`\`\`\`${" ".repeat(n)}!`, `#${" ".repeat(n)}x\u2028`, `|${"a|".repeat(200)}\n|${"-|".repeat(200)}\n${"|\n".repeat(n / 2)}`]) expect(took(() => inlineLinks(text)), text.slice(0, 6)).toBeLessThan(SOON);
    expect(took(() => bundleMediaProblems([{ type: "mcq", item: { stem: "[[img:".repeat(n / 6) }, file: "items[0]" }] as never, new Map()))).toBeLessThan(SOON);
    expect(took(() => textKept("a ".repeat(400_000), "b"))).toBeLessThan(SOON);
    // As long as each other, and nothing the same.
    expect(took(() => expect(textKept("a ".repeat(400_000), "b ".repeat(400_000))).toBeLessThan(0.8))).toBeLessThan(SOON);
  });

  it("reads an editorial's programs in one pass, closed by their own fence or a shorter one", () => {
    const old = (md: string) => [...md.matchAll(/^(`{3,}|~{3,})[ \t]*([^\n]*)\n([\s\S]*?)^\1[ \t]*$/gm)].flatMap((m, i) => (m[2]!.trim().split(/\s+/)[0] === "c" ? [{ block: i + 1, language: "c", source: m[3]! }] : []));
    for (let i = 0; i < 20_000; i++) {
      const md = letters("FFTcx \n\n\n", 2 + (i % 30), i + 1).replaceAll("F", "```").replaceAll("T", "`");
      expect(editorialPrograms(md, ["c"]), JSON.stringify(md)).toEqual(old(md));
    }
    const n = 200_000;
    for (const md of [`${"`".repeat(n / 2)}\n${"a".repeat(n / 2)}`, "```c\n".repeat(n / 5), `${"`".repeat(300)}\n`.repeat(n / 300), `\`\`\`${" ".repeat(n)}x\n`]) expect(took(() => editorialPrograms(md, ["c"])), md.slice(0, 6)).toBeLessThan(SOON);
  });

  it("looks for a generator's seed in one pass", () => {
    const n = 300_000;
    const uses = "\nrng = random.Random(seed)\n";
    for (const src of [`# seed(${" ".repeat(n)}x`, "seed(".repeat(n / 5), `"""\n${"seed,\n".repeat(n / 6)}"""${uses}`, `seed, n = ${",".repeat(n)}${uses}`, `${"seed, ".repeat(n / 6)}${uses}`, `seed${" ".repeat(n)}x${uses}`]) expect(took(() => seedArgument(src)), src.slice(0, 10)).toBeLessThan(SOON);
    expect(seedArgument(`seed, n = int(args[1]), max(int(args[0]), 2)${uses}`)).toBe(1);
  });

  it("reads a starter's imports as before, and a hostile one in time", () => {
    expect(unusedPythonImports("import heapq, math as m # both\nfrom os import (path)\nprint(m.pi)")).toEqual(["heapq", "path"]);
    const r = { errors: [] as string[], warnings: [] as string[] };
    for (const src of [`x${" ".repeat(200_000)}y`, `import a${" ".repeat(200_000)}b`, `import ${Array.from({ length: 50_000 }, (_, i) => `m${i}`).join(",")}\n${"pass\n".repeat(50_000)}`]) expect(took(() => starterRules({ languages: ["python"], starters: { python: src } }, r))).toBeLessThan(SOON);
  });
});

describe("a question file", () => {
  const docx = (body: string, more: Record<string, Uint8Array> = {}) => zipSync({ "word/document.xml": strToU8(`<w:document><w:body>${body}</w:body></w:document>`), ...more });
  const said = (text: string) => `<w:p><w:r><w:t>${text}</w:t></w:r></w:p>`;

  it("reads a hostile Word file in time", () => {
    const n = 300_000;
    const question = `${said("1. Which?")}${said("a) One")}${said("b) Two")}${said("Answer: a")}`;
    const hostile: Record<string, Uint8Array> = {
      "never closed": docx("<w:p>".repeat(n)),
      drawings: docx(`<w:p>${"<w:drawing>".repeat(n)}</w:p>`),
      deletions: docx(`<w:p>${"<w:del>".repeat(n)}</w:p>`),
      numbering: docx(`<w:p>${"<w:numPr>".repeat(n)}</w:p>`),
      "no tag's end": docx("<w:p".repeat(n)),
      relationships: docx(question, { "word/_rels/document.xml.rels": strToU8('<Relationship Id="a" '.repeat(n)) }),
      "a line of spaces": docx(said(`Q${" ".repeat(n)}x`)),
      marks: docx(`${question}${said(`Marks: 2${" ".repeat(n)}x`)}`),
      answers: docx(`${question}${said(`Answer: x${" ".repeat(n)}y`)}`),
      "a field's spaces": docx(`${question}${said(`Topic: a${" ".repeat(n)}&#8232;`)}`),
    };
    for (const [name, file] of Object.entries(hostile)) expect(took(() => importDocx(file)), name).toBeLessThan(SOON);
  });

  it("refuses more pictures, a longer passage and more questions than it can keep", () => {
    const png = Uint8Array.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, ...Array<number>(64).fill(0)]);
    const pictures = { "word/media/a.png": png, "word/_rels/document.xml.rels": strToU8('<Relationship Target="media/a.png" Id="r1"/>') };
    const drawing = '<w:drawing><wp:docPr id="1" descr="A tree"/><a:blip r:embed="r1"/></w:drawing>';
    const many = importDocx(docx(`<w:p>${drawing.repeat(200)}</w:p>`, pictures));
    expect(many).toMatchObject({ ok: false, problems: [{ message: expect.stringContaining("too many pictures") }] });
    const one = importDocx(docx(`<w:p><w:r><w:t>1. Which?</w:t></w:r>${drawing}</w:p>${said("a) One")}${said("b) Two")}${said("Answer: a")}`, pictures));
    expect(one).toMatchObject({ ok: true, drafts: [{ question: { images: [{ alt: "A tree" }] } }] });
    const passage = importDocx(docx(`${said("Passage: Long")}${said("word ".repeat(20_000))}${said("1. Which?")}${said("a) One")}${said("b) Two")}${said("Answer: a")}`));
    expect(passage).toMatchObject({ ok: false, problems: [{ message: expect.stringContaining("longer than 50,000 characters") }] });
    const lines = importDocx(docx(`<w:p><w:r><w:t>1. a</w:t>${"<w:br/><w:t>1. a</w:t>".repeat(50_000)}</w:r></w:p>`));
    expect(lines).toMatchObject({ ok: false, problems: [{ message: expect.stringContaining("At most") }] });
  });

  it("reads a hostile CSV in time, and refuses more columns and options than a question has", () => {
    const head = "kind,question,options,answer\n";
    expect(took(() => importQuestions(`${head}mcq,Which?,a|b,x${" ".repeat(300_000)}y`))).toBeLessThan(SOON);
    expect(took(() => importQuestions(`${head}mcq,Which?,${"a|".repeat(100_000)}b,"${"a,".repeat(100_000)}b"`))).toBeLessThan(SOON);
    expect(importQuestions(`${head}mcq,Which?,a|b|c,A and  C`)).toMatchObject({ ok: true, drafts: [{ question: { correctIndices: [0, 2] } }] });
    expect(importQuestions(`${head}mcq,Which?,${Array.from({ length: 30 }, (_, i) => `o${i}`).join("|")},A`)).toMatchObject({ ok: false, problems: [{ message: "The question has 30 options; at most 26." }] });
    expect(importQuestions(`${Array(500).fill("kind").join(",")}\n`)).toMatchObject({ ok: false, problems: [{ message: "The header row has 500 columns; at most 200." }] });
  });

  it("refuses a candidate list with more columns than one has", () => {
    expect(importCandidates(`ref,name${",x".repeat(500)}\nA1,Asha\n`, null, new Set())).toEqual({ drafts: [], problems: [{ row: 1, message: "The header row has 502 columns; at most 200." }], warnings: [] });
  });
});
