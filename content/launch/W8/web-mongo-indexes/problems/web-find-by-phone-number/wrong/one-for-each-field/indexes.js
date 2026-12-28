// Runs at every start, before the first customer comes.
export async function prepare(db) {
  const jobs = db.collection("jobs");
  for (const field of ["phone", "name", "gadget", "takenOn"]) await jobs.createIndex({ [field]: 1 });
}
