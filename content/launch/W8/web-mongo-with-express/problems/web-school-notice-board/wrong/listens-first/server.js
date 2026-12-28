import express from "express";
import { openDb } from "./school-db.js";

let notices;

const app = express();
app.use(express.json());

app.get("/notices", async (req, res) => {
  const found = await notices.find().toArray();
  res.json(found.map(({ title, on }) => ({ title, on })));
});

app.post("/notices", async (req, res) => {
  const { title, on } = req.body;
  await notices.insertOne({ title, on });
  res.status(201).json({ title, on });
});

app.listen(process.env.PORT, () => console.log("The notice board is ready"));

const db = await openDb();
notices = db.collection("notices");
