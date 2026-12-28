import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGO_URL);
try {
  const products = client.db().collection("products");

  // Print one line for each product here.

  // Ask the database for these two numbers.
  const all = 0;
  const onShelf = 0;
  console.log(`${all} items, ${onShelf} on the shelf`);
} finally {
  await client.close();
}
