import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGO_URL);
try {
  const products = client.db().collection("products");
  let tidied = 0;

  // Bring the old cards into the new form here, and count them.

  console.log(`Tidied ${tidied}`);
} finally {
  await client.close();
}
