import { createReadStream } from "node:fs";
import { createInterface } from "node:readline";

// Opens a register for reading. It counts every look at a guest's name or ID number, and /ops tells the count.
export const count = { looks: 0 };

class Guest {
  #name;
  #idNo;

  constructor(line, text) {
    const [date, house, name = "", idNo = "", country] = text.split("|");
    Object.assign(this, { line, date, house, country });
    this.#name = name;
    this.#idNo = idNo;
  }

  get name() {
    count.looks += 1;
    return this.#name;
  }

  get idNo() {
    count.looks += 1;
    return this.#idNo;
  }
}

export async function readGuests(path) {
  const guests = [];
  let line = 0;
  for await (const text of createInterface({ input: createReadStream(path), crlfDelay: Infinity })) {
    line += 1;
    if (text.trim() !== "") guests.push(new Guest(line, text));
  }
  return guests;
}
