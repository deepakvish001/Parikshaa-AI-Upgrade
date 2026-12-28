import express from "express";
import { scorecard } from "./routes/scorecard.js";

const app = express();
app.use(express.json());
app.use(express.static("public"));
app.use("/api", scorecard);

app.use((req, res) => {
  res.status(404).json({ error: "There is nothing at this address" });
});

app.use((error, req, res, next) => {
  console.error(`${req.method} ${req.originalUrl}`);
  console.error(error.stack);
  res.status(error.status ?? 500).json({ error: "This could not be done" });
});

app.listen(process.env.PORT, () => console.log("Shivaji Ground scoring is open"));
