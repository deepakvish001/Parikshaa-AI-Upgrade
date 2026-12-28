import express from "express";
import { MongoClient } from "mongodb";
import { diaryPage } from "./diary.js";

const client = new MongoClient(process.env.MONGO_URL);
await client.connect();
const diary = client.db().collection("diary");

const app = express();
app.use(express.json());

app.get("/diary", (req, res) => diaryPage(diary, req, res));

app.post("/diary", async (req, res) => {
  const { cls, subject, text } = req.body;
  const { insertedId } = await diary.insertOne({ cls, subject, text });
  res.status(201).json({ id: insertedId, cls, subject, text });
});

app.listen(process.env.PORT, () => console.log("The class diary is ready"));
