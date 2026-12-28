import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { needsBuild, type WebFiles } from "@parikshaa/core/web";
import type { BuildError, Built } from "@parikshaa/studio-kit";
import type { BuildAsk, BuildNews } from "./compile-serve.ts";

/** A project as the preview opens it: its scripts as plain modules, and our React where it uses it. */
export interface Page {
  readonly files: WebFiles;
  readonly lines: Built["lines"];
  readonly modules: readonly (readonly [string, string])[];
}
export type BuildState =
  /** `loading`: the compiler itself is on its way. */
  | "loading"
  | "building"
  | "ready"
  /** It does not build: there is no page of it. */
  | "broken"
  /** The compiler had to be stopped. */
  | "slow"
  /** The compiler could not be fetched. */
  | "lost";
export interface Build {
  /** The project it is about. */
  readonly of: WebFiles | null;
  readonly state: BuildState;
  readonly page: Page | null;
  readonly errors: readonly BuildError[];
  /** Whether the types have been checked: until then no type error says nothing. */
  readonly checked: boolean;
}

/** The compiler's own work on one project takes less than this, or it is stopped (its downloads are not counted). */
export const BUILD_MS = 15_000;

type Compiling = Pick<Worker, "postMessage" | "terminate" | "onmessage" | "onerror">;
const makeWorker = (): Compiling => new Worker(new URL("./compile.worker.ts", import.meta.url), { type: "module" });

/** Studio's side of the worker: made at the first project that needs it, and made again after one was stopped. */
export class Builder {
  readonly #make: () => Compiling;
  #worker: Compiling | null = null;
  #n = 0;
  #warm = false;
  #timer: ReturnType<typeof setTimeout> | undefined;
  readonly #asked = new Map<number, { readonly files: WebFiles; readonly hear: (build: Build) => void; page: Page | null }>();

  constructor(make: () => Compiling = makeWorker) {
    this.#make = make;
  }

  /** `hear` is told each step of it: building, ready or broken, and ready again once its types are checked. */
  build(files: WebFiles, hear: (build: Build) => void): void {
    const say = (state: BuildState) => hear({ of: files, state, page: null, errors: [], checked: false });
    if (this.#worker === null) {
      this.#warm = false;
      const worker = (this.#worker = this.#make());
      worker.onmessage = (event: MessageEvent<BuildNews>) => this.#worker === worker && this.#news(event.data);
      worker.onerror = () => this.#worker === worker && this.#end("lost");
    }
    const n = ++this.#n;
    this.#asked.set(n, { files, hear, page: null });
    say(this.#warm ? "building" : "loading");
    this.#worker.postMessage({ n, files } satisfies BuildAsk);
  }

  close(): void {
    this.#asked.clear();
    this.#stop();
  }

  #news(news: BuildNews): void {
    const ask = this.#asked.get(news.n);
    clearTimeout(this.#timer);
    if (news.kind === "lost") return this.#end("lost");
    this.#warm = true;
    if (news.kind === "working") {
      this.#timer = setTimeout(() => this.#end("slow"), BUILD_MS);
      return;
    }
    if (ask === undefined) return;
    const { files, hear } = ask;
    if (news.kind === "built") {
      const { built, modules } = news;
      const broken = built.errors.length > 0;
      ask.page = broken ? null : { files: built.files, lines: built.lines, modules };
      hear({ of: files, state: broken ? "broken" : "ready", page: ask.page, errors: built.errors, checked: broken });
      // What is older will hear no more: only the newest project's types are checked.
      for (const n of [...this.#asked.keys()]) if (n < news.n || (broken && n === news.n)) this.#asked.delete(n);
    } else {
      this.#asked.delete(news.n);
      hear({ of: files, state: "ready", page: ask.page, errors: news.errors, checked: true });
    }
  }

  #stop(): void {
    clearTimeout(this.#timer);
    this.#worker?.terminate();
    this.#worker = null;
  }

  /** No worker any more: whoever waits is told, and the next project gets a new one. One that was built keeps its page. */
  #end(state: "slow" | "lost"): void {
    this.#stop();
    const waiting = [...this.#asked.values()];
    this.#asked.clear();
    for (const { files, hear, page } of waiting) hear({ of: files, state, page, errors: [], checked: false });
  }
}

const NONE: Build = { of: null, state: "loading", page: null, errors: [], checked: false };
/** How long after the last change a project is built. */
export const BUILD_AFTER_MS = 300;

export interface Building {
  /** Whether this project goes through the compiler at all; if not, nothing of it is ever fetched. */
  readonly needed: boolean;
  readonly build: Build;
  /** The newest page there was: what the preview shows while a newer project does not build. */
  readonly page: Page | null;
  /** The page of these files, now; null when they do not build. */
  readonly now: (files: WebFiles) => Promise<Page | null>;
  readonly again: () => void;
}

export function useBuild(files: WebFiles, make?: () => Compiling): Building {
  const needed = needsBuild(files);
  const [build, setBuild] = useState<Build>(NONE);
  const [last, setLast] = useState<Page | null>(null);
  const builder = useRef<Builder | null>(null);
  const settled = useRef(new Map<WebFiles, ((page: Page | null) => void)[]>());
  const asked = useRef<WebFiles | null>(null);
  const newest = useRef<Build>(NONE);

  const ask = useCallback(
    (of: WebFiles) => {
      asked.current = of;
      builder.current ??= new Builder(make);
      builder.current.build(of, (news) => {
        const done = news.state !== "loading" && news.state !== "building";
        if (done) {
          for (const tell of settled.current.get(of) ?? []) tell(news.page);
          settled.current.delete(of);
        }
        if (asked.current !== of) return;
        newest.current = news;
        setBuild(news);
        if (news.page !== null) setLast(news.page);
      });
    },
    [make],
  );
  const first = useRef(true);
  useEffect(() => {
    if (!needed || asked.current === files) return;
    const timer = setTimeout(() => ask(files), first.current ? 0 : BUILD_AFTER_MS);
    first.current = false;
    return () => clearTimeout(timer);
  }, [files, needed, ask]);
  useEffect(
    () => () => {
      builder.current?.close();
      builder.current = null;
      asked.current = null;
    },
    [],
  );
  const now = useCallback(
    (of: WebFiles): Promise<Page | null> => {
      if (!needsBuild(of)) return Promise.resolve({ files: of, lines: {}, modules: [] });
      const known = newest.current;
      if (known.of === of && known.state !== "loading" && known.state !== "building" && known.state !== "lost" && known.state !== "slow") return Promise.resolve(known.page);
      return new Promise((resolve) => {
        settled.current.set(of, [...(settled.current.get(of) ?? []), resolve]);
        if (asked.current !== of || known.state === "lost" || known.state === "slow") ask(of);
      });
    },
    [ask],
  );
  const plain = useMemo<Page | null>(() => (needed ? null : { files, lines: {}, modules: [] }), [needed, files]);
  return { needed, build, page: plain ?? last, now, again: () => ask(files) };
}
