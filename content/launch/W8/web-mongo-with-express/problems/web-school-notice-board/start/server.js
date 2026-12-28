import express from "express";
import { openDb } from "./school-db.js";

const app = express();
app.use(express.json());

app.get("/notices", async (req, res) => {
  const db = await openDb();
  const found = await db.collection("notices").find().toArray();
  res.json(found.map(({ title, on }) => ({ title, on })));
});

app.post("/notices", async (req, res) => {
  const db = await openDb();
  const { title, on } = req.body;
  await db.collection("notices").insertOne({ title, on });
  res.status(201).json({ title, on });
});

app.listen(process.env.PORT, () => console.log("The notice board is ready"));
