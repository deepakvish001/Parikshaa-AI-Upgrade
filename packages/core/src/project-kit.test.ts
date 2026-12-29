import { describe, expect, it } from "vitest";
import { projectKitProblems, projectScore, projectSetup, projectTests, projectText, projectVerdicts, projectVersions, projectWords, type ProjectCheck, type ProjectKit, type ProjectSide } from "./project-kit.js";
import { serverRunProblems } from "./server-project.js";
import { submittedFiles, webSetupProblems } from "./web-project.js";

const words = { en: "A thing", hg: "Ek cheez" };
const check = (id: string, hidden: boolean): ProjectCheck => ({ id, hidden, title: words, steps: [{ do: "request", path: `/${id}` }, { expect: "status", is: 200 }] });
const group = (id: string, weight: number) => ({ id, title: words, weight, checks: [check(`${id}-1`, false), check(`${id}-2`, true), check(`${id}-3`, true)] });
const side = (ext: "js" | "py", start: string): ProjectSide => ({
  start,
  entry: `server.${ext}`,
  words: { main: `app.${ext}` },
  files: [{ path: `app.${ext}`, content: "start" }, { path: `server.${ext}`, content: "server", read_only: true }],
  reference: [{ path: `app.${ext}`, content: "right" }],
  wrong: Object.fromEntries(["a", "b", "c", "d"].map((id) => [id, [{ path: `app.${ext}`, content: `wrong ${id}` }]])),
});
const kit: ProjectKit = {
  runs: "server",
  allow_new: false,
  languages: { node: side("js", "node server.js"), python: side("py", "python3 server.py") },
  groups: [group("one", 50), group("two", 30), group("three", 20)],
  wrong: [{ id: "a", why: "a", fails: ["one"] }, { id: "b", why: "b", fails: ["two"] }, { id: "c", why: "c", fails: ["three"] }, { id: "d", why: "d", fails: ["one", "three"] }],
};
const node = kit.languages.node!;
const withNode = (over: Partial<ProjectSide>): ProjectKit => ({ ...kit, languages: { ...kit.languages, node: { ...node, ...over } } });

describe("a project's points", () => {
  const all = projectTests(kit.groups).map((t) => t.id);
  it("gives a group's weight when all of its checks pass, and nothing before", () => {
    expect(projectScore(kit.groups, new Set(all)).points).toBe(100);
    expect(projectScore(kit.groups, new Set()).points).toBe(0);
    const { points, parts } = projectScore(kit.groups, new Set(all.filter((id) => id !== "two-3")));
    expect(points).toBe(70);
    expect(parts[1]).toEqual({ id: "two", weight: 30, points: 0, passed: 2, of: 3 });
  });

  it("counts a check nobody came to as not passed, and no check it does not know", () => {
    expect(projectScore(kit.groups, new Set(["one-1", "one-2", "one-3", "someone-else's"])).points).toBe(50);
  });

  it("holds a version to what it is said to be", () => {
    const but = (...lost: string[]) => new Set(all.filter((id) => !lost.some((g) => id === `${g}-3`)));
    expect(projectVerdicts(kit, "reference", new Set(all))).toEqual([]);
    expect(projectVerdicts(kit, "reference", but("two"))).toEqual(["the reference gets 70 points, not 100: it loses two"]);
    expect(projectVerdicts(kit, "starter", but("one", "two"))).toEqual([]);
    expect(projectVerdicts(kit, "starter", but("two", "three"))).toEqual(["the starter already gets 50 points; under 40 wanted"]);
    expect(projectVerdicts(kit, kit.wrong[3]!, but("one", "three"))).toEqual([]);
    expect(projectVerdicts(kit, kit.wrong[3]!, but("one"))[0]).toContain("keeps three");
    expect(projectVerdicts(kit, kit.wrong[0]!, but("one", "two"))[0]).toContain("loses two too");
  });
});

describe("a project's files", () => {
  it("are a server problem's to the judge and the Studio, in each language", () => {
    for (const s of [node, kit.languages.python!]) expect(webSetupProblems(projectSetup(kit, s))).toEqual([]);
    const setup = projectSetup(kit, kit.languages.python!);
    expect(submittedFiles(setup, { "app.py": "mine", "server.py": "mine too" })).toEqual({ files: { "app.py": "mine", "server.py": "server" } });
    expect(submittedFiles(setup, { "other.py": "" })).toHaveProperty("problem");
  });

  it("are laid over each other: the reference over the starter, a wrong answer over the reference", () => {
    const { starter, reference, wrong } = projectVersions(kit, node);
    expect([starter["app.js"], reference["app.js"], wrong[1]!.files["app.js"], reference["server.js"]]).toEqual(["start", "right", "wrong b", "server"]);
  });

  it("keeps what is hidden out of a check's input, and names its group", () => {
    const [first, second] = projectTests(kit.groups);
    expect([first!.group, first!.hidden, second!.hidden]).toEqual(["one", false, true]);
    expect(Object.keys(JSON.parse(first!.input) as object)).toEqual(["title", "steps"]);
  });
});

