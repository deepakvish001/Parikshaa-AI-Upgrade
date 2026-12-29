import { readFileSync } from "node:fs";
import { join } from "node:path";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, render, screen, waitFor, within } from "@testing-library/react";
import { lazy, Suspense, type ComponentType } from "react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { loadCodeView, Markdown, type CodeAction } from "@parikshaa/brand/markdown";
import { CodeRun, CR, lazyEditor, readsInput, type CodeRunProps } from "./CodeRun.tsx";
import { runLanguage, runnable, runToCome } from "./code-run-button.tsx";
import { LearnProvider, type LearnState } from "./context.tsx";
import { LearnDataProvider } from "./data.tsx";
import { fakeApi, SESSION, SITE, type FakeApi } from "./fake-api.tsx";
import type { Tri } from "./screens.ts";
import { D, fill } from "./text.ts";

/**
 * A lesson's code run (STAGING-FINISH 3D): a "Run" beside each block of the lesson's code in a language the judge
 * runs, the side tab it opens (the editor fetched only then, focus in and back), the run itself against a fake of
 * the practice site's API (`POST /lessons/<lesson>/run`, lane 2C), what it printed and how it stopped, each refusal
 * in the learner's words, signed out and offline; no Run for a fragment of code; the input the lesson gives; Escape
 * in the editor kept for the editor; a plain box where the editor's chunk does not come, and the lesson's text where
 * this chunk does not; axe finding nothing in either theme.
 */

// The editor is CodeMirror in a chunk of its own (240 KB): here a text box that says when its module is fetched, in a
// box with CodeMirror's class (where Escape is the editor's).
const editor = vi.hoisted(() => ({ loads: 0 }));
vi.mock("../components/CodeEditor.tsx", () => {
  editor.loads += 1;
  return {
    CodeEditor: ({ value, language, label, onChange, onRunShortcut, dark }: { value: string; language: string; label: string; onChange: (v: string) => void; onRunShortcut?: () => void; dark?: boolean }) => (
      <div className="cm-editor">
        <textarea
          aria-label={label}
          data-language={language}
          data-dark={String(dark)}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) onRunShortcut?.();
          }}
        />
      </div>
    ),
  };
});

const en = (tri: Tri) => tri[0];
const CPP = '#include <iostream>\nint main() {\n    int n;\n    std::cin >> n;\n    std::cout << n * n << "\\n";\n}';
const JAVA = 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("hi");\n    }\n}';
const PY = "print(2 + 3)";
/** A lesson's body as publishing writes it (content-publish.ts lessonBody): each block, its caption, its input and its output. */
const BODY = [
  "## Squares",
  "",
  "```cpp",
  CPP,
  "```",
  "",
  "*Example 1, C++.*",
  "",
  "Input:",
  "",
  "```text",
  "5",
  "```",
  "",
  "Output:",
  "",
  "```text",
  "25",
  "```",
  "",
  "```java",
  JAVA,
  "```",
  "",
  "*Example 1, Java.*",
  "",
  "```sql",
  "SELECT 1;",
  "```",
  "",
  "Then:",
  "",
  "```py",
  PY,
  "```",
].join("\n");

const RAN = { compiled: true, results: [{ input: "5", expectedOutput: null, status: "ran", stdout: "25\n", result: null, stderr: "", timeMs: 12, memoryKb: 2048, checkerMessage: null }] };
const ROUTE = `POST /practice/${SITE}/lessons/loops/run`;

let api: FakeApi;
beforeAll(() => loadCodeView());
beforeEach(() => {
  localStorage.clear();
  api = fakeApi();
  api.routes[ROUTE] = () => ({ body: RAN });
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  document.documentElement.removeAttribute("data-theme");
});

