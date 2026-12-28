import express from "express";
import { MongoClient } from "mongodb";
import { atLeast, needHelp } from "./tests.js";

const client = new MongoClient(process.env.MONGO_URL);
const students = client.db().collection("students");

const app = express();

const show = (s) => ({ roll: s._id, name: s.name, tests: s.tests });

app.get("/tests/:subject/at-least/:n", async (req, res) => {
  const found = await atLeast(students, req.params.subject, Number(req.params.n));
  res.json(found.map(show));
});

app.get("/tests/:subject/need-help/:n", async (req, res) => {
  const found = await needHelp(students, req.params.subject, Number(req.params.n));
  res.json(found.map(show));
});

app.listen(process.env.PORT, () => console.log("The marks are ready"));
