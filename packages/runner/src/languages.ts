/**
 * The languages candidates may write in, and how each is built and run.
 *
 * Chosen for campus hiring in India, where C++, Java and Python cover almost
 * every candidate; C and JavaScript cover most of the rest.
 *
 * Memory is capped differently per language, because it has to be. C, C++ and
 * Python run under a hard address-space limit. Node and the JVM reserve large
 * virtual ranges at start-up and cannot run under one at all, so they are
 * capped by their own heap flags instead. What a run's processes hold together,
 * inside a heap or not, is bounded for every language (watch.ts).
 *
 * SQL runs on SQLite, through the Python the runner already has: a test's input
 * is the SQL that makes and fills its tables, the answer is a query, and the
 * output is the query's rows. No new program is needed in the image.
 *
 * Bash runs the image's own (Learn's shell track): the learner's script with
 * the image's coreutils, grep, sed, mawk, find and tar, in the run's folder.
 */

export const LANGUAGES = ["python", "javascript", "c", "cpp", "java", "sql", "bash"] as const;
export type Language = (typeof LANGUAGES)[number];

/** A web project (Code Studio): not a language of this runner, but of the web judge (packages/webjudge), which speaks the same protocol. */
export const WEB = "web";

export const isLanguage = (value: string): value is Language => (LANGUAGES as readonly string[]).includes(value);

export interface LanguageSpec {
  /** What the source file must be called. */
  readonly file: string;
  /** Build step, if any. Runs with generous but finite limits. */
  readonly compile?: readonly string[];
  /** The command for one test run, given the memory cap in megabytes. */
  readonly run: (memoryMb: number) => readonly string[];
  /** Whether a hard address-space limit can be applied to the run. */
  readonly addressSpaceLimit: boolean;
  /** Address space the way it is started claims and does not touch, in MB: given on top of the limit. */
  readonly reservedMb?: number;
  /**
   * The native program the build makes. Its fixed-size data (its code and its
   * global and static arrays) is mapped before main runs, under the
   * address-space limit, so it must fit in the memory limit for the program to
   * start at all.
   */
  readonly binary?: string;
}

/**
 * Runs an SQL answer: the test's input (the tables) from stdin into a database
 * in memory, then each statement of main.sql. The rows of the last statement
 * that returns any are printed one to a line, columns separated by a tab, NULL
 * as NULL. Once the tables are made, the answer may not ATTACH a file.
 */
export const SQL_DRIVER = `import sqlite3, sys
setup = sys.stdin.read()
with open("main.sql", encoding="utf-8") as f:
    source = f.read()
db = sqlite3.connect(":memory:", isolation_level=None)
try:
    db.executescript(setup)
except sqlite3.Error as e:
    print("The test's tables could not be made: " + str(e), file=sys.stderr)
    sys.exit(2)
denied = {sqlite3.SQLITE_ATTACH, sqlite3.SQLITE_DETACH}
db.set_authorizer(lambda action, *rest: sqlite3.SQLITE_DENY if action in denied else sqlite3.SQLITE_OK)
statements, pending = [], ""
for line in source.splitlines(keepends=True):
    pending += line
    if sqlite3.complete_statement(pending):
        statements.append(pending)
        pending = ""
if pending.strip():
    statements.append(pending)
rows = []
try:
    for statement in statements:
        cursor = db.execute(statement)
        if cursor.description is not None:
            rows = cursor.fetchall()
except (sqlite3.Error, sqlite3.Warning) as e:
    print("Error: " + str(e), file=sys.stderr)
    sys.exit(1)
show = lambda v: "NULL" if v is None else v.hex() if isinstance(v, bytes) else str(v)
sys.stdout.write("".join("\\t".join(show(v) for v in row) + "\\n" for row in rows))
`;

/** How much of a Python program's address space its own stack of frames may hold before the interpreter asks for more, in MB. */
const PYTHON_FRAMES_MB = 16;

/**
 * Starts a Python answer with room for its calls.
 *
 * CPython keeps its frames in chunks of 16 KB, and asks the kernel for the next chunk, or gives it back, each time a call
 * crosses from one to another. A right answer whose recursion turns at just that depth does so at every call, and in the
 * sandbox that is a slow thing to ask: 70 microseconds a call in place of 0.03 (production, 1 January 2027), so a memoised
 * search that takes half a second ran past three. A chunk is made as large as the frame it is for, so the answer's own
 * module runs in a frame that claims half of PYTHON_FRAMES_MB and never touches it, and its calls have the other half. A
 * thread has frames of its own, and a smaller chunk: there may be many.
 *
 * The answer runs as it would by itself: as `__main__`, from main.py, with none of this in its tracebacks or its names.
 */
export const PYTHON_START = `def start(words):
    import sys
    def hook(kind, error, tb):
        while tb is not None and tb.tb_frame.f_code.co_filename == "<string>":
            tb = tb.tb_next
        sys.__excepthook__(kind, error.with_traceback(tb), tb)
    sys.excepthook = hook
    sys.argv[:] = ["main.py"]
    with open("main.py", "rb") as f:
        source = f.read()
    code = compile(source, "main.py", "exec", dont_inherit=True)
    if b"threading" in source:
        import threading
        run = threading.Thread._bootstrap_inner
        run.__code__ = run.__code__.replace(co_stacksize=words // 8 + 64)
    return code.replace(co_stacksize=words + 64)
start = start(${(PYTHON_FRAMES_MB / 2) * 1024 * 128})
__file__ = "main.py"
exec(globals().pop("start"))
`;

export const SPECS: Readonly<Record<Language, LanguageSpec>> = {
  python: {
    file: "main.py",
    // -I: isolated mode — ignores PYTHON* environment variables and the user
    // site directory. -B: writes no bytecode.
    run: () => ["python3", "-I", "-B", "-c", PYTHON_START],
    addressSpaceLimit: true,
    reservedMb: PYTHON_FRAMES_MB,
  },
  javascript: {
    file: "main.js",
    run: (memoryMb) => ["node", `--max-old-space-size=${memoryMb}`, "main.js"],
    addressSpaceLimit: false,
  },
  c: {
    file: "main.c",
    compile: ["gcc", "-O2", "-std=c17", "-o", "main", "main.c", "-lm"],
    run: () => ["./main"],
    addressSpaceLimit: true,
    binary: "main",
  },
  cpp: {
    file: "main.cpp",
    // The image has bits/stdc++.h compiled with these very flags (Dockerfile.runner): changed here, change it there.
    compile: ["g++", "-O2", "-std=c++17", "-o", "main", "main.cpp"],
    run: () => ["./main"],
    addressSpaceLimit: true,
    binary: "main",
  },
  java: {
    file: "Main.java",
    compile: ["javac", "-J-Xmx512m", "-encoding", "UTF-8", "Main.java"],
    run: (memoryMb) => ["java", `-Xmx${memoryMb}m`, "-Xss64m", "-XX:+UseSerialGC", "-XX:TieredStopAtLevel=1", "-cp", ".", "Main"],
    addressSpaceLimit: false,
  },
  bash: {
    file: "main.sh",
    run: () => ["bash", "main.sh"],
    addressSpaceLimit: true,
  },
  sql: {
    file: "main.sql",
    run: () => ["python3", "-I", "-B", "-c", SQL_DRIVER],
    addressSpaceLimit: true,
  },
};
