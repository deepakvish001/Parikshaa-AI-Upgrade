import express from "express";
import { batches } from "./routes/batches.js";
import { students } from "./routes/students.js";
import { readings } from "./data/register.js";

const app = express();
app.use(express.json());
app.use(express.static("public"));
app.use("/api/batches", batches);
app.use("/api/students", students);
app.get("/api/health", (req, res) => {
  res.json({ reads: readings() });
});

app.use((error, req, res, next) => {
  console.error(`${req.method} ${req.originalUrl}`);
  console.error(error.stack);
  res.status(500).json({ error: "Something went wrong" });
});

app.listen(process.env.PORT, () => console.log("Sharma Classes is open"));
