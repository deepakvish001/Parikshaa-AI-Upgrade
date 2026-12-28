import { MongoClient } from "mongodb";

const args = process.argv.slice(2);

const client = new MongoClient(process.env.MONGO_URL);
try {
  const products = client.db().collection("products");

  if (args[0] === "add") {
    const [, code, name, price] = args;
    try {
      await products.insertOne({ _id: Number(code), name, price: Number(price) });
      console.log(`Added ${code}`);
    } catch (error) {
      if (error.code !== 11000) throw error;
      console.log(`${code} is already used`);
      process.exitCode = 1;
    }
  } else {
    const [code] = args;
    const product = await products.findOne({ _id: Number(code) });
    if (product) {
      console.log(`${code}: ${product.name}, ₹${product.price}`);
    } else {
      console.log(`No item has the code ${code}`);
      process.exitCode = 1;
    }
  }
} finally {
  await client.close();
}
