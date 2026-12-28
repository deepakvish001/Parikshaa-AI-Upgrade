import { scrypt } from "node:crypto";
import { promisify } from "node:util";

const stampOf = promisify(scrypt);

// The room counts the seals at work, and looks whether a hand stands idle while pages wait.
export function openSealRoom(pages) {
  let started = 0;
  let open = 0;
  let most = 0;
  let idle = false;

  async function seal({ month, long }) {
    started += 1;
    open += 1;
    most = Math.max(most, open);
    // scrypt works in Node's thread pool.
    const stamp = await stampOf(`the page of month ${month}`, "rain", 4, { N: long ? 16384 : 256 });
    open -= 1;
    setImmediate(() => {
      if (started < pages && open < 3) idle = true;
    });
    return `month ${month}: ${stamp.toString("hex")}`;
  }

  return {
    seal,
    get most() {
      return most;
    },
    get idle() {
      return idle;
    },
  };
}
