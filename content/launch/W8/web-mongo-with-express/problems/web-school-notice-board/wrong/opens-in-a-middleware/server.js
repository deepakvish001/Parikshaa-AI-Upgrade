import express from "express";
import { openDb } from "./school-db.js";

const app = express();
app.use(express.json());

app.use(async (req, res, next) => {
  const db = await openDb();
  req.notices = db.collection("notices");
  next();
});

app.get("/notices", async (req, res) => {
  const found = await req.notices.find().toArray();
  res.json(found.map(({ title, on }) => ({ title, on })));
});

app.post("/notices", async (req, res) => {
  const { title, on } = req.body;
  await req.notices.insertOne({ title, on });
  res.status(201).json({ title, on });
});

app.listen(process.env.PORT, () => console.log("The notice board is ready"));
