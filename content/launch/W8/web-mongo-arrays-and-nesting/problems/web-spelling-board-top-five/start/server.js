import express from "express";
import { MongoClient } from "mongodb";
import { addScore } from "./boards.js";

const client = new MongoClient(process.env.MONGO_URL);
const boards = client.db().collection("boards");

const app = express();
app.use(express.json());

app.get("/boards/:cls", async (req, res) => {
  const board = await boards.findOne({ _id: req.params.cls });
  if (!board) return res.status(404).json({ error: "No such class" });
  res.json({ top: board.top, last: board.last });
});

app.post("/boards/:cls/scores", async (req, res) => {
  const { name, score } = req.body;
  await addScore(boards, req.params.cls, { name, score });
  const board = await boards.findOne({ _id: req.params.cls });
  if (!board) return res.status(404).json({ error: "No such class" });
  res.status(201).json({ top: board.top, last: board.last });
});

app.listen(process.env.PORT, () => console.log("The spelling board is ready"));
