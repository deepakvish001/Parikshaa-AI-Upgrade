export interface HutInfo {
  id: string;
  name: string;
}

export const HUTS: HutInfo[] = [
  { id: "deodar", name: "Deodar Hut" },
  { id: "saddle", name: "Saddle Hut" },
  { id: "lake", name: "Lake Hut" },
];

type Answer = string[] | "silent";
const shared = globalThis as typeof globalThis & { hutAnswers?: Record<string, Answer> };
const answers: Record<string, Answer> = (shared.hutAnswers ??= {
  deodar: ["Sunday Walkers", "Class 9 of Neelgaon School"],
  saddle: "silent",
  lake: [],
});

/** Asks a hut by radio which groups sleep there tonight. A hut that does not answer is an error. */
export async function groupsTonight(id: string): Promise<string[]> {
  await new Promise((resolve) => setTimeout(resolve, 20));
  const answer = answers[id];
  if (answer === undefined || answer === "silent") throw new Error(`no answer on channel 14-${id}, relay at 10.20.0.7`);
  return [...answer];
}

export function setAnswer(id: string, answer: Answer): void {
  answers[id] = answer;
}
