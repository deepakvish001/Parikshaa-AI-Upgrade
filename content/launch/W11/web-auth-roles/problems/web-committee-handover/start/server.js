import cookieParser from "cookie-parser";
import express from "express";
import { committee } from "./committee.js";
import { login, whoIs } from "./login.js";
import { allPeople } from "./people.js";

const app = express();
app.use(express.json(), cookieParser());
app.use(login);

app.get("/people", async (req, res) => {
  if (!(await whoIs(req))) return res.status(401).json({ error: "Please log in" });
  res.json(await allPeople());
});

app.use(committee);

app.listen(process.env.PORT, () => console.log("The committee's desk is open"));
