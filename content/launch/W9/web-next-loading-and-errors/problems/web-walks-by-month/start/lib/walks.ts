import { throughGate } from "./gate";

const WALKS: Record<string, string[]> = {
  may: ["Flower walk to Kesar Meadow", "Bird walk before sunrise"],
  june: ["Rain walk with umbrellas", "Mushroom walk", "Night walk with torches"],
  october: ["Clear sky walk to Moonal Ridge"],
};

/** Slow: the guide has to be found first. */
export async function guideSays(month: string): Promise<string[]> {
  await throughGate();
  return WALKS[month] ?? [];
}
