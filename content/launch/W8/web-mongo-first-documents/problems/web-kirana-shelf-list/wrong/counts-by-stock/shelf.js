import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGO_URL);
try {
  const products = client.db().collection("products");

  const list = await products.find().toArray();
  for (const product of list) {
    console.log(`${product.name}: ₹${product.price}`);
  }

  const all = await products.countDocuments();
  const onShelf = await products.countDocuments({ stock: { $gt: 0 } });
  console.log(`${all} items, ${onShelf} on the shelf`);
} finally {
  await client.close();
}
