import { spawn, spawnSync, type ChildProcess } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import type { Readable, Writable } from "node:stream";
import { sandboxed, type Slot } from "@parikshaa/runner";
import { BrowserNotStarted, Cdp } from "./cdp.js";
import { watchMemory } from "./memory.js";

/**
 * One Chromium for one submission, started inside the code runner's own sandbox (`sandboxed`, packages/runner): network
 * namespace of its own with nothing in it, own PID and IPC namespaces, the slot's unprivileged uid with no capability,
 * and the seccomp filter that refuses new namespaces. It is killed with everything its uid owns when the submission is
 * judged.
 *
 * Chromium's own sandbox is off (`--no-sandbox`): it needs the namespaces that filter refuses, and a page that breaks
 * out of the renderer finds what candidate code finds, an empty uid in an empty network inside gVisor. The hidden
 * checks and the token are in another uid's process.
 */

/** Processes, open files, file size and processor time a browser needs, beside a language's far smaller ones. */
const PROCESS = { files: 1024, processes: 256, fileBytes: 64 * 1024 * 1024, cpuSeconds: 120 } as const;

const FLAGS = [
  "--headless",
  "--no-sandbox",
  "--remote-debugging-pipe",
  "--disable-gpu",
  "--disable-software-rasterizer",
  "--disable-dev-shm-usage",
  "--no-zygote",
  "--no-first-run",
  "--no-default-browser-check",
  "--mute-audio",
  "--hide-scrollbars",
  "--force-color-profile=srgb",
  "--force-device-scale-factor=1",
  "--font-render-hinting=none",
  "--lang=en-US",
  "--renderer-process-limit=2",
  // One process for all the pages of a check: from one process to another, what a page has just put in its storage comes a moment late.
  "--process-per-site",
  "--js-flags=--max-old-space-size=192",
  // No name resolves and no request leaves, whatever a page asks for: the namespace has no network either way.
  "--host-resolver-rules=MAP * ~NOTFOUND",
  "--proxy-server=http://127.0.0.1:9",
  "--proxy-bypass-list=<-loopback>",
  "--force-webrtc-ip-handling-policy=disable_non_proxied_udp",
  "--disable-background-networking",
  "--disable-component-update",
  "--disable-default-apps",
  "--disable-domain-reliability",
  "--disable-extensions",
  "--disable-sync",
  "--disable-breakpad",
  "--disable-crash-reporter",
  "--disable-notifications",
  "--disable-backgrounding-occluded-windows",
  "--disable-renderer-backgrounding",
  "--disable-background-timer-throttling",
  "--metrics-recording-only",
  "--password-store=basic",
  "--use-mock-keychain",
  "--disable-features=Translate,OptimizationHints,MediaRouter,DialMediaRouteProvider,InterestFeedContentSuggestions,PaintHolding,BackForwardCache,WebRtcHideLocalIpsWithMdns",
] as const;

// The headless shell first: it starts and draws in half the time of the whole browser.
const PLACES = ["/usr/bin/chromium-headless-shell", "/opt/pw-browsers/headless_shell_as_downloaded/chrome-headless-shell", "/usr/bin/chromium", "/opt/pw-browsers/chromium", "/usr/bin/google-chrome"];
/** Chromium's program: `CHROMIUM_PATH`, or where the image (and a development machine) has it. */
export function chromiumPath(env: Readonly<Record<string, string | undefined>> = process.env): string {
  const found = env["CHROMIUM_PATH"] || PLACES.find((p) => existsSync(p));
  if (found === undefined) throw new Error("No Chromium: set CHROMIUM_PATH");
  return found;
}

/** The processor time, in seconds, of every process a slot's uid owns; without a slot, of a process group. From /proc. */
export function cpuSecondsOf(owner: { readonly uid: number } | { readonly group: number }): number {
  let ticks = 0;
  for (const pid of readdirSync("/proc")) {
    if (!/^\d+$/.test(pid)) continue;
    try {
      if ("uid" in owner && statSync(`/proc/${pid}`).uid !== owner.uid) continue;
      // After the name, which may hold spaces and brackets: state, ppid, pgrp, … utime (12th) and stime (13th).
      const stat = readFileSync(`/proc/${pid}/stat`, "utf8");
      const fields = stat.slice(stat.lastIndexOf(")") + 2).split(" ");
      if ("group" in owner && Number(fields[2]) !== owner.group) continue;
      ticks += Number(fields[11]) + Number(fields[12]);
    } catch {
      // It ended meanwhile.
    }
  }
  return ticks / 100;
}

