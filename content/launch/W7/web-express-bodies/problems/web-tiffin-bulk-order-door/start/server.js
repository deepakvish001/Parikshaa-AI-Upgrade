import express from "express";
import { addBulkOrder, bulkOrders } from "./bulk-orders.js";

const app = express();
app.use(express.json());

app.get("/bulk-orders", (req, res) => {
  res.json(bulkOrders);
});

app.post("/bulk-orders", (req, res) => {
  const { office, lunches } = req.body;
  res.status(201).json(addBulkOrder(office, lunches));
});

// When something above fails, Express comes here. It knows this place by the four parameters.
// `err.type` and `err.status` say what went wrong.
app.use((err, req, res, next) => {
  res.status(500).json({ error: "Something went wrong" });
});

app.listen(process.env.PORT, () => console.log("Annapurna Tiffins is open"));
