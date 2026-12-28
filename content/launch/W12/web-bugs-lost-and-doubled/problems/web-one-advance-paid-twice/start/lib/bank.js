import { randomUUID } from "node:crypto";
import { setTimeout as wait } from "node:timers/promises";
import { db } from "../data/db.js";

// Stands for the bank. What it takes from a family's account, it writes into `charges`.
// `lines_down` says for which booking its line is down, and for how many more tries.
export async function charge(booking, rupees) {
  await wait(30);
  const down = await db.collection("lines_down").findOneAndUpdate(
    { booking, tries: { $gt: 0 } },
    { $inc: { tries: -1 } },
  );
  if (down) return { refused: "The bank did not answer. Nothing was taken." };
  const receipt = `AB-${randomUUID().slice(0, 8).toUpperCase()}`;
  await db.collection("charges").insertOne({ receipt, booking, rupees });
  return { receipt };
}
