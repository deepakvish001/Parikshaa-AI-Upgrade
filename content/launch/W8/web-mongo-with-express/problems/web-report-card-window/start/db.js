import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGO_URL);
await client.connect();

// One document:
//
//   { _id: 14, name: "Tashi Dorjee", cls: "8B", code: "mango-tree",
//     marks: { Maths: 71, Hindi: 64 }, opened: 2 }
//
// `_id` is the roll number, `opened` how often the card was opened.
export const cards = client.db().collection("cards");
