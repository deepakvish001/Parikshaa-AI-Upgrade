import { appendFileSync, existsSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

/**
 * Where the e2e server's emails arrive: a file on this machine, a line each, so that a test in another process can read
 * one as the person it was sent to would (a sign-in code, a sign-up link). Nothing leaves the machine.
 */
export const mailboxOf = (port: number): string => join(tmpdir(), `parikshaa-e2e-mail-${port}.jsonl`);

export interface Mail {
  readonly to: string;
  readonly subject: string;
  readonly text: string;
}

export class Mailbox {
  readonly #file: string;
  /** Begins empty: each server's mail is its own. */
  constructor(file: string) {
    this.#file = file;
    rmSync(file, { force: true });
  }
  async send({ to, subject, text }: Mail): Promise<void> {
    appendFileSync(this.#file, `${JSON.stringify({ to, subject, text } satisfies Mail)}\n`);
  }
}

/** What has come for them so far, oldest first. */
export function mailTo(port: number, email: string): readonly Mail[] {
  const file = mailboxOf(port);
  if (!existsSync(file)) return [];
  // What stands after the last line's end is one the server is still writing.
  return readFileSync(file, "utf8")
    .split("\n")
    .slice(0, -1)
    .map((line) => JSON.parse(line) as Mail)
    .filter((mail) => mail.to === email);
}
