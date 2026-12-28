import express from "express";
import { freeSlots, visitOf } from "./clinic.js";
import { homePage, messagePage, visitPage, widgetPage } from "./pages.js";

const app = express();
app.use(express.static("public")); // clinic.css

app.get("/", (req, res) => res.send(homePage()));

app.get("/visit", (req, res) => {
  const visit = visitOf(req.query.ticket);
  if (!visit) return res.status(404).send(messagePage("We do not know this ticket"));
  res.send(visitPage(visit));
});

// The chemist shows this page inside his own.
app.get("/widget", (req, res) => res.send(widgetPage(freeSlots)));

app.use((req, res) => res.status(404).send(messagePage("There is no such page")));

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send(messagePage("Something went wrong"));
});

app.listen(process.env.PORT, () => console.log("The clinic is open"));
