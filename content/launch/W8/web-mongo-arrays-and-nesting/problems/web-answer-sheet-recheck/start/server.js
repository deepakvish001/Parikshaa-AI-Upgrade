import express from "express";
import { MongoClient } from "mongodb";
import { correct, grace, showAll } from "./papers.js";

const client = new MongoClient(process.env.MONGO_URL);
const papers = client.db().collection("papers");

const app = express();
app.use(express.json());

async function sendRows(id, res) {
  const paper = await papers.findOne({ _id: id });
  if (!paper) return res.status(404).json({ error: "No such paper" });
  res.json(paper.rows);
}

app.get("/papers/:id", (req, res) => sendRows(req.params.id, res));

app.patch("/papers/:id/rows/:roll", async (req, res) => {
  const roll = Number(req.params.roll);
  const { marks } = req.body;
  const there = await correct(papers, req.params.id, roll, marks);
  if (!there) return res.status(404).json({ error: "No such paper or roll number" });
  res.json({ roll, marks });
});

app.post("/papers/:id/show", async (req, res) => {
  await showAll(papers, req.params.id);
  await sendRows(req.params.id, res);
});

app.post("/papers/:id/grace", async (req, res) => {
  await grace(papers, req.params.id, req.body.from, req.body.to);
  await sendRows(req.params.id, res);
});

app.listen(process.env.PORT, () => console.log("The marks desk is ready"));
