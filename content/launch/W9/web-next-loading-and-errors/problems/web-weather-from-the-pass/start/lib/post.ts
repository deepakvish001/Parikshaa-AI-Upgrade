const shared = globalThis as typeof globalThis & { post?: { line: "up" | "down"; open: boolean; board: "up" | "fallen" } };
const post = (shared.post ??= { line: "up", open: true, board: "up" });

export type Report = { open: true; lines: string[] } | { open: false; opensAt: string };

/** What the weather post on the pass says. By night it is closed, and says when it opens. When the line is down, this fails. */
export async function askPost(): Promise<Report> {
  await new Promise((resolve) => setTimeout(resolve, 20));
  if (post.line === "down") throw new Error("line 3 is down behind the second pole, call Bhuvan");
  if (!post.open) return { open: false, opensAt: "6:00" };
  return { open: true, lines: ["Light snow since noon", "Wind from the north", "The path is open"] };
}

/** The line that hangs over every page. When the board has fallen down, this fails. */
export async function boardOfTheDay(): Promise<string> {
  if (post.board === "fallen") throw new Error("the board lies on the floor");
  return "Boots are for hire at the office";
}

export function change(what: Partial<typeof post>): void {
  Object.assign(post, what);
}
