// Runs at every start, before the first request. At most three indexes.
export async function prepare(db) {
  const jobs = db.collection("jobs");
  await jobs.createIndex({ branch: 1 });
  await jobs.createIndex({ technician: 1 });
  await jobs.createIndex({ brand: 1 });
}
