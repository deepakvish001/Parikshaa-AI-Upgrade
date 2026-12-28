import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGO_URL);
try {
  const products = client.db().collection("products");
  const oldCards = { qty: { $exists: true } };

  const result = await products.updateMany(oldCards, {
    $rename: { qty: "stock" },
    $unset: { note: "" },
    $currentDate: { tidiedAt: true },
  });
  await products.updateMany({ tidiedAt: { $exists: true } }, { $mul: { stock: 12 } });

  console.log(`Tidied ${result.modifiedCount}`);
} finally {
  await client.close();
}
