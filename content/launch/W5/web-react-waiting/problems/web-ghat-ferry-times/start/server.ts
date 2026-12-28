import { turn } from "./practice-line";

export interface Ferry {
  time: string;
  to: string;
}

export const ghats = ["Banyan Ghat", "Mill Ghat", "Fort Ghat", "Potters Ghat"];

const plan: Record<string, Ferry[]> = {
  "Banyan Ghat": [{ time: "7:10 am", to: "Heron Island" }, { time: "9:40 am", to: "Far Bank" }, { time: "5:20 pm", to: "Heron Island" }],
  "Mill Ghat": [{ time: "6:45 am", to: "Far Bank" }, { time: "1:30 pm", to: "Sandbar Market" }],
  "Fort Ghat": [{ time: "8:05 am", to: "Sandbar Market" }, { time: "11:25 am", to: "Heron Island" }, { time: "4:50 pm", to: "Far Bank" }],
  "Potters Ghat": [{ time: "10:15 am", to: "Heron Island" }],
};

/**
 * The ferries of a ghat for today. The promise can fail.
 * With a signal you can call the question off: the promise then fails at once with an AbortError.
 */
export async function ferriesFrom(ghat: string, signal?: AbortSignal): Promise<Ferry[]> {
  await turn(ghat, signal);
  return plan[ghat] ?? [];
}
