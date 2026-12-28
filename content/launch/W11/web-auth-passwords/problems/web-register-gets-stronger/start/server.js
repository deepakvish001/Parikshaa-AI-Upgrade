import express from "express";
import { login } from "./login.js";
import { countSaves } from "./store.js";

const app = express();
app.use(express.json());

app.post("/login", login);

// For practice only: how often the records were written since the start.
app.get("/practice/saves", (req, res) => res.json({ saves: countSaves() }));

app.listen(process.env.PORT, () => console.log("The society office is open"));
