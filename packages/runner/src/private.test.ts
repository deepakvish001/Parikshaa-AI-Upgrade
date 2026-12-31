import { spawn, spawnSync } from "node:child_process";
import { mkdtempSync, readdirSync, readFileSync, rmSync, statSync, symlinkSync, writeFileSync } from "node:fs";
import { mkdtemp, readdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { beforeAll, describe, expect, it } from "vitest";
import { execute, keepBuilt, ROOM, runDirectory, type RunRequest, type RunResult, type Slot } from "./execute.js";

/**
 * Each run has places of its own (ROOM, execute.ts): empty when it starts, gone when it ends, and seen by no other run,
 * in the same slot or another. Slots need root, as in CI.
 */
const root = process.getuid?.() === 0;
const A: Slot = { uid: 61_501, gid: 61_501 };
const B: Slot = { uid: 61_502, gid: 61_502 };
const TOKEN = "a-mark-of-ours";

let workRoot: string;
/** The places for what is temporary, where a run may leave anything at any depth. */
const TEMPORARY = ["/tmp", "/var/tmp", "/dev/shm", "/dev/mqueue", "/run/lock"];
/** Every directory of this machine that anyone may write in, the temporary ones first: thousands on CI's. */
let places: string[];
beforeAll(async () => {
  workRoot = await mkdtemp(join(tmpdir(), "parikshaa-private-"));
  const found = spawnSync("find", ["/", "(", "-path", "/proc", "-o", "-path", "/sys", "-o", "-path", "/home", ")", "-prune", "-o", "-type", "d", "-perm", "-0002", "-print"], { encoding: "utf8" }).stdout;
  places = [...new Set([...TEMPORARY, ...found.split("\n").filter((p) => p !== "" && !p.startsWith(tmpdir() + "/"))])];
  // A walk over the machine's whole disk: some 15 s on CI's, over a minute on one whose disk was slow (31 Dec 2026).
}, 240_000);

const python = (source: string, input = ""): RunRequest => ({ language: "python", source, tests: [{ id: "t", input, expected: "" }], limits: { timeMs: 8000, memoryMb: 512 } });
const said = (r: RunResult): string => {
  expect(r.compiled).toBe(true);
  const t = r.compiled ? r.tests[0]! : null;
  expect(["passed", "wrong_answer"], JSON.stringify(t)).toContain(t?.status);
  return t!.stdout;
};

/** Puts the mark in each place, and says how many took it. */
const LEAVE = `
import ctypes, os, socket, sys, time
places, hold = eval(sys.stdin.readline()), float(sys.stdin.readline())
took = 0
for place in places + ['.', '..']:
    try:
        name = os.path.join(place, '${TOKEN}')
        with open(name, 'w') as f: f.write('${TOKEN}')
        os.chmod(name, 0o777)
        took += 1
    except OSError: pass
try: os.chmod('.', 0o777)
except OSError: pass
libc = ctypes.CDLL(None, use_errno=True)
shm = libc.shmget(4242, 64, 0o1666)
libc.shmat.restype = ctypes.c_void_p
at = libc.shmat(shm, None, 0)
if shm >= 0 and at not in (None, ctypes.c_void_p(-1).value): ctypes.memmove(at, b'${TOKEN}\\0', 17)
libc.msgget(4242, 0o1666)
try:
    rt = ctypes.CDLL('librt.so.1')
    rt.mq_open(b'/${TOKEN}', os.O_CREAT | os.O_RDWR, 0o666, None)
except Exception: pass
s = socket.socket(socket.AF_UNIX)
try: s.bind('\\0${TOKEN}'); s.listen(1)
except OSError: pass
# Its own command line, which anyone who sees the process may read.
if hold > 0:
    if os.fork() == 0:
        try: os.execvp('python3', ['${TOKEN}', '-c', 'import time; time.sleep(%f)' % hold])
        finally: os._exit(1)
print(took, flush=True)
time.sleep(hold)
`;

/** Says each place that has the mark: all through the temporary places and what is around the run's folder, and by its name in each other place it was put in. */
const LOOK = `
import ctypes, glob, os, socket, sys, time
places, wait = eval(sys.stdin.readline()), float(sys.stdin.readline())
time.sleep(wait)
found = set()
def look(place, deep):
    try: names = os.listdir(place)
    except OSError: return
    for name in names:
        path = os.path.join(place, name)
        if '${TOKEN}' in name: found.add(path)
        try:
            if os.path.isfile(path) and os.path.getsize(path) < 1000 and '${TOKEN}' in open(path, errors='replace').read(): found.add(path)
            elif deep and os.path.isdir(path) and not os.path.islink(path): look(path, deep - 1)
        except OSError: pass
for place in places[:${TEMPORARY.length}] + ['..', '../..']: look(place, 2)
for place in places[${TEMPORARY.length}:]:
    if os.path.lexists(os.path.join(place, '${TOKEN}')): found.add(place)
for path in glob.glob('/proc/[0-9]*/cmdline'):
    try:
        if '${TOKEN}' in open(path).read(): found.add('/proc/*/cmdline')
    except OSError: pass
libc = ctypes.CDLL(None)
if libc.shmget(4242, 64, 0) >= 0: found.add('SysV shared memory')
if libc.msgget(4242, 0) >= 0: found.add('SysV queue')
try:
    if ctypes.CDLL('librt.so.1').mq_open(b'/${TOKEN}', os.O_RDONLY) >= 0: found.add('POSIX queue')
except Exception: pass
try:
    socket.socket(socket.AF_UNIX).connect('\\0${TOKEN}'); found.add('abstract socket')
except OSError: pass
print(sorted(found))
`;

describe.skipIf(!root)("each run starts with empty places of its own", () => {
  it.each([["the same slot", A], ["another slot", B]] as const)("after it, in %s", async (_, slot) => {
    const took = said(await execute(python(LEAVE, `${JSON.stringify(places)}\n0\n`), { workRoot, slot: A }));
    // It did leave something: at least its own folder and a /tmp.
    expect(Number(took)).toBeGreaterThanOrEqual(2);
    expect(said(await execute(python(LOOK, `${JSON.stringify(places)}\n0\n`), { workRoot, slot }))).toBe("[]\n");
  }, 40_000);

  it("beside it, in another slot", async () => {
    const [left, seen] = await Promise.all([
      execute(python(LEAVE, `${JSON.stringify(places)}\n4\n`), { workRoot, slot: A }),
      execute(python(LOOK, `${JSON.stringify(places)}\n1.5\n`), { workRoot, slot: B }),
    ]);
    said(left);
    expect(said(seen)).toBe("[]\n");
  }, 40_000);
});

describe.skipIf(!root)("what a run can see of the machine", () => {
  const see = async (source: string, slot: Slot = B) => said(await execute(python(source), { workRoot, slot })).trim();

  it("only its own processes", async () => {
    expect(await see("import os\nprint(sorted(int(p) for p in os.listdir('/proc') if p.isdigit()))")).toBe("[1, 2]");
  }, 20_000);

  it("no directory of another run, by name or by count", async () => {
    const quiet = await see("import os\nprint(os.stat('..').st_nlink, os.path.exists('/tmp') and sorted(os.listdir('/tmp')))");
    const made = await Promise.all([1, 2, 3].map(() => runDirectory(workRoot, "run-", A)));
    const others = made.map((m) => m.dir);
    expect(await see("import os\nprint(os.stat('..').st_nlink, os.path.exists('/tmp') and sorted(os.listdir('/tmp')))")).toBe(quiet);
    expect(await see(`import os\nprint([os.path.exists(p) for p in ${JSON.stringify(others)}])`)).toBe("[False, False, False]");
    const mounts = await see("print(open('/proc/self/mounts').read() + open('/proc/self/mountinfo').read())");
    expect(others.filter((dir) => mounts.includes(dir))).toEqual([]);
    for (const m of made) await m.remove();
    expect((await readdir(workRoot)).filter((n) => others.some((o) => o.endsWith(n)))).toEqual([]);
  }, 30_000);

  it("starts though a run beside it ends as it looks", async () => {
    // Between its list of mounts and letting go of them, the other's directory goes: the wrapper waits there for us.
    const wait = [
      "import builtins, io, os",
      "real, told = open, []",
      "def held(name, *a, **k):",
      "    f = real(name, *a, **k)",
      "    if name != '/proc/self/mounts' or told: return f",
      "    told.append(1); text = f.read(); os.write(1, b'listed\\n'); os.read(0, 1)",
      "    return io.StringIO(text)",
      "builtins.open = held",
    ].join("\n");
    const mine = await runDirectory(workRoot, "run-", A);
    const beside = await runDirectory(workRoot, "run-", B);
    const child = spawn("unshare", ["--mount", "--pid", "--ipc", "--fork", "--", "python3", "-c", `${wait}\n${ROOM}`, "8", "8", "ls", workRoot], { cwd: mine.dir });
    let told = "";
    child.stderr.on("data", (c: Buffer) => (told += c.toString()));
    child.stdout.on("data", (c: Buffer) => {
      told += c.toString();
      if (c.toString().includes("listed")) void beside.remove().then(() => child.stdin.end("x"));
    });
    const code = await new Promise((resolve) => child.once("close", resolve));
    await mine.remove();
    expect([code, told]).toEqual([0, `listed\n${mine.dir.split("/").pop()!}\n`]);
  });

  it("not how full another's disk is", async () => {
    const FREE = "import os\nprint([os.statvfs(p).f_bavail for p in ('.', '/tmp', '/var/tmp', '/dev/shm')])";
    const quiet = await see(FREE);
    const [, seen] = await Promise.all([
      execute(python("import time\nfor p in ('.', '/tmp', '/dev/shm'):\n    try: open(p + '/big', 'wb').write(bytes(12 << 20))\n    except OSError: pass\ntime.sleep(3)"), { workRoot, slot: A }),
      see(`import time\ntime.sleep(1)\n${FREE}`),
    ]);
    expect(seen).toBe(quiet);
  }, 30_000);

  it("nowhere to write but its own places, each empty, and each with a limit", async () => {
    const report = JSON.parse(
      await see(`
import json, os
own = os.getcwd()
at = {}
for place in ('/tmp', '/var/tmp', '/dev/shm', own):
    n = 0
    try:
        while n < 400:
            open(f'{place}/f{n}', 'wb').write(bytes(1 << 20)); n += 1
    except OSError as e: at[place if place != own else 'own'] = [n, e.strerror]
    else: at[place if place != own else 'own'] = [n, 'no limit']
    for i in range(n + 1):
        try: os.unlink(f'{place}/f{i}')
        except OSError: pass
print(json.dumps(at))`),
    ) as Record<string, [number, string]>;
    expect(Object.keys(report).sort()).toEqual(["/dev/shm", "/tmp", "/var/tmp", "own"]);
    for (const [place, [megabytes, why]] of Object.entries(report)) {
      expect(why, place).toBe("No space left on device");
      expect(megabytes, place).toBeLessThanOrEqual(128);
    }
  }, 40_000);
});

describe("each test of a submission", () => {
  it("gets back the files and folders that were built, and nothing a link points at", async () => {
    const dir = mkdtempSync(join(workRoot, "built-"));
    writeFileSync(join(dir, "main"), "built", { mode: 0o750 });
    symlinkSync("/etc/hostname", join(dir, "link"));
    const back = await keepBuilt(dir);
    writeFileSync(join(dir, "main"), "other");
    await back();
    expect(readdirSync(dir)).toEqual(["main"]);
    expect(readFileSync(join(dir, "main"), "utf8")).toBe("built");
    expect(statSync(join(dir, "main")).mode & 0o777).toBe(0o750);
    rmSync(dir, { recursive: true });
  });
  const LANGUAGES: readonly (readonly [RunRequest["language"], string])[] = [
    ["python", "import os\nprint(sorted(os.listdir('.')))\nfor p in ('kept', '/tmp/kept'):\n    open(p, 'w').close()\nos.makedirs('x/y')\nopen('main.py', 'w').write('print(1)')\nos.chmod('.', 0o777)"],
    ["c", '#include <dirent.h>\n#include <stdio.h>\n#include <sys/stat.h>\nint main(void){int n=0;DIR*d=opendir(".");while(readdir(d))n++;printf("%d\\n",n);fclose(fopen("kept","w"));remove("main");mkdir("x",0);return 0;}'],
    ["java", 'public class Main{static class Inner{}public static void main(String[] a)throws Exception{System.out.println(new java.io.File(".").list().length);new java.io.File("kept").createNewFile();new java.io.File("Main.class").delete();new java.io.File("more").createNewFile();}}'],
    ["bash", "ls | wc -l; n=$(printf 'd%.0s' {1..200}); for i in {1..40}; do mkdir $n && cd $n; done"],
    ["bash", "ls | wc -l; touch kept; rm main.sh; ln -s /etc/passwd main.sh"],
  ];
  it.each(LANGUAGES)("starts from the built files alone: %s", async (language, source) => {
    const tests = ["1", "2", "3"].map((id) => ({ id, input: "", expected: "" }));
    const r = await execute({ language, source, tests }, { workRoot, slot: root ? A : null });
    const out = r.compiled ? r.tests.map((t) => t.stdout) : [];
    expect(out, JSON.stringify(r)).toHaveLength(3);
    expect(out[0]).not.toBe("");
    expect(new Set(out).size, JSON.stringify(out)).toBe(1);
  }, 30_000);
});

describe.skipIf(!root)("the build too", () => {
  it.each([
    ["c", `#include "/tmp/${TOKEN}"\nint main(void){return 0;}\n`],
    ["cpp", `#include "/tmp/${TOKEN}"\nint main(){}\n`],
  ] as const)("%s builds with a /tmp of its own", async (language, source) => {
    const file = `/tmp/${TOKEN}`;
    spawnSync("sh", ["-c", `echo 'const char *mark = "${TOKEN}";' >${file}; chmod 666 ${file}`]);
    try {
      const r = await execute({ language, source, tests: [{ id: "t", input: "", expected: "" }] }, { workRoot, slot: A });
      expect(r.compiled).toBe(false);
      expect(r.compiled ? "" : r.compileOutput).toContain("No such file");
    } finally {
      spawnSync("rm", ["-f", file]);
    }
  }, 30_000);

  it("every language builds and runs, and leaves nothing on the machine", async () => {
    const before = await readdir("/tmp");
    const sum: Record<string, string> = {
      c: '#include <stdio.h>\nint main(void){long a,b;scanf("%ld %ld",&a,&b);printf("%ld\\n",a+b);}\n',
      cpp: "#include <iostream>\nint main(){long a,b;std::cin>>a>>b;std::cout<<a+b;}\n",
      java: "import java.util.*;\npublic class Main{public static void main(String[] x){Scanner s=new Scanner(System.in);System.out.println(s.nextLong()+s.nextLong());}}\n",
      python: "print(sum(map(int, input().split())))",
      javascript: "console.log(require('fs').readFileSync(0,'utf8').trim().split(' ').map(Number).reduce((a,b)=>a+b));",
      bash: "read -r a b; t=$(mktemp); echo $((a+b)) >$t; cat $t",
    };
    for (const [language, source] of Object.entries(sum)) {
      const r = await execute({ language: language as RunRequest["language"], source, tests: [{ id: "t", input: "2 3\n", expected: "5" }] }, { workRoot, slot: A });
      expect(r.compiled && r.tests[0]?.status, `${language}: ${JSON.stringify(r)}`).toBe("passed");
    }
    // Whatever a build or a program leaves is its slot's: the JVM's own folder (hsperfdata_…) was. The machine's and the other
    // test files', which run beside this one, are not.
    expect((await readdir("/tmp")).filter((n) => !before.includes(n) && statSync(join("/tmp", n), { throwIfNoEntry: false })?.uid === A.uid)).toEqual([]);
    expect(await readdir(workRoot)).toEqual([]);
  }, 90_000);
});
