import express from "express";
import { allConnections, allReceipts, findConnection, receiptsOf } from "./accounts.js";
import { depositHeld, depositPaid } from "./money.js";
import { takeBack } from "./returns.js";

const app = express();
app.use(express.static("public"));
app.use(express.json());

app.param("no", (req, res, next, no) => {
  req.connection = findConnection(no);
  if (!req.connection) return res.status(404).json({ error: "No such connection" });
  next();
});

const account = (connection) => ({
  consumerNo: connection.consumerNo,
  name: connection.name,
  cylinders: connection.cylinders,
  depositPaid: depositPaid(connection),
  depositHeld: depositHeld(connection),
  unpaid: connection.unpaid,
  receipts: receiptsOf(connection.consumerNo).map((receipt) => receipt.no),
});

app.get("/api/connections", (req, res) => {
  res.json(allConnections().map(({ consumerNo, name }) => ({ consumerNo, name })));
});

app.get("/api/connections/:no", (req, res) => {
  res.json(account(req.connection));
});

app.post("/api/connections/:no/returns", (req, res) => {
  const { status, error, receipt } = takeBack(req.connection, req.body?.serials);
  if (error) return res.status(status).json({ error });
  res.status(status).json(receipt);
});

app.get("/api/receipts", (req, res) => {
  const receipts = allReceipts();
  res.json({ paidOut: receipts.reduce((sum, receipt) => sum + receipt.paid, 0), receipts });
});

app.listen(process.env.PORT, () => console.log("Annapurna Gas is open"));
