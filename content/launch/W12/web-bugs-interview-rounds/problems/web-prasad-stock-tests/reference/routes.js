import express from "express";

// The app of the store-room, for any stock. Whoever makes it also says where it listens.
export function makeApp(stock) {
  const app = express();
  app.use(express.json());

  app.get("/stock/low", (req, res) => res.json(stock.low()));

  app.get("/stock/:item", (req, res) => res.json(stock.look(req.params.item)));

  app.post("/stock/out", (req, res) => {
    const { item, kg } = req.body ?? {};
    if (typeof item !== "string" || typeof kg !== "number" || !(kg > 0)) {
      return res.status(400).json({ error: "Say which item, and how many kg" });
    }
    if (!stock.give(item, kg)) return res.status(409).json({ error: "There is not so much in the store" });
    res.json({ item, kg: stock.left(item) });
  });

  app.use((err, req, res, next) => {
    res.status(err.status ?? 500).json({ error: "We could not do that" });
  });

  return app;
}
