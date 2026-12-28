import express from "express";
import { z } from "zod";
import { answerError } from "./errors.js";
import { DeskError, readInput } from "./refusals.js";
import { add, find, guardianOf, printBadge } from "./register.js";

const app = express();
app.use(express.json({ limit: "2kb" }));

const Form = z.object({
  name: z.string().trim().min(1, "Write the athlete's name"),
  age: z.int("A whole number from 8 to 19").min(8, "At least 8").max(19, "At most 19"),
  school: z.string().trim().min(1, "Write the school's name"),
});

app.post("/athletes", (req, res) => {
  res.status(201).json(add(readInput(Form, req.body)));
});

app.get("/athletes/:number", (req, res) => {
  res.json(find(req.params.number));
});

app.get("/athletes/:number/guardian", (req, res) => {
  res.json(guardianOf(req.params.number));
});

app.post("/athletes/:number/badge", async (req, res) => {
  res.json(await printBadge(find(req.params.number)));
});

app.use((req) => {
  throw new DeskError(404, "unknown_address", `There is nothing at ${req.path}`);
});

// Everything that is thrown above, or by Express itself, comes here.
app.use(answerError);

app.listen(process.env.PORT, () => console.log("The registration desk is open"));
