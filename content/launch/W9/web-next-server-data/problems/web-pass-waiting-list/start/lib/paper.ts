// The list as it hung on the office door when the site was started. Reading it means sending someone to the door.
const shared = globalThis as typeof globalThis & { paper?: { read: number; locked: boolean } };
const paper = (shared.paper ??= { read: 0, locked: false });

export async function readPaper(): Promise<string[]> {
  paper.read += 1;
  await new Promise((resolve) => setTimeout(resolve, 40));
  if (paper.locked) throw new Error("the office door is locked");
  return ["Ritu Bisht", "Anand Kumar", "Salma Sheikh"];
}

export const timesRead = () => paper.read;
export const lockDoor = (locked: boolean) => void (paper.locked = locked);
