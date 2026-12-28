import { MongoClient, ObjectId } from "mongodb";

const number = process.argv[2];

const client = new MongoClient(process.env.MONGO_URL);
try {
  const slips = client.db().collection("slips");

  if (!ObjectId.isValid(number)) {
    console.log("This is not a slip number");
    process.exitCode = 2;
  } else {
    const slip = await slips.findOne({ _id: new ObjectId(number) });
    if (slip) {
      const rupees = (slip.paise / 100).toFixed(2);
      console.log(`${slip.customer}: ₹${rupees}, ${slip.paid ? "Paid" : "Not paid"}`);
    } else {
      console.log("No slip has this number");
      process.exitCode = 1;
    }
  }
} finally {
  await client.close();
}
