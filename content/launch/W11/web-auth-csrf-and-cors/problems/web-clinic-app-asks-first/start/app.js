import express from "express";
import { appointments } from "./appointments.js";
import { loggedIn } from "./login.js";

export const app = express();

// The web app runs on another origin. WEB_APPS from settings.js lists the origins that may use this API.

app.use(express.json());
app.use(loggedIn);
app.use("/appointments", appointments);

app.use((req, res) => res.status(404).json({ error: "No such address" }));

app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") return res.status(400).json({ error: "The body is not JSON" });
  console.error(err);
  res.status(500).json({ error: "Something went wrong" });
});
