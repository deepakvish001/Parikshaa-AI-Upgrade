import { setTimeout as wait } from "node:timers/promises";

// The old radio that reaches the vans. A call goes out, and the driver hears it when he can.
async function hiss(van) {
  await wait(30);
  throw new Error(`van ${van}: only noise on the line`);
}

export const radio = {
  /** Sends the call and comes back at once. */
  call(van) {
    if (van === "9") {
      setTimeout(() => {
        throw new Error("van 9: the battery is empty");
      }, 30);
    }
    if (van === "13") hiss(van);
  },
};
