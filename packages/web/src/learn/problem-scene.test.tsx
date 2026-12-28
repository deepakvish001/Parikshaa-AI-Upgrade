import { act, cleanup, screen, waitFor, within } from "@testing-library/react";
import { onlineManager } from "@tanstack/react-query";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { SCENE_FIXTURES } from "@parikshaa/brand/scene-fixtures";
import type { VisualSummary } from "../practice/client.ts";
import { bilingual, fakeApi, renderLearn, SESSION, SITE, visualDoc, type FakeApi } from "./fake-api.tsx";
import { PROBLEM_EXTRAS, PROBLEM_EXTRAS_HG } from "./fixtures-tp1.ts";
import { SCENE_OPEN_KEY } from "./problem-scene.tsx";
import { chooseTextLang } from "./text-lang.ts";

/**
 * The interactive picture in the problem workspace (problem-scene.tsx; docs/learn/ML-WEB-BUILD.md): between the
 * statement and the examples while the editorial is locked, open at first, folded and remembered, in the reading
 * language, its alt while the doc waits or fails, and gone when staff took it down.
 */

const SCENE: VisualSummary = {
  key: "scene",
  kind: "scene",
  source: "authored",
  alt: { en: "A path goes down a hill, one step at a time.", "hi-Latn": "Ek raasta pahaad se neeche jaata hai." },
  size: { w: 640, h: 360 },
  frames: 3,
  hash: "hash-scene",
  takenDown: false,
};
const DOC = "GET /practice/demo/problems/two-sum/visuals/scene";
let api: FakeApi;

const problem = (extra: object = {}) => {
  api.routes["GET /practice/demo/problems/two-sum"] = bilingual({ ...PROBLEM_EXTRAS, editorial: null, editorialLocked: true, visuals: [SCENE], ...extra }, PROBLEM_EXTRAS_HG);
};
const open = async () => {
  window.history.replaceState(null, "", `/practice/${SITE}/problems/two-sum`);
  const view = renderLearn();
  await screen.findByRole("heading", { level: 3, name: "Example 1" }, { timeout: 5000 });
  return view;
};
const box = () => screen.findByRole("region", { name: "See it work" }, { timeout: 5000 });
const player = async () => within(await box()).findByRole("figure", {}, { timeout: 5000 });
const docReads = () => api.calls.filter((c) => c.path.includes("/visuals/")).length;

beforeEach(() => {
  api = fakeApi();
  localStorage.clear();
  localStorage.setItem(SESSION, "pl_good");
  problem();
  api.routes[DOC] = visualDoc(SCENE, SCENE_FIXTURES.plot);
});
afterEach(() => {
  cleanup();
  onlineManager.setOnline(true);
  vi.unstubAllGlobals();
});

describe("the interactive picture of a problem", () => {
  it("stands between the statement and the examples while the editorial is locked, its controls in the box's head, and axe finds nothing", async () => {
    await open();
    const region = await box();
    const figure = await player();
    expect(region.compareDocumentPosition(screen.getByRole("heading", { level: 3, name: "Example 1" })) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(within(figure).queryByRole("radiogroup")).toBeNull();
    const rate = within(region).getByRole("radiogroup", { name: "Learning rate" });
    await userEvent.click(within(rate).getByRole("radio", { name: "0.5" }));
    await userEvent.click(within(figure).getByRole("button", { name: "Step forward" }));
    expect(figure.querySelector(".sc-cap-now")).toHaveTextContent("Scene 3, step 1");
    const result = await axe.run(region, { rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } }, resultTypes: ["violations"] });
    expect(result.violations.map((v) => v.id)).toEqual([]);
  });

  it("folds, remembers it, and reads no doc while it is folded", async () => {
    await open();
    await player();
    await userEvent.click(within(await box()).getByRole("button", { name: "See it work" }));
    expect(screen.queryByRole("figure")).toBeNull();
    expect(localStorage.getItem(SCENE_OPEN_KEY)).toBe("0");
    cleanup();
    const before = docReads();
    await open();
    const fold = within(await box()).getByRole("button", { name: "See it work" });
    expect(fold).toHaveAttribute("aria-expanded", "false");
    expect(docReads()).toBe(before);
    await userEvent.click(fold);
    await player();
    expect(localStorage.getItem(SCENE_OPEN_KEY)).toBeNull();
  });

  it("speaks the language the statement was served in", async () => {
    await open();
    await player();
    act(() => chooseTextLang("hi-Latn"));
    await waitFor(() => expect(document.querySelector(".sc-cap-now")).toHaveTextContent("Scene 1, kadam 0"));
    expect(screen.getByRole("figure")).toHaveAccessibleDescription(SCENE.alt["hi-Latn"]!);
  });

  it("shows its alt with the kit's error when the doc fails, and comes on Try again", async () => {
    let up = false;
    const good = visualDoc(SCENE, SCENE_FIXTURES.plot);
    api.routes[DOC] = (url) => (up ? (good as (u: URL) => { body: unknown })(url) : { status: 500, body: { error: "down" } });
    await open();
    const region = await box();
    expect(region).toHaveTextContent("A path goes down a hill");
    const again = await within(region).findByRole("button", { name: "Try again" }, { timeout: 8000 });
    up = true;
    await userEvent.click(again);
    await player();
  }, 15_000);

  it("offline it says so, and comes with the network", async () => {
    localStorage.setItem(SCENE_OPEN_KEY, "0");
    await open();
    const region = await box();
    act(() => onlineManager.setOnline(false));
    await userEvent.click(within(region).getByRole("button", { name: "See it work" }));
    expect(await within(region).findByText("The picture opens once you are back online.")).toBeInTheDocument();
    act(() => onlineManager.setOnline(true));
    await player();
  });

  it("is not shown when staff took it down, or for a problem without one", async () => {
    problem({ visuals: [{ ...SCENE, takenDown: true }] });
    await open();
    expect(screen.queryByRole("region", { name: "See it work" })).toBeNull();
    cleanup();
    problem({ visuals: [] });
    await open();
    expect(screen.queryByRole("region", { name: "See it work" })).toBeNull();
    expect(docReads()).toBe(0);
  });

  it("goes away when its doc is no longer served", async () => {
    api.routes[DOC] = () => ({ status: 404, body: { error: "not_found" } });
    await open();
    await waitFor(() => expect(docReads()).toBeGreaterThan(0));
    await waitFor(() => expect(screen.queryByRole("region", { name: "See it work" })).toBeNull());
  });
});
