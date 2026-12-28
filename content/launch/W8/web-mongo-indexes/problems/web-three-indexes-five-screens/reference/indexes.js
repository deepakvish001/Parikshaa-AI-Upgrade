/** Runs at every start. Each index serves more than one screen, where it can. */
export async function prepare(db) {
  await db.collection("jobs").createIndexes([
    // queue: both states are walked side by side in the order of the promise. numbers: the start of it, answered from the keys.
    { key: { branch: 1, status: 1, promised: 1 } },
    // book: read backwards from the end. month: a piece of it, and the bill is in the key.
    { key: { technician: 1, takenOn: 1, bill: 1 } },
    // dear: up by brand, down by bill.
    { key: { brand: 1, bill: -1 } },
  ]);
}
