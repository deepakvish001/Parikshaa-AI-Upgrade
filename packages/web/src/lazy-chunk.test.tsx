import { act, render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { Suspense } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Broken } from "./Broken.tsx";
import { chunk, fromChunk } from "./learn/screen-chunks.tsx";
import { lazy } from "./lazy-chunk.ts";
import { optional } from "./learn/optional.ts";

/** A part of the site that does not come (staging, 24 Dec 2026: 403 on a chunk left a blank page): asked for again, then said. */

const Page = () => <p>Here</p>;
const lost = () => Promise.reject(new Error("403"));
const later = (ms: number) => act(() => vi.advanceTimersByTimeAsync(ms));

beforeEach(() => {
  vi.useFakeTimers();
  vi.spyOn(console, "error").mockImplementation(() => undefined);
});
afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("a chunk that fails", () => {
  it("is asked for twice more, and drawn when it comes", async () => {
    const get = vi.fn().mockImplementationOnce(lost).mockImplementationOnce(lost).mockResolvedValue({ default: Page });
    const Late = lazy(get);
    render(<Broken><Suspense fallback="Loading"><Late /></Suspense></Broken>);
    await later(0);
    expect(get).toHaveBeenCalledTimes(1);
    await later(600);
    await later(2000);
    expect(screen.getByText("Here")).toBeInTheDocument();
    expect(get).toHaveBeenCalledTimes(3);
  });

  it("ends in words and a Reload button, asked for three times in all and never reloading by itself; another address starts afresh", async () => {
    const get = vi.fn(lost);
    const Never = lazy(get);
    const at = (path: string, page: React.ReactNode) => <Broken at={path}><Suspense fallback="Loading">{page}</Suspense></Broken>;
    const view = render(at("/a", <Never />));
    await later(60_000);
    expect(get).toHaveBeenCalledTimes(3);
    expect(screen.getByRole("alert")).toHaveTextContent("This page did not load");
    expect(screen.getByRole("button", { name: "Reload" })).toBeInTheDocument();
    view.rerender(at("/b", <Page />));
    expect(screen.getByText("Here")).toBeInTheDocument();
  });

  it("is asked for again when it is opened again after recovery: a screen, and a part made with lazy", async () => {
    for (const make of [(get: () => Promise<{ default: typeof Page }>) => lazy(get), (get: () => Promise<{ default: typeof Page }>) => fromChunk(chunk(get), (m) => m.default)]) {
      const get = vi.fn(lost as () => Promise<{ default: typeof Page }>);
      const Screen = make(get);
      const at = (path: string, page: React.ReactNode) => <Broken at={path}><Suspense fallback="Loading">{page}</Suspense></Broken>;
      const view = render(at("/a", <Screen />));
      await later(60_000);
      expect(screen.getByRole("alert")).toBeInTheDocument();
      view.rerender(at("/b", <p>Another</p>));
      get.mockResolvedValue({ default: Page });
      await later(3000);
      view.rerender(at("/a", <Screen />));
      await later(0);
      expect(screen.getByText("Here")).toBeInTheDocument();
      view.unmount();
    }
  });

  it("leaves nothing in the place of a card the page is whole without", async () => {
    const Card = optional(vi.fn(lost));
    render(<Suspense fallback={null}><Card /><p>The page</p></Suspense>);
    await later(60_000);
    expect(screen.getByText("The page")).toBeInTheDocument();
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it("is said at once when the shell has just been asked for in vain, and may be asked for again after", async () => {
    const get = vi.fn(lost);
    const it = chunk<{ Page: typeof Page }>(get);
    const first = it.load().catch(() => "lost");
    await vi.advanceTimersByTimeAsync(2600);
    expect(await first).toBe("lost");
    const App = fromChunk(it, (m) => m.Page);
    render(<Broken><Suspense fallback={null}><App /></Suspense></Broken>);
    await later(0);
    expect(screen.getByRole("alert")).toBeInTheDocument();
    expect(get).toHaveBeenCalledTimes(3);
    await vi.advanceTimersByTimeAsync(3000);
    get.mockResolvedValue({ Page } as never);
    await expect(it.load()).resolves.toEqual({ Page });
  });
});

describe("the page itself", () => {
  it("has words and a link for when its own script never comes, which the script draws over", () => {
    const html = readFileSync(resolve(import.meta.dirname, "../index.html"), "utf8");
    expect(html).toMatch(/<div id="root"><p id="slow">.*<a href="">Load it again<\/a><\/p><\/div>/);
    expect(html).toContain("#slow{visibility:hidden");
  });

  it("has every lazy part tried again: nothing takes React's own `lazy`", () => {
    for (const [path, text] of Object.entries(import.meta.glob<string>("./**/*.{ts,tsx}", { query: "?raw", import: "default", eager: true })))
      if (!/\.test\.|\/lazy-chunk\.ts$|CodeRun\.tsx$|LearnLesson\.tsx$/.test(path)) expect(text, path).not.toMatch(/import \{[^}]*\blazy\b[^}]*\} from "react"/);
  });
});
