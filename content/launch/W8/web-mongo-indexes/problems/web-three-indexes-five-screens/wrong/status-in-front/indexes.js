export async function prepare(db) {
  await db.collection("jobs").createIndexes([
    { key: { status: 1, branch: 1, promised: 1 } },
    { key: { technician: 1, takenOn: 1, bill: 1 } },
    { key: { brand: 1, bill: -1 } },
  ]);
}
