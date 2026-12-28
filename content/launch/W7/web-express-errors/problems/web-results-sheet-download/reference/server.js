import { pipeline } from "node:stream/promises";
import express from "express";
import { office } from "./office.js";
import { openSheet } from "./sheets.js";

const app = express();

app.get("/results/:event", async (req, res) => {
  const sheet = openSheet(req.params.event);

  // Nothing is sent before the first line is here, so a jam at this point is still an ordinary 500.
  const first = await sheet.next();
  res.type("text/csv");
  res.write(first.value);

  // Sends the rest. If either side stops, it closes the other: the sheet or the connection.
  await pipeline(sheet, res);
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
