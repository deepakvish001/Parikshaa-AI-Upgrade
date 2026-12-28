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

// Inside app.use, req.url is what follows "/bus", query and all, just as it was sent.
app.use("/bus", (req, res) => res.redirect(308, `/routes${req.url}`));

app.use("/lost-parcels", (req, res) => {
  res.status(410).json({ error: "Lost parcels has ended", ask: "Counter 4, Central Bus Stand" });
});

app.use((req, res) => res.status(404).json({ error: "No such address" }));

app.listen(process.env.PORT, () => console.log("The bus app's server is ready"));