export interface Browser {
  readonly cdp: Cdp;
  /** Ends the browser; what its uid still owns is the caller's to sweep. */
  stop(): Promise<void>;
}

/**
 * Megabytes a browser's processes may make their own (memory.ts): the heap of a page has a limit of its own, what it keeps
 * beside it (buffers, pictures, canvases) has this one. A page has some 450 MB of it, whichever browser opens it: with a
 * small page, under gVisor, the headless shell of the images holds 190 MB, and the whole browser (CI's Chrome) 480.
 */
export const browserMb = (path: string): number => (/headless[-_]shell/.test(path) ? 640 : 930);
/** How often a browser that is to end is told so again, and after how long the rest of its group is ended with it. */
const AGAIN_MS = 1_000;
const WHOLE_MS = 15_000;

/** Megabytes of the browser's own /tmp, where it keeps what its processes share, and of its other places (`sandboxed`). */
const ROOM = { tmp: 192, small: 16 } as const;

export async function startBrowser(options: { readonly dir: string; readonly slot: Slot | null; readonly path: string }): Promise<Browser> {
  const argv = [options.path, ...FLAGS, `--user-data-dir=${options.dir}/profile`, `--crash-dumps-dir=${options.dir}/crash`, "about:blank"];
  const command = sandboxed(argv, { limits: { timeMs: 60_000, memoryMb: 1024 }, addressSpace: false, slot: options.slot, process: PROCESS, room: ROOM, sharesMemory: true });
  const child: ChildProcess = spawn(command[0]!, command.slice(1), {
    cwd: options.dir,
    // Nothing of the judge's own environment, its token least of all.
    env: { PATH: "/usr/local/bin:/usr/bin:/bin", HOME: options.dir, TMPDIR: options.dir, XDG_CONFIG_HOME: options.dir, XDG_CACHE_HOME: options.dir, LANG: "C.UTF-8" },
    detached: true,
    stdio: ["ignore", "ignore", "pipe", "pipe", "pipe"],
  });
  let said = "";
  let asked = false;
  child.stderr!.on("data", (chunk: Buffer) => (said = (said + chunk.toString("utf8")).slice(-4000)));
  const ended = new Promise<void>((resolve) => {
    child.once("close", (code, signal) => {
      // Nobody asked it to: how it ended is for the judge's log, as a check's verdict only says that it did.
      if (!asked) process.stderr.write(`A browser ended by itself (${signal ?? `code ${code}`}): ${said.trim().slice(-400) || "it said nothing"}\n`);
      resolve();
    });
    child.once("error", (error) => {
      said += `\n${error.message}`;
      resolve();
    });
  });
  const cdp = new Cdp(child.stdio[3] as Writable, child.stdio[4] as Readable, () => cpuSecondsOf(options.slot !== null ? { uid: options.slot.uid } : { group: child.pid ?? -1 }));
  const first = () => spawnSync("pkill", ["-KILL", "-P", String(child.pid)]);
  // Ended so, it is gone for whoever waits for a page: that check's verdict. Maps that cannot be read say nothing against a page.
  const most = browserMb(options.path);
  const unwatch = options.slot === null ? () => undefined : watchMemory(options.slot, most, () => {
          process.stderr.write(`A browser held more than ${most} MB, and was ended\n`);
          first();
        }, "nothing");
  void ended.then(unwatch);
  void ended.then(() => cdp.close(`The browser stopped: ${said.trim().split("\n").slice(-3).join(" | ") || "it said nothing"}`));

  const stop = async () => {
    asked = true;
    cdp.close("The browser was stopped");
    if (child.pid !== undefined) {
      // As the runner ends a slot's run: the first process of the namespace, so unshare reaps it (execute.ts). A browser that
      // holds much takes a while to end on a busy machine, and unshare is left alone meanwhile: nobody else would reap it.
      if (options.slot !== null) first();
      const whole = () => {
        try {
          process.kill(-child.pid!, "SIGKILL");
        } catch {
          // Already gone.
        }
      };
      if (options.slot === null) whole();
      const again = setInterval(options.slot === null ? whole : first, AGAIN_MS);
      const late = setTimeout(whole, WHOLE_MS);
      await ended;
      clearInterval(again);
      clearTimeout(late);
    }
  };
  try {
    await cdp.send("Browser.getVersion", {}, { timeoutMs: 20_000 });
  } catch (error) {
    await stop();
    throw new BrowserNotStarted(said.trim().slice(-600) || (error as Error).message);
  }
  return { cdp, stop };
}
