import express from "express";
import { MongoClient } from "mongodb";
import { inClub, inAllOf, inHowMany } from "./clubs.js";

const client = new MongoClient(process.env.MONGO_URL);
const students = client.db().collection("students");

const app = express();
app.use(express.json());

const show = (s) => ({ roll: s._id, name: s.name, clubs: s.clubs });

app.get("/clubs/:club/students", async (req, res) => {
  const found = await inClub(students, req.params.club);
  res.json(found.map(show));
});

app.post("/search/all-of", async (req, res) => {
  const found = await inAllOf(students, req.body.clubs);
  res.json(found.map(show));
});

app.get("/search/in/:n", async (req, res) => {
  const found = await inHowMany(students, Number(req.params.n));
  res.json(found.map(show));
});

app.listen(process.env.PORT, () => console.log("The club lists are ready"));
