import { MongoClient, ObjectId } from "mongodb";

const client = new MongoClient(process.env.MONGO_URL);
export const db = client.db();

export async function findById(collection, id) {
  if (!ObjectId.isValid(id)) return null;
  return db.collection(collection).findOne({ _id: new ObjectId(id) });
}
