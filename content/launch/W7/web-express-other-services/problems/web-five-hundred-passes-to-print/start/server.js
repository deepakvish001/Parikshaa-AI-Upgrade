import express from "express";
import { pages } from "./pages.js";
import { printer, printMore } from "./printer.js";
import { prints } from "./prints.js";

const app = express();
app.use(express.json());
app.use(prints);

// For trying things out: the printer prints when it is told to. { "print": 1, "passes": 200 }
app.post("/printer/more", (req, res) => {
  printMore(req.body.print, req.body.passes);
  res.status(204).end();
});
app.get("/printer", (req, res) => {
  res.json({ listeners: printer.listenerCount("progress") });
});
// Opens the stream as a page does, and shows what the page has seen. See pages.js.
app.use("/pages", pages);

app.listen(process.env.PORT, () => console.log("The print shop is open"));
