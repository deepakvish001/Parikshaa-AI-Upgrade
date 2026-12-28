import express from "express";
import { buses } from "./buses.js";
import { duties } from "./duties.js";
import * as store from "./store.js";

const app = express();
app.disable("x-powered-by");
app.use(express.json());

// The screen on the workshop wall. Before the buses: there "workshop" would be read as a bus number.
app.get("/buses/workshop", async (req, res) => {
  const all = await store.allBuses();
  res.json(all.filter((bus) => bus.state === "workshop"));
});

app.use("/buses", buses);
app.use("/duties", duties);

app.use((req, res) => {
  res.status(404).json({ error: "No such address" });
});

app.use((err, req, res, next) => {
  console.error(`${req.method} ${req.originalUrl}: ${err.message}`);
  if (res.headersSent) return;
  if (err.type === "entity.parse.failed") return res.status(400).json({ error: "The body is not JSON" });
  if (err.status === 409) return res.status(409).json({ error: err.message });
  res.status(500).json({ error: "Something went wrong" });
});

app.listen(process.env.PORT, () => console.log("The depot is open"));

process.on("unhandledRejection", (err) => console.error(err.message));
