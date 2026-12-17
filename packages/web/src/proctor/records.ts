import type { ProctoringPolicy } from "@parikshaa/core/browser";
import type { PageEventKind } from "./transport.ts";

/**
 * Which kinds of event a contest's policy records (docs/learn/CONTEST.md §5.4, §6.2; lane C2).
 *
 * The server refuses a kind its policy does not record (409 invalid_state, "This exam does not record …"), and a
 * refused batch would take the events beside it down too. So the page sends only what the policy records, by the
 * server's own rule: this table is the server's `EVENT_NEEDS` (api/src/proctoring.ts, lane C1b), kind for kind. The
 * two belong in core as one table; until they are, `records.test.ts` holds this copy to the server's, and the event
 * queue still sends a batch the server refuses so one event at a time (event-queue.ts), so a difference loses only
 * the kind it is about.
 *
 * What a policy does not record is still done where the policy asks for it (a paste from outside refused with
 * `clipboard: "block_outside"`); only the report of it is not sent.
 */

const browser = (p: ProctoringPolicy) => p.browserEvents;
const fullscreen = (p: ProctoringPolicy) => p.browserEvents || p.fullscreen?.enforce === true;
const keys = (p: ProctoringPolicy) => p.blockKeys === true;
const face = (p: ProctoringPolicy) => p.faceCheck === true;
const camera = (p: ProctoringPolicy) => p.identity || p.snapshotEverySeconds !== null;
const screen = (p: ProctoringPolicy) => p.screenShare === true;
const always = () => true;

/** The setting each kind a page sends needs. */
export const PAGE_EVENT_NEEDS: Readonly<Record<PageEventKind, (p: ProctoringPolicy) => boolean>> = {
  tab_hidden: browser,
  tab_visible: browser,
  blur: browser,
  focus: browser,
  copy: browser,
  paste: browser,
  copy_blocked: browser,
  paste_blocked: browser,
  large_paste: browser,
  drop_blocked: browser,
  fullscreen_exit: fullscreen,
  fullscreen_return: fullscreen,
  resize: fullscreen,
  auto_submit: (p) => (p.fullscreen?.autoSubmitAfter ?? null) !== null || (p.tabSwitchAutoSubmitAfter ?? null) !== null,
  right_click: keys,
  print_screen: keys,
  key_blocked: keys,
  devtools_key: keys,
  devtools: (p) => p.devtools === true,
  camera_off: always,
  camera_on: always,
  // §6.2 puts the covered lens with the webcam; the server asks for the face check today (see the module's note).
  camera_blocked: face,
  virtual_camera: camera,
  no_face: face,
  many_faces: face,
  face_turned: face,
  face_back: face,
  face_check_unavailable: face,
  screen_share_off: screen,
  screen_share_on: screen,
  second_screen: screen,
  voice: (p) => p.audio === true,
  offline: always,
  online: always,
  warning_ack: always,
};

/** Whether `policy` records `kind`: the page sends it only then. */
export function records(policy: ProctoringPolicy, kind: PageEventKind): boolean {
  return Object.hasOwn(PAGE_EVENT_NEEDS, kind) && PAGE_EVENT_NEEDS[kind](policy);
}
