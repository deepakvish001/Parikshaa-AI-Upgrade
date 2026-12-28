import express from "express";
import { MongoClient } from "mongodb";
import { admit, makeRules } from "./register.js";

const db = new MongoClient(process.env.MONGO_URL).db();
const students = db.collection("students");

// This rule of the office is there already: a student without a name is refused by the database.
await db.command({ collMod: "students", validator: { name: { $type: "string" } } });
await makeRules(students);

const app = express();
app.use(express.json());

app.post("/students", async (req, res) => {
  const { admissionNo, name, phone } = req.body;
  const taken = await admit(students, { admissionNo, name, phone });
  if (taken) return res.status(409).json({ error: "Another student has it", field: taken });
  res.status(201).json({ admissionNo, name, phone });
});

app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(500).json({ error: "The student was not saved" });
});

app.listen(process.env.PORT, () => console.log("The admission window is open"));
