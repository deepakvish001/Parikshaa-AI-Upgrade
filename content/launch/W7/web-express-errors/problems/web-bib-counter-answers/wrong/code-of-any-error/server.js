import express from "express";
import { NotFound, getRunner, giveBib, returnBib } from "./bibs.js";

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
  const status = error.status ?? 500;
  const code = error.code ?? "internal";
  if (status === 500) console.error(error);
  const message = status === 500 ? "Something went wrong" : error.message;
  res.status(status).json({ error: { code, message } });
});

app.listen(process.env.PORT, () => console.log("The bib counter is open"));
