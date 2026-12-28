import { MongoClient } from "mongodb";

const [name, price, stock] = process.argv.slice(2);

const client = new MongoClient(process.env.MONGO_URL);
try {
  const products = client.db().collection("products");

  const product = { name, price: Number(price), stock: Number(stock), onShelf: Number(stock) > 0 };
  await products.insertOne({ product });

  console.log(`Added ${name}`);
} finally {
  await client.close();
}
