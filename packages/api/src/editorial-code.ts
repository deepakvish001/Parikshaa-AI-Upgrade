/**
 * The programs in an editorial (Prep plan row 48): each fenced block in one of
 * the problem's languages, in order. A block whose info string says
 * `no-check` (```python no-check) is a fragment, not a program, and is left
 * out: a staff member marks it so on purpose.
 */

const ALIASES: Readonly<Record<string, string>> = { py: "python", python3: "python", "c++": "cpp", cc: "cpp", js: "javascript", node: "javascript" };

export interface EditorialProgram {
  /** 1-based, counting only fenced blocks. */
  readonly block: number;
  readonly language: string;
  readonly source: string;
}

/** A run of three or more backticks or tildes at a line's start, and the rest of the line. */
const RUN = /^(`{3,}|~{3,})(.*)$/s;
/** The rest of a line that closes a block: nothing. */
const BARE = /^[ \t]*(?:$|\r)/;

export function editorialPrograms(markdown: string, languages: readonly string[]): EditorialProgram[] {
  const lines = markdown.split("\n");
  // By mark and length, the lines each run stands alone on, the last first: a block never closed is not looked for twice.
  const closing = { "`": new Map<number, number[]>(), "~": new Map<number, number[]>() };
  for (let i = lines.length - 1; i >= 0; i--) {
    const [, run, rest] = RUN.exec(lines[i]!) ?? [];
    if (run === undefined || !BARE.test(rest!)) continue;
    const at = closing[run[0] as "`" | "~"];
    const same = at.get(run.length);
    if (same === undefined) at.set(run.length, [i]);
    else same.push(i);
  }
  const out: EditorialProgram[] = [];
  let block = 0;
  for (let i = 0; i < lines.length; i++) {
    const [, run, rest] = RUN.exec(lines[i]!) ?? [];
    if (run === undefined) continue;
    // Closed by the same run alone on a later line; where none is, by the longest shorter one that is.
    let length = run.length;
    let end: number | undefined;
    for (; length >= 3 && end === undefined; length--) {
      const ends = closing[run[0] as "`" | "~"].get(length);
      while (ends !== undefined && ends.length > 0 && ends.at(-1)! <= i) ends.pop();
      end = ends?.at(-1);
    }
    if (end === undefined) continue;
    block++;
    const info = `${run.slice(length + 1)}${rest!}`.trim().toLowerCase().split(/\s+/);
    const word = info[0] ?? "";
    const language = ALIASES[word] ?? word;
    if (languages.includes(language) && !info.includes("no-check")) out.push({ block, language, source: lines.slice(i + 1, end).map((l) => `${l}\n`).join("") });
    i = end;
  }
  return out;
}
