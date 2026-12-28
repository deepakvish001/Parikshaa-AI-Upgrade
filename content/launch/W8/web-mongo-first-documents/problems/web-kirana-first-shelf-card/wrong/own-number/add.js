import { MongoClient } from "mongodb";

const [name, price, stock] = process.argv.slice(2);

const client = new MongoClient(process.env.MONGO_URL);
try {
  const products = client.db().collection("products");

  await products.insertOne({
    _id: 1,
    name,
    price: Number(price),
    stock: Number(stock),
    onShelf: Number(stock) > 0,
  });

  console.log(`Added ${name}`);
} finally {
  await client.close();
}