function renderRun({ signedIn = true, theme = "dark" as "dark" | "light", body = BODY } = {}) {
  if (signedIn) localStorage.setItem(SESSION, "pl_good");
  const go = vi.fn();
  const learn: LearnState = {
    site: SITE,
    lang: "en",
    t: (tri) => tri[0],
    theme,
    setTheme: () => undefined,
    href: (id) => `/practice/${SITE}/${id}`,
    go,
    openSahayak: () => undefined,
    setHere: () => undefined,
    notify: () => undefined,
  };
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false }, mutations: { retry: false } } });
  const view = render(
    <QueryClientProvider client={queryClient}>
      <LearnProvider value={learn}>
        <LearnDataProvider site={SITE}>
          <main>
            <div className="ln-md" data-content lang="hi-Latn">
              <CodeRun lesson="loops" next="lessons/loops?track=dsa">
                {(codeAction) => <Markdown source={body} headingBase={1} codeLines copy={{ label: "Copy code", done: "Copied" }} codeAction={codeAction} />}
              </CodeRun>
            </div>
          </main>
        </LearnDataProvider>
      </LearnProvider>
    </QueryClientProvider>,
  );
  return { ...view, go };
}

async function violations(root: Element): Promise<string[]> {
  const result = await axe.run(root, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] },
    rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } },
    resultTypes: ["violations"],
  });
  return result.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

/** The side tab's editor, once its chunk is here (until then, a plain text box under the same name). */
async function theEditor(): Promise<HTMLElement> {
  let found: HTMLElement | null = null;
  await waitFor(() => {
    found = screen.getByRole("textbox", { name: en(CR.editor) });
    expect(found).toHaveAttribute("data-language");
  });
  return found!;
}

const runFor = (language: string) => screen.getByRole("button", { name: fill(en(CR.runThis), { language }) });
const status = () => document.querySelector(".cr-status")!;
const lastRun = () => api.calls.filter((c) => `${c.method} ${c.path}` === ROUTE).at(-1);

