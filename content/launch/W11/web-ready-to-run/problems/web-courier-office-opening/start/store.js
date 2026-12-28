import { appendFileSync, readFileSync } from "node:fs";
import { setTimeout as wait } from "node:timers/promises";

// The store of parcels, on another machine. Its line keeps the program alive until `close` is done.
const parcels = [
  { id: "R-1", phone: "90000 00417", what: "a tin of cashews" },
  { id: "R-2", phone: "90000 00652", what: "two sarees" },
  { id: "R-3", phone: "90000 00417", what: "a box of mangoes" },
];

// opening.js decides how the store is today (there, away or stuck) and reads what happened to it.
const today = () => readFileSync("store-state.txt", "utf8");
const note = (word) => appendFileSync("store-diary.txt", `${word}\n`);

/** Opens a line to the store. Nothing is sent on it before `connect`. */
export function openStore(url) {
  note("opened");
  const line = setInterval(() => {}, 1000);
  let state = "opened";

  async function answer(value) {
    await wait(10);
    if (state !== "connected" || today() === "away") throw new Error(`no answer from ${url}`);
    return value;
  }

  return {
    /** Call it once. It resolves when the store is there, however long that takes. */
    async connect() {
      while (today() === "away" && state === "opened") await wait(10);
      if (state !== "opened") return;
      state = "connected";
      note("connected");
    },
    /** Resolves when the store answers now, rejects when it does not. */
    ping: () => answer(),
    /** The parcels of one phone number. It takes a moment. */
    async find(phone) {
      note("asked");
      await wait(150);
      return answer(parcels.filter((parcel) => parcel.phone === phone).map(({ id, what }) => ({ id, what })));
    },
    /** May be called at any time. A stuck store never says that it is done. */
    async close() {
      state = "closed";
      await (today() === "stuck" ? new Promise(() => {}) : wait(20));
      clearInterval(line);
      note("closed");
    },
  };
}
