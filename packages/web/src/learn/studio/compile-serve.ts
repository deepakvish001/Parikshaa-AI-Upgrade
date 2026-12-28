import type { WebFiles } from "@parikshaa/core/web";
import { needsBuild } from "@parikshaa/core/web";
import { reactModules, usesReact, type BuildError, type Built, type Compiler, type Declarations, type ReactKit } from "@parikshaa/studio-kit";

/** What Studio asks of the worker: this project, by a number that only goes up. */
export interface BuildAsk {
  readonly n: number;
  readonly files: WebFiles;
}
/** What it answers. `working`: what follows is the compiler's own work, no longer a download, and is timed. */
export type BuildNews =
  | { readonly kind: "working"; readonly n: number }
  | { readonly kind: "built"; readonly n: number; readonly built: Built; readonly modules: readonly (readonly [string, string])[] }
  | { readonly kind: "checked"; readonly n: number; readonly errors: readonly BuildError[] }
  /** The compiler, or something it needs, could not be fetched. */
  | { readonly kind: "lost"; readonly n: number };

export interface BuildParts {
  readonly compiler: () => Promise<Compiler>;
  readonly types: () => Promise<Declarations>;
  readonly reactTypes: () => Promise<Declarations>;
  readonly react: () => Promise<ReactKit>;
}

/** Asked for once, and again only when it did not come. */
const once = <T>(get: () => Promise<T>): (() => Promise<T>) => {
  let kept: Promise<T> | null = null;
  return () =>
    (kept ??= get().catch((error: unknown) => {
      kept = null;
      throw error;
    }));
};

/**
 * The worker's work (compile.worker.ts), apart from where its parts come from. Every project asked about is built, in
 * turn: a build takes milliseconds. Its types are checked only while nothing newer waits, as that takes up to a second;
 * the declarations are fetched at the first check, React's only for a project that uses it.
 */
export function serveBuilds(post: (news: BuildNews) => void, parts: BuildParts): (ask: BuildAsk) => void {
  const [compiler, types, reactTypes, react] = [once(parts.compiler), once(parts.types), once(parts.reactTypes), once(parts.react)];
  const waiting: BuildAsk[] = [];
  let latest = 0;
  let busy = false;
  // Lets the messages that came meanwhile in, so that a newer project is known of.
  const breath = () => new Promise((resolve) => setTimeout(resolve, 0));
  const answer = async ({ n, files }: BuildAsk): Promise<void> => {
    const { build, check } = await compiler();
    post({ kind: "working", n });
    const built = build(files);
    const withReact = usesReact(built.files);
    post({ kind: "built", n, built, modules: built.errors.length === 0 && withReact ? reactModules(await react()) : [] });
    await breath();
    if (built.errors.length > 0 || n !== latest) return;
    const known = { ...(await types()), ...(withReact ? await reactTypes() : {}) };
    await breath();
    if (n !== latest) return;
    post({ kind: "working", n });
    post({ kind: "checked", n, errors: check(files, known) });
  };
  return (ask) => {
    if (!needsBuild(ask.files)) return;
    latest = ask.n;
    waiting.push(ask);
    if (busy) return;
    busy = true;
    void (async () => {
      for (let next = waiting.shift(); next !== undefined; next = waiting.shift()) {
        const { n } = next;
        await answer(next).catch(() => post({ kind: "lost", n }));
      }
      busy = false;
    })();
  };
}
