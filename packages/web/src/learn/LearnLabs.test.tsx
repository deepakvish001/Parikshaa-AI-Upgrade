import { act, configure, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fakeApi, renderLearn, SESSION } from "./fake-api.tsx";
import type { KernelState, Ran } from "./notebook/kernel.ts";
import type { Output } from "./notebook/outputs.ts";

// The first page of a file loads its chunk, slowly on a busy machine.
configure({ asyncUtilTimeout: 5_000 });

/** The page of a notebook over a Python that is not there; the real one runs in e2e learn-labs.spec.ts. */
interface Fake {
  state: (state: KernelState) => void;
  readonly runs: { readonly source: string; readonly hear: (output: Output) => void; readonly done: (ran: Partial<Ran>) => void }[];
  restarts: number;
}
const fake = vi.hoisted(() => ({ now: null as unknown }));
const python = () => fake.now as Fake;
vi.mock("./notebook/kernel.ts", async (real) => ({
  ...(await real<typeof import("./notebook/kernel.ts")>()),
  openKernel: (options: { state: Fake["state"] }) => {
    const mine: Fake = { state: options.state, runs: [], restarts: 0 };
    fake.now = mine;
    options.state({ at: "loading", part: 0 });
    return {
      run: (source: string, hear: (output: Output) => void) =>
        new Promise<Ran>((done) => {
          const n = mine.runs.length + 1;
          options.state({ at: "running", n });
          mine.runs.push({
            source,
            hear,
            done: (ran) => {
              options.state({ at: "ready" });
              done({ n, fine: true, ms: 1, variables: [], ...ran });
            },
          });
        }),
      restart: () => {
        mine.restarts++;
        options.state({ at: "starting" });
        mine.runs.at(-1)?.done({ fine: false, stopped: "asked" });
        options.state({ at: "starting" });
      },
      close: () => undefined,
    };
  },
}));

const cell = (n: number) => screen.getByRole("region", { name: `Cell ${n}` });
const open = (path: string) => {
  window.history.replaceState(null, "", `/practice/demo/${path}`);
  return renderLearn();
};

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem(SESSION, "learner-token");
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  const api = fakeApi();
  api.routes["GET /practice/demo/labs"] = () => ({ body: { labs: [] } });
});
afterEach(() => vi.unstubAllGlobals());

describe("Labs", () => {
  it("lists the notebooks, and says so when an address has none", async () => {
    const { unmount } = open("labs");
    expect(await screen.findByRole("link", { name: /Mandi prices/ })).toHaveAttribute("href", expect.stringContaining("/labs/notebook/mandi"));
    unmount();
    open("labs/notebook/none");
    expect(await screen.findByRole("heading", { name: /This lab is not here/ })).toBeInTheDocument();
  });

  it("starts Python when asked, reads the table by itself, and shows what a cell made", async () => {
    open("labs/notebook/mandi");
    await userEvent.click(await screen.findByRole("button", { name: "Start Python" }));
    expect(screen.getByText("Getting Python: 0%")).toBeInTheDocument();
    act(() => python().state({ at: "ready" }));
    await waitFor(() => expect(python().runs).toHaveLength(1));
    expect(python().runs[0]!.source).toContain("read_csv");
    await act(async () => python().runs[0]!.done({ variables: [{ name: "df", type: "DataFrame", shape: "12,000 rows, 6 columns" }] }));
    expect(screen.getByText("DataFrame")).toBeInTheDocument();
    await waitFor(() => expect(python().runs).toHaveLength(2));
    await act(async () => {
      python().runs[1]!.hear({ kind: "table", columns: ["crop", "price"], number: [false, true], index: ["0", "9"], rows: [["<b>Onion</b>", "1570.0"], ["Garlic", "NaN"]], of: [10, 2], gapRow: 1, gapColumn: null });
      python().runs[1]!.done({});
    });
    const table = within(cell(2)).getByRole("table");
    expect(within(table).getByRole("cell", { name: "<b>Onion</b>" })).toBeInTheDocument();
    expect(within(cell(2)).getByText("10 rows × 2 columns")).toBeInTheDocument();
  });

  it("leaves the cells after one that failed unrun, and says so when Python was stopped", async () => {
    open("labs/notebook/mandi");
    await userEvent.click(await screen.findByRole("button", { name: "Start Python" }));
    act(() => python().state({ at: "ready" }));
    await waitFor(() => expect(python().runs).toHaveLength(1));
    await act(async () => {
      python().runs[0]!.hear({ kind: "error", name: "FileNotFoundError", text: "mandi.csv", line: 3, where: [] });
      python().runs[0]!.done({ fine: false });
    });
    expect(within(cell(1)).getByRole("alert")).toHaveTextContent("FileNotFoundError: mandi.csv");
    expect(python().runs).toHaveLength(1);
    await userEvent.click(within(cell(2)).getByRole("button", { name: "Run cell 2" }));
    await userEvent.click(await screen.findByRole("button", { name: "Stop" }));
    expect(python().restarts).toBe(1);
    expect(await within(cell(2)).findByText("You stopped this cell.")).toBeInTheDocument();
    expect(screen.getByText(/so its variables are gone/)).toBeInTheDocument();
  });

  it("says why Python did not come", async () => {
    open("labs/notebook/mandi");
    await userEvent.click(await screen.findByRole("button", { name: "Start Python" }));
    act(() => python().state({ at: "failed", why: "missing" }));
    expect(screen.getByRole("alert")).toHaveTextContent("not ready on this site yet");
    expect(screen.getByRole("button", { name: "Try again" })).toBeDisabled();
    act(() => python().state({ at: "failed", why: "network" }));
    expect(screen.getByRole("button", { name: "Try again" })).toBeEnabled();
  });
});
