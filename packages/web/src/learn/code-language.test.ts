import { readdirSync, readFileSync, statSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { describe, expect, it } from "vitest";
import { forLanguage, inLanguageQuiz } from "./code-language.ts";

/**
 * A course's code language in what Learn shows (code-language.ts): a lesson's
 * Markdown and a problem's editorial keep the course's own code, every block
 * of it, and leave out the other language's with what belongs to it; a
 * lesson's quiz leaves out the questions about the other language alone.
 * Checked on fixtures shaped like the launch content, and on the launch
 * lessons themselves (content/launch).
 */

const ROOT = join(__dirname, "../../../..");
const block = (lang: string, src: string, caption?: string) => [`\`\`\`${lang}`, src, "```", ...(caption === undefined ? [] : ["", `*${caption}*`])].join("\n");
const body = (...sections: readonly (readonly [string, ...string[]])[]) => `${sections.map(([heading, ...parts]) => [`## ${heading}`, ...parts].join("\n\n")).join("\n\n")}\n`;

describe("a section headed for one language", () => {
  // Shaped like S2's structs-and-classes-basics: each one-language section holds a worked example in both.
  const structs = body(
    ["Why a record", "A student has a name and marks."],
    ["C++ struct", "In C++, a record is a `struct`.", block("cpp", "struct Student {};", "worked example 1: a Student record (C++)"), block("java", "static class Student {}", "worked example 1: a Student record (Java)")],
    [
      "Java class (and record)",
      "In Java, a record is a small class.",
      block("java", "record Point(int x, int y) {}"),
      "**Worked example 2.** A constructor and a small function.",
      block("cpp", "Item rice(\"rice\", 60, 5);", "worked example 2: a constructor and cost() (C++)"),
      block("java", 'new Item("rice", 60, 5);', "worked example 2: a constructor and cost() (Java)"),
    ],
    ["Worked examples (C++ and Java)", block("cpp", "// topper", "worked example 3 (C++)"), block("java", "// topper", "worked example 3 (Java)")],
  );

  it("keeps the course's own worked examples in it, every one, and drops the other language's", () => {
    const cpp = forLanguage(structs, "cpp");
    expect([...cpp.matchAll(/worked example (\d)[^*]*\(C\+\+\)/g)].map((m) => m[1])).toEqual(["1", "2", "3"]);
    expect(cpp).not.toContain("(Java)*");
    expect(cpp).not.toContain("record Point");
    expect(cpp).toContain("## Java class (and record)");
    const java = forLanguage(structs, "java");
    expect([...java.matchAll(/worked example (\d)[^*]*\(Java\)/g)].map((m) => m[1])).toEqual(["1", "2", "3"]);
    expect(java).not.toContain("(C++)*");
    expect(java).toContain("record Point(int x, int y) {}");
    expect(java).toContain("## C++ struct");
  });

  it("still leaves out a section about the other language that has none of this one's code", () => {
    const md = body(["The shape of a Java program", "Every Java program has a class.", block("java", "public class Main {}", "The Java shape.")], ["Fast I/O in Java", "Use a BufferedReader."]);
    expect(forLanguage(md, "cpp")).toBe("");
    expect(forLanguage(md, "java")).toBe(md);
  });
});

describe("the lead-in before the other language's block", () => {
  it("goes with it when it is one line, in bold or ending in a colon, naming only the other language", () => {
    const md = body([
      "Coming Up With The Solution",
      "Mark each seen value by its sign.",
      "**C++: sign marking with `abs`.**",
      block("cpp", "int v = abs(a[i]);"),
      "Building the answer in a string handles `NONE`.",
      "**Java: the same, with `Math.abs`.**",
      block("java", "int v = Math.abs(a[i]);"),
      "Here is the same loop in Java:",
      block("java", "for (int x : a) {}"),
      "In C++ and Java alike, the sign is free:",
      block("java", "a[v - 1] = -a[v - 1];"),
      "A longer paragraph about Java\nthat runs over two lines.",
      block("java", "int n = 0;"),
      "All values are at most 10^5.",
    ]);
    const cpp = forLanguage(md, "cpp");
    for (const kept of ["**C++: sign marking with `abs`.**", "int v = abs(a[i]);", "Building the answer", "In C++ and Java alike", "A longer paragraph about Java", "All values are at most 10^5."]) expect(cpp).toContain(kept);
    for (const gone of ["Java: the same", "Math.abs", "Here is the same loop in Java:", "for (int x : a)", "```java"]) expect(cpp).not.toContain(gone);
    const java = forLanguage(md, "java");
    expect(java).not.toContain("C++: sign marking");
    expect(java).not.toContain("int v = abs(");
    expect(java).toContain("**Java: the same, with `Math.abs`.**");
    expect(java).toContain("Here is the same loop in Java:");
  });

  it("stays with a block that stays: the only code of its section", () => {
    const md = body(["Understand The Problem", "**Java: reading the input.**", block("java", "Scanner in = new Scanner(System.in);")]);
    expect(forLanguage(md, "cpp")).toBe(md);
  });
});

describe("code blocks back to back in several languages (an editorial's references)", () => {
  const tabs = ["c", "cpp", "java", "python", "javascript"].map((l) => block(l, `// the ${l} reference`)).join("\n\n");
  const md = body(["Writing The Solution", "Sanity checks first.", tabs, "All 5 programs mark, then read."], ["A brute force", "A sketch:", block("python", "seen = set(a)"), "Then the C++ way:", block("cpp", "set<int> seen;")]);

  it("keep only the course's language among them, and nothing else changes", () => {
    const cpp = forLanguage(md, "cpp");
    expect(cpp).toContain("// the cpp reference");
    for (const l of ["c", "java", "python", "javascript"]) expect(cpp).not.toContain(`// the ${l} reference`);
    expect(cpp).toContain("All 5 programs mark, then read.");
    // A lone block in another language is the only code of its step: it stays.
    expect(cpp).toContain("seen = set(a)");
    const java = forLanguage(md, "java");
    expect(java).toContain("// the java reference");
    for (const l of ["c", "cpp", "python", "javascript"]) expect(java).not.toContain(`// the ${l} reference`);
    expect(forLanguage(md, null)).toBe(md);
  });

  it("are left alone when the course's language is not among them, and so are other blocks (text, sql)", () => {
    const sql = body(["Writing The Solution", block("sql", "SELECT 1;"), block("sql", "SELECT 2;"), block("text", "1")]);
    expect(forLanguage(sql, "cpp")).toBe(sql);
    const noCpp = body(["Writing The Solution", block("python", "print(1)"), block("javascript", "console.log(1)"), "And in C++ later.", block("cpp", "cout << 1;")]);
    expect(forLanguage(noCpp, "cpp")).toBe(noCpp);
  });
});

describe("a lesson's quiz in one language", () => {
  const q = (stem: string, options: readonly string[] = []) => ({ stem, options });

  it("leaves out a question about the other language alone, by its name or its code", () => {
    expect(inLanguageQuiz(q('Java: `System.out.print("A");` What is the output?'), "cpp")).toBe(false);
    expect(inLanguageQuiz(q('What does `cout << "A";` print?'), "java")).toBe(false);
    expect(inLanguageQuiz(q("Why does `List<int> a = new ArrayList<>();` not compile?"), "cpp")).toBe(false);
    expect(inLanguageQuiz(q("In C++, what does `vector<int> a(4);` hold?"), "java")).toBe(false);
    expect(inLanguageQuiz(q('Java: `System.out.print("A");` What is the output?'), "java")).toBe(true);
  });

  it("asks one about both languages, or neither, and every one with no course", () => {
    expect(inLanguageQuiz(q("Why must the count be long long in C++ or long in Java?"), "cpp")).toBe(true);
    expect(inLanguageQuiz(q("Which debug line is safe?", ['cout << "x";', 'System.out.println("x");', "cerr << x;"]), "java")).toBe(true);
    expect(inLanguageQuiz(q("How many calls does fib(4) make?"), "cpp")).toBe(true);
    // "JavaScript" is not Java.
    expect(inLanguageQuiz(q("Which JavaScript method sorts in place?"), "cpp")).toBe(true);
    expect(inLanguageQuiz(q('Java: `System.out.print("A");`'), null)).toBe(true);
  });

  it("reads the options too", () => {
    expect(inLanguageQuiz(q("Which container fits?", ["ArrayList", "an array"]), "cpp")).toBe(false);
    expect(inLanguageQuiz(q("Which container fits?", ["A vector / ArrayList with add", "an array"]), "cpp")).toBe(true);
  });
});

describe("the launch lessons (content/launch)", () => {
  type Code = { readonly lang: string; readonly src: string; readonly caption?: string; readonly expected_output?: string };
  type Section = { readonly heading: string; readonly body: string; readonly code?: readonly Code[] };
  const resolve = (value: unknown, dir: string): unknown => {
    if (Array.isArray(value)) return value.map((v) => resolve(v, dir));
    if (typeof value === "object" && value !== null) {
      const keys = Object.keys(value);
      if (keys.length === 1 && keys[0] === "$file") return readFileSync(join(dir, (value as { $file: string }).$file), "utf8");
      return Object.fromEntries(keys.map((k) => [k, resolve((value as Record<string, unknown>)[k], dir)]));
    }
    return value;
  };
  const walk = (dir: string): string[] => readdirSync(dir).flatMap((name) => (statSync(join(dir, name)).isDirectory() ? walk(join(dir, name)) : [join(dir, name)]));
  const fence = (lang: string, src: string) => `\`\`\`${lang}\n${src.replace(/\n+$/, "")}\n\`\`\``;
  /** As content-publish.ts `lessonBody` writes it. */
  const lessonBody = (sections: readonly Section[]) =>
    sections
      .flatMap((s) => [
        `## ${s.heading}`,
        s.body.trim(),
        ...(s.code ?? []).flatMap((c) => [fence(c.lang, c.src), ...(c.caption === undefined ? [] : [`*${c.caption}*`]), ...(c.expected_output === undefined ? [] : [`Output:\n\n${fence("text", c.expected_output)}`])]),
      ])
      .join("\n\n");
  const lessons = walk(join(ROOT, "content/launch"))
    .filter((path) => basename(dirname(path)) === "lesson" && basename(path) === "item.json")
    .map((path) => ({ path, item: resolve(JSON.parse(readFileSync(path, "utf8")), dirname(path)) as { readonly sections: readonly Section[] } }));
  const count = (md: string, lang: "cpp" | "java") => md.split("\n").filter((line) => line.trim() === `\`\`\`${lang}`).length;

  it("keep every block of each course's own language, in every lesson", () => {
    expect(lessons.length).toBeGreaterThan(0);
    const lost = lessons.flatMap(({ path, item }) => {
      const md = lessonBody(item.sections);
      return (["cpp", "java"] as const).flatMap((lang) => (count(forLanguage(md, lang), lang) < count(md, lang) ? [`${path.slice(ROOT.length + 1)} in ${lang}`] : []));
    });
    expect(lost).toEqual([]);
  });
});

describe("a course in C or in Python", () => {
  const refs = ["c", "cpp", "java", "python", "javascript"].map((l) => `\`\`\`${l}\n// ${l}\n\`\`\``).join("\n\n");
  it("shows its own reference of the five, and leaves a lone block of another language", () => {
    expect(forLanguage(`## The code\n\n${refs}\n`, "python").match(/```[a-z]+/g)).toEqual(["```python"]);
    expect(forLanguage(`## The code\n\n${refs}\n`, "c").match(/```[a-z]+/g)).toEqual(["```c"]);
    expect(forLanguage("## Slow\n\n```python\nx = 1\n```\n", "c")).toContain("```python");
  });
  it("leaves out a quiz question that speaks of C++ or Java alone", () => {
    expect(inLanguageQuiz({ stem: "In C++, what does `cout << 1` print?" }, "c")).toBe(false);
    expect(inLanguageQuiz({ stem: "In C, what does `printf` return?" }, "c")).toBe(true);
    expect(inLanguageQuiz({ stem: "What is 7 % 2?" }, "python")).toBe(true);
  });
});
