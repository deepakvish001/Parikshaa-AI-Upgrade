// Runs at every start, before the first customer comes.
export async function prepare(db) {
  const jobs = db.collection("jobs");
  // Make the indexes here.
}
