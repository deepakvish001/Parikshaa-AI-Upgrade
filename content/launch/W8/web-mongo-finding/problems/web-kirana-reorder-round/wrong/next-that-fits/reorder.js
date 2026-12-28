import { MongoClient } from "mongodb";

const money = (paise) => `₹${(paise / 100).toFixed(2)}`;

let left = Number(process.argv[2]) * 100; // the money in hand, in paise

const client = new MongoClient(process.env.MONGO_URL);
try {
  const products = client.db().collection("products");

  const short = products
    .find({
      stock: { $exists: true },
      reorderAt: { $exists: true },
      $expr: { $lte: ["$stock", "$reorderAt"] },
    })
    .sort({ stock: 1, name: 1 });

  for await (const { name, packPaise } of short) {
    if (packPaise > left) continue;
    left -= packPaise;
    console.log(`${name}: ${money(packPaise)}`);
  }

  console.log(`Left: ${money(left)}`);
} finally {
  await client.close();
}
