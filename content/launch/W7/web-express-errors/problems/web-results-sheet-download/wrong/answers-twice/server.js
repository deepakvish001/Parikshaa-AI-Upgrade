import express from "express";
import { office } from "./office.js";
import { openSheet } from "./sheets.js";

const app = express();

app.get("/results/:event", async (req, res) => {
  for await (const line of openSheet(req.params.event)) {
    if (res.destroyed) return;
    if (!res.headersSent) res.type("text/csv");
    res.write(line);
  }
  res.end();
});

app.use(office);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "The sheet could not be made" });
});

app.listen(process.env.PORT, () => console.log("The results desk is open"));
