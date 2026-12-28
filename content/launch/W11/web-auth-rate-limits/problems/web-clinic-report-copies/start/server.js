import express from "express";
import { mountBench } from "./bench.js";
import { copyLimit, size } from "./limiter.js";
import { who } from "./who.js";

const app = express();
app.use(express.json());
mountBench(app, size);

// First who is asking, then the limit, then the work: drawing a copy keeps the old computer busy.
app.post("/copies", who, copyLimit, (req, res) => {
  res.status(201).json({ report: req.body?.report ?? null, for: req.caller });
});

app.listen(process.env.PORT, () => console.log("The records room is open"));
