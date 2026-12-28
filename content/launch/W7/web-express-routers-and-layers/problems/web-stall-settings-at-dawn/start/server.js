import express from "express";
import { readSettings } from "./settings.js";

// Reads the settings once, before the first buyer comes. If they are wrong, the stall
// stays closed and says which ones; a real server would print them and stop.
function tryToRead(env) {
  try {
    return { settings: readSettings(env) };
  } catch (error) {
    return { error: "Settings need a look", names: error.names };
  }
}

const today = tryToRead(process.env);
const app = express();

// The office tries out other settings here: the body is an object like process.env.
app.post("/try", express.json(), (req, res) => {
  const result = tryToRead(req.body);
  res.status(result.settings ? 200 : 422).json(result);
});

app.use((req, res, next) => {
  if (!today.settings) return res.status(503).json(today);
  next();
});

app.get("/settings", (req, res) => {
  res.json({ settings: today.settings, frozen: Object.isFrozen(today.settings) });
});

app.get("/", (req, res) => {
  res.json({ welcome: `${today.settings.stallName} is open` });
});

app.listen(process.env.PORT, () => console.log("Dawn"));
