// Fixed. Our database is far away: from there every answer takes its 25 ms, and so it does here.
import { setTimeout as pause } from "node:timers/promises";
import { MongoClient } from "mongodb";

const WAY = 25;

export const client = new MongoClient(process.env.MONGO_URL);
const db = client.db();

const arrives = async (answer) => {
  await pause(WAY);
  return answer;
};

const fromAfar = (name) => new Proxy(db.collection(name), {
  get(collection, key) {
    const value = collection[key];
    if (typeof value !== "function") return value;
    return (...args) => {
      const answer = value.apply(collection, args);
      return answer instanceof Promise ? answer.then(arrives) : answer;
    };
  },
});

export const sittings = fromAfar("sittings");
export const bookings = fromAfar("bookings");
const numbers = fromAfar("numbers");

export async function nextToken() {
  const { last } = await numbers.findOneAndUpdate({ _id: "token" }, { $inc: { last: 1 } }, { upsert: true, returnDocument: "after" });
  return last;
}
