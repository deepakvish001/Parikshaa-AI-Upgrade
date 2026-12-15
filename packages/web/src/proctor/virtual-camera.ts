import type { ProctoringPolicy } from "@parikshaa/core/browser";
import { clip80 } from "./report.ts";

/**
 * A camera that is a program rather than a lens (docs/learn/CONTEST.md §6.2; lane C2): OBS's virtual camera, ManyCam
 * and the like can show a recording or another person in the candidate's place. The browser tells only the device's
 * name (`track.label`, once the camera is allowed), so this knows the well-known names, and a renamed one passes: the
 * server's check for the same photo again (`frozen_camera`) and a reviewer are for that. Reported `virtual_camera
 * { label }`; in Maximum (a second screen is refused too) the contest does not start with one ({@link startBlocks}),
 * as the candidate's notice says.
 */

const VIRTUAL_NAMES: readonly RegExp[] = [/\bobs\b/i, /manycam/i, /snap camera/i, /xsplit/i, /camtwist/i, /mmhmm/i, /\bvirtual\b/i];

/** The camera's name when it is a known virtual camera; null otherwise. */
export function virtualCameraOf(track: { readonly label: string } | null | undefined): string | null {
  const label = track?.label.trim() ?? "";
  return label !== "" && VIRTUAL_NAMES.some((name) => name.test(label)) ? clip80(label) : null;
}

/** The camera's name from a stream (its first video track). */
export const virtualCameraOfStream = (stream: MediaStream | null | undefined): string | null => virtualCameraOf(stream?.getVideoTracks()[0]);

export type StartBlock = "second_screen" | "virtual_camera";

/**
 * What keeps the contest from starting on this device, by its policy (§6.1): with `singleScreen: "require"`
 * (Maximum), a second screen or a virtual camera. Empty: nothing does. The lobby shows each with how to fix it.
 */
export function startBlocks(policy: ProctoringPolicy | null, facts: { readonly extendedDisplay: boolean; readonly virtualCamera: string | null }): readonly StartBlock[] {
  if (policy?.singleScreen !== "require") return [];
  const blocks: StartBlock[] = [];
  if (facts.extendedDisplay) blocks.push("second_screen");
  if (facts.virtualCamera !== null) blocks.push("virtual_camera");
  return blocks;
}
