import type { Unzip } from "fflate";

/**
 * An archive given to its reader in small pieces. fflate inflates what one push holds before it says how much came of
 * it, and a byte of a ZIP can stand for a thousand: whole, a small file could fill the memory before its limit was
 * looked at. Of a piece this size no more than some 4 MiB comes. `stopped`: a limit was passed, so the rest is left.
 */
const STEP = 4_096;

export function pushInSteps(reader: Unzip, bytes: Uint8Array, stopped: () => boolean): void {
  for (let at = 0; at < bytes.length && !stopped(); at += STEP) reader.push(bytes.subarray(at, at + STEP), at + STEP >= bytes.length);
}
