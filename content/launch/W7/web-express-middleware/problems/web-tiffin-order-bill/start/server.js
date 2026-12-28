import express from "express";
import { billForMonth, billForOne, orderAgain, showOrder } from "./desk.js";
import { orders } from "./orders.js";

const app = express();

function findOrder(req, res, next) {
  res.locals.order = orders.find((o) => o.number === Number(req.params.number));
  next();
}

app.get("/orders/:number", findOrder, showOrder);
app.post("/orders/:number/again", findOrder, orderAgain);
app.get("/orders/:number/bill", findOrder, billForOne);
app.get("/orders/:number/bill", billForMonth);

app.listen(process.env.PORT, () => console.log("Annapurna Tiffins is open"));
