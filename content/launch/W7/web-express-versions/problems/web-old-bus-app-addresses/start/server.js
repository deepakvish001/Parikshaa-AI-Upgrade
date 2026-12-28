import express from "express";
import { addComplaint, allRoutes, findRoute } from "./routes.js";

const app = express();
app.use(express.json());

app.get("/routes", (req, res) => res.json(allRoutes()));

app.get("/routes/:no", (req, res) => {
  const route = findRoute(req.params.no);
  if (route === undefined) return res.status(404).json({ error: "No such route" });
  res.json(route);
});

app.post("/routes/:no/complaints", (req, res) => {
  const route = findRoute(req.params.no);
  if (route === undefined) return res.status(404).json({ error: "No such route" });
  res.status(201).json(addComplaint(route.no, req.body?.text));
});

// The old addresses are yours: /bus/…, /lost-parcels, and all that we do not have.

app.listen(process.env.PORT, () => console.log("The bus app's server is ready"));
