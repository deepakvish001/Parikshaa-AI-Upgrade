// What is kept on the disk. It is finished too. Like every disk, it takes a moment.
import { appendFile, readFile, writeFile } from "node:fs/promises";
import { setTimeout as moment } from "node:timers/promises";

export const store = {
  /** One line more in tries.log. */
  async log(text) {
    await moment(20);
    await appendFile("tries.log", `${text}\n`);
  },
  /** The list you wrote last, or [] when there is none. */
  async read() {
    try {
      return JSON.parse(await readFile("sold.json", "utf8"));
    } catch {
      return [];
    }
  },
  /** Keeps a list. It is still there after a restart. */
  async write(list) {
    await moment(20);
    await writeFile("sold.json", JSON.stringify(list));
  },
};
