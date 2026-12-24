import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { PracticeRoot } from "./PracticeRoot.tsx";

/**
 * With `learn_v2` off a practice site is today's practice app, as it was, and
 * Learn's chunk is never fetched; with it on, Learn's shell takes its place.
 * The two apps are stand-ins here: each has tests of its own.
 */
const loaded = vi.hoisted(() => ({ practice: 0, learn: 0, contest: 0 }));

vi.mock("./practice/PracticeApp.tsx", () => {
  loaded.practice += 1;
  return { PracticeApp: ({ site }: { site: string }) => <p>practice app for {site}</p> };
});
vi.mock("./learn/LearnApp.tsx", () => {
  loaded.learn += 1;
  return { LearnApp: ({ site, older = false }: { site: string; older?: boolean }) => <p>{`learn shell for ${site}${older ? ", older pages" : ""}`}</p> };
});
vi.mock("./contest/ContestApp.tsx", () => {
  loaded.contest += 1;
  return { ContestApp: ({ site }: { site: string }) => <p>contest app for {site}</p> };
});

afterEach(() => {
  sessionStorage.clear();
  window.history.replaceState(null, "", "/");
});

describe("a practice site's root", () => {
  it("is today's practice app with the flag off, and never loads Learn", async () => {
    render(<PracticeRoot site="demo" learnV2={false} />);
    expect(await screen.findByText("practice app for demo")).toBeInTheDocument();
    expect(screen.queryByText(/learn shell/)).not.toBeInTheDocument();
    expect(loaded.learn).toBe(0);
  });

  it("is Learn v2's shell with the flag on", async () => {
    render(<PracticeRoot site="demo" learnV2 />);
    expect(await screen.findByText("learn shell for demo")).toBeInTheDocument();
    expect(screen.queryByText(/practice app/)).not.toBeInTheDocument();
    expect(loaded.learn).toBe(1);
  });

  it("is the contest app at a proctored contest's address, whichever shell the site shows, and Learn is never loaded", async () => {
    window.history.replaceState(null, "", "/practice/demo/contest/weekly-13");
    const learnBefore = loaded.learn;
    render(<PracticeRoot site="demo" learnV2 />);
    expect(await screen.findByText("contest app for demo")).toBeInTheDocument();
    expect(screen.queryByText(/learn shell/)).not.toBeInTheDocument();
    expect(loaded.learn).toBe(learnBefore);
  });

  it("is the older site at a practice contest's pages with the flag on, and the device's choice of shell stays", async () => {
    for (const path of ["/practice/demo/contests/weekly-14", "/practice/demo/problems/lift?contest=weekly-14"]) {
      window.history.replaceState(null, "", path);
      const { unmount } = render(<PracticeRoot site="demo" learnV2 />);
      expect(await screen.findByText("practice app for demo")).toBeInTheDocument();
      unmount();
    }
    for (const path of ["/practice/demo/contests", "/practice/demo/problems/lift"]) {
      window.history.replaceState(null, "", path);
      const { unmount } = render(<PracticeRoot site="demo" learnV2 />);
      expect(await screen.findByText("learn shell for demo")).toBeInTheDocument();
      unmount();
    }
    expect(localStorage.getItem("parikshaa.flag.learn_v2")).toBeNull();
  });

  it("is Learn at a forgotten password's two pages, on a site that shows the older pages too", async () => {
    for (const path of ["/practice/demo/forgot-password", "/practice/demo/reset-password"]) {
      window.history.replaceState(null, "", path);
      const { unmount } = render(<PracticeRoot site="demo" learnV2={false} />);
      expect(await screen.findByText("learn shell for demo, older pages")).toBeInTheDocument();
      unmount();
    }
  });

  it("is Learn where only Learn has the page: what coins buy, and the coin store's old addresses, with the flag off too", async () => {
    for (const path of ["/practice/demo/store", "/practice/demo/coins/", "/practice/demo/achievements/rewards/coins"]) {
      window.history.replaceState(null, "", path);
      const { unmount } = render(<PracticeRoot site="demo" learnV2={false} />);
      expect(await screen.findByText("learn shell for demo")).toBeInTheDocument();
      unmount();
    }
    window.history.replaceState(null, "", "/practice/demo/stories");
    render(<PracticeRoot site="demo" learnV2={false} />);
    expect(await screen.findByText("practice app for demo")).toBeInTheDocument();
    expect(localStorage.getItem("parikshaa.flag.learn_v2")).toBeNull();
  });

  it("is the contest app at the site's root when Google's sign-in comes back for it", async () => {
    sessionStorage.setItem("parikshaa.contest.demo.return", "/practice/demo/contest/weekly-13");
    window.history.replaceState(null, "", "/practice/demo#session=pl_fresh");
    render(<PracticeRoot site="demo" learnV2 />);
    expect(await screen.findByText("contest app for demo")).toBeInTheDocument();
  });

  it("is Learn at the site's root when the session came back for Learn", async () => {
    window.history.replaceState(null, "", "/practice/demo#session=pl_fresh");
    render(<PracticeRoot site="demo" learnV2 />);
    expect(await screen.findByText("learn shell for demo")).toBeInTheDocument();
  });
});
