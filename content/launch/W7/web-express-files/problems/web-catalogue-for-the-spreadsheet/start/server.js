import express from "express";
import { listenSlowly, tryOut } from "./callers.js";
import sendCatalogue from "./spreadsheet.js";

const app = express();

app.get("/catalogue.csv", sendCatalogue);

// Two callers that live in this program. They ask for /catalogue.csv as a buyer does, and tell what they saw.
app.get("/try", async (req, res) => res.json(await tryOut("/catalogue.csv")));
app.get("/slow", async (req, res) => res.json(await listenSlowly("/catalogue.csv")));

app.listen(process.env.PORT, () => console.log("The catalogue is ready"));
