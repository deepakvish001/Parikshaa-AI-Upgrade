import express from "express";

export function createApp(register) {
  const app = express();
  app.use(express.json());

  app.post("/branches", async (req, res) => {
    const { code, town } = req.body;
    const added = await register.add({ code, town });
    if (!added) return res.status(409).json({ error: "this code is taken" });
    res.status(201).json({ code, town });
  });

  app.get("/branches", (req, res) => {
    res.json(register.list());
  });

  app.delete("/branches/:code", async (req, res) => {
    const removed = await register.remove(req.params.code);
    if (!removed) return res.status(404).json({ error: "no such branch" });
    res.status(204).end();
  });

  return app;
}
