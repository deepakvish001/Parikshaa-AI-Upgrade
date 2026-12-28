import { pipeline } from "node:stream/promises";
import express from "express";
import { office } from "./office.js";
import { openSheet } from "./sheets.js";

const app = express();

app.get("/results/:event", async (req, res) => {
  res.type("text/csv");
  await pipeline(openSheet(req.params.event), res);
});

app.use(office);

app.use((err, req, res, next) => {
  // The office hung up. That is no fault of ours, and nobody is left to answer.
  if (err.code === "ERR_STREAM_PREMATURE_CLOSE") return;

  console.error(err);
  // The answer has begun. It cannot become a 500 any more, only be cut off.
  if (res.headersSent) return res.destroy();
  res.status(500).json({ error: "The sheet could not be made" });
});

app.listen(process.env.PORT, () => console.log("The results desk is open"));
