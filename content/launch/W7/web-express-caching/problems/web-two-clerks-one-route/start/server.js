import express from "express";
import { find, readRoute, save } from "./routes.js";

const app = express();
app.use(express.json());

app.get("/routes/:no", async (req, res) => {
  const route = await find(req.params.no);
  if (!route) return res.status(404).json({ error: "No such route" });
  res.json(route);
});

app.put("/routes/:no", async (req, res) => {
  const { no } = req.params;
  if (!(await find(no))) return res.status(404).json({ error: "No such route" });
  const route = readRoute(req.body);
  if (!route) return res.status(400).json({ error: "A route needs a name, a fare and a last bus" });
  await save(no, route);
  res.json(route);
});

app.listen(process.env.PORT, () => console.log("The route register is open"));
