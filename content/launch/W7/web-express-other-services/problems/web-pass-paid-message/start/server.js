import express from "express";
import { daysOf } from "./passes.js";
import { company } from "./payment-company.js";
import { payments } from "./payments.js";

const app = express();
app.use(company);
app.get("/passes/:no", (req, res) => {
  res.json({ pass: req.params.no, days: daysOf(req.params.no) });
});
app.use(payments);

app.listen(process.env.PORT, () => console.log("The pass counter is open"));
