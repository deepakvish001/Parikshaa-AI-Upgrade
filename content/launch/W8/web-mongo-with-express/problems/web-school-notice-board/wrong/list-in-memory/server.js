import express from "express";
import { openDb } from "./school-db.js";

const db = await openDb();
const notices = await db.collection("notices").find().toArray();

const app = express();
app.use(express.json());

app.get("/notices", (req, res) => {
  res.json(notices.map(({ title, on }) => ({ title, on })));
});

app.post("/notices", (req, res) => {
  const { title, on } = req.body;
  notices.push({ title, on });
  res.status(201).json({ title, on });
});

app.listen(process.env.PORT, () => console.log("The notice board is ready"));
