import express from "express";
import { freeSlots, visitOf } from "./clinic.js";
import { homePage, messagePage, visitPage, widgetPage } from "./pages.js";

const app = express();

// The first of all, so that no answer leaves without it: not the files, not a 404, not a 500.
app.use((req, res, next) => {
  const framedByChemist = req.path === "/widget";
  const policy = [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline'",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'self'",
    `frame-ancestors ${framedByChemist ? process.env.CHEMIST : "'none'"}`,
  ];
  res.set({
    "Content-Security-Policy": policy.join("; "),
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "same-origin",
  });
  if (!framedByChemist) res.set("X-Frame-Options", "DENY"); // for old browsers
  next();
});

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
