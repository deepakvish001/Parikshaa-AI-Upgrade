import cookieParser from "cookie-parser";
import express from "express";
import { practice } from "./practice.js";
import { findSession } from "./sessions.js";
import { signIn, signInBack } from "./signin.js";
import { townSite } from "./town.js";

const app = express();
app.use(express.json(), cookieParser());
app.use("/practice", practice);
app.use("/town", townSite);

app.get("/signin", signIn);
app.get("/signin/back", signInBack);

app.get("/me", (req, res) => {
  const person = findSession(req);
  if (!person) return res.status(401).json({ error: "Please sign in" });
  res.json(person);
});

app.listen(process.env.PORT, () => console.log("The society's app is open"));
