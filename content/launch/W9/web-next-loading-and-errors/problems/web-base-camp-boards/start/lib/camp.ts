import { throughGate } from "./gate";

const shared = globalThis as typeof globalThis & { instruments?: { frozen: boolean } };
const instruments = (shared.instruments ??= { frozen: false });

/** What the teams have said on the radio today. */
export async function radioCalls(): Promise<string[]> {
  await throughGate("radio");
  return ["Ridge team: all well", "Lake team: back by 4"];
}

/** What the instruments beside the tents show. Fails when they are frozen. */
export async function readings(): Promise<{ wind: number; cold: number }> {
  await throughGate("weather");
  if (instruments.frozen) throw new Error("no signal from box 2 under the flag");
  return { wind: 25, cold: 8 };
}

export const freeze = (frozen: boolean) => void (instruments.frozen = frozen);
