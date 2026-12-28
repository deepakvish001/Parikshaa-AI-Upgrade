import { throughGate } from "./gate";

export interface Call {
  team: string;
  text: string;
}

const CALLS: Call[] = [
  { team: "ridge", text: "We are at the big rock" },
  { team: "lake", text: "Fog.\nWe wait for an hour" },
  { team: "ridge", text: 'Tashi says "all well"' },
  { team: "lake", text: "Going on now" },
];

const shared = globalThis as typeof globalThis & { radios?: { open: number; battery: "full" | "low" } };
const radios = (shared.radios ??= { open: 0, battery: "full" });

/**
 * Switches a radio on. next() waits for the next call; null means that the day is over. With a low battery it fails after
 * two calls. A radio stays on, and uses its battery, until somebody calls close().
 */
export function openRadio(): { next(): Promise<Call | null>; close(): void } {
  let heard = 0;
  let on = true;
  radios.open += 1;
  return {
    async next() {
      // The first call is there at once. The others take their time.
      if (heard > 0) await throughGate();
      if (radios.battery === "low" && heard === 2) throw new Error("battery at 2 percent, box 4");
      return CALLS[heard++] ?? null;
    },
    close() {
      if (on) radios.open -= 1;
      on = false;
    },
  };
}

export const radiosOn = () => radios.open;
export const setBattery = (battery: "full" | "low") => void (radios.battery = battery);
