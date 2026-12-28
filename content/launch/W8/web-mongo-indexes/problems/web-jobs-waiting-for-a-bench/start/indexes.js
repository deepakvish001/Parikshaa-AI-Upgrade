// One index is allowed. Is this the right one?
export async function prepare(db) {
  await db.collection("jobs").createIndex({ bench: 1 });
}
