// Runs at every start, before the first customer comes.
export async function prepare(db) {
  const jobs = db.collection("jobs");
  await jobs.createIndex({ phoneNumber: 1 });
  await jobs.createIndex({ takenOn: -1 });
}
