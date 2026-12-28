import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGO_URL);
try {
  const products = client.db().collection("products");

  const product = await products.findOne();
  if (product) {
    console.log(`${product.name}: ₹${product.price}`);
  }

  const all = await products.countDocuments();
  const onShelf = await products.countDocuments({ onShelf: true });
  console.log(`${all} items, ${onShelf} on the shelf`);
} finally {
  await client.close();
}
