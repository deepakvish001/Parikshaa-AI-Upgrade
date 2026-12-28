import express from "express";
import { MongoClient } from "mongodb";
import { addAll } from "./upload.js";

const register = new MongoClient(process.env.MONGO_URL).db().collection("register");

// The rule of the register: one admission number, one student.
await register.createIndex({ admissionNo: 1 }, { unique: true });

const app = express();
app.use(express.json());

app.post("/register/list", async (req, res) => {
  const rows = req.body;
  if (!Array.isArray(rows) || rows.length === 0) {
    return res.status(400).json({ error: "Send a list with at least one student" });
  }
  const { added, refused } = await addAll(register, rows);
  res.status(refused.length === 0 ? 201 : 200).json({ added, refused });
});

app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(500).json({ error: "Something went wrong with the list" });
});

app.listen(process.env.PORT, () => console.log("The upload page is open"));
