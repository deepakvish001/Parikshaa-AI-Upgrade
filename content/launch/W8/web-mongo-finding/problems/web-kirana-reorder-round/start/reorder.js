import { MongoClient } from "mongodb";

const money = (paise) => `₹${(paise / 100).toFixed(2)}`;

let left = Number(process.argv[2]) * 100; // the money in hand, in paise

const client = new MongoClient(process.env.MONGO_URL);
try {
  const products = client.db().collection("products");

  // Walk through the items to buy, print a line for each, and take its price from `left`.

  console.log(`Left: ${money(left)}`);
} finally {
  await client.close();
}
