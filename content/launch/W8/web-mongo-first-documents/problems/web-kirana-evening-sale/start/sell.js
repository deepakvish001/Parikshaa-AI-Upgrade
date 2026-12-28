import { readFile } from "node:fs/promises";
import { MongoClient } from "mongodb";

const sale = JSON.parse(await readFile(process.argv[2], "utf8"));

const client = new MongoClient(process.env.MONGO_URL);
try {
  const sales = client.db().collection("sales");

  // Make the document as the shop wants it kept.
  await sales.insertOne(sale);

  console.log(`Saved ${sale.item}`);
} finally {
  await client.close();
}
