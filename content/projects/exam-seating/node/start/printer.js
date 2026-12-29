// Prints the slips that tell students where they sit. It is finished. A job takes a moment, and a slip that is out cannot be called back.
import { appendFile, readFile } from "node:fs/promises";
import { setTimeout as moment } from "node:timers/promises";

export const printer = {
  /** Prints one slip for each of `seats`, a list of { student, room, seat }. */
  async print(seats) {
    await moment(20);
    await appendFile("slips.txt", seats.map(({ student, room, seat }) => `${student} ${room} ${seat}\n`).join(""));
  },
  /** For the checks: every slip that ever came out, also before a restart. */
  async slips() {
    const text = await readFile("slips.txt", "utf8").catch(() => "");
    return text.split("\n").filter((line) => line !== "");
  },
};
