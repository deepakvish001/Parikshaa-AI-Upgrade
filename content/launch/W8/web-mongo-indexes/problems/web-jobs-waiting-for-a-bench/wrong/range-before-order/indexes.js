// One index is allowed.
export async function prepare(db) {
  await db.collection("jobs").createIndex({ bench: 1, status: 1, minutes: 1, takenOn: 1 });
}
