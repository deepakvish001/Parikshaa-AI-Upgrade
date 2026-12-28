import { MongoClient } from "mongodb";

const [name, price, stock] = process.argv.slice(2);

const client = new MongoClient(process.env.MONGO_URL);
try {
  const products = client.db().collection("products");

  // Put one document into products here.

  console.log(`Added ${name}`);
} finally {
  await client.close();
}
