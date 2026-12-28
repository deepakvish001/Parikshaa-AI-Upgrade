import express from "express";
import { MongoClient } from "mongodb";
import { studentsAt } from "./students.js";

const client = new MongoClient(process.env.MONGO_URL);
const students = client.db().collection("students");

const app = express();

app.get("/stops/:stop/students", async (req, res) => {
  const found = await studentsAt(students, req.params.stop);
  res.json(found.map((s) => ({ roll: s._id, name: s.name })));
});

app.listen(process.env.PORT, () => console.log("The bus list is ready"));
