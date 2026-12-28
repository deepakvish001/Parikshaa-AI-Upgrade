export async function prepare(db) {
  await db.collection("jobs").createIndexes([
    { key: { branch: 1, status: 1, promised: 1 } },
    { key: { branch: 1, status: 1 } },
    { key: { technician: 1, takenOn: 1, bill: 1 } },
    { key: { technician: 1, takenOn: -1 } },
    { key: { brand: 1, bill: -1 } },
  ]);
}
