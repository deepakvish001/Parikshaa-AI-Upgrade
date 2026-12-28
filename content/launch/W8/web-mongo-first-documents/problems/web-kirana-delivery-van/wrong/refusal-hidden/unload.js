import { MongoClient } from "mongodb";

// Puts all the items into products and returns how many went in.
export async function unload(items) {
  if (items.length === 0) return 0;

  const client = new MongoClient(process.env.MONGO_URL);
  try {
    const products = client.db().collection("products");
    const result = await products.insertMany(items);
    return result.insertedCount;
  } catch {
    return 0;
  } finally {
    await client.close();
  }
}
