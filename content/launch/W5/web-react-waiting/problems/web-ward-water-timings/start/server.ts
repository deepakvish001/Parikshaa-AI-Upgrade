import { turn } from "./practice-line";

export interface Supply {
  id: string;
  time: string;
  use: string;
}

const plan: Record<string, Supply[]> = {
  "4": [
    { id: "a", time: "5:30 am to 7:00 am", use: "Drinking water" },
    { id: "b", time: "12:15 pm to 1:00 pm", use: "Borewell water" },
    { id: "c", time: "6:00 pm to 7:15 pm", use: "Drinking water" },
  ],
  "9": [],
  "15": [{ id: "d", time: "8:45 am to 9:30 am", use: "Tanker at the school gate" }],
};

/** The supply of a ward for today. It takes a moment, and for some wards the promise fails. */
export async function getTimings(ward: string): Promise<Supply[]> {
  await turn();
  const rows = plan[ward];
  if (rows === undefined) throw new Error(`No answer for ward ${ward}`);
  return rows;
}
