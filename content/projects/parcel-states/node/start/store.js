// The book of scans, a file that outlives the server. It is finished. Writing and reading take a moment. It writes whatever it is given.
import { appendFile, readFile } from "node:fs/promises";
import { setTimeout as moment } from "node:timers/promises";

const FILE = "scans.jsonl";

export const store = {
  /** Writes one scan at the end of the book. */
  async add(scan) {
    await moment(20);
    await appendFile(FILE, `${JSON.stringify(scan)}\n`);
  },
  /** The scans of one parcel, in the order in which they were written. */
  async of(parcel) {
    await moment(20);
    const text = await readFile(FILE, "utf8").catch(() => "");
    const lines = text.split("\n").filter((line) => line !== "");
    return lines.map((line) => JSON.parse(line)).filter((scan) => scan.parcel === parcel);
  },
};
