import { describe, expect, it } from "vitest";
import { DEFAULT_LEARN_CONFIG, learnConfigProblems, normalizeLearnConfig } from "./learn-config.js";
import { DEFAULT_NOTICE_SETTINGS, firstLine } from "./learn-notices.js";

describe("the messages staff let Learn send", () => {
  it("are all on in a setting saved before them, and only a whole, right one is taken", () => {
    const { notices: _, ...older } = DEFAULT_LEARN_CONFIG;
    expect(learnConfigProblems(older)).toEqual([]);
    expect(normalizeLearnConfig(older).notices).toEqual(DEFAULT_NOTICE_SETTINGS);
    const off = { ...DEFAULT_NOTICE_SETTINGS, replies: false, perDay: 1 };
    expect(normalizeLearnConfig({ ...older, notices: off }).notices).toEqual(off);
    expect(learnConfigProblems({ ...older, notices: { ...off, help: "yes", perDay: 0 } })).toEqual(["notices.help: on or off", "notices.perDay: a whole number from 1 to 10"]);
    expect(learnConfigProblems({ ...older, notices: null })).toEqual(["notices: each kind on or off"]);
    expect(normalizeLearnConfig({ ...older, notices: { help: false } }).notices).toEqual(DEFAULT_NOTICE_SETTINGS);
  });
});

describe("the first line of what somebody wrote", () => {
  it("is plain words: no marks, no address, nothing after it", () => {
    expect(firstLine("\n\n## Use a **map**, not a `set`\nsecret below")).toBe("Use a map, not a set");
    expect(firstLine("> see [the notes](https://evil.example/x) and http://a.example/b?c")).toBe("see the notes and (link)");
    expect(firstLine("- first\n- second")).toBe("first");
    expect(firstLine("---\n\nपहले छाँटो, फिर देखो")).toBe("पहले छाँटो, फिर देखो");
    // A site or an address typed plainly: a mail program makes a link of those too, under our name.
    expect(firstLine("Your account is blocked, go to parikshaa-verify.com/login now")).toBe("Your account is blocked, go to (link) now");
    expect(firstLine("ask help.desk@evil.example.org or Evil.IN, or t.me/evil, or stack.top/x")).toBe("ask (link) or (link), or (link), or (link)");
    expect(firstLine("[evil.co.in](https://fine.example)")).toBe("(link)");
    // Code that only looks like one stays.
    for (const code of ["Read it with new Scanner(System.in) once", "java.io and java.net and java.io.File", "use stack.top() and arr.length/2, node.js too", "mid = lo.next/2, 3.5 or a.b.c"]) expect(firstLine(code)).toBe(code);
    // A mark that turns the text around says something else than it shows.
    expect(firstLine("pay\u202Eevil")).toBe("pay evil");
  });

  it("is nothing where it opens with code or has no words, and is cut at 140 letters", () => {
    expect(firstLine("```cpp\nint main() {}\n```\nthat is it")).toBeNull();
    expect(firstLine("...\n***\n")).toBeNull();
    const cut = firstLine("word ".repeat(100))!;
    expect([...cut].length).toBeLessThanOrEqual(140);
    expect(cut.endsWith("word…")).toBe(true);
    // Long, awkward input is read once, not many times over.
    const start = performance.now();
    firstLine("[".repeat(200_000));
    expect(performance.now() - start).toBeLessThan(500);
  });
});
