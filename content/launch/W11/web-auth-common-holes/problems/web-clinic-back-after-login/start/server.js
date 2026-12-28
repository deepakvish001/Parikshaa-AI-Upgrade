import cookieParser from "cookie-parser";
import express from "express";
import { login } from "./login.js";
import { appointmentsPage, homePage } from "./pages.js";
import { whoIs } from "./store.js";

const app = express();
app.use(express.urlencoded(), express.json(), cookieParser()); // the page sends a form, our phone app sends JSON

app.get("/", (req, res) => res.send(homePage));

app.get("/appointments", (req, res) => {
  const patient = whoIs(req);
  // Not logged in: first the login, and then back to the very page that was asked for.
  if (!patient) return res.redirect(303, `/login?next=${encodeURIComponent(req.originalUrl)}`);
  res.send(appointmentsPage(patient));
});

app.use(login);

app.listen(process.env.PORT, () => console.log("The clinic is open"));
