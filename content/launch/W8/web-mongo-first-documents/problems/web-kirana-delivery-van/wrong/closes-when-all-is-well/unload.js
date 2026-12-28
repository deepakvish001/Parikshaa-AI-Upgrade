import { MongoClient } from "mongodb";

// Puts all the items into products and returns how many went in.
export async function unload(items) {
  if (items.length === 0) return 0;

  const client = new MongoClient(process.env.MONGO_URL);
  const products = client.db().collection("products");
  const result = await products.insertMany(items);
  await client.close();
  return result.insertedCount;
}
