import { MongoClient } from "mongodb";

const args = process.argv.slice(2);

const client = new MongoClient(process.env.MONGO_URL);
try {
  const products = client.db().collection("products");

  if (args[0] === "add") {
    const [, code, name, price] = args;
    // Save a new card under this code.
  } else {
    const [code] = args;
    // Find the card with this code and print it.
  }
} finally {
  await client.close();
}
