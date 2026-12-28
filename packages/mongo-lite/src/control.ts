import type { ChildProcess } from "node:child_process";
import { createInterface } from "node:readline";

/** A database for one check, as the judge knows it (packages/webjudge, `Database`). */
export interface Database {
  /** With the database's name in it: `new MongoClient(url).db()` is the one that holds the seed. */
  readonly url: string;
  /** The documents a filter finds, both in extended JSON (relaxed). A filter the database refuses throws, with its words. */
  find(collection: string, filter?: Readonly<Record<string, unknown>>): Promise<readonly unknown[]>;
  /** Any command, in extended JSON; its answer as it is, `ok: 0` among them. */
  command(command: Readonly<Record<string, unknown>>): Promise<Record<string, unknown>>;
}

/** JSON that a line reader takes as one line: `readline` also breaks at U+2028 and U+2029, which JSON leaves as they are and a document may hold. */
export const oneLine = (json: string): string => json.replace(/[\u2028\u2029]/g, (c) => (c === "\u2028" ? "\\u2028" : "\\u2029"));

/** `find` on top of a way to run a command. */
export async function findBy(run: (c: Record<string, unknown>) => Promise<Record<string, unknown>>, collection: string, filter: Readonly<Record<string, unknown>> = {}): Promise<readonly unknown[]> {
  const r = await run({ find: collection, filter, batchSize: 1e6, singleBatch: true });
  if (r["ok"] !== 1) throw new Error(String(r["errmsg"]));
  return (r["cursor"] as { firstBatch: unknown[] }).firstBatch;
}

/**
 * Speaks to a database started with `--control`, by its pipes: for a judge whose database is in a sandbox where the judge itself is not.
 * Resolves once the database is up, with its seed; rejects with what it wrote to its standard error when it does not come up.
 */
export async function control(child: ChildProcess, db = "test"): Promise<Database> {
  const waiting: { done: (line: string) => void; fail: (e: Error) => void }[] = [];
  let said = "";
  let gone: Error | undefined;
  child.stderr?.on("data", (c: Buffer) => (said = (said + c.toString("utf8")).slice(-4000)));
  child.stdin!.on("error", () => undefined);
  const next = (): Promise<string> => new Promise((done, fail) => (gone ? fail(gone) : void waiting.push({ done, fail })));
  const end = (): void => {
    gone ??= new Error(said.trim() || "the database has stopped");
    for (const w of waiting.splice(0)) w.fail(gone);
  };
  createInterface({ input: child.stdout! }).on("line", (line) => waiting.shift()?.done(line));
  child.once("close", end).once("error", (e) => {
    said ||= e.message;
    end();
  });
  const { url } = JSON.parse(await next()) as { url: string };
  const command = async (c: Readonly<Record<string, unknown>>): Promise<Record<string, unknown>> => {
    const answer = next();
    if (!gone) child.stdin!.write(`${oneLine(JSON.stringify({ $db: db, ...c }))}\n`);
    return JSON.parse(await answer) as Record<string, unknown>;
  };
  return { url, command, find: (collection, filter) => findBy(command, collection, filter) };
}
