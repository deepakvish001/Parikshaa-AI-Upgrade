import { Readable } from "node:stream";
import express from "express";
import { office } from "./office.js";
import { openSheet } from "./sheets.js";

const app = express();

app.get("/results/:event", (req, res, next) => {
  res.type("text/csv");
  Readable.from(openSheet(req.params.event)).on("error", next).pipe(res);
});

app.use(office);

app.use((err, req, res, next) => {
  console.error(err);
  if (res.headersSent) return res.destroy();
  res.status(500).type("json").json({ error: "The sheet could not be made" });
});

app.listen(process.env.PORT, () => console.log("The results desk is open"));
