import { randomUUID } from "node:crypto";
import express from "express";
import { helpDesk } from "./help-desk.js";

const app = express();
app.use(express.json());
app.use(helpDesk);

app.use((err, req, res, next) => {
  // A refusal is meant for the caller, and nothing is broken.
  if (err.status >= 400 && err.status <= 499) return res.status(err.status).json({ error: err.message });

  // A fault: all of it into the log, only the reference to the caller.
  const ref = randomUUID();
  console.error("[%s] %s %s", ref, req.method, req.originalUrl, err.stack);
  res.status(500).json({ error: "Something went wrong", ref });
});

app.listen(process.env.PORT, () => console.log("The help desk is open"));
