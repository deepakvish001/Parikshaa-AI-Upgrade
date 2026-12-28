import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGO_URL);
try {
  const products = client.db().collection("products");
  const oldCards = { qty: { $exists: true } };

  // First the sum, while the field is still called qty. Then the new name.
  await products.updateMany(oldCards, { $mul: { qty: 12 } });
  const result = await products.updateMany(oldCards, {
    $rename: { qty: "stock" },
    $unset: { note: "" },
  });
  await products.updateMany({}, { $currentDate: { tidiedAt: true } });

  console.log(`Tidied ${result.modifiedCount}`);
} finally {
  await client.close();
}
