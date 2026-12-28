// Runs at every start, before the first customer comes.
export async function prepare(db) {
  const jobs = db.collection("jobs");
  await jobs.createIndex({ phone: 1, takenOn: -1 });
}
