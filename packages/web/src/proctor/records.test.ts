import { describe, expect, it } from "vitest";
import { PROCTORING_PRESETS, proctoringProblems, type ProctoringPolicy } from "@parikshaa/core/browser";
import { PAGE_EVENT_NEEDS, records } from "./records.ts";
import type { PageEventKind } from "./transport.ts";

/**
 * §5.4, §6.2: the page sends only the kinds its contest records, by the server's own rule, so a batch is never refused
 * for one kind the policy leaves out.
 */

/**
 * The server's rule (api/src/proctoring.ts EVENT_NEEDS, lane C1b), by the setting each kind needs. Kept here as the
 * server wrote it: a change on either side shows up below. (Both belong in core as one table: see records.ts.)
 */
const SERVER: Record<PageEventKind, "browser" | "fullscreen" | "keys" | "face" | "camera" | "screen" | "devtools" | "audio" | "autoSubmit" | "always"> = {
  tab_hidden: "browser",
  fullscreen_exit: "fullscreen",
  copy: "browser",
  paste: "browser",
  camera_off: "always",
  camera_on: "always",
  screen_share_off: "screen",
  screen_share_on: "screen",
  second_screen: "screen",
  voice: "audio",
  tab_visible: "browser",
  blur: "browser",
  focus: "browser",
  copy_blocked: "browser",
  paste_blocked: "browser",
  large_paste: "browser",
  drop_blocked: "browser",
  fullscreen_return: "fullscreen",
  resize: "fullscreen",
  right_click: "keys",
  print_screen: "keys",
  key_blocked: "keys",
  devtools_key: "keys",
  devtools: "devtools",
  no_face: "face",
  many_faces: "face",
  face_turned: "face",
  face_back: "face",
  camera_blocked: "face",
  face_check_unavailable: "face",
  virtual_camera: "camera",
  offline: "always",
  online: "always",
  warning_ack: "always",
  auto_submit: "autoSubmit",
};

const settingOn = (p: ProctoringPolicy, setting: (typeof SERVER)[PageEventKind]): boolean => {
  switch (setting) {
    case "browser":
      return p.browserEvents;
    case "fullscreen":
      return p.browserEvents || p.fullscreen?.enforce === true;
    case "keys":
      return p.blockKeys === true;
    case "face":
      return p.faceCheck === true;
    case "camera":
      return p.identity || p.snapshotEverySeconds !== null;
    case "screen":
      return p.screenShare === true;
    case "devtools":
      return p.devtools === true;
    case "audio":
      return p.audio === true;
    case "autoSubmit":
      return (p.fullscreen?.autoSubmitAfter ?? null) !== null;
    case "always":
      return true;
  }
};

/** Policies an admin can save: the presets, and mixes of their own. */
const POLICIES: Record<string, ProctoringPolicy> = {
  ...PROCTORING_PRESETS,
  photosWithoutFaceCheck: { ...PROCTORING_PRESETS.strict, faceCheck: false },
  noBrowserEvents: { ...PROCTORING_PRESETS.strict, browserEvents: false },
  noBrowserEventsNoFullscreen: { ...PROCTORING_PRESETS.standard, browserEvents: false, fullscreen: { enforce: false, autoSubmitAfter: null } },
  noShare: (({ singleScreen: _, ...rest }) => ({ ...rest, screenShare: false, screenSnapshotEverySeconds: null }))(PROCTORING_PRESETS.strict),
  nothing: { identity: false, snapshotEverySeconds: null, browserEvents: false },
};

describe("what a contest records", () => {
  it("is the server's rule, kind for kind, for every policy an admin can save", () => {
    for (const [name, policy] of Object.entries(POLICIES)) {
      expect(proctoringProblems(policy), name).toEqual([]);
      for (const kind of Object.keys(SERVER) as PageEventKind[]) expect(records(policy, kind), `${name} ${kind}`).toBe(settingOn(policy, SERVER[kind]));
    }
    expect(Object.keys(PAGE_EVENT_NEEDS).sort()).toEqual(Object.keys(SERVER).sort());
  });

  it("leaves out what a custom policy does not record: the lens without the face check, pastes without browser events", () => {
    const photos = POLICIES["photosWithoutFaceCheck"]!;
    expect(records(photos, "camera_blocked")).toBe(false);
    expect(records(photos, "camera_off")).toBe(true);
    expect(records(photos, "virtual_camera")).toBe(true);
    const quiet = POLICIES["noBrowserEvents"]!;
    for (const kind of ["paste", "copy", "paste_blocked", "copy_blocked", "large_paste", "drop_blocked", "blur", "tab_hidden"] as const) expect(records(quiet, kind), kind).toBe(false);
    // Full screen asked for: its own events still go.
    expect(records(quiet, "fullscreen_exit")).toBe(true);
    const noShare = POLICIES["noShare"]!;
    expect(records(noShare, "second_screen")).toBe(false);
    expect(records(noShare, "screen_share_off")).toBe(false);
  });

  it("records in every preset what its detectors send", () => {
    for (const kind of ["paste", "fullscreen_exit", "devtools", "devtools_key", "camera_off", "offline"] as const) expect(records(PROCTORING_PRESETS.standard, kind), kind).toBe(true);
    for (const kind of ["no_face", "many_faces", "camera_blocked", "virtual_camera", "screen_share_off", "second_screen", "voice", "paste_blocked"] as const) expect(records(PROCTORING_PRESETS.strict, kind), kind).toBe(true);
    expect(records(PROCTORING_PRESETS.strict, "auto_submit")).toBe(false);
    expect(records(PROCTORING_PRESETS.maximum, "auto_submit")).toBe(true);
    expect(records(PROCTORING_PRESETS.standard, "no_face")).toBe(false);
  });
});