describe("a project's shared texts", () => {
  it("say each language's own names, and leave a name nobody has as it is", () => {
    expect(projectText("Open `{{main}}`, {{nope}}", node.words)).toBe("Open `app.js`, {{nope}}");
    expect(projectWords("{{main}} {{now}} {{main}}")).toEqual(["main", "now"]);
  });
});

describe("what is wrong with a project", () => {
  it("is nothing when it is right", () => expect(projectKitProblems(kit)).toEqual([]));

  it.each<[string, ProjectKit, string]>([
    ["weights", { ...kit, groups: [group("one", 50), group("two", 30), group("three", 30)] }, "the weights make 110"],
    ["too few groups", { ...kit, groups: [group("one", 50), group("two", 50)] }, "groups: 3 to 6"],
    ["a check's id twice", { ...kit, groups: [group("one", 50), group("two", 30), { ...group("three", 20), checks: group("one", 0).checks }] }, "checks: the id one-1 twice"],
    ["a group nobody sees", { ...kit, groups: [group("one", 50), group("two", 30), { ...group("three", 20), checks: [check("x", true), check("y", true)] }] }, "groups three: a check that is shown"],
    ["a group with nothing hidden", { ...kit, groups: [group("one", 50), group("two", 30), { ...group("three", 20), checks: [check("x", false), check("y", false)] }] }, "groups three: a hidden check"],
    ["a check that cannot be read", { ...kit, groups: [group("one", 50), group("two", 30), { ...group("three", 20), checks: [check("x", false), { ...check("y", true), steps: [{ do: "fly" } as never] }] }] }, "checks y:"],
    ["a group no wrong answer loses", { ...kit, wrong: kit.wrong.map((w) => ({ ...w, fails: ["one"] })) }, "groups two: no wrong answer loses it"],
    ["a wrong answer for a group that is not there", { ...kit, wrong: [...kit.wrong.slice(1), { id: "a", why: "a", fails: ["nine"] }] }, "wrong a: there is no group nine"],
    ["no language", { ...kit, languages: {} }, "languages: one or more of node, python"],
    ["a wrong answer missing in a language", withNode({ wrong: { a: node.wrong["a"]!, b: node.wrong["b"]!, c: node.wrong["c"]! } }), "languages.node: wrong: d is missing"],
    ["a wrong answer that is right", withNode({ wrong: { ...node.wrong, a: node.reference } }), "languages.node: wrong a: the same files as the reference"],
    ["a reference that changes a locked file", withNode({ reference: [{ path: "server.js", content: "mine" }] }), "languages.node: reference: server.js is read-only"],
    ["a new file where none may be added", withNode({ reference: [{ path: "more.js", content: "" }] }), "more.js is not a file of the project"],
    ["a README of its own", withNode({ files: [...node.files, { path: "README.md", content: "x" }] }), "README.md is made of the project's readme"],
    ["nothing to change", withNode({ files: node.files.map((f) => ({ ...f, read_only: true })) }), "files: one the learner may change"],
    ["the other language's start", withNode({ start: "python3 server.py" }), "languages.node: start: node server.js"],
    ["names one language lacks", withNode({ words: {} }), "words: the same names in each"],
  ])("says so of %s", (_what, wrong, said) => expect(projectKitProblems(wrong).join("\n")).toContain(said));
});

describe("a start command in Python", () => {
  const run = (start: string, entry = "server.py", more: object = {}) => serverRunProblems({ runs: "server", start, packages: [], ...more }, entry, ["server.py", "server.js"]);
  it("is python3, then the entry, then fixed words", () => {
    expect(run("python3 server.py")).toEqual([]);
    expect(run("python3 server.py --quiet 2")).toEqual([]);
  });
  it.each(["python server.py", "python3 -c server.py", "python3 -m server.py", "python3 other.py server.py", "python3", "python3 server.py; ls"])("is not %s", (start) => expect(run(start)).not.toEqual([]));
  it("has no packages, and an entry of its own kind; nor may a problem set Python's own variables", () => {
    expect(run("python3 server.py", "server.py", { packages: ["express"] }).join()).toContain("none for Python");
    expect(run("python3 server.py", "server.js").join()).toContain("entry: a .py file");
    expect(run("node server.js", "server.js")).toEqual([]);
    expect(run("python3 server.py", "server.py", { env: { PYTHONSTARTUP: "x" } }).join()).toContain("the judge's own");
  });
});
