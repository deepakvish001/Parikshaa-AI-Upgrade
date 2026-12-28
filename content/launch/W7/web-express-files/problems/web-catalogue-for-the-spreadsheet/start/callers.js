import http from "node:http";
import { setTimeout as sleep } from "node:timers/promises";
import { progress } from "./catalogue.js";

const ask = (path) => http.get({ host: "127.0.0.1", port: process.env.PORT, path, agent: false });

/** Reads the answer to its end. `whole` is false when the connection was cut on the way. */
export function tryOut(path) {
  return new Promise((resolve) => {
    const seen = { status: null, type: null, whole: false, text: "" };
    const sent = ask(path);
    sent.on("error", () => resolve(seen));
    sent.on("response", (answer) => {
      seen.status = answer.statusCode;
      seen.type = answer.headers["content-type"] ?? null;
      answer.setEncoding("utf8");
      answer.on("data", (piece) => (seen.text += piece));
      answer.on("error", () => {});
      answer.on("close", () => resolve({ ...seen, whole: answer.complete }));
    });
  });
}

/** Gets the first of the answer and then takes no more, like a phone in a tunnel. How many books are read meanwhile? */
export function listenSlowly(path) {
  return new Promise((resolve) => {
    const sent = ask(path);
    sent.on("error", () => resolve({ status: null }));
    sent.on("response", async (answer) => {
      answer.on("error", () => {});
      // Until all the books are read, or until not one more has been read for ten looks.
      for (let same = 0, last = -1; same < 10 && !progress.ended; ) {
        await sleep(20);
        same = progress.taken === last ? same + 1 : 0;
        last = progress.taken;
      }
      resolve({ status: answer.statusCode, allTaken: progress.ended });
      sent.destroy();
    });
  });
}