describe("a lesson's code run", () => {
  it("reads a fence's language as the API does: only the judge's languages run", () => {
    expect(["cpp", "c++", "CC", "c", "java", "python", "py", "python3", "javascript", "js", "node"].map(runLanguage)).toEqual(["cpp", "cpp", "cpp", "c", "java", "python", "python", "python", "javascript", "javascript", "javascript"]);
    expect(["text", "sql", "bash", "", "ts", "go", "constructor", "__proto__"].map(runLanguage)).toEqual([null, null, null, null, null, null, null, null]);
  });

  it("knows code that runs as it stands from a fragment, and code that reads input", () => {
    expect(runnable("cpp", CPP)).toBe(true);
    expect(runnable("c", "int main(void) { return 0; }")).toBe(true);
    expect(runnable("java", JAVA)).toBe(true);
    expect(runnable("python", PY)).toBe(true);
    expect(runnable("javascript", "console.log(1)")).toBe(true);
    // A loop, a line, a misconception: nothing a compiler takes as it is.
    expect(runnable("cpp", "for (int i = 1; i <= 3; i++) {\n    cout << i;\n}")).toBe(false);
    expect(runnable("cpp", "int chapatis = 6;")).toBe(false);
    expect(runnable("java", "outer:\nfor (int i = 1; i <= 3; i++) {\n    break outer;\n}")).toBe(false);
    expect(runnable("java", 'System.out.print("*");\nSystem.out.println();')).toBe(false);
    // Java runs as Main.java: a main in a class of another name does not.
    expect(runnable("java", "public class Gen {\n    public static void main(String[] a) {}\n}")).toBe(false);
    expect(runnable("java", "class Main {\n    int main() { return 0; }\n}")).toBe(false);

    expect(readsInput("cpp", CPP)).toBe(true);
    expect(readsInput("cpp", 'int main() { scanf("%d", &n); }')).toBe(true);
    expect(readsInput("c", "int main(void) { int c = getchar(); }")).toBe(true);
    expect(readsInput("java", "Scanner in = new Scanner(System.in);")).toBe(true);
    expect(readsInput("python", "n = int(input())")).toBe(true);
    expect(readsInput("javascript", 'const s = require("fs").readFileSync(0, "utf8");')).toBe(true);
    expect(readsInput("java", JAVA)).toBe(false);
    expect(readsInput("python", PY)).toBe(false);
    expect(readsInput("sql", "SELECT input();")).toBe(false);
  });

  it("puts no Run beside a fragment of code in a lesson's text, only beside code that runs as it stands", () => {
    const body = [
      "C++ and Java both have it:",
      "",
      "```cpp",
      "for (int i = 1; i <= 3; i++) {\n    if (i == 2) break;\n}",
      "```",
      "",
      "Java's label:",
      "",
      "```java",
      "outer:\nfor (int i = 1; i <= 3; i++) {\n    break outer;\n}",
      "```",
      "",
      "And as a program:",
      "",
      "```cpp",
      CPP,
      "```",
    ].join("\n");
    const { container } = renderRun({ body });
    expect(screen.getAllByRole("button", { name: /^Run this/ }).map((b) => b.getAttribute("aria-label"))).toEqual(["Run this C++ code"]);
    // The fragments are drawn as they were, with their copy button.
    expect(container.querySelectorAll(".md-code-wrap")).toHaveLength(2);
    expect(container.querySelectorAll(".md-code-box")).toHaveLength(1);
    expect(container.querySelector(".md-code-box pre")!.textContent).toBe(CPP);
  });

  // First of the tests that open a side tab: the editor's module is fetched by none before.
  it("asks a learner signed out to sign in, coming back to the lesson, and never fetches the editor", async () => {
    const user = userEvent.setup();
    const { go } = renderRun({ signedIn: false });
    await user.click(runFor("C++"));
    const dialog = screen.getByRole("dialog", { name: `${en(CR.title)}: C++` });
    expect(within(dialog).getByRole("heading", { name: en(CR.signInTitle) })).toBeInTheDocument();
    const link = within(dialog).getByRole("link", { name: en(D.signIn) });
    expect(link).toHaveAttribute("href", `/practice/${SITE}/signin?next=${encodeURIComponent("lessons/loops?track=dsa")}`);
    expect(within(dialog).queryByRole("textbox")).toBeNull();
    expect(editor.loads).toBe(0);
    await user.click(link);
    expect(go).toHaveBeenCalledWith(`signin?next=${encodeURIComponent("lessons/loops?track=dsa")}`);
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(api.calls.some((c) => c.method === "POST")).toBe(false);
  });

  it("puts a Run beside each block in a language the judge runs, none beside its output or SQL, and opens the side tab with that code only then", async () => {
    const user = userEvent.setup();
    const { container } = renderRun();
    // C++, Java and Python (written `py`): three; the input and output (`text`) and SQL have only their copy button.
    expect(screen.getAllByRole("button", { name: /^Run this/ }).map((b) => b.getAttribute("aria-label"))).toEqual(["Run this C++ code", "Run this Java code", "Run this Python code"]);
    expect([...container.querySelectorAll(".md-code-box .md-code-name")].map((n) => n.textContent)).toEqual(["C++", "Java", "Python"]);
    expect(container.querySelectorAll(".md-code-wrap")).toHaveLength(3);
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(editor.loads).toBe(0);

    const opener = runFor("C++");
    await user.click(opener);
    const dialog = screen.getByRole("dialog", { name: `${en(CR.title)}: C++` });
    // Focus goes to its close button; the side tab is drawn into the page's body, outside the lesson and its `lang`.
    expect(within(dialog).getByRole("button", { name: en(CR.close) })).toHaveFocus();
    expect(dialog.closest("main, [lang], [data-content]")).toBeNull();
    expect(within(dialog).getByText("C++17 (GCC)")).toBeInTheDocument();
    const code = await theEditor();
    expect(code).toHaveValue(CPP);
    expect(code).toHaveAttribute("data-language", "cpp");
    expect(code).toHaveAttribute("data-dark", "true");
    expect(code.closest("[data-content]")).not.toBeNull();
    expect(editor.loads).toBe(1);
    expect(within(dialog).getByRole("status")).toHaveTextContent(en(CR.nothingYet));
    // Escape closes it, and focus is back on the Run that opened it.
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(opener).toHaveFocus();
    // Python's block, written `py`, runs as python.
    await user.click(runFor("Python"));
    expect(await theEditor()).toHaveAttribute("data-language", "python");
  });

  it("runs the code as the learner has it on their input, and shows what it printed, its time and memory", async () => {
    const user = userEvent.setup();
    renderRun();
    await user.click(runFor("C++"));
    const dialog = screen.getByRole("dialog");
    const code = await theEditor();
    await user.clear(code);
    await user.type(code, "int main() {{}");
    const input = within(dialog).getByRole("textbox", { name: en(CR.input) });
    await user.clear(input);
    await user.type(input, "5");
    await user.click(within(dialog).getByRole("button", { name: en(CR.run) }));
    await waitFor(() => expect(status()).toHaveTextContent("Ran to the end · 12 ms · 2.0 MB"));
    expect(status()).toHaveAttribute("data-status", "ran");
    expect(lastRun()).toMatchObject({ auth: "Bearer pl_good", body: { language: "cpp", source: "int main() {}", input: "5" } });
    const output = within(dialog).getByRole("region", { name: en(CR.result) });
    expect(within(output).getByLabelText(en(CR.output)).textContent).toBe("25\n");
    expect(within(output).queryByLabelText(en(CR.errors))).toBeNull();
    // Ctrl+Enter in the editor runs it again; with no input, none is sent.
    await user.clear(within(dialog).getByRole("textbox", { name: en(CR.input) }));
    code.focus();
    await user.keyboard("{Control>}{Enter}{/Control}");
    await waitFor(() => expect(api.calls.filter((c) => `${c.method} ${c.path}` === ROUTE)).toHaveLength(2));
    expect(lastRun()!.body).toEqual({ language: "cpp", source: "int main() {}" });
  });

  it("keeps each block's changes and input while the page is open, and goes back to the lesson's code when asked", async () => {
    const user = userEvent.setup();
    renderRun();
    await user.click(runFor("C++"));
    let code = await theEditor();
    expect(screen.queryByRole("button", { name: en(CR.reset) })).toBeNull();
    await user.type(code, "\n// mine");
    await user.clear(screen.getByRole("textbox", { name: en(CR.input) }));
    await user.type(screen.getByRole("textbox", { name: en(CR.input) }), "7");
    await user.click(screen.getByRole("button", { name: en(CR.close) }));
    // Java's block has its own code.
    await user.click(runFor("Java"));
    expect(await theEditor()).toHaveValue(JAVA);
    await user.keyboard("{Escape}");
    // C++'s keeps what the learner made of it.
    await user.click(runFor("C++"));
    code = await theEditor();
    expect(code).toHaveValue(`${CPP}\n// mine`);
    expect(screen.getByRole("textbox", { name: en(CR.input) })).toHaveValue("7");
    const confirm = vi.spyOn(window, "confirm").mockReturnValueOnce(false).mockReturnValueOnce(true);
    await user.click(screen.getByRole("button", { name: en(CR.reset) }));
    expect(code).toHaveValue(`${CPP}\n// mine`);
    await user.click(screen.getByRole("button", { name: en(CR.reset) }));
    expect(confirm).toHaveBeenCalledWith(en(CR.resetConfirm));
    expect(code).toHaveValue(CPP);
    expect(screen.queryByRole("button", { name: en(CR.reset) })).toBeNull();
  });

  it("starts the input box with the input the lesson gives the code, and says when the code wants input it has not got", async () => {
    const user = userEvent.setup();
    renderRun();
    await user.click(runFor("C++"));
    let dialog = screen.getByRole("dialog");
    await theEditor();
    // The lesson gives C++ its input ("Input:" after the code): the box has it, as a program reads it.
    const input = within(dialog).getByRole("textbox", { name: en(CR.input) });
    expect(input).toHaveValue("5\n");
    expect(input).toHaveAccessibleDescription(en(CR.inputLesson));
    await user.click(within(dialog).getByRole("button", { name: en(CR.run) }));
    await waitFor(() => expect(status()).toHaveTextContent(en(CR.ran)));
    expect(lastRun()!.body).toEqual({ language: "cpp", source: CPP, input: "5\n" });
    // Emptied: the code reads input, so the box says so; the learner's own is theirs.
    await user.clear(input);
    expect(input).toHaveAccessibleDescription(en(CR.inputNeeded));
    await user.type(input, "9");
    expect(input).toHaveAccessibleDescription(en(CR.inputHint));
    await user.click(within(dialog).getByRole("button", { name: en(CR.close) }));
    // Java's block has none in the lesson and reads none: an empty box, and the plain hint.
    await user.click(runFor("Java"));
    dialog = screen.getByRole("dialog");
    await theEditor();
    expect(within(dialog).getByRole("textbox", { name: en(CR.input) })).toHaveValue("");
    expect(within(dialog).getByRole("textbox", { name: en(CR.input) })).toHaveAccessibleDescription(en(CR.inputHint));
  });

  it("keeps Escape in the editor for the editor (Escape, then Tab, moves on), and closes the side tab on Escape anywhere else", async () => {
    const user = userEvent.setup();
    renderRun();
    const opener = runFor("C++");
    await user.click(opener);
    const dialog = screen.getByRole("dialog");
    const code = await theEditor();
    code.focus();
    await user.keyboard("{Escape}");
    expect(screen.getByRole("dialog")).toBe(dialog);
    expect(code).toHaveFocus();
    within(dialog).getByRole("textbox", { name: en(CR.input) }).focus();
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(opener).toHaveFocus();
  });

  it("draws a plain text box where the editor's chunk does not come, keeps the page, and asks for the chunk again next time", async () => {
    const user = userEvent.setup();
    let loads = 0;
    let fails = true;
    const Real = ({ label, value }: { label: string; value: string }) => (
      <div role="textbox" aria-label={label} data-real>
        {value}
      </div>
    );
    const chunk = lazyEditor(() => {
      loads += 1;
      return fails ? Promise.reject(new TypeError("Failed to fetch dynamically imported module")) : Promise.resolve({ CodeEditor: Real });
    });
    const onChange = vi.fn();
    const onRunShortcut = vi.fn();
    const props = { value: CPP, language: "cpp", label: en(CR.editor), disabled: false, onChange, onRunShortcut };
    const First = chunk();
    expect(chunk()).toBe(First);
    const view = render(
      <main>
        <p>The lesson</p>
        <Suspense fallback={<p>Loading</p>}>
          <First {...props} />
        </Suspense>
      </main>,
    );
    // The plain box, in the editor's place; the page around it still there.
    const box = await screen.findByRole("textbox", { name: en(CR.editor) });
    expect(box).toHaveClass("cr-plain");
    expect(box).toHaveValue(CPP);
    expect(screen.getByText("The lesson")).toBeInTheDocument();
    await user.type(box, "x");
    expect(onChange).toHaveBeenLastCalledWith(`${CPP}x`);
    await user.keyboard("{Control>}{Enter}{/Control}");
    expect(onRunShortcut).toHaveBeenCalledTimes(1);
    expect(loads).toBe(1);
    view.unmount();
    // The next side tab asks again; once the chunk is here, it is kept.
    fails = false;
    const Second = chunk();
    expect(Second).not.toBe(First);
    render(
      <Suspense fallback={<p>Loading</p>}>
        <Second {...props} />
      </Suspense>,
    );
    expect(await screen.findByRole("textbox", { name: en(CR.editor) })).toHaveAttribute("data-real");
    expect(loads).toBe(2);
    expect(chunk()).toBe(Second);
  });

  it("says how a run stopped: a compile error, the time and memory limits, a runtime error, too much output", async () => {
    const user = userEvent.setup();
    const one = (status: string, extra: object = {}) => ({ compiled: true, results: [{ ...RAN.results[0], status, stdout: "", ...extra }] });
    const cases: [unknown, string, string, string | null][] = [
      [{ compiled: false, compileOutput: "main.cpp:1: error: expected ';'" }, "Compile error", "compile_error", "main.cpp:1: error: expected ';'"],
      [one("time_limit", { timeMs: 2000 }), "Stopped at the 2 s limit · 2000 ms · 2.0 MB", "time_limit", null],
      [one("memory_limit", { memoryKb: 262144 }), "Stopped at the 256 MB limit · 12 ms · 256.0 MB", "memory_limit", null],
      [one("runtime_error", { stderr: "Segmentation fault" }), "Runtime error · 12 ms · 2.0 MB", "runtime_error", "Segmentation fault"],
      [one("output_limit", { memoryKb: null }), "Printed too much: stopped · 12 ms", "output_limit", null],
    ];
    renderRun();
    await user.click(runFor("C++"));
    const dialog = screen.getByRole("dialog");
    await theEditor();
    for (const [outcome, said, kind, errors] of cases) {
      api.routes[ROUTE] = () => ({ body: outcome });
      await user.click(within(dialog).getByRole("button", { name: en(CR.run) }));
      await waitFor(() => expect(status()).toHaveTextContent(said));
      expect(status()).toHaveAttribute("data-status", kind);
      const shown = within(dialog).queryByLabelText(en(CR.errors));
      expect(shown?.textContent ?? null, said).toBe(errors);
    }
  });

  it("says in the learner's words why a run was turned away", async () => {
    const user = userEvent.setup();
    const cases: [number, string, string][] = [
      [402, "plus_required", en(CR.plus)],
      [409, "language_not_offered", "This lesson's code does not run in C++ here."],
      [422, "not_practicable", en(CR.nothing)],
      [429, "too_many_runs", en(CR.tooMany)],
      [503, "runner_unavailable", en(CR.busy)],
      [503, "judge_busy", en(CR.busy)],
      [401, "unauthorized", en(CR.signInAgain)],
    ];
    renderRun();
    await user.click(runFor("C++"));
    const dialog = screen.getByRole("dialog");
    await theEditor();
    for (const [code, error, said] of cases) {
      api.routes[ROUTE] = () => ({ status: code, body: { error, message: "refused" } });
      await user.click(within(dialog).getByRole("button", { name: en(CR.run) }));
      await waitFor(() => expect(status()).toHaveTextContent(said));
      expect(status()).toHaveAttribute("data-status", "refused");
    }
    // Signed out on the server: a way to sign in again, back to the lesson.
    expect(within(dialog).getByRole("link", { name: en(D.signIn) })).toHaveAttribute("href", `/practice/${SITE}/signin?next=${encodeURIComponent("lessons/loops?track=dsa")}`);
    // Anything else: the shared error, with a reference and a way to try again.
    api.routes[ROUTE] = () => ({ status: 500, body: { error: "internal" } });
    await user.click(within(dialog).getByRole("button", { name: en(CR.run) }));
    expect(await within(dialog).findByText(`${en(D.reference)}: internal · 500`)).toBeInTheDocument();
    api.routes[ROUTE] = () => ({ body: RAN });
    await user.click(within(dialog).getByRole("button", { name: en(D.retry) }));
    await waitFor(() => expect(status()).toHaveTextContent(en(CR.ran)));
  });

  it("waits for the network while offline: the code stays, Run waits", async () => {
    const user = userEvent.setup();
    renderRun();
    await user.click(runFor("C++"));
    const dialog = screen.getByRole("dialog");
    await theEditor();
    act(() => {
      window.dispatchEvent(new Event("offline"));
    });
    expect(within(dialog).getByText(en(CR.offline))).toBeInTheDocument();
    expect(within(dialog).getByRole("button", { name: en(CR.run) })).toBeDisabled();
    act(() => {
      window.dispatchEvent(new Event("online"));
    });
    expect(within(dialog).getByRole("button", { name: en(CR.run) })).toBeEnabled();
  });

  // The wiring CodeRun.tsx's header gives the lesson's page: its own chunk, the text plain until it is here, and plain
  // for good where it does not come.
  const wired = (load: () => Promise<typeof import("./CodeRun.tsx")>) =>
    lazy<ComponentType<CodeRunProps>>(() =>
      load().then(
        (m) => ({ default: m.CodeRun }),
        () => ({ default: ({ children }: CodeRunProps) => children(() => null) }),
      ),
    );
  function renderWired(Lazy: ReturnType<typeof wired>) {
    localStorage.setItem(SESSION, "pl_good");
    const text = (codeAction?: CodeAction) => <Markdown source={BODY} headingBase={1} codeLines codeAction={codeAction} />;
    const learn = { site: SITE, lang: "en", t: (tri: Tri) => tri[0], theme: "dark", setTheme: () => undefined, href: (id: string) => id, go: vi.fn(), openSahayak: () => undefined, setHere: () => undefined, notify: () => undefined } as const;
    return render(
      <QueryClientProvider client={new QueryClient()}>
        <LearnProvider value={learn}>
          <LearnDataProvider site={SITE}>
            <main>
              <h1>Squares</h1>
              <Suspense fallback={text(runToCome)}>
                <Lazy lesson="loops">{text}</Lazy>
              </Suspense>
            </main>
          </LearnDataProvider>
        </LearnProvider>
      </QueryClientProvider>,
    );
  }

  it("works as a chunk of its own: the lesson's Runs in their place from the first, to be pressed once it is here", async () => {
    const { container } = renderWired(wired(() => import("./CodeRun.tsx")));
    // Each runnable block in its box with its Run at once, so nothing moves when the chunk comes.
    const boxes = () => [...container.querySelectorAll(".md-code-box")].map((box) => box.querySelector(".md-tabs-bar")!.textContent);
    const first = boxes();
    expect(first).toHaveLength(3);
    for (const run of screen.getAllByRole("button", { name: /^Run this/ })) expect(run).toBeDisabled();
    await waitFor(() => screen.getAllByRole("button", { name: /^Run this/ }).forEach((run) => expect(run).toBeEnabled()));
    expect(boxes()).toEqual(first);
    expect(container.querySelectorAll("pre")).toHaveLength(6);
  });

  it("leaves the lesson's text as it is, with no Run, where its chunk does not come (offline, a deploy since)", async () => {
    let asked = 0;
    const { container } = renderWired(
      wired(() => {
        asked += 1;
        return Promise.reject(new TypeError("Failed to fetch dynamically imported module"));
      }),
    );
    await waitFor(() => expect(asked).toBe(1));
    await act(async () => {
      await Promise.resolve();
    });
    // The page is still there: its heading, and every block of its code, plain.
    expect(screen.getByRole("heading", { level: 1, name: "Squares" })).toBeInTheDocument();
    await waitFor(() => expect(screen.queryByRole("button", { name: /^Run this/ })).toBeNull());
    expect(container.querySelectorAll("pre")).toHaveLength(6);
  });

  it("puts a set of tabs' Run and Copy under its tabs where a narrow page has no room for all three on a line", () => {
    // jsdom has no layout: the rules are checked here (in Chromium at 320 px, two tabs: the tab list keeps its line
    // whole, Run and Copy go under it together; at 340 px and up, one line as before).
    const css = readFileSync(join(__dirname, "code-run-bar.css"), "utf8").replace(/\s+/g, " ");
    const rule = (selector: string) => new RegExp(`(?:^|[}/]) ?${selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")} \\{[^}]*\\}`).exec(css)?.[0] ?? "";
    expect(rule(".markdown .md-tabs-bar:has(> .md-tabs-acts > .cr-run)")).toMatch(/flex-wrap: wrap;/);
    expect(rule(".markdown .md-tabs-bar:has(> .md-tabs-acts > .cr-run) > .md-tablist")).toMatch(/flex: 1 1 auto;/);
    expect(rule(".markdown .md-tabs-acts")).toMatch(/flex: none;.*margin-left: auto;/);
  });

  for (const theme of ["dark", "light"] as const) {
    it(`finds nothing for axe, the side tab open with a result (${theme})`, async () => {
      document.documentElement.setAttribute("data-theme", theme);
      const user = userEvent.setup();
      const { container } = renderRun({ theme });
      expect(await violations(container)).toEqual([]);
      await user.click(runFor("C++"));
      const dialog = screen.getByRole("dialog");
      await theEditor();
      await user.click(within(dialog).getByRole("button", { name: en(CR.run) }));
      await waitFor(() => expect(status()).toHaveTextContent(en(CR.ran)));
      expect(await violations(document.body)).toEqual([]);
    });
  }
});
