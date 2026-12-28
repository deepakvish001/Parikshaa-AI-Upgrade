import express from "express";
import { mountBench } from "./bench.js";
import { searchLimit } from "./limiter.js";
import { freeSlots } from "./slots.js";
import { who } from "./who.js";

const app = express();
app.use(express.json());
mountBench(app);

// First who is asking, then the limit, then the work.
app.get("/slots", who, searchLimit, (req, res) => {
  res.json(freeSlots(req.query.day));
});

app.listen(process.env.PORT, () => console.log("The clinic is open"));
