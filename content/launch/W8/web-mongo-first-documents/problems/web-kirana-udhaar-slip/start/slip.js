import { MongoClient } from "mongodb";

const number = process.argv[2];

const client = new MongoClient(process.env.MONGO_URL);
try {
  const slips = client.db().collection("slips");

  const slip = await slips.findOne({ _id: number });
  console.log(slip);
} finally {
  await client.close();
}
