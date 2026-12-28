import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGO_URL);
try {
  const products = client.db().collection("products");

  const list = products.find();
  for (let i = 0; i < list.length; i++) {
    console.log(`${list[i].name}: ₹${list[i].price}`);
  }

  const all = await products.countDocuments();
  const onShelf = await products.countDocuments({ onShelf: true });
  console.log(`${all} items, ${onShelf} on the shelf`);
} finally {
  await client.close();
}
