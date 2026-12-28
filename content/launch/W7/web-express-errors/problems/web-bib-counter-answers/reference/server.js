import express from "express";
import { ApiError, NotFound, getRunner, giveBib, returnBib } from "./bibs.js";

const app = express();

app.get("/runners/:id", (req, res) => {
  res.json(getRunner(req.params.id));
});

app.post("/runners/:id/bib", (req, res) => {
  res.status(201).json(giveBib(req.params.id));
});

app.delete("/runners/:id/bib", (req, res) => {
  returnBib(req.params.id);
  res.status(204).end();
});

// No route fits: an error like any other.
app.use((req) => {
  throw new NotFound(`There is no ${req.method} ${req.path}`);
});

app.use((error, req, res, next) => {
  if (error instanceof ApiError) {
    return res.status(error.status).json({ error: { code: error.code, message: error.message } });
  }
  console.error(error);
  res.status(500).json({ error: { code: "internal", message: "Something went wrong" } });
});

app.listen(process.env.PORT, () => console.log("The bib counter is open"));
