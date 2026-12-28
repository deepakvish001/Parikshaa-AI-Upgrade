import { readFile } from "node:fs/promises";
import { MongoClient } from "mongodb";

const sale = JSON.parse(await readFile(process.argv[2], "utf8"));

const client = new MongoClient(process.env.MONGO_URL);
try {
  const sales = client.db().collection("sales");

  const document = {
    item: sale.item,
    kg: sale.kg,
    paise: Math.round(Number(sale.rupees) * 100),
    at: new Date(sale.at),
  };
  if (sale.phone !== undefined) document.phone = sale.phone;
  await sales.insertOne(document);

  console.log(`Saved ${sale.item}`);
} finally {
  await client.close();
}
