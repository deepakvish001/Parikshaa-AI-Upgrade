import { MongoClient } from "mongodb";

/** Opens a connection to the school's database. The office's old computer takes its time. */
export async function openDb() {
  const client = new MongoClient(process.env.MONGO_URL);
  await client.connect();
  await new Promise((done) => setTimeout(done, 150));
  console.log("db: open");
  return client.db();
}
