import express from "express";
import { billForMonth, billForOne, orderAgain, showOrder } from "./desk.js";
import { orders } from "./orders.js";

const app = express();

function numberIsRight(req, res, next) {
  if (!/^\d+$/.test(req.params.number)) return res.status(400).json({ error: "An order number has digits only" });
  next();
}

function orderIsThere(req, res, next) {
  res.locals.order = orders.find((o) => o.number === Number(req.params.number));
  if (!res.locals.order) return res.status(404).json({ error: "No such order" });
  next();
}

function orderIsYours(req, res, next) {
  if (res.locals.order.customer !== req.get("X-Customer")) return res.status(403).json({ error: "This is not your order" });
  next();
}

const yourOrder = [numberIsRight, orderIsThere, orderIsYours];

function paidOnce(req, res, next) {
  if (res.locals.order.monthly) return next("route");
  next();
}

app.get("/orders/:number", yourOrder, showOrder);
app.post("/orders/:number/again", yourOrder, orderAgain);
app.get("/orders/:number/bill", numberIsRight, orderIsThere, paidOnce, orderIsYours, billForOne);
app.get("/orders/:number/bill", billForMonth);

app.listen(process.env.PORT, () => console.log("Annapurna Tiffins is open"));
