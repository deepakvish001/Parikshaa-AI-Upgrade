import express from "express";
import { login } from "./login.js";
import { work } from "./passwords.js";

const app = express();
app.use(express.json());

app.post("/login", (req, res, next) => {
  work.hashes = 0;
  work.cost = 0;
  next();
}, login);

// For practice only: the hashing done by the last login. A real server never shows this.
app.get("/practice/work", (req, res) => res.json(work));

app.listen(process.env.PORT, () => console.log("The society's page is open"));
