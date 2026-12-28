// One index is allowed.
export async function prepare(db) {
  await db.collection("jobs").createIndex({ takenOn: 1, bench: 1, status: 1, minutes: 1 });
}
